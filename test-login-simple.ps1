# Test de connexion simple
Write-Host "=== Test de connexion WillBank ===" -ForegroundColor Cyan
Write-Host ""

# Test 1: Vérifier que les services sont en cours d'exécution
Write-Host "1. Vérification des services..." -ForegroundColor Yellow
$gateway = Test-NetConnection -ComputerName localhost -Port 8080 -WarningAction SilentlyContinue
$clientService = Test-NetConnection -ComputerName localhost -Port 8081 -WarningAction SilentlyContinue

if ($gateway.TcpTestSucceeded) {
    Write-Host "   ✅ API Gateway (8080) est actif" -ForegroundColor Green
} else {
    Write-Host "   ❌ API Gateway (8080) n'est pas accessible" -ForegroundColor Red
}

if ($clientService.TcpTestSucceeded) {
    Write-Host "   ✅ Client Service (8081) est actif" -ForegroundColor Green
} else {
    Write-Host "   ❌ Client Service (8081) n'est pas accessible" -ForegroundColor Red
}

Write-Host ""

# Test 2: Test de connexion directe au client-service
Write-Host "2. Test connexion directe au client-service (port 8081)..." -ForegroundColor Yellow

$body = @{
    email = "admin@willbank.com"
    password = "Admin@123"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8081/api/auth/login" `
        -Method Post `
        -ContentType "application/json" `
        -Body $body `
        -ErrorAction Stop
    
    Write-Host "   ✅ Connexion réussie!" -ForegroundColor Green
    Write-Host "   Email: $($response.email)" -ForegroundColor White
    Write-Host "   Role: $($response.role)" -ForegroundColor White
    Write-Host "   Token: $($response.accessToken.substring(0, 30))..." -ForegroundColor White
    
    $token = $response.accessToken
    
} catch {
    Write-Host "   ❌ Erreur: $($_.Exception.Response.StatusCode.value__) - $($_.Exception.Response.StatusDescription)" -ForegroundColor Red
    
    if ($_.Exception.Response.StatusCode.value__ -eq 401) {
        Write-Host "   Info: Les identifiants sont incorrects ou l'utilisateur n'existe pas" -ForegroundColor Yellow
    }
    
    try {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "   Détails: $responseBody" -ForegroundColor Gray
    } catch {}
}

Write-Host ""

# Test 3: Test via API Gateway
Write-Host "3. Test connexion via API Gateway (port 8080)..." -ForegroundColor Yellow

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" `
        -Method Post `
        -ContentType "application/json" `
        -Body $body `
        -TimeoutSec 10 `
        -ErrorAction Stop
    
    Write-Host "   ✅ Connexion réussie via Gateway!" -ForegroundColor Green
    Write-Host "   Email: $($response.email)" -ForegroundColor White
    Write-Host "   Role: $($response.role)" -ForegroundColor White
    
} catch {
    Write-Host "   ❌ Erreur: $($_.Exception.Message)" -ForegroundColor Red
    
    if ($_.Exception.Message -like "*connection*closed*") {
        Write-Host "   Info: La connexion a ete fermee par le serveur" -ForegroundColor Yellow
        Write-Host "   Info: Cela peut etre du a un probleme de configuration du Gateway" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "=== Fin des tests ===" -ForegroundColor Cyan
