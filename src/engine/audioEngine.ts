import { AudioConfig } from '../types';

// Original royalty-free eerie retro waltz melody (inspired by viral vintage music-box story shorts)
const RETRO_WALTZ_MELODY: [number, number][] = [
  // [midi note, duration in beats] (3/4 waltz feel at 104 BPM)
  [64, 1.5], [67, 0.5], [72, 1.0],
  [71, 1.5], [69, 0.5], [67, 1.0],
  [65, 1.5], [64, 0.5], [62, 1.0],
  [60, 2.5], [0, 0.5],
  [62, 1.5], [65, 0.5], [69, 1.0],
  [67, 1.5], [64, 0.5], [60, 1.0],
  [62, 1.5], [64, 0.5], [62, 1.0],
  [60, 2.5], [0, 0.5],
  [69, 1.5], [72, 0.5], [76, 1.0],
  [74, 1.5], [72, 0.5], [71, 1.0],
  [69, 1.5], [67, 0.5], [64, 1.0],
  [67, 2.5], [0, 0.5],
];

const BASS_NOTES = [48, 55, 52, 43, 50, 55, 45, 52, 57, 41, 48, 53];

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Generates an AudioBuffer containing either the decoded uploaded music file
 * or the built-in eerie vintage waltz soundtrack for seamless playback & MP4 export.
 */
export async function buildAudioBuffer(
  audioCfg: AudioConfig,
  durationSec: number,
  sampleRate = 44100
): Promise<AudioBuffer | null> {
  if (!audioCfg.enabled || audioCfg.mode === 'mute') return null;

  const totalFrames = Math.ceil(durationSec * sampleRate);
  const offline = new OfflineAudioContext(2, totalFrames, sampleRate);

  if (audioCfg.mode === 'custom_file' && audioCfg.fileUrl) {
    try {
      const resp = await fetch(audioCfg.fileUrl);
      const arr = await resp.arrayBuffer();
      const decoded = await offline.decodeAudioData(arr);
      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.loop = true;
      const gain = offline.createGain();
      gain.gain.value = audioCfg.volume;
      src.connect(gain);
      gain.connect(offline.destination);
      src.start(0);
      return await offline.startRendering();
    } catch {
      return null;
    }
  }

  // Synthesize vintage retro waltz music-box + warm vinyl hum
  const master = offline.createGain();
  master.gain.value = audioCfg.volume * 0.42;

  // Gentle bandpass filter for nostalgic 1950s vinyl radio character
  const filter = offline.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1150;
  filter.Q.value = 0.65;
  master.connect(filter);
  filter.connect(offline.destination);

  const beatDur = 60 / 104;
  let time = 0;
  let idx = 0;
  while (time < durationSec) {
    const [midi, beats] = RETRO_WALTZ_MELODY[idx % RETRO_WALTZ_MELODY.length];
    const dur = beats * beatDur;
    if (midi > 0) {
      // Melody voice (warm triangle + slight detuned sine for vintage chorus)
      const osc1 = offline.createOscillator();
      const osc2 = offline.createOscillator();
      const env = offline.createGain();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      const freq = midiToHz(midi);
      osc1.frequency.setValueAtTime(freq, time);
      osc2.frequency.setValueAtTime(freq * 1.003, time);

      env.gain.setValueAtTime(0.001, time);
      env.gain.linearRampToValueAtTime(0.45, time + 0.03);
      env.gain.exponentialRampToValueAtTime(0.01, time + Math.min(dur * 0.95, 1.3));

      osc1.connect(env);
      osc2.connect(env);
      env.connect(master);
      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + dur);
      osc2.stop(time + dur);
    }

    // Bass accompaniment every beat
    const bassMidi = BASS_NOTES[idx % BASS_NOTES.length];
    const bassOsc = offline.createOscillator();
    const bassEnv = offline.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(midiToHz(bassMidi), time);
    bassEnv.gain.setValueAtTime(0.001, time);
    bassEnv.gain.linearRampToValueAtTime(0.28, time + 0.02);
    bassEnv.gain.exponentialRampToValueAtTime(0.008, time + Math.min(dur, 0.65));
    bassOsc.connect(bassEnv);
    bassEnv.connect(master);
    bassOsc.start(time);
    bassOsc.stop(time + dur);

    time += dur;
    idx++;
  }

  return await offline.startRendering();
}

export class LiveAudioPlayer {
  private ctx: AudioContext | null = null;
  private source: AudioBufferSourceNode | null = null;
  private buffer: AudioBuffer | null = null;
  private isPlaying = false;

  async prepare(audioCfg: AudioConfig, durationSec: number) {
    this.stop();
    this.buffer = await buildAudioBuffer(audioCfg, Math.max(durationSec, 5));
  }

  start(offsetSec: number) {
    this.stop();
    if (!this.buffer) return;
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffer;
    src.connect(this.ctx.destination);
    const safeOffset = Math.max(0, Math.min(this.buffer.duration - 0.05, offsetSec));
    src.start(0, safeOffset);
    this.source = src;
    this.isPlaying = true;
  }

  stop() {
    if (this.source) {
      try {
        this.source.stop();
        this.source.disconnect();
      } catch {
        // already stopped
      }
      this.source = null;
    }
    this.isPlaying = false;
  }

  get active() {
    return this.isPlaying;
  }
}
