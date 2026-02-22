# Test de connexion via API Gateway
Write-Host "Test de connexion via API Gateway (port 8080)..." -ForegroundColor Cyan

$loginBody = @{
    email = "admin@willbank.com"
    password = "Admin@123"
} | ConvertTo-Json

try {
    Write-Host "Envoi de la requête de connexion..." -ForegroundColor Yellow
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" `
        -Method Post `
        -Headers @{
            "Content-Type" = "application/json"
        } `
        -Body $loginBody
    
    Write-Host "✅ Connexion réussie via API Gateway!" -ForegroundColor Green
    Write-Host "Token: $($response.accessToken.substring(0, 50))..." -ForegroundColor White
    Write-Host "Email: $($response.email)" -ForegroundColor White
    Write-Host "Role: $($response.role)" -ForegroundColor White
    
} catch {
    Write-Host "❌ Erreur lors de la connexion:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    if ($_.ErrorDetails.Message) {
        Write-Host "Détails: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Test de connexion directe au client-service (port 8081)..." -ForegroundColor Cyan

try {
    Write-Host "Envoi de la requête de connexion..." -ForegroundColor Yellow
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/auth/login" `
        -Method Post `
        -Headers @{
            "Content-Type" = "application/json"
        } `
        -Body $loginBody
    
    Write-Host "✅ Connexion réussie directement au client-service!" -ForegroundColor Green
    Write-Host "Token: $($response.accessToken.substring(0, 50))..." -ForegroundColor White
    Write-Host "Email: $($response.email)" -ForegroundColor White
    Write-Host "Role: $($response.role)" -ForegroundColor White
    
} catch {
    Write-Host "❌ Erreur lors de la connexion:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    if ($_.ErrorDetails.Message) {
        Write-Host "Détails: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
}
