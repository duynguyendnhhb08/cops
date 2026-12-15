$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $PSScriptRoot
$DistDir = Join-Path $RootDir "dist"
$CsFile  = Join-Path $PSScriptRoot "StickmanApp.cs"
$OutExe  = Join-Path $RootDir "StickmanStoryStudio.exe"
$TmpZip  = Join-Path $env:TEMP ("stickman_dist_" + [Guid]::NewGuid().ToString("N") + ".zip")

if (-not (Test-Path (Join-Path $DistDir "index.html"))) {
  throw "dist/index.html khong ton tai. Hay chay 'npm run build' truoc."
}

$Csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if (-not (Test-Path $Csc)) {
  $Csc = "C:\Windows\Microsoft.NET\Framework\v4.0.30319\csc.exe"
}
if (-not (Test-Path $Csc)) {
  throw "Khong tim thay trinh bien dich .NET Framework csc.exe."
}

# Compress dist/* into dist.zip using .NET ZipFile (preserve relative paths inside zip)
Add-Type -AssemblyName System.IO.Compression.FileSystem
if (Test-Path $TmpZip) { Remove-Item $TmpZip -Force }
[System.IO.Compression.ZipFile]::CreateFromDirectory($DistDir, $TmpZip, [System.IO.Compression.CompressionLevel]::Optimal, $false)

try {
  $RefDir = Split-Path -Parent $Csc
  & $Csc `
    /nologo `
    /target:winexe `
    /optimize+ `
    /out:"$OutExe" `
    /resource:"$TmpZip,dist.zip" `
    /reference:"System.dll" `
    /reference:"System.Drawing.dll" `
    /reference:"System.Windows.Forms.dll" `
    /reference:"System.IO.Compression.dll" `
    /reference:"System.IO.Compression.FileSystem.dll" `
    "$CsFile"

  if ($LASTEXITCODE -ne 0) {
    throw "Bien dich StickmanStoryStudio.exe that bai (exit code $LASTEXITCODE)."
  }

  $sizeKB = [Math]::Round((Get-Item $OutExe).Length / 1024, 1)
  Write-Host "[OK] Da tao file doc lap: $OutExe ($sizeKB KB)" -ForegroundColor Green
} finally {
  if ([System.IO.File]::Exists($TmpZip)) { [System.IO.File]::Delete($TmpZip) }
}
