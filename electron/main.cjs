const { app, BrowserWindow, shell } = require('electron');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execSync } = require('node:child_process');

const ZIP_URL = 'https://github.com/duynguyendnhhb08/cops/archive/refs/heads/main.zip';
const BUNDLED_DIST = path.join(__dirname, '..', 'dist');
const USER_DIST = path.join(app.getPath('userData'), 'dist');

let activeDistDir = fs.existsSync(path.join(USER_DIST, 'index.html'))
  ? USER_DIST
  : BUNDLED_DIST;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src)) {
    const s = path.join(src, entry);
    const d = path.join(dst, entry);
    if (fs.statSync(s).isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

async function performUpdate() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sss-electron-upd-'));
  const zipPath = path.join(tmp, 'main.zip');
  const extractDir = path.join(tmp, 'extracted');
  try {
    const resp = await fetch(ZIP_URL);
    if (!resp.ok) throw new Error(`GitHub HTTP ${resp.status}`);
    fs.writeFileSync(zipPath, Buffer.from(await resp.arrayBuffer()));
    fs.mkdirSync(extractDir, { recursive: true });
    if (process.platform === 'win32') {
      execSync(
        `powershell -NoProfile -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${extractDir}' -Force"`,
        { stdio: 'pipe' }
      );
    } else {
      execSync(`unzip -oq "${zipPath}" -d "${extractDir}"`, { stdio: 'pipe' });
    }
    const inner = fs
      .readdirSync(extractDir)
      .map((e) => path.join(extractDir, e))
      .find((p) => fs.statSync(p).isDirectory());
    if (!inner) throw new Error('Empty archive');
    const newDist = path.join(inner, 'dist');
    if (!fs.existsSync(newDist)) throw new Error('Missing dist folder');

    if (fs.existsSync(USER_DIST)) fs.rmSync(USER_DIST, { recursive: true, force: true });
    copyDir(newDist, USER_DIST);
    activeDistDir = USER_DIST;
    fs.rmSync(tmp, { recursive: true, force: true });
    return { ok: true, method: 'electron-zip', message: 'Đã cập nhật bản mới nhất từ GitHub!' };
  } catch (err) {
    fs.rmSync(tmp, { recursive: true, force: true });
    return { ok: false, message: `Lỗi cập nhật: ${err.message}` };
  }
}

function startLocalServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname;
      if (pathname === '/api/health') {
        res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify({ ok: true, autoUpdateSupported: true, runtime: 'electron' }));
        return;
      }
      if (pathname === '/api/auto-update' && req.method === 'POST') {
        const result = await performUpdate();
        res.writeHead(result.ok ? 200 : 500, {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        });
        res.end(JSON.stringify(result));
        return;
      }
      let rel = pathname.replace(/^\/+/, '') || 'index.html';
      let fp = path.join(activeDistDir, rel);
      if (!fp.startsWith(activeDistDir) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        fp = path.join(activeDistDir, 'index.html');
      }
      const ext = path.extname(fp).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

app.whenReady().then(async () => {
  const { port } = await startLocalServer();
  const win = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1100,
    minHeight: 720,
    backgroundColor: '#0b0e14',
    title: 'Stickman Story Studio — 9:16 Video Creator',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  win.loadURL(`http://127.0.0.1:${port}/`);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
