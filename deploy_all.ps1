# Deploy script for KS Electrical (GitHub & Google Firebase Console)
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host " 🚀 1/2: Pushing Latest Code to GitHub..." -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Cyan

git add -A
git commit -m "Fix audit vulnerabilities, sync schemas, and add winter heating services"
git push origin main

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host " 🌐 2/2: Deploying to Google Firebase..." -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Cyan

firebase deploy --only hosting,firestore:rules

Write-Host ""
Write-Host "✅ Deployment Completed Successfully!" -ForegroundColor Green
Write-Host "Live Website: https://www.kselectrical.in" -ForegroundColor Cyan
Write-Host "Firebase Console: https://console.firebase.google.com/project/kselectrical-3db7e" -ForegroundColor Cyan
