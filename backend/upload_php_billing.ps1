$repoRoot = Split-Path -Parent $PSScriptRoot
. (Join-Path $repoRoot "scripts\load_ftp_env.ps1")
$ftp = Get-FtpCredentials -RepoRoot $repoRoot
$ftpHost = $ftp.Host
$ftpUser = $ftp.User
$ftpPass = $ftp.Pass
$localDir = $PSScriptRoot

# Function to recursively upload files to FTP, skipping certain folders
function Upload-DirectoryToFTP($localPath, $remotePath) {
    $webClient = New-Object System.Net.WebClient
    $webClient.Credentials = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)

    $items = Get-ChildItem $localPath
    foreach ($item in $items) {
        if ($item.Name -eq ".git" -or $item.Name -eq "_old_backup" -or $item.Name -like "*.zip" -or $item.Name -eq "upload_php_billing.ps1" -or $item.Name -like ".env*" -or $item.Name -eq "db_config.example.php") {
            continue
        }
        
        $localFile = $item.FullName
        $remoteFile = "ftp://$ftpHost/$remotePath/$($item.Name)"

        if ($item.PSIsContainer) {
            $createDirUrl = "ftp://$ftpHost/$remotePath/$($item.Name)"
            $request = [System.Net.FtpWebRequest]::Create($createDirUrl)
            $request.Method = [System.Net.WebRequestMethods+Ftp]::MakeDirectory
            $request.Credentials = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)
            try {
                $response = $request.GetResponse()
                Write-Host "Directory $remotePath/$($item.Name) created."
                $response.Close()
            } catch {
                # Already exists or error
            }
            Upload-DirectoryToFTP $localFile "$remotePath/$($item.Name)"
        } else {
            Write-Host "Uploading $localFile to $remoteFile..."
            try {
                $uri = New-Object System.Uri($remoteFile)
                $webClient.UploadFile($uri, "STOR", $localFile)
                Write-Host "Uploaded $($item.Name) successfully!"
            } catch {
                $err = $_
                Write-Error "Failed to upload $($item.Name) - $err"
            }
        }
    }
}

Upload-DirectoryToFTP $localDir "billing.kselectrical.in/htdocs"
