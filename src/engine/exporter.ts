import { ArrayBufferTarget, Muxer } from 'mp4-muxer';
import { ProjectData } from '../types';
import { buildAudioBuffer } from './audioEngine';
import { findSceneAtTime, getTotalDuration, MediaCache, renderFrame } from './renderer';

export interface ExportProgress {
  phase: 'preparing' | 'rendering_video' | 'encoding_audio' | 'finalizing' | 'done';
  percent: number;
  message: string;
}

async function seekVideo(video: HTMLVideoElement, timeSec: number): Promise<void> {
  return new Promise((resolve) => {
    const target = Math.max(0, Math.min(video.duration || 10, timeSec));
    if (Math.abs(video.currentTime - target) < 0.015) {
      resolve();
      return;
    }
    const onSeeked = () => {
      video.removeEventListener('seeked', onSeeked);
      resolve();
    };
    video.addEventListener('seeked', onSeeked, { once: true });
    video.currentTime = target;
    setTimeout(() => {
      video.removeEventListener('seeked', onSeeked);
      resolve();
    }, 250);
  });
}

/**
 * Exports deterministic, frame-accurate MP4 (H.264 + AAC) using WebCodecs + mp4-muxer,
 * with automatic fallback to WebM MediaRecorder if WebCodecs is unavailable.
 */
export async function exportProjectVideo(
  project: ProjectData,
  mediaCache: MediaCache,
  onProgress: (p: ExportProgress) => void
): Promise<{ blob: Blob; extension: 'mp4' | 'webm' }> {
  const totalDuration = getTotalDuration(project);
  const fps = project.fps || 30;
  const width = project.width % 2 === 0 ? project.width : project.width - 1;
  const height = project.height % 2 === 0 ? project.height : project.height - 1;

  const supportsWebCodecs =
    typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined';

  if (supportsWebCodecs) {
    try {
      const blob = await exportViaWebCodecsMp4(
        project,
        mediaCache,
        width,
        height,
        fps,
        totalDuration,
        onProgress
      );
      return { blob, extension: 'mp4' };
    } catch (err) {
      console.warn('WebCodecs MP4 export failed, falling back to WebM:', err);
    }
  }

  const blob = await exportViaMediaRecorderWebM(
    project,
    mediaCache,
    width,
    height,
    fps,
    totalDuration,
    onProgress
  );
  return { blob, extension: 'webm' };
}

async function exportViaWebCodecsMp4(
  project: ProjectData,
  mediaCache: MediaCache,
  width: number,
  height: number,
  fps: number,
  totalDuration: number,
  onProgress: (p: ExportProgress) => void
): Promise<Blob> {
  onProgress({ phase: 'preparing', percent: 2, message: 'Preparing audio & encoder...' });

  const sampleRate = 44100;
  const audioBuffer = await buildAudioBuffer(project.audio, totalDuration, sampleRate);
  const hasAudioEncoder = typeof AudioEncoder !== 'undefined' && audioBuffer !== null;

  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: {
      codec: 'avc',
      width,
      height,
    },
    audio: hasAudioEncoder
      ? {
          codec: 'aac',
          numberOfChannels: 2,
          sampleRate,
        }
      : undefined,
    fastStart: 'in-memory',
  });

  let videoEncoderError: Error | null = null;
  const videoEncoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (e) => {
      videoEncoderError = e;
    },
  });

  // Try Baseline/Main/High H.264 codecs
  const codecs = ['avc1.4d002a', 'avc1.42002a', 'avc1.64002a', 'avc1.42001f'];
  let configured = false;
  for (const codec of codecs) {
    const support = await VideoEncoder.isConfigSupported({
      codec,
      width,
      height,
      bitrate: 5_000_000,
      framerate: fps,
    });
    if (support.supported) {
      videoEncoder.configure({
        codec,
        width,
        height,
        bitrate: 5_000_000,
        framerate: fps,
      });
      configured = true;
      break;
    }
  }
  if (!configured) {
    throw new Error('H.264 VideoEncoder not supported on this browser');
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;

  const totalFrames = Math.ceil(totalDuration * fps);

  for (let i = 0; i < totalFrames; i++) {
    if (videoEncoderError) throw videoEncoderError;
    const t = i / fps;

    // If current scene has an uploaded video clip, seek it deterministically
    const info = findSceneAtTime(project, t);
    if (info?.scene.kind === 'hook' && info.scene.hook?.mediaType === 'video' && info.scene.hook.mediaUrl) {
      const vid = mediaCache.videos.get(info.scene.hook.mediaUrl);
      if (vid) {
        await seekVideo(vid, info.localTime % Math.max(0.5, vid.duration || 10));
      }
    }

    renderFrame(ctx, project, t, mediaCache, { showGuides: false });

    const frame = new VideoFrame(canvas, {
      timestamp: Math.round((i * 1_000_000) / fps),
      duration: Math.round(1_000_000 / fps),
    });

    const keyFrame = i % (fps * 2) === 0;
    videoEncoder.encode(frame, { keyFrame });
    frame.close();

    // Prevent encoder queue overflow
    if (videoEncoder.encodeQueueSize > 12) {
      await videoEncoder.flush();
    }

    if (i % 6 === 0 || i === totalFrames - 1) {
      const pct = Math.round(5 + (i / totalFrames) * 78);
      onProgress({
        phase: 'rendering_video',
        percent: pct,
        message: `Rendering frame ${i + 1} / ${totalFrames} (${t.toFixed(1)}s)...`,
      });
      // Yield to UI thread so progress bar stays smooth
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  await videoEncoder.flush();
  videoEncoder.close();

  // Encode audio track if available
  if (hasAudioEncoder && audioBuffer) {
    onProgress({ phase: 'encoding_audio', percent: 86, message: 'Encoding AAC audio track...' });
    const audioEncoder = new AudioEncoder({
      output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
      error: (e) => console.error('AudioEncoder error:', e),
    });
    audioEncoder.configure({
      codec: 'mp4a.40.2',
      numberOfChannels: 2,
      sampleRate,
      bitrate: 128_000,
    });

    const left = audioBuffer.getChannelData(0);
    const right = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : left;
    const chunkSize = 4096;

    for (let offset = 0; offset < audioBuffer.length; offset += chunkSize) {
      const len = Math.min(chunkSize, audioBuffer.length - offset);
      const planar = new Float32Array(len * 2);
      planar.set(left.subarray(offset, offset + len), 0);
      planar.set(right.subarray(offset, offset + len), len);

      const audioData = new AudioData({
        format: 'f32-planar',
        sampleRate,
        numberOfFrames: len,
        numberOfChannels: 2,
        timestamp: Math.round((offset / sampleRate) * 1_000_000),
        data: planar,
      });
      audioEncoder.encode(audioData);
      audioData.close();
    }
    await audioEncoder.flush();
    audioEncoder.close();
  }

  onProgress({ phase: 'finalizing', percent: 96, message: 'Muxing final MP4 file...' });
  muxer.finalize();
  onProgress({ phase: 'done', percent: 100, message: 'Export complete!' });

  return new Blob([target.buffer], { type: 'video/mp4' });
}

async function exportViaMediaRecorderWebM(
  project: ProjectData,
  mediaCache: MediaCache,
  width: number,
  height: number,
  fps: number,
  totalDuration: number,
  onProgress: (p: ExportProgress) => void
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;

  const stream = canvas.captureStream(fps);
  const recorder = new MediaRecorder(stream, {
    mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm',
    videoBitsPerSecond: 5_000_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise((resolve) => {
    recorder.onstop = () => {
      onProgress({ phase: 'done', percent: 100, message: 'WebM export complete!' });
      resolve(new Blob(chunks, { type: 'video/webm' }));
    };

    recorder.start();
    const startWall = performance.now();
    const step = () => {
      const elapsed = (performance.now() - startWall) / 1000;
      if (elapsed >= totalDuration) {
        recorder.stop();
        return;
      }
      renderFrame(ctx, project, elapsed, mediaCache, { showGuides: false });
      onProgress({
        phase: 'rendering_video',
        percent: Math.round((elapsed / totalDuration) * 98),
        message: `Recording real-time WebM (${elapsed.toFixed(1)}s / ${totalDuration.toFixed(1)}s)...`,
      });
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
