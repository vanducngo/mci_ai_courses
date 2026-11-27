# Chạy 2 trang demo chatbot qua http://localhost (Dify không cho nhúng khi mở file trực tiếp file:///)
# Cách dùng: chuột phải file này → "Run with PowerShell". Dừng: đóng cửa sổ hoặc Ctrl+C.
param([switch]$KhongMo)
$port = 5500
$root = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Đang chạy tại http://localhost:$port/"
Write-Host "  Trợ lý Nam : http://localhost:$port/1_Nam_index.html"
Write-Host "  Mộc An Spa : http://localhost:$port/3_Khoa_index.html"
Write-Host "Đóng cửa sổ này để dừng."
if (-not $KhongMo) { Start-Process "http://localhost:$port/1_Nam_index.html"; Start-Process "http://localhost:$port/3_Khoa_index.html" }
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $name = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ($name -eq '') { $name = '1_Nam_index.html' }
    $path = Join-Path $root $name
    $res = $ctx.Response
    if ((Test-Path $path -PathType Leaf) -and ((Resolve-Path $path).Path.StartsWith($root))) {
      $bytes = [System.IO.File]::ReadAllBytes($path)
      $res.ContentType = if ($path -like '*.html') { 'text/html; charset=utf-8' } else { 'application/octet-stream' }
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
    }
    $res.Close()
  }
} finally {
  $listener.Stop()
}
