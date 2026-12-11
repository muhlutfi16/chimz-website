# CHIMZ Collective — deploy to Netlify
#
# Jalankan ini setiap kali selesai mengedit index.html, styles.css, atau
# script.js. Website langsung update ke chimzcollective.cloud dalam
# beberapa detik, tanpa perlu buka Netlify atau chat ke Claude.
#
# Cara pakai:
#   1. Edit file yang mau diubah (biasanya cukup script.js, lihat bagian
#      CHIMZ = { ... } di paling atas — harga tiket, tanggal, kontak, dll.)
#   2. Buka PowerShell di folder ini, jalankan:  .\deploy.ps1
#   3. Tunggu sampai muncul "Deploy complete"

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$siteId = "53e7e325-2b5e-42d3-a0e0-fc5029142038"
$tokenFile = Join-Path $root ".netlify-token"

if (-not (Test-Path $tokenFile)) {
    Write-Host "Token tidak ditemukan: $tokenFile" -ForegroundColor Red
    Write-Host "Buat file .netlify-token berisi Personal Access Token dari Netlify (User settings > Applications)." -ForegroundColor Yellow
    exit 1
}
$env:NETLIFY_AUTH_TOKEN = (Get-Content $tokenFile -Raw).Trim()

# Susun folder publish bersih (tanpa .git, file asset mentah, dll.)
$publish = Join-Path $env:TEMP "chimz-publish"
if (Test-Path $publish) { Remove-Item -Recurse -Force $publish }
New-Item -ItemType Directory -Path $publish | Out-Null

Copy-Item (Join-Path $root "index.html") $publish
Copy-Item (Join-Path $root "afterglow.html") $publish
Copy-Item (Join-Path $root "styles.css") $publish
Copy-Item (Join-Path $root "script.js") $publish
Copy-Item (Join-Path $root "assets") $publish -Recurse

Write-Host "Deploying ke Netlify..." -ForegroundColor Cyan
# netlify-cli prints progress on stderr; with "Stop" Windows PowerShell 5.1
# would treat that as a failure when output is redirected, so relax it here
# and judge success by the exit code instead.
$ErrorActionPreference = "Continue"
npx --yes netlify-cli deploy --prod --site=$siteId --dir="$publish"
$exitCode = $LASTEXITCODE

Remove-Item -Recurse -Force $publish
if ($exitCode -ne 0) {
    Write-Host "Deploy GAGAL (exit code $exitCode). Website belum berubah." -ForegroundColor Red
    exit $exitCode
}
Write-Host "Selesai! Cek https://chimzcollective.cloud" -ForegroundColor Green
