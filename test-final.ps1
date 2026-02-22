# Test final de connexion
Write-Host "Test de connexion via API Gateway..." -ForegroundColor Cyan

$body = @{
    email = "admin@willbank.com"
    password = "Admin123!"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" -Method Post -ContentType "application/json" -Body $body
    Write-Host "SUCCESS: Connexion reussie via API Gateway!" -ForegroundColor Green
    Write-Host "Email: $($response.client.email)" -ForegroundColor White
    Write-Host "Role: $($response.client.role)" -ForegroundColor White
    Write-Host "Token: $($response.accessToken.substring(0, 30))..." -ForegroundColor White
} catch {
    Write-Host "ERREUR: $($_.Exception.Message)" -ForegroundColor Red
}