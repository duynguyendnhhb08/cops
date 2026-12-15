import React, { useState } from 'react';
import { Download, KeyRound, Sparkles, Wand2 } from 'lucide-react';
import {
  GenerationSummary,
  SAMPLE_STORIES,
  StoryGeneratorOptions,
} from '../engine/storyGenerator';

interface Props {
  isGenerating: boolean;
  lastSummary: GenerationSummary | null;
  watermarkText: string;
  onGenerate: (opts: StoryGeneratorOptions, autoExport?: boolean) => void;
}

export const StoryGeneratorPanel: React.FC<Props> = ({
  isGenerating,
  lastSummary,
  watermarkText,
  onGenerate,
}) => {
  const [storyText, setStoryText] = useState(SAMPLE_STORIES[0].text);
  const [customTitle, setCustomTitle] = useState('');
  const [watermark, setWatermark] = useState(watermarkText || 'MR.F');
  const [includeHook, setIncludeHook] = useState(true);
  const [includeCensor, setIncludeCensor] = useState(true);
  const [includeSubtitles, setIncludeSubtitles] = useState(false);
  const [showAiKey, setShowAiKey] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState(
    () => localStorage.getItem('sss_gemini_key') || ''
  );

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
      geminiApiKey: geminiApiKey.trim() || undefined,
    };
  };

  return (
    <div className="panel-body">
      <div className="section-card" style={{ borderColor: '#0284c7' }}>
        <div className="section-title">
          <span style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 5 }}>
            <Wand2 size={13} /> Nhập nội dung câu chuyện
          </span>
        </div>

        <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.45 }}>
          Dán cốt truyện (Tiếng Việt hoặc English). Tool sẽ tự đọc, nhận diện quốc gia/bản đồ,
          nhân vật, bối cảnh, hiệu ứng che mờ, hành động và dựng thành clip 9:16 tự động.
        </div>

        <textarea
          className="textarea"
          rows={7}
          style={{ fontFamily: 'inherit', fontSize: 12, lineHeight: 1.45 }}
          placeholder="Ví dụ: Ở Việt Nam, một con cá sấu khổng lồ xuất hiện bên bờ sông tấn công người giặt đồ... Dân làng cầm giáo chạy ra cứu... Cuối cùng thợ săn mang súng tới bắn hạ."
          value={storyText}
          onChange={(e) => setStoryText(e.target.value)}
        />

        {/* Quick Sample Stories */}
        <div className="field">
          <label>Thử nhanh các mẫu câu chuyện:</label>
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
      </div>

      {/* Options */}
      <div className="section-card">
        <div className="section-title">Tùy chọn dựng tự động</div>
        <div className="field-row">
          <div className="field">
            <label>Tiêu đề (để trống = tự đặt)</label>
            <input
              className="input"
              placeholder="VD: ANGRY TIGER"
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
          Tự động thêm cảnh Hook đầu video (3s)
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={includeCensor}
            onChange={(e) => setIncludeCensor(e.target.checked)}
          />
          Tự động che mờ Censor Mosaic + Vũng máu
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={includeSubtitles}
            onChange={(e) => setIncludeSubtitles(e.target.checked)}
          />
          Hiện phụ đề câu chuyện dưới màn hình
        </label>

        {/* Optional Gemini API Key */}
        <button
          className="btn btn-sm"
          style={{ justifyContent: 'space-between', marginTop: 2 }}
          onClick={() => setShowAiKey((v) => !v)}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <KeyRound size={11} color="#c084fc" />
            Nâng cao: Dùng Gemini AI API (tùy chọn)
          </span>
          <span>{showAiKey ? '▲' : '▼'}</span>
        </button>

        {showAiKey && (
          <div className="field">
            <label>Gemini API Key (không bắt buộc — mặc định chạy offline miễn phí)</label>
            <input
              className="input"
              type="password"
              placeholder="AIzaSy... (để trống = dùng bộ phân tích nội bộ)"
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Primary Action Buttons */}
      <button
        className="btn btn-primary"
        style={{
          padding: '11px 14px',
          fontSize: 13,
          background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
        }}
        disabled={isGenerating || !storyText.trim()}
        onClick={() => onGenerate(buildOpts(), false)}
      >
        <Sparkles size={15} />
        {isGenerating ? 'Đang phân tích & dựng clip...' : 'Đọc Nội Dung & Tạo Clip Ngay'}
      </button>

      <button
        className="btn"
        style={{ padding: '8px 12px' }}
        disabled={isGenerating || !storyText.trim()}
        onClick={() => onGenerate(buildOpts(), true)}
      >
        <Download size={14} color="#4ade80" />
        Tạo Clip & Xuất MP4 Luôn
      </button>

      {/* Auto-Analysis Result Card */}
      {lastSummary && (
        <div
          className="section-card"
          style={{ background: 'rgba(34, 197, 94, 0.08)', borderColor: 'rgba(34, 197, 94, 0.35)' }}
        >
          <div className="section-title" style={{ color: '#4ade80' }}>
            <span>Kết quả phân tích tự động</span>
            <span>{lastSummary.totalDuration.toFixed(1)}s</span>
          </div>
          <div style={{ fontSize: 11.5, lineHeight: 1.55, color: '#e2e8f0' }}>
            <div>
              • <b>Tiêu đề:</b> {lastSummary.detectedTitle}
            </div>
            <div>
              • <b>Bản đồ:</b> {lastSummary.detectedCountry} • <b>Chủ thể:</b>{' '}
              {lastSummary.detectedCreature.toUpperCase()}
            </div>
            <div>
              • <b>Số phân cảnh:</b> {lastSummary.sceneCount} cảnh (
              {lastSummary.mode === 'gemini_ai' ? 'Gemini AI' : 'Bộ phân tích thông minh'})
            </div>
            {lastSummary.notes.map((n, i) => (
              <div key={i} style={{ color: '#94a3b8', fontSize: 11 }}>
                – {n}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
