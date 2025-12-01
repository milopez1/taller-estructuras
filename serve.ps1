$root = 'C:\ProyectosSura\taller-estructuras'
$port = 3000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://*:$port/")
$listener.Start()
Write-Output "Serving $root on http://localhost:$port/"
while ($true) {
    $context = $listener.GetContext()
    $req = $context.Request
    $path = $req.Url.LocalPath.TrimStart('/')
    if ($path -eq '') { $path = 'index.html' }
    $file = Join-Path $root $path
    if (-not (Test-Path $file)) {
        $context.Response.StatusCode = 404
        $buf = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $context.Response.OutputStream.Write($buf,0,$buf.Length)
        $context.Response.Close()
        continue
    }
    $bytes = [System.IO.File]::ReadAllBytes($file)
    $ext = [System.IO.Path]::GetExtension($file).ToLower()
    switch ($ext) {
        '.html' { $type='text/html' }
        '.js'   { $type='application/javascript' }
        '.css'  { $type='text/css' }
        '.json' { $type='application/json' }
        '.png'  { $type='image/png' }
        '.jpg'  { $type='image/jpeg' }
        '.jpeg' { $type='image/jpeg' }
        '.gif'  { $type='image/gif' }
        default { $type='application/octet-stream' }
    }
    $context.Response.ContentType = $type
    $context.Response.ContentLength64 = $bytes.Length
    $context.Response.OutputStream.Write($bytes,0,$bytes.Length)
    $context.Response.Close()
}
