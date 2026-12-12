# Nối Claude Desktop với n8n trên máy (localhost) qua MCP.
# Khóa n8n Mastery · Buổi 5 · MCI
#
# Cách chạy (PowerShell, trong thư mục chứa file này):
#   powershell -ExecutionPolicy Bypass -File .\ket_noi_claude_n8n.ps1
# Script sẽ hỏi: cổng n8n (mặc định 5678) và Access token (lấy ở n8n: Settings > Instance level MCP > Connect > API key).
# Chỉ xem trước, không ghi file:   ... -ChiXem
#
# Script làm 4 việc: tìm npx.cmd trên máy · tìm file cấu hình của Claude Desktop ·
# sao lưu file cũ · thêm (hoặc thay) mục "n8n-local", giữ nguyên các mục khác.

param(
  [int]$Cong = 0,
  [string]$Token = "",
  [switch]$ChiXem
)

$ErrorActionPreference = "Stop"
function Say($t, $c = "Gray") { Write-Host $t -ForegroundColor $c }

# 1. Tìm npx.cmd (ưu tiên đường dẫn cố định, không dùng đường dẫn tạm của fnm)
$npx = $null
$fnmRoot = if ($env:FNM_DIR) { $env:FNM_DIR } else { Join-Path $env:APPDATA "fnm" }
$fnm = Get-Command fnm -ErrorAction SilentlyContinue
if ($fnm) {
  try {
    $ver = (& fnm current 2>$null | Select-Object -First 1).Trim()
    if ($ver -and $ver -ne "none" -and $ver -ne "system") {
      $p = Join-Path $fnmRoot "node-versions\$ver\installation\npx.cmd"
      if (Test-Path $p) { $npx = $p }
    }
  } catch {}
}
if (-not $npx -and (Test-Path (Join-Path $fnmRoot "node-versions"))) {
  $cand = Get-ChildItem (Join-Path $fnmRoot "node-versions") -Directory |
    Sort-Object Name -Descending |
    ForEach-Object { Join-Path $_.FullName "installation\npx.cmd" } |
    Where-Object { Test-Path $_ } | Select-Object -First 1
  if ($cand) { $npx = $cand }
}
if (-not $npx) {
  foreach ($p in @("$env:ProgramFiles\nodejs\npx.cmd", "${env:ProgramFiles(x86)}\nodejs\npx.cmd")) {
    if (Test-Path $p) { $npx = $p; break }
  }
}
if (-not $npx) {
  $g = Get-Command npx.cmd -ErrorAction SilentlyContinue
  if ($g) { $npx = $g.Source }
}
if (-not $npx) {
  Say "Không tìm thấy npx.cmd. Máy cần có Node.js (cài như Buổi 1). Báo giảng viên." Red
  exit 1
}
$nodeDir = Split-Path $npx -Parent
Say "Đã tìm thấy npx: $npx" Green
$v = & $npx --version
Say "npx phiên bản $v" Green

# 2. Cổng và token
if ($Cong -le 0) {
  $c = Read-Host "Cổng n8n (Enter = 5678)"
  $Cong = if ($c) { [int]$c } else { 5678 }
}
if (-not $Token) {
  $Token = Read-Host "Dán Access token của n8n rồi Enter"
}
$Token = $Token.Trim()
if ($Token.StartsWith("Bearer ")) { $Token = $Token.Substring(7).Trim() }
if ($Token.Length -lt 20) { Say "Token có vẻ quá ngắn. Kiểm lại." Red; exit 1 }
$url = "http://localhost:$Cong/mcp-server/http"

# 3. Tìm file cấu hình của Claude Desktop (bản tải từ web, và bản Microsoft Store)
$dirs = @(Join-Path $env:APPDATA "Claude")
$store = Get-ChildItem (Join-Path $env:LOCALAPPDATA "Packages") -Directory -Filter "Claude_*" -ErrorAction SilentlyContinue
foreach ($s in $store) { $dirs += Join-Path $s.FullName "LocalCache\Roaming\Claude" }
$dirs = $dirs | Where-Object { Test-Path $_ }
if (-not $dirs) {
  $dirs = @(Join-Path $env:APPDATA "Claude")
  Say "Chưa thấy thư mục cấu hình của Claude Desktop. Sẽ tạo $($dirs[0]). Đã cài và mở Claude Desktop ít nhất một lần chưa?" Yellow
}

# 4. Mục cấu hình n8n-local
$entry = [ordered]@{
  command = $npx
  args    = @("-y", "mcp-remote", $url, "--header", 'Authorization:${AUTH_HEADER}')
  env     = [ordered]@{
    AUTH_HEADER = "Bearer $Token"
    PATH        = "$nodeDir;$env:SystemRoot\System32"
  }
}

foreach ($d in $dirs) {
  $file = Join-Path $d "claude_desktop_config.json"
  $cfg = $null
  if (Test-Path $file) {
    $raw = [IO.File]::ReadAllText($file)
    if ($raw.Trim()) {
      try { $cfg = $raw | ConvertFrom-Json }
      catch { Say "File $file đang hỏng (không phải JSON hợp lệ). Sửa tay hoặc xóa rồi chạy lại." Red; exit 1 }
    }
  }
  if (-not $cfg) { $cfg = New-Object PSObject }
  if (-not ($cfg.PSObject.Properties.Name -contains "mcpServers")) {
    $cfg | Add-Member -NotePropertyName mcpServers -NotePropertyValue (New-Object PSObject)
  }
  if ($cfg.mcpServers.PSObject.Properties.Name -contains "n8n-local") {
    $cfg.mcpServers.PSObject.Properties.Remove("n8n-local")
  }
  $cfg.mcpServers | Add-Member -NotePropertyName "n8n-local" -NotePropertyValue ([pscustomobject]$entry)
  $json = $cfg | ConvertTo-Json -Depth 20

  if ($ChiXem) {
    Say "`n--- Sẽ ghi vào $file (token đã che) ---" Cyan
    Write-Host ($json -replace [regex]::Escape($Token), "<TOKEN>")
    continue
  }
  if (-not (Test-Path $d)) { New-Item -ItemType Directory -Path $d | Out-Null }
  if (Test-Path $file) {
    $bak = "$file.bak_" + (Get-Date -Format "yyyyMMdd_HHmmss")
    Copy-Item $file $bak
    Say "Đã sao lưu file cũ: $bak" Gray
  }
  [IO.File]::WriteAllText($file, $json, (New-Object Text.UTF8Encoding($false)))
  Say "Đã ghi: $file" Green
}

if (-not $ChiXem) {
  Say "`nXong. Việc còn lại:" Cyan
  Say "1. Chuột phải biểu tượng Claude dưới khay hệ thống > Quit (thoát hẳn), rồi mở lại Claude Desktop."
  Say "2. n8n phải đang chạy ở http://localhost:$Cong ."
  Say "3. Trong n8n: Settings > Instance level MCP > Connected clients phải lên 1 sau khi Claude mở lại."
  Say "Không gửi file cấu hình cho ai: trong đó có token." Yellow
}
