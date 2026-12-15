param(
  [int]$Port = 4173
)

$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $PSScriptRoot
$DistDir = Join-Path $RootDir "dist"

if (-not (Test-Path (Join-Path $DistDir "index.html"))) {
  Write-Host "[ERROR] Khong tim thay thu muc dist/index.html." -ForegroundColor Red
  Read-Host "Nhan Enter de thoat"
  exit 1
}

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".mjs"  = "application/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".webp" = "image/webp"
  ".ico"  = "image/x-icon"
  ".woff2"= "font/woff2"
}

function Invoke-GitHubAutoUpdate {
  $GitDir = Join-Path $RootDir ".git"
  $HasGit = $null -ne (Get-Command git -ErrorAction SilentlyContinue)

  if ((Test-Path $GitDir) -and $HasGit) {
    try {
      Push-Location $RootDir
      $out = & git pull --ff-only origin main 2>&1 | Out-String
      Pop-Location
      if ($LASTEXITCODE -eq 0) {
        return @{ ok = $true; method = "git"; message = "Da cap nhat ban moi nhat bang Git pull!" }
      }
    } catch {
      Pop-Location
    }
  }

  # Zero-dependency ZIP download directly from GitHub
  $ZipUrl = "https://github.com/duynguyendnhhb08/cops/archive/refs/heads/main.zip"
  $TmpBase = Join-Path $env:TEMP ("stickman_update_" + [Guid]::NewGuid().ToString("N"))
  $ZipFile = Join-Path $TmpBase "update.zip"
  $ExtractDir = Join-Path $TmpBase "extracted"

  try {
    New-Item -ItemType Directory -Force -Path $TmpBase | Out-Null
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    Invoke-WebRequest -Uri $ZipUrl -OutFile $ZipFile -UseBasicParsing
    Expand-Archive -Path $ZipFile -DestinationPath $ExtractDir -Force

    $Inner = Get-ChildItem -Path $ExtractDir -Directory | Select-Object -First 1
    if (-not $Inner) {
      throw "Goi cap nhat khong hop le."
    }

    $SyncItems = @("dist", "version.json", "launcher", "START_WINDOWS.bat", "UPDATE_WINDOWS.bat", "START_MAC_LINUX.sh", "README.md")
    foreach ($item in $SyncItems) {
      $src = Join-Path $Inner.FullName $item
      $dst = Join-Path $RootDir $item
      if (Test-Path $src) {
        if (Test-Path $src -PathType Container) {
          Copy-Item -Path $src -Destination $RootDir -Recurse -Force
        } else {
          Copy-Item -Path $src -Destination $dst -Force
        }
      }
    }

    Remove-Item -Path $TmpBase -Recurse -Force -ErrorAction SilentlyContinue
    return @{ ok = $true; method = "zip"; message = "Da tai va cai dat ban cap nhat moi nhat tu GitHub!" }
  } catch {
    Remove-Item -Path $TmpBase -Recurse -Force -ErrorAction SilentlyContinue
    return @{ ok = $false; method = "zip"; message = "Loi cap nhat: $($_.Exception.Message)" }
  }
}

# Find free port starting at $Port
$Listener = $null
for ($p = $Port; $p -lt ($Port + 20); $p++) {
  try {
    $l = New-Object System.Net.HttpListener
    $l.Prefixes.Add("http://127.0.0.1:$p/")
    $l.Start()
    $Listener = $l
    $Port = $p
    break
  } catch {
    continue
  }
}

if (-not $Listener) {
  Write-Host "[ERROR] Khong the mo cong local server." -ForegroundColor Red
  exit 1
}

$Url = "http://127.0.0.1:$Port/"
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "  Stickman Story Studio — Portable Server (Windows)  " -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "  Dang chay tai: $Url" -ForegroundColor Green
Write-Host "  Giu cua so nay mo khi dang su dung tool." -ForegroundColor Gray
Write-Host "  Nhan Ctrl+C de dung." -ForegroundColor Gray
Write-Host ""

Start-Process $Url

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $Req = $Context.Request
    $Res = $Context.Response

    try {
      $Path = $Req.Url.AbsolutePath

      if ($Path -eq "/api/health") {
        $body = '{"ok":true,"autoUpdateSupported":true,"runtime":"powershell"}'
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($body)
        $Res.ContentType = "application/json; charset=utf-8"
        $Res.Headers.Add("Cache-Control", "no-store")
        $Res.ContentLength64 = $bytes.Length
        $Res.OutputStream.Write($bytes, 0, $bytes.Length)
        $Res.Close()
        continue
      }

      if ($Path -eq "/api/auto-update" -and $Req.HttpMethod -eq "POST") {
        Write-Host "[Auto-Update] Dang tai ban moi tu GitHub..." -ForegroundColor Yellow
        $result = Invoke-GitHubAutoUpdate
        $json = $result | ConvertTo-Json -Compress
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
        $Res.StatusCode = if ($result.ok) { 200 } else { 500 }
        $Res.ContentType = "application/json; charset=utf-8"
        $Res.Headers.Add("Cache-Control", "no-store")
        $Res.ContentLength64 = $bytes.Length
        $Res.OutputStream.Write($bytes, 0, $bytes.Length)
        $Res.Close()
        continue
      }

      $RelPath = $Path.TrimStart("/")
      if ([string]::IsNullOrWhiteSpace($RelPath)) { $RelPath = "index.html" }
      $FullPath = Join-Path $DistDir ($RelPath -replace "/", "\")
      if (-not (Test-Path $FullPath -PathType Leaf)) {
        $FullPath = Join-Path $DistDir "index.html"
      }

      $Ext = [System.IO.Path]::GetExtension($FullPath).ToLower()
      $Res.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
      $Res.Headers.Add("Cache-Control", "no-cache")
      $FileBytes = [System.IO.File]::ReadAllBytes($FullPath)
      $Res.ContentLength64 = $FileBytes.Length
      $Res.OutputStream.Write($FileBytes, 0, $FileBytes.Length)
      $Res.Close()
    } catch {
      try {
        $Res.StatusCode = 500
        $Res.Close()
      } catch {}
    }
  }
} finally {
  $Listener.Stop()
  $Listener.Close()
}
