# Kleiner Webserver nur fuer diesen Computer (localhost). Zeigt den Ordner "website" im Browser. Fenster schliessen = beenden.
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot 'website'))
$typ = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css'; '.js'='text/javascript'; '.mjs'='text/javascript'; '.json'='application/json'; '.wasm'='application/wasm'
  '.png'='image/png'; '.jpg'='image/jpeg'; '.svg'='image/svg+xml'; '.webp'='image/webp'; '.mp4'='video/mp4'; '.mp3'='audio/mpeg'; '.m4a'='audio/mp4'; '.wav'='audio/wav'; '.ogg'='audio/ogg' }
$l = $null
foreach ($port in 8750..8769) {
  $l = New-Object Net.HttpListener
  $l.Prefixes.Add("http://localhost:$port/")
  try { $l.Start(); break } catch { $l = $null }
}
if (-not $l) { Write-Host 'Konnte nicht starten (kein freier Anschluss).'; Start-Sleep 10; exit 1 }
Write-Host ''
Write-Host "  Smel Portfolio laeuft: http://localhost:$port/"
Write-Host '  Dieses Fenster offen lassen. Zum Beenden einfach schliessen.'
if (-not $env:PORTFOLIO_OHNE_BROWSER) { Start-Process "http://localhost:$port/" }
# Feedback-Chat der Website: haengt die Nachricht an Feedback\feedback.txt an (liegt neben "website", ist also nicht abrufbar)
function Save-Feedback($q) {
  if ($q.Headers['Origin'] -ne "http://localhost:$port") { return 403 }
  if ($q.ContentLength64 -lt 1 -or $q.ContentLength64 -gt 20000) { return 413 }
  $leser = New-Object IO.StreamReader($q.InputStream, [Text.Encoding]::UTF8)
  $d = $leser.ReadToEnd() | ConvertFrom-Json
  $text = "$($d.message)".Trim()
  if (-not $text) { return 400 }
  $von = ("$($d.name)" -replace '\s+', ' ').Trim()
  if (-not $von) { $von = 'ohne Namen' }
  $projekt = "$($d.project)" -replace '\s+', ' '
  $ordner = Join-Path $PSScriptRoot 'Feedback'
  [void][IO.Directory]::CreateDirectory($ordner)
  $eintrag = "$(Get-Date -Format 'dd.MM.yyyy HH:mm')  |  $projekt  |  $von`r`n    " + ($text -replace '\r?\n', "`r`n    ") + "`r`n`r`n"
  [IO.File]::AppendAllText((Join-Path $ordner 'feedback.txt'), $eintrag, (New-Object Text.UTF8Encoding($true)))
  return 204
}
while ($l.IsListening) {
  $c = $l.GetContext(); $q = $c.Request; $r = $c.Response
  try {
    if ($q.HttpMethod -eq 'POST') {
      $r.StatusCode = 500
      if ($q.Url.AbsolutePath -eq '/feedback') { $r.StatusCode = Save-Feedback $q } else { $r.StatusCode = 404 }
      continue
    }
    $f = [IO.Path]::GetFullPath((Join-Path $root ([Uri]::UnescapeDataString($q.Url.AbsolutePath).TrimStart('/'))))
    if (-not $f.StartsWith($root)) { $f = $root + '\404.html' }
    if ([IO.Directory]::Exists($f)) { $f = Join-Path $f 'index.html' }
    if (-not [IO.File]::Exists($f)) { $r.StatusCode = 404; $f = Join-Path $root '404.html' }
    $t = $typ[[IO.Path]::GetExtension($f).ToLower()]
    $r.ContentType = $(if ($t) { $t } else { 'application/octet-stream' })
    $s = [IO.File]::OpenRead($f)
    try {
      $von = 0L; $bis = $s.Length - 1
      $r.AddHeader('Accept-Ranges', 'bytes')
      # Video/Audio fragt Stuecke an: hoechstens 2 MB je Antwort, damit ein Video nie die anderen Seiten blockiert
      if ($r.StatusCode -eq 200 -and $q.Headers['Range'] -match '^bytes=(\d+)-(\d*)$') {
        $von = [long]$Matches[1]
        if ($Matches[2]) { $bis = [Math]::Min($bis, [long]$Matches[2]) }
        $bis = [Math]::Min($bis, $von + 2MB - 1)
        if ($von -ge $s.Length) { $r.StatusCode = 416; continue }
        $r.StatusCode = 206
        $r.AddHeader('Content-Range', "bytes $von-$bis/$($s.Length)")
      }
      $n = $bis - $von + 1
      $r.ContentLength64 = $n
      if ($q.HttpMethod -ne 'HEAD') {
        [void]$s.Seek($von, 'Begin'); $buf = New-Object byte[] 262144
        while ($n -gt 0) { $k = $s.Read($buf, 0, [int][Math]::Min($buf.Length, $n)); if ($k -le 0) { break }; $r.OutputStream.Write($buf, 0, $k); $n -= $k }
      }
    } finally { $s.Close() }
  } catch { } finally { try { $r.Close() } catch { } }
}
