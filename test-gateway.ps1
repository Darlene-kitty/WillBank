Write-Host "`n=== TEST API GATEWAY ===" -ForegroundColor Cyan

Write-Host "`n1. Test Health Check:" -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri http://localhost:8080/actuator/health -TimeoutSec 3
    Write-Host "  Status: $($health.status)" -ForegroundColor $(if($health.status -eq "UP") {"Green"} else {"Red"})
} catch {
    Write-Host "  ❌ Gateway inaccessible" -ForegroundColor Red
}

Write-Host "`n2. Test Auth via Gateway:" -ForegroundColor Yellow
try {
    $body = @{email='admin@willbank.com'; password='Admin123!'} | ConvertTo-Json
    $result = Invoke-RestMethod -Uri http://localhost:8080/api/auth/login -Method POST -Body $body -ContentType 'application/json' -TimeoutSec 5
    Write-Host "  ✅ Login via Gateway: SUCCESS" -ForegroundColor Green
    Write-Host "     Email: $($result.client.email)" -ForegroundColor Gray
} catch {
    Write-Host "  ❌ Login via Gateway: FAILED" -ForegroundColor Red
    Write-Host "     Error: $($_.Exception.Message)" -ForegroundColor Gray
}

Write-Host "`n3. Test Auth Direct (sans Gateway):" -ForegroundColor Yellow
try {
    $body = @{email='admin@willbank.com'; password='Admin123!'} | ConvertTo-Json
    $result = Invoke-RestMethod -Uri http://localhost:8081/api/auth/login -Method POST -Body $body -ContentType 'application/json' -TimeoutSec 5
    Write-Host "  ✅ Login Direct: SUCCESS" -ForegroundColor Green
    Write-Host "     Email: $($result.client.email)" -ForegroundColor Gray
} catch {
    Write-Host "  ❌ Login Direct: FAILED" -ForegroundColor Red
}

Write-Host ""
