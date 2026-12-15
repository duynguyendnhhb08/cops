import React, { useState } from 'react';
import {
  CheckCircle2,
  CloudDownload,
  ExternalLink,
  RefreshCw,
  AlertTriangle,
  X,
} from 'lucide-react';
import {
  APP_VERSION,
  GITHUB_REPO_URL,
  GITHUB_ZIP_URL,
  triggerLocalAutoUpdate,
  UpdateCheckResult,
} from '../engine/updater';

interface Props {
  isOpen: boolean;
  checking: boolean;
  result: UpdateCheckResult | null;
  onCheckAgain: () => void;
  onClose: () => void;
}

export const UpdateModal: React.FC<Props> = ({
  isOpen,
  checking,
  result,
  onCheckAgain,
  onClose,
}) => {
  const [updating, setUpdating] = useState(false);
  const [updateLog, setUpdateLog] = useState<{ ok: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleAutoUpdate = async () => {
    setUpdating(true);
    setUpdateLog(null);
    const res = await triggerLocalAutoUpdate();
    setUpdateLog(res);
    setUpdating(false);
    if (res.ok) {
      setTimeout(() => {
        window.location.reload();
      }, 1400);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CloudDownload size={16} color="#38bdf8" />
            Auto-Update — Stickman Story Studio
          </span>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="modal-body">
          <div className="section-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>Phiên bản hiện tại</div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>v{APP_VERSION}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>Phiên bản trên GitHub</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#38bdf8' }}>
                  {checking
                    ? 'Đang kiểm tra...'
                    : result?.remote
                    ? `v${result.remote.version}`
                    : '—'}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              Nguồn cập nhật:{' '}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#38bdf8', textDecoration: 'none' }}
              >
                {GITHUB_REPO_URL}
              </a>
            </div>
          </div>

          {result?.status === 'up_to_date' && (
            <div
              className="section-card"
              style={{
                background: 'rgba(34, 197, 94, 0.1)',
                borderColor: 'rgba(34, 197, 94, 0.4)',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <CheckCircle2 size={18} color="#4ade80" />
              <div>
                <div style={{ fontWeight: 600, color: '#4ade80' }}>
                  Bạn đang dùng phiên bản mới nhất (v{APP_VERSION})!
                </div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>
                  Kiểm tra lúc {result.checkedAt}
                </div>
              </div>
            </div>
          )}

          {result?.status === 'update_available' && result.remote && (
            <div
              className="section-card"
              style={{
                background: 'rgba(56, 189, 248, 0.1)',
                borderColor: 'rgba(56, 189, 248, 0.45)',
              }}
            >
              <div style={{ fontWeight: 700, color: '#38bdf8', fontSize: 13 }}>
                🎉 Đã có bản cập nhật mới: v{result.remote.version}{' '}
                {result.remote.releaseDate ? `(${result.remote.releaseDate})` : ''}
              </div>
              {result.remote.changelog.length > 0 && (
                <ul style={{ margin: '4px 0', paddingLeft: 18, fontSize: 12, lineHeight: 1.5 }}>
                  {result.remote.changelog.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {result?.status === 'error' && (
            <div
              className="section-card"
              style={{
                background: 'rgba(245, 158, 11, 0.1)',
                borderColor: 'rgba(245, 158, 11, 0.4)',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <AlertTriangle size={18} color="#fbbf24" />
              <div style={{ fontSize: 12, color: '#fde68a' }}>{result.errorMessage}</div>
            </div>
          )}

          {updateLog && (
            <div
              className="section-card"
              style={{
                background: updateLog.ok ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                borderColor: updateLog.ok ? '#22c55e' : '#ef4444',
                fontSize: 12,
              }}
            >
              {updateLog.message}
              {updateLog.ok && ' — Đang tự động tải lại ứng dụng...'}
            </div>
          )}

          <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.5 }}>
            {result?.localUpdaterAvailable
              ? '✅ Đang chạy qua Portable Launcher: Bạn có thể bấm "Cập Nhật Tự Động Ngay" để tải bản mới từ GitHub và tự làm mới chỉ với 1 click.'
              : 'ℹ️ Chế độ Web/Dev: Khi chạy bằng file START_WINDOWS.bat hoặc START_MAC_LINUX.sh, tool hỗ trợ tự động tải & cài bản cập nhật 1 chạm. Hiện tại bạn có thể tải trực tiếp bản mới từ GitHub.'}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn" disabled={checking || updating} onClick={onCheckAgain}>
            <RefreshCw size={13} />
            {checking ? 'Đang kiểm tra...' : 'Kiểm tra lại'}
          </button>

          {result?.localUpdaterAvailable ? (
            <button
              className="btn btn-primary"
              disabled={updating || checking}
              onClick={handleAutoUpdate}
            >
              <CloudDownload size={14} />
              {updating ? 'Đang tải & cập nhật...' : 'Cập Nhật Tự Động Ngay'}
            </button>
          ) : (
            <a
              className="btn btn-primary"
              href={result?.remote?.downloadUrl || GITHUB_ZIP_URL}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <ExternalLink size={13} />
              Tải bản mới từ GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
