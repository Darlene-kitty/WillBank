# Test avec les bons identifiants
Write-Host "=== Test de connexion avec les bons identifiants ===" -ForegroundColor Cyan
Write-Host ""

$credentials = @(
    @{email="admin@willbank.com"; password="Admin123!"; label="Admin"},
    @{email="client@willbank.com"; password="Client123!"; label="Client"},
    @{email="agent@willbank.com"; password="Agent123!"; label="Agent"}
)

foreach ($cred in $credentials) {
    Write-Host "Test: $($cred.label) ($($cred.email))" -ForegroundColor Yellow
    
    $body = @{
        email = $cred.email
        password = $cred.password
    } | ConvertTo-Json
    
    # Test direct au client-service
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:8081/api/auth/login" `
            -Method Post `
            -ContentType "application/json" `
            -Body $body `
            -ErrorAction Stop
        
        Write-Host "  Direct (8081): OK - Role: $($response.role)" -ForegroundColor Green
        
    } catch {
        Write-Host "  Direct (8081): ERREUR - $($_.Exception.Response.StatusCode.value__)" -ForegroundColor Red
    }
    
    # Test via API Gateway
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" `
            -Method Post `
            -ContentType "application/json" `
            -Body $body `
            -TimeoutSec 5 `
            -ErrorAction Stop
        
        Write-Host "  Gateway (8080): OK - Role: $($response.role)" -ForegroundColor Green
        
    } catch {
        Write-Host "  Gateway (8080): ERREUR - $($_.Exception.Message.Substring(0, 50))..." -ForegroundColor Red
    }
    
    Write-Host ""
}

Write-Host "=== Fin des tests ===" -ForegroundColor Cyan
