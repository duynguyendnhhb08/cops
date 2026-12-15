import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const START_PORT = Number(process.env.PORT || 4173);
const ZIP_URL = 'https://github.com/duynguyendnhhb08/cops/archive/refs/heads/main.zip';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function openBrowser(url) {
  try {
    const plat = process.platform;
    if (plat === 'win32') {
      spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
    } else if (plat === 'darwin') {
      spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
    } else {
      spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
    }
  } catch {
    // User can open URL manually
  }
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

async function performAutoUpdate() {
  // 1. Prefer git pull if inside a git repository
  const gitDir = path.join(ROOT_DIR, '.git');
  if (fs.existsSync(gitDir)) {
    try {
      execSync('git pull --ff-only origin main', { cwd: ROOT_DIR, stdio: 'pipe' });
      return {
        ok: true,
        method: 'git',
        message: 'Đã cập nhật phiên bản mới nhất qua Git pull!',
      };
    } catch {
      // fall through to ZIP method
    }
  }

  // 2. Portable ZIP download directly from GitHub
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'stickman-update-'));
  const zipPath = path.join(tmpDir, 'update.zip');
  const extractDir = path.join(tmpDir, 'extracted');

  try {
    const resp = await fetch(ZIP_URL);
    if (!resp.ok) throw new Error(`GitHub HTTP ${resp.status}`);
    const buf = Buffer.from(await resp.arrayBuffer());
    fs.writeFileSync(zipPath, buf);
    fs.mkdirSync(extractDir, { recursive: true });

    if (process.platform === 'win32') {
      execSync(
        `powershell -NoProfile -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${extractDir}' -Force"`,
        { stdio: 'pipe' }
      );
    } else {
      execSync(`unzip -oq "${zipPath}" -d "${extractDir}"`, { stdio: 'pipe' });
    }

    const entries = fs
      .readdirSync(extractDir)
      .map((e) => path.join(extractDir, e))
      .filter((p) => fs.statSync(p).isDirectory());

    if (entries.length === 0) throw new Error('Gói cập nhật trống.');
    const inner = entries[0];

    const syncItems = [
      'dist',
      'version.json',
      'launcher',
      'START_WINDOWS.bat',
      'UPDATE_WINDOWS.bat',
      'START_MAC_LINUX.sh',
      'README.md',
    ];
    for (const item of syncItems) {
      const s = path.join(inner, item);
      const d = path.join(ROOT_DIR, item);
      if (fs.existsSync(s)) copyRecursive(s, d);
    }

    fs.rmSync(tmpDir, { recursive: true, force: true });
    return {
      ok: true,
      method: 'zip',
      message: 'Đã tải và cài đặt bản cập nhật mới nhất từ GitHub!',
    };
  } catch (err) {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    return {
      ok: false,
      method: 'zip',
      message: `Lỗi cập nhật: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
  const pathname = urlObj.pathname;

  if (pathname === '/api/health') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify({ ok: true, autoUpdateSupported: true, runtime: 'node' }));
    return;
  }

  if (pathname === '/api/auto-update' && req.method === 'POST') {
    console.log('[Auto-Update] Đang tải bản cập nhật mới từ GitHub...');
    const result = await performAutoUpdate();
    res.writeHead(result.ok ? 200 : 500, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify(result));
    return;
  }

  let rel = pathname.replace(/^\/+/, '');
  if (!rel) rel = 'index.html';
  let filePath = path.join(DIST_DIR, rel);
  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(filePath).pipe(res);
});

function listenOnFreePort(port) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && port < START_PORT + 20) {
      listenOnFreePort(port + 1);
    } else {
      console.error('Không thể khởi động server:', err);
      process.exit(1);
    }
  });
  server.listen(port, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${port}/`;
    console.log('=====================================================');
    console.log('  Stickman Story Studio — Portable Server (Node.js)  ');
    console.log('=====================================================');
    console.log(`  Đang chạy tại: ${url}`);
    console.log('  Giữ cửa sổ này mở trong khi sử dụng tool.');
    console.log('  Nhấn Ctrl+C để dừng.\n');
    if (process.env.NO_OPEN !== '1') {
      openBrowser(url);
    }
  });
}

if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  console.error('[ERROR] Không tìm thấy dist/index.html. Hãy chạy "npm run build" trước.');
  process.exit(1);
}

listenOnFreePort(START_PORT);
