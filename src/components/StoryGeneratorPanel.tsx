import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Film,
  KeyRound,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  BG_LABELS,
  CAMERA_LABELS,
  SAMPLE_STORIES,
  ScriptPlan,
  StoryGeneratorOptions,
} from '../engine/storyGenerator';
import { BackgroundPreset, CameraShotPreset } from '../types';

interface Props {
  isAnalyzing: boolean;
  scriptPlan: ScriptPlan | null;
  watermarkText: string;
  onAnalyzeScript: (opts: StoryGeneratorOptions) => Promise<void>;
  onUpdatePlan: (updater: (plan: ScriptPlan) => ScriptPlan) => void;
  onBuildVideoFromPlan: (
    plan: ScriptPlan,
    opts: StoryGeneratorOptions,
    autoExport?: boolean
  ) => void;
}

export const StoryGeneratorPanel: React.FC<Props> = ({
  isAnalyzing,
  scriptPlan,
  watermarkText,
  onAnalyzeScript,
  onUpdatePlan,
  onBuildVideoFromPlan,
}) => {
  const [storyText, setStoryText] = useState(SAMPLE_STORIES[0].text);
  const [analyzedText, setAnalyzedText] = useState<string | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [watermark, setWatermark] = useState(watermarkText || 'MR.F');
  const [includeHook, setIncludeHook] = useState(true);
  const [includeCensor, setIncludeCensor] = useState(true);
  const [includeSubtitles, setIncludeSubtitles] = useState(true);
  const [fastPacing, setFastPacing] = useState(true);
  const [showAiKey, setShowAiKey] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState(
    () => localStorage.getItem('sss_gemini_key') || ''
  );

  const isDirty = scriptPlan !== null && analyzedText !== storyText.trim();

  const buildOpts = (): StoryGeneratorOptions => {
    if (geminiApiKey.trim()) {
      localStorage.setItem('sss_gemini_key', geminiApiKey.trim());
    } else {
      localStorage.removeItem('sss_gemini_key');
    }
    return {
      storyText,
      customTitle: customTitle.trim() || undefined,
      watermarkText: watermark,
      includeHook,
      includeCensor,
      includeSubtitles,
      fastPacing,
      geminiApiKey: geminiApiKey.trim() || undefined,
    };
  };

  const handleAnalyzeClick = async () => {
    const opts = buildOpts();
    await onAnalyzeScript(opts);
    setAnalyzedText(storyText.trim());
  };

  return (
    <div className="panel-body">
      {/* STEP 1: FULL SCRIPT INPUT */}
      <div className="section-card" style={{ borderColor: '#0284c7' }}>
        <div className="section-title">
          <span style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 5 }}>
            <BookOpen size={13} /> Bước 1: Nhập & Đọc Hết Kịch Bản
          </span>
        </div>

        <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.45 }}>
          Dán toàn bộ kịch bản (mọi thể loại: trộm cướp, cứu hộ, đời thường, bí ẩn, động vật...).
          Tool sẽ <b>đọc hết toàn bộ kịch bản trước</b>, giữ cố định <b>style bóng đen 9:16</b> và
          chỉ tạo đúng nhân vật, bối cảnh & kết cục có trong kịch bản.
        </div>

        <textarea
          className="textarea"
          rows={7}
          style={{ fontFamily: 'inherit', fontSize: 12, lineHeight: 1.45 }}
          placeholder="Nhập toàn bộ kịch bản câu chuyện của bạn (mỗi câu là 1 diễn biến)..."
          value={storyText}
          onChange={(e) => setStoryText(e.target.value)}
        />

        <div className="field">
          <label>Thử nhanh các kịch bản đa thể loại:</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {SAMPLE_STORIES.map((sample) => (
              <button
                key={sample.id}
                className="btn btn-sm"
                style={{ fontSize: 10.5, padding: '3px 7px' }}
                onClick={() => {
                  setStoryText(sample.text);
                  setCustomTitle('');
                }}
              >
                {sample.emoji} {sample.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Tiêu đề (trống = tự rút)</label>
            <input
              className="input"
              placeholder="Tự trích từ kịch bản"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Watermark kênh</label>
            <input
              className="input"
              placeholder="MR.F"
              value={watermark}
              onChange={(e) => setWatermark(e.target.value)}
            />
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={includeHook}
            onChange={(e) => setIncludeHook(e.target.checked)}
          />
          Thêm cảnh Hook mở đầu (2.8s)
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={includeCensor}
            onChange={(e) => setIncludeCensor(e.target.checked)}
          />
          Che mờ Censor Mosaic (chỉ bật khi cảnh có bạo lực)
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={includeSubtitles}
            onChange={(e) => setIncludeSubtitles(e.target.checked)}
          />
          Hiện phụ đề khớp từng câu kịch bản
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={fastPacing}
            onChange={(e) => setFastPacing(e.target.checked)}
          />
          Cắt cảnh nhanh theo từng hành động (3–5s/cảnh, đỡ đơn điệu)
        </label>

        <button
          className="btn btn-sm"
          style={{ justifyContent: 'space-between' }}
          onClick={() => setShowAiKey((v) => !v)}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <KeyRound size={11} color="#c084fc" />
            Nâng cao: Đọc kịch bản bằng Gemini AI (tùy chọn)
          </span>
          <span>{showAiKey ? '▲' : '▼'}</span>
        </button>
        {showAiKey && (
          <div className="field">
            <input
              className="input"
              type="password"
              placeholder="AIzaSy... (để trống = đọc offline miễn phí)"
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
            />
          </div>
        )}

        <button
          className="btn btn-primary"
          style={{
            padding: '10px 12px',
            fontSize: 12.5,
            background: 'linear-gradient(135deg, #0284c7, #4f46e5)',
          }}
          disabled={isAnalyzing || !storyText.trim()}
          onClick={handleAnalyzeClick}
        >
          <Wand2 size={14} />
          {isAnalyzing
            ? 'Đang đọc toàn bộ kịch bản...'
            : 'Bước 1: Đọc Hết Kịch Bản & Lập Phân Cảnh'}
        </button>
      </div>

      {/* STEP 2: REVIEW SCRIPT PLAN BEFORE CREATING VIDEO */}
      {scriptPlan && (
        <div
          className="section-card"
          style={{
            background: 'rgba(34, 197, 94, 0.06)',
            borderColor: isDirty ? '#f59e0b' : 'rgba(34, 197, 94, 0.45)',
          }}
        >
          <div className="section-title" style={{ color: isDirty ? '#fbbf24' : '#4ade80' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <CheckCircle2 size={13} />
              Bước 2: Duyệt Phân Cảnh ({scriptPlan.beats.length} cảnh)
            </span>
            <span>{scriptPlan.totalDuration}s</span>
          </div>

          {isDirty && (
            <div style={{ fontSize: 11, color: '#fbbf24' }}>
              ⚠️ Kịch bản vừa được sửa — bấm lại "Bước 1" để đọc cập nhật trước khi tạo video.
            </div>
          )}

          <div style={{ fontSize: 11.5, lineHeight: 1.5, color: '#e2e8f0' }}>
            <div>
              • <b>Tiêu đề:</b> {scriptPlan.title}
            </div>
            <div>
              • <b>Nhân vật trong kịch bản:</b> {scriptPlan.castSummary.join(', ')}
            </div>
            <div>
              • <b>Bản đồ:</b>{' '}
              {scriptPlan.country ? `${scriptPlan.country.name} (có ghim)` : 'Không (kịch bản không nêu quốc gia)'}
            </div>
            <div>
              • <b>Kết cục:</b> {scriptPlan.endingTone}
            </div>
          </div>

          {/* Beat-by-beat Script Plan Preview with Quick Background/Camera Override */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 260, overflowY: 'auto' }}>
            {scriptPlan.beats.map((beat) => (
              <div
                key={beat.id}
                style={{
                  background: '#0b0e14',
                  border: '1px solid #263146',
                  borderRadius: 6,
                  padding: 7,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: '#38bdf8' }}>
                  Cảnh {beat.index}: {beat.actionLabel} ({beat.duration}s)
                </div>
                <div style={{ fontSize: 10.5, color: '#cbd5e1', lineHeight: 1.35 }}>
                  “{beat.text}”
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8' }}>
                  Nhân vật: {beat.castLabels.join(' • ')}
                  {beat.weather !== 'none' ? ` • Thời tiết: ${beat.weather.toUpperCase()}` : ''}
                </div>
                <div className="field-row" style={{ gap: 5, marginTop: 2 }}>
                  <select
                    className="select"
                    style={{ fontSize: 10.5, padding: '3px 5px' }}
                    value={beat.background}
                    onChange={(e) =>
                      onUpdatePlan((p) => ({
                        ...p,
                        beats: p.beats.map((b) =>
                          b.id === beat.id
                            ? { ...b, background: e.target.value as BackgroundPreset }
                            : b
                        ),
                      }))
                    }
                  >
                    {(Object.keys(BG_LABELS) as BackgroundPreset[])
                      .filter((k) => k !== 'custom')
                      .map((bg) => (
                        <option key={bg} value={bg}>
                          {BG_LABELS[bg]}
                        </option>
                      ))}
                  </select>
                  <select
                    className="select"
                    style={{ fontSize: 10.5, padding: '3px 5px' }}
                    value={beat.cameraPreset}
                    onChange={(e) =>
                      onUpdatePlan((p) => ({
                        ...p,
                        beats: p.beats.map((b) =>
                          b.id === beat.id
                            ? { ...b, cameraPreset: e.target.value as CameraShotPreset }
                            : b
                        ),
                      }))
                    }
                  >
                    {(Object.keys(CAMERA_LABELS) as CameraShotPreset[]).map((cam) => (
                      <option key={cam} value={cam}>
                        {CAMERA_LABELS[cam]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>

          {scriptPlan.warnings.map((w, i) => (
            <div key={i} style={{ fontSize: 10.5, color: '#fbbf24' }}>
              {w}
            </div>
          ))}

          <button
            className="btn btn-primary"
            style={{
              padding: '10px 12px',
              fontSize: 13,
              background: 'linear-gradient(135deg, #16a34a, #0ea5e9)',
            }}
            onClick={() => onBuildVideoFromPlan(scriptPlan, buildOpts(), false)}
          >
            <Film size={15} />
            Bước 2: Bắt Đầu Tạo Video Theo Kịch Bản
          </button>

          <button
            className="btn"
            style={{ padding: '7px 10px' }}
            onClick={() => onBuildVideoFromPlan(scriptPlan, buildOpts(), true)}
          >
            <Download size={13} color="#4ade80" />
            Tạo Video & Xuất MP4 Luôn
          </button>
        </div>
      )}

      {!scriptPlan && (
        <div
          className="section-card"
          style={{ textAlign: 'center', color: '#64748b', fontSize: 11.5, padding: 12 }}
        >
          <Sparkles size={15} style={{ margin: '0 auto 4px', display: 'block', color: '#38bdf8' }} />
          Bấm <b>"Bước 1: Đọc Hết Kịch Bản"</b> để tool phân tích nhân vật, bối cảnh & góc quay
          trước khi tạo video.
        </div>
      )}
    </div>
  );
};
