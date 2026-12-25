# LEGACY SCRIPT: Live React frontend deploys to Firebase Hosting (`firebase deploy --only hosting`), NOT FTP.
$repoRoot = Split-Path -Parent $PSScriptRoot
. (Join-Path $repoRoot "scripts\load_ftp_env.ps1")
$ftp = Get-FtpCredentials -RepoRoot $repoRoot
$ftpHost = $ftp.Host
$ftpUser = $ftp.User
$ftpPass = $ftp.Pass
$localDir = Join-Path $PSScriptRoot "dist"
$cacheFile = Join-Path $PSScriptRoot ".last_uploaded.json"

# Load cache
$cache = @{}
if (Test-Path $cacheFile) {
    try {
        $jsonObj = Get-Content $cacheFile -Raw | ConvertFrom-Json
        foreach ($prop in $jsonObj.PSObject.Properties) {
            $cache[$prop.Name] = $prop.Value
        }
        Write-Host "Loaded upload cache with $($cache.Count) files."
    } catch {
        Write-Host "Could not load cache, starting fresh."
    }
}

$webClient = New-Object System.Net.WebClient
$webClient.Credentials = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)

function Upload-DirectoryToFTP($localPath, $remotePath) {
    $items = Get-ChildItem $localPath -Force
    foreach ($item in $items) {
        $localFile = $item.FullName
        $remoteFile = "ftp://$ftpHost/$remotePath/$($item.Name)"

        $relativePath = $localFile.Substring($localDir.Length + 1).Replace("\", "/")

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
            $fileSignature = (Get-FileHash -Algorithm MD5 $localFile).Hash

            if ($cache.ContainsKey($relativePath) -and $cache[$relativePath] -eq $fileSignature) {
                Write-Host "Skipping $relativePath (unchanged)"
                continue
            }

            Write-Host "Uploading $localFile to $remoteFile..."
            
            $success = $false
            $retryCount = 0
            while (-not $success -and $retryCount -lt 3) {
                try {
                    $uri = New-Object System.Uri($remoteFile)
                    $webClient.UploadFile($uri, "STOR", $localFile)
                    Write-Host "Uploaded $($item.Name) successfully!"
                    $success = $true
                    
                    $cache[$relativePath] = $fileSignature
                    $cache | ConvertTo-Json -Depth 100 | Out-File $cacheFile -Encoding utf8
                } catch {
                    $retryCount++
                    $err = $_.Exception.Message
                    Write-Host "Attempt $retryCount failed for $($item.Name) - $err"
                    if ($retryCount -lt 3) {
                        Start-Sleep -Seconds 2
                    } else {
                        Write-Error "Failed to upload $($item.Name) after 3 attempts."
                    }
                }
            }
        }
    }
}

Upload-DirectoryToFTP $localDir "kselectrical.in/htdocs"
