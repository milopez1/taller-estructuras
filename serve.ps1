$root = 'C:\ProyectosSura\taller-estructuras'
$port = 3000
$logFile = Join-Path $root 'serve.log'

function Write-Log {
    param([string]$msg)
    $ts = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
    $line = "[$ts] $msg"
    try {
        Add-Content -Path $logFile -Value $line -ErrorAction SilentlyContinue
    } catch {
        # ignore logging errors
    }
    Write-Output $line
}

Write-Log "Starting server root=$root port=$port"

$listener = New-Object System.Net.HttpListener
try {
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Start()
    Write-Log "HttpListener started on http://localhost:$port/"
} catch {
    Write-Log "Failed to start HttpListener: $($_.Exception.Message)"
    exit 1
}

while ($true) {
    try {
        $context = $listener.GetContext()
    } catch {
        Write-Log "GetContext error: $($_.Exception.Message)"
        Start-Sleep -Seconds 1
        continue
    }

    try {
        $req = $context.Request
        $path = $req.Url.LocalPath.TrimStart('/')
        if ($path -eq '') { $path = 'index.html' }
        $file = Join-Path $root $path

        if (-not (Test-Path $file)) {
            Write-Log "404: $path"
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
        Write-Log "200: $path"
    } catch {
        Write-Log "Request handling error: $($_.Exception.Message)"
        try { $context.Response.StatusCode = 500; $context.Response.Close() } catch {}
    }
}
