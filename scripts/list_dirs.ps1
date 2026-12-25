. (Join-Path $PSScriptRoot "load_ftp_env.ps1")
$ftp = Get-FtpCredentials
$ftpHost = $ftp.Host
$ftpUser = $ftp.User
$ftpPass = $ftp.Pass

$request = [System.Net.FtpWebRequest]::Create("ftp://$ftpHost/kselectrical.in/htdocs")
$request.Method = [System.Net.WebRequestMethods+Ftp]::ListDirectoryDetails
$request.Credentials = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)
$request.UsePassive = $true

try {
    $response = $request.GetResponse()
    $reader = New-Object System.IO.StreamReader($response.GetResponseStream())
    $output = $reader.ReadToEnd()
    $reader.Close()
    $response.Close()
    
    $output -split "`n" | Where-Object { $_ -like "*<DIR>*" -or $_ -like "d*" } | ForEach-Object {
        Write-Host $_
    }
} catch {
    Write-Error "FTP Error: $_"
}
