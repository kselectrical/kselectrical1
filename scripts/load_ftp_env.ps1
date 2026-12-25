# Loads FTP credentials from environment variables or untracked root .env.deploy / .env
function Get-FtpCredentials {
    param(
        [string]$RepoRoot = (Split-Path -Parent $PSScriptRoot)
    )

    $envCandidates = @(
        (Join-Path $RepoRoot ".env.deploy"),
        (Join-Path $RepoRoot ".env")
    )

    foreach ($file in $envCandidates) {
        if (Test-Path $file) {
            Get-Content $file | ForEach-Object {
                $line = $_.Trim()
                if (-not $line -or $line.StartsWith("#")) { return }
                $idx = $line.IndexOf("=")
                if ($idx -lt 1) { return }
                $k = $line.Substring(0, $idx).Trim()
                $v = $line.Substring($idx + 1).Trim().Trim('"').Trim("'")
                if (-not [Environment]::GetEnvironmentVariable($k)) {
                    [Environment]::SetEnvironmentVariable($k, $v, "Process")
                }
            }
        }
    }

    $ftpHost = [Environment]::GetEnvironmentVariable("FTP_HOST")
    $ftpUser = [Environment]::GetEnvironmentVariable("FTP_USER")
    $ftpPass = [Environment]::GetEnvironmentVariable("FTP_PASS")

    if (-not $ftpHost -or -not $ftpUser -or -not $ftpPass) {
        Write-Error "Missing FTP credentials. Set FTP_HOST, FTP_USER, FTP_PASS or create untracked .env.deploy (see .env.deploy.example)."
        exit 1
    }

    return @{
        Host = $ftpHost
        User = $ftpUser
        Pass = $ftpPass
    }
}
