. (Join-Path $PSScriptRoot "load_ftp_env.ps1")
$repoRoot = Split-Path -Parent $PSScriptRoot
$ftp = Get-FtpCredentials -RepoRoot $repoRoot
$ftpHost = $ftp.Host
$ftpUser = $ftp.User
$ftpPass = $ftp.Pass

$webClient = New-Object System.Net.WebClient
$webClient.Credentials = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)

$testHtmlPath = Join-Path $repoRoot "backend\test.html"
$testPhpPath = Join-Path $repoRoot "backend\test.php"

Set-Content -Path $testHtmlPath -Value "HTML WORKED"
Set-Content -Path $testPhpPath -Value "<?php echo 'PHP WORKED'; ?>"

try {
    $uriHtml = New-Object System.Uri("ftp://$ftpHost/kselectrical.in/htdocs/backend/test.html")
    $webClient.UploadFile($uriHtml, "STOR", $testHtmlPath)
    Write-Host "Uploaded test.html successfully"
} catch {
    Write-Error "Failed to upload test.html: $_"
}

try {
    $uriPhp = New-Object System.Uri("ftp://$ftpHost/kselectrical.in/htdocs/backend/test.php")
    $webClient.UploadFile($uriPhp, "STOR", $testPhpPath)
    Write-Host "Uploaded test.php successfully"
} catch {
    Write-Error "Failed to upload test.php: $_"
}
