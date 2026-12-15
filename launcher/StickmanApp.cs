using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace StickmanStoryStudio
{
    static class Program
    {
        private const string GitHubZipUrl = "https://github.com/duynguyendnhhb08/cops/archive/refs/heads/main.zip";
        private static readonly string AppDataDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "StickmanStoryStudio"
        );
        private static readonly string CachedDistDir = Path.Combine(AppDataDir, "dist");
        private static readonly string EmbeddedVerFile = Path.Combine(AppDataDir, "embedded.ver");
        private static HttpListener _listener;
        private static string _appUrl;
        private static string _activeDistDir;
        private static bool _running = true;

        private static readonly Dictionary<string, string> MimeTypes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            { ".html", "text/html; charset=utf-8" },
            { ".js",   "application/javascript; charset=utf-8" },
            { ".mjs",  "application/javascript; charset=utf-8" },
            { ".css",  "text/css; charset=utf-8" },
            { ".json", "application/json; charset=utf-8" },
            { ".svg",  "image/svg+xml" },
            { ".png",  "image/png" },
            { ".jpg",  "image/jpeg" },
            { ".webp", "image/webp" },
            { ".ico",  "image/x-icon" },
            { ".woff2","font/woff2" }
        };

        [STAThread]
        static void Main(string[] args)
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;

            bool noOpen = Array.Exists(args, a => a.Equals("--no-open", StringComparison.OrdinalIgnoreCase));

            try
            {
                _activeDistDir = ResolveDistDirectory();
                int port = StartHttpServer(4173);
                _appUrl = "http://127.0.0.1:" + port + "/";
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Khong the khoi dong Stickman Story Studio:\n" + ex.Message,
                    "Stickman Story Studio",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            // Background HTTP worker
            Thread serverThread = new Thread(ServeRequests) { IsBackground = true };
            serverThread.Start();

            if (!noOpen)
            {
                LaunchDesktopWindow(_appUrl);
            }

            // System Tray Icon for clean desktop experience (no ugly console window!)
            using (NotifyIcon tray = new NotifyIcon())
            {
                tray.Icon = SystemIcons.Application;
                tray.Text = "Stickman Story Studio (" + _appUrl + ")";
                tray.Visible = true;

                ContextMenuStrip menu = new ContextMenuStrip();
                menu.Items.Add("Mo Stickman Story Studio", null, (s, e) => LaunchDesktopWindow(_appUrl));
                menu.Items.Add("Mo trong Trinh duyet mac dinh", null, (s, e) => Process.Start(new ProcessStartInfo(_appUrl) { UseShellExecute = true }));
                menu.Items.Add(new ToolStripSeparator());
                menu.Items.Add("Thoat ung dung", null, (s, e) =>
                {
                    _running = false;
                    try { _listener.Stop(); } catch { }
                    tray.Visible = false;
                    Application.Exit();
                });

                tray.ContextMenuStrip = menu;
                tray.DoubleClick += (s, e) => LaunchDesktopWindow(_appUrl);

                Application.Run();
            }
        }

        private static string ResolveDistDirectory()
        {
            // 1. If user already auto-updated via /api/auto-update, prefer LocalAppData cache if newer
            string exeDir = AppDomain.CurrentDomain.BaseDirectory;
            string localDist = Path.Combine(exeDir, "dist");

            Directory.CreateDirectory(AppDataDir);
            string exeStamp = File.GetLastWriteTimeUtc(Assembly.GetExecutingAssembly().Location).Ticks.ToString();

            // Extract embedded dist.zip if available inside this single .exe
            Stream embeddedZip = Assembly.GetExecutingAssembly().GetManifestResourceStream("dist.zip");
            if (embeddedZip != null)
            {
                string cachedVer = File.Exists(EmbeddedVerFile) ? File.ReadAllText(EmbeddedVerFile).Trim() : "";
                bool hasCachedDist = File.Exists(Path.Combine(CachedDistDir, "index.html"));
                // Only overwrite cache if cache doesn't exist or this exe is newer than last extract (not auto-updated)
                if (!hasCachedDist || (cachedVer != exeStamp && cachedVer != "auto-updated"))
                {
                    if (Directory.Exists(CachedDistDir)) Directory.Delete(CachedDistDir, true);
                    Directory.CreateDirectory(CachedDistDir);
                    string tmpZip = Path.Combine(AppDataDir, "embedded_dist.zip");
                    using (FileStream fs = File.Create(tmpZip))
                    {
                        embeddedZip.CopyTo(fs);
                    }
                    ZipFile.ExtractToDirectory(tmpZip, CachedDistDir);
                    try { File.Delete(tmpZip); } catch { }
                    File.WriteAllText(EmbeddedVerFile, exeStamp);
                }
                embeddedZip.Dispose();
                return CachedDistDir;
            }

            if (File.Exists(Path.Combine(CachedDistDir, "index.html")))
                return CachedDistDir;

            if (File.Exists(Path.Combine(localDist, "index.html")))
                return localDist;

            throw new Exception("Khong tim thay goi ung dung (dist/index.html).");
        }

        private static int StartHttpServer(int startPort)
        {
            for (int p = startPort; p < startPort + 25; p++)
            {
                try
                {
                    HttpListener l = new HttpListener();
                    l.Prefixes.Add("http://127.0.0.1:" + p + "/");
                    l.Start();
                    _listener = l;
                    return p;
                }
                catch { }
            }
            throw new Exception("Khong tim thay cong trong (4173-4198).");
        }

        private static void LaunchDesktopWindow(string url)
        {
            // Open in frameless native App Window mode via Edge or Chrome (preinstalled on Windows 10/11!)
            string[] candidates = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Google\Chrome\Application\chrome.exe")
            };

            foreach (string browser in candidates)
            {
                if (File.Exists(browser))
                {
                    try
                    {
                        Process.Start(new ProcessStartInfo
                        {
                            FileName = browser,
                            Arguments = "--app=\"" + url + "\" --window-size=1420,900",
                            UseShellExecute = false
                        });
                        return;
                    }
                    catch { }
                }
            }

            try
            {
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            }
            catch { }
        }

        private static void ServeRequests()
        {
            while (_running && _listener != null && _listener.IsListening)
            {
                HttpListenerContext ctx = null;
                try
                {
                    ctx = _listener.GetContext();
                }
                catch
                {
                    break;
                }

                ThreadPool.QueueUserWorkItem(_ => HandleRequest(ctx));
            }
        }

        private static void HandleRequest(HttpListenerContext ctx)
        {
            HttpListenerRequest req = ctx.Request;
            HttpListenerResponse res = ctx.Response;

            try
            {
                string path = req.Url.AbsolutePath ?? "/";

                if (path == "/api/health")
                {
                    WriteJson(res, 200, "{\"ok\":true,\"autoUpdateSupported\":true,\"runtime\":\"windows-exe\"}");
                    return;
                }

                if (path == "/api/auto-update" && req.HttpMethod == "POST")
                {
                    string msg;
                    bool ok = PerformGitHubZipUpdate(out msg);
                    string safeMsg = msg.Replace("\\", "\\\\").Replace("\"", "\\\"");
                    WriteJson(res, ok ? 200 : 500, "{\"ok\":" + (ok ? "true" : "false") + ",\"method\":\"exe-zip\",\"message\":\"" + safeMsg + "\"}");
                    return;
                }

                string rel = path.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
                if (string.IsNullOrWhiteSpace(rel)) rel = "index.html";

                string full = Path.GetFullPath(Path.Combine(_activeDistDir, rel));
                string rootFull = Path.GetFullPath(_activeDistDir);
                if (!full.StartsWith(rootFull, StringComparison.OrdinalIgnoreCase) || !File.Exists(full))
                {
                    full = Path.Combine(_activeDistDir, "index.html");
                }

                string ext = Path.GetExtension(full);
                string mime;
                if (!MimeTypes.TryGetValue(ext, out mime)) mime = "application/octet-stream";

                byte[] data = File.ReadAllBytes(full);
                res.StatusCode = 200;
                res.ContentType = mime;
                res.Headers.Add("Cache-Control", "no-cache");
                res.ContentLength64 = data.Length;
                res.OutputStream.Write(data, 0, data.Length);
                res.Close();
            }
            catch
            {
                try { res.StatusCode = 500; res.Close(); } catch { }
            }
        }

        private static void WriteJson(HttpListenerResponse res, int status, string json)
        {
            byte[] bytes = Encoding.UTF8.GetBytes(json);
            res.StatusCode = status;
            res.ContentType = "application/json; charset=utf-8";
            res.Headers.Add("Cache-Control", "no-store");
            res.ContentLength64 = bytes.Length;
            res.OutputStream.Write(bytes, 0, bytes.Length);
            res.Close();
        }

        private static bool PerformGitHubZipUpdate(out string message)
        {
            string tmpDir = Path.Combine(Path.GetTempPath(), "sss_exe_upd_" + Guid.NewGuid().ToString("N"));
            string zipFile = Path.Combine(tmpDir, "main.zip");
            string extractDir = Path.Combine(tmpDir, "extracted");

            try
            {
                Directory.CreateDirectory(tmpDir);
                using (WebClient wc = new WebClient())
                {
                    wc.Headers.Add("User-Agent", "StickmanStoryStudio-AutoUpdater");
                    wc.DownloadFile(GitHubZipUrl, zipFile);
                }

                ZipFile.ExtractToDirectory(zipFile, extractDir);
                string[] dirs = Directory.GetDirectories(extractDir);
                if (dirs.Length == 0) throw new Exception("Goi cap nhat rong.");

                string newDist = Path.Combine(dirs[0], "dist");
                if (!Directory.Exists(newDist)) throw new Exception("Khong tim thay thu muc dist trong ban cap nhat.");

                Directory.CreateDirectory(AppDataDir);
                if (Directory.Exists(CachedDistDir)) Directory.Delete(CachedDistDir, true);
                CopyDir(newDist, CachedDistDir);
                File.WriteAllText(EmbeddedVerFile, "auto-updated");
                _activeDistDir = CachedDistDir;

                try { Directory.Delete(tmpDir, true); } catch { }
                message = "Da tai va cai dat phien ban moi nhat tu GitHub thanh cong!";
                return true;
            }
            catch (Exception ex)
            {
                try { Directory.Delete(tmpDir, true); } catch { }
                message = "Loi cap nhat: " + ex.Message;
                return false;
            }
        }

        private static void CopyDir(string src, string dst)
        {
            Directory.CreateDirectory(dst);
            foreach (string file in Directory.GetFiles(src))
            {
                File.Copy(file, Path.Combine(dst, Path.GetFileName(file)), true);
            }
            foreach (string dir in Directory.GetDirectories(src))
            {
                CopyDir(dir, Path.Combine(dst, Path.GetFileName(dir)));
            }
        }
    }
}
