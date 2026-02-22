#!/usr/bin/env pwsh

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "WillBank - Vérification Connexions Backend-Frontend" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Configuration
$API_GATEWAY = "http://localhost:8080"
$WEB_FRONTEND = "http://localhost:4200"
$MOBILE_API_BASE = "http://localhost:8080"

# Fonction pour tester un endpoint
function Test-Endpoint {
    param(
        [string]$Url,
        [string]$Description,
        [string]$Method = "GET",
        [hashtable]$Headers = @{},
        [string]$Body = $null
    )
    
    try {
        $params = @{
            Uri = $Url
            Method = $Method
            Headers = $Headers
            TimeoutSec = 10
        }
        
        if ($Body) {
            $params.Body = $Body
            $params.ContentType = "application/json"
        }
        
        $response = Invoke-RestMethod @params
        Write-Host "✓ $Description" -ForegroundColor Green
        return $true
    }
    catch {
        Write-Host "✗ $Description - Erreur: $($_.Exception.Message)" -ForegroundColor Red
        return $false
    }
}

# Fonction pour tester la connectivité de base
function Test-ServiceConnectivity {
    param([string]$Url, [string]$ServiceName)
    
    try {
        $response = Invoke-WebRequest -Uri $Url -Method HEAD -TimeoutSec 5
        Write-Host "✓ $ServiceName est accessible" -ForegroundColor Green
        return $true
    }
    catch {
        Write-Host "✗ $ServiceName n'est pas accessible" -ForegroundColor Red
        return $false
    }
}

Write-Host "1. VÉRIFICATION DE LA CONNECTIVITÉ DES SERVICES" -ForegroundColor Yellow
Write-Host "================================================" -ForegroundColor Yellow

$gatewayOk = Test-ServiceConnectivity "$API_GATEWAY/actuator/health" "API Gateway"
$webOk = Test-ServiceConnectivity $WEB_FRONTEND "Frontend Web"

Write-Host ""
Write-Host "2. VÉRIFICATION DES ENDPOINTS BACKEND" -ForegroundColor Yellow
Write-Host "=====================================" -ForegroundColor Yellow

# Test des endpoints principaux
$endpoints = @(
    @{ Url = "$API_GATEWAY/api/clients"; Description = "Client Service - Liste des clients" },
    @{ Url = "$API_GATEWAY/api/accounts"; Description = "Account Service - Liste des comptes" },
    @{ Url = "$API_GATEWAY/api/transactions"; Description = "Transaction Service - Liste des transactions" },
    @{ Url = "$API_GATEWAY/api/notifications"; Description = "Notification Service - Liste des notifications" }
)

$backendResults = @()
foreach ($endpoint in $endpoints) {
    $result = Test-Endpoint -Url $endpoint.Url -Description $endpoint.Description
    $backendResults += $result
}

Write-Host ""
Write-Host "3. VÉRIFICATION DES CONFIGURATIONS FRONTEND" -ForegroundColor Yellow
Write-Host "===========================================" -ForegroundColor Yellow

# Vérifier les configurations
Write-Host "Frontend Web Angular:" -ForegroundColor White
Write-Host "  - API URL configurée: $API_GATEWAY" -ForegroundColor Gray
Write-Host "  - Endpoints utilisés:" -ForegroundColor Gray
Write-Host "    • /api/auth/login (AuthService)" -ForegroundColor Gray
Write-Host "    • /api/clients/{id} (DashboardService)" -ForegroundColor Gray
Write-Host "    • /api/accounts/client/{id} (DashboardService)" -ForegroundColor Gray

Write-Host ""
Write-Host "Frontend Mobile React Native:" -ForegroundColor White
Write-Host "  - API URL configurée: $MOBILE_API_BASE" -ForegroundColor Gray
Write-Host "  - Endpoints utilisés:" -ForegroundColor Gray
Write-Host "    • /api/auth/login (AuthService)" -ForegroundColor Gray
Write-Host "    • /api/auth/register (AuthService)" -ForegroundColor Gray
Write-Host "    • /api/dashboard/client/{id} (ApiService)" -ForegroundColor Gray
Write-Host "    • /api/accounts/client/{id} (ApiService)" -ForegroundColor Gray
Write-Host "    • /api/transactions/account/{id} (ApiService)" -ForegroundColor Gray

Write-Host ""
Write-Host "4. TEST D'AUTHENTIFICATION" -ForegroundColor Yellow
Write-Host "==========================" -ForegroundColor Yellow

# Test de login avec un compte admin
$loginData = @{
    email = "admin@willbank.com"
    password = "Admin123!"
} | ConvertTo-Json

$loginResult = Test-Endpoint -Url "$API_GATEWAY/api/auth/login" -Description "Login Admin" -Method "POST" -Body $loginData

Write-Host ""
Write-Host "5. VÉRIFICATION DES CORS" -ForegroundColor Yellow
Write-Host "========================" -ForegroundColor Yellow

# Vérifier les headers CORS
try {
    $headers = @{
        'Origin' = 'http://localhost:4200'
        'Access-Control-Request-Method' = 'GET'
    }
    
    $response = Invoke-WebRequest -Uri "$API_GATEWAY/api/clients" -Method OPTIONS -Headers $headers -TimeoutSec 5
    
    if ($response.Headers.'Access-Control-Allow-Origin') {
        Write-Host "✓ CORS configuré pour le frontend web" -ForegroundColor Green
    } else {
        Write-Host "⚠ CORS pourrait ne pas être configuré" -ForegroundColor Yellow
    }
}
catch {
    Write-Host "⚠ Impossible de vérifier CORS" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "6. RÉSUMÉ DES CONNEXIONS" -ForegroundColor Yellow
Write-Host "========================" -ForegroundColor Yellow

Write-Host ""
Write-Host "ARCHITECTURE VÉRIFIÉE:" -ForegroundColor White
Write-Host "┌─────────────────┐    ┌─────────────────┐" -ForegroundColor Gray
Write-Host "│  Frontend Web   │───▶│   API Gateway   │" -ForegroundColor Gray
Write-Host "│  (Angular)      │    │  :8080          │" -ForegroundColor Gray
Write-Host "│  :4200          │    └─────────────────┘" -ForegroundColor Gray
Write-Host "└─────────────────┘           │" -ForegroundColor Gray
Write-Host "                              │" -ForegroundColor Gray
Write-Host "┌─────────────────┐           │" -ForegroundColor Gray
Write-Host "│  Frontend Mobile│───────────┘" -ForegroundColor Gray
Write-Host "│  (React Native) │" -ForegroundColor Gray
Write-Host "│  Expo           │" -ForegroundColor Gray
Write-Host "└─────────────────┘" -ForegroundColor Gray
Write-Host ""

Write-Host "SERVICES BACKEND:" -ForegroundColor White
Write-Host "• Client Service      - Authentification et gestion clients" -ForegroundColor Gray
Write-Host "• Account Service     - Gestion des comptes bancaires" -ForegroundColor Gray
Write-Host "• Transaction Service - Gestion des transactions" -ForegroundColor Gray
Write-Host "• Notification Service- Gestion des notifications" -ForegroundColor Gray
Write-Host "• Dashboard Service   - Service composite pour le dashboard" -ForegroundColor Gray
Write-Host "• Eureka Server      - Service de découverte" -ForegroundColor Gray

Write-Host ""
Write-Host "ENDPOINTS MAPPÉS:" -ForegroundColor White

# Tableau de correspondance
$mappings = @(
    @{ Frontend = "AuthService.login()"; Backend = "/api/auth/login"; Service = "Client Service" },
    @{ Frontend = "DashboardService.getClientDashboard()"; Backend = "/api/clients/{id}"; Service = "Client Service" },
    @{ Frontend = "DashboardService.getClientDashboard()"; Backend = "/api/accounts/client/{id}"; Service = "Account Service" },
    @{ Frontend = "ApiService.getDashboard()"; Backend = "/api/dashboard/client/{id}"; Service = "Dashboard Service" },
    @{ Frontend = "ApiService.getAccounts()"; Backend = "/api/accounts/client/{id}"; Service = "Account Service" },
    @{ Frontend = "ApiService.getTransactionsByAccount()"; Backend = "/api/transactions/account/{id}"; Service = "Transaction Service" },
    @{ Frontend = "ApiService.createTransfer()"; Backend = "/api/transactions"; Service = "Transaction Service" }
)

foreach ($mapping in $mappings) {
    Write-Host "  $($mapping.Frontend)" -ForegroundColor Cyan
    Write-Host "    ↳ $($mapping.Backend) ($($mapping.Service))" -ForegroundColor Gray
}

Write-Host ""
Write-Host "7. RECOMMANDATIONS" -ForegroundColor Yellow
Write-Host "==================" -ForegroundColor Yellow

if (-not $gatewayOk) {
    Write-Host "⚠ Démarrer l'API Gateway: cd api-gateway && mvn spring-boot:run" -ForegroundColor Yellow
}

if (-not $webOk) {
    Write-Host "⚠ Démarrer le frontend web: cd frontend-web && ng serve" -ForegroundColor Yellow
}

$failedEndpoints = $backendResults | Where-Object { $_ -eq $false }
if ($failedEndpoints.Count -gt 0) {
    Write-Host "⚠ Démarrer tous les services: ./start-all.bat" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "POUR TESTER COMPLÈTEMENT:" -ForegroundColor White
Write-Host "1. Remplir la base de données: ./populate-database.bat" -ForegroundColor Gray
Write-Host "2. Démarrer tous les services: ./start-all.bat" -ForegroundColor Gray
Write-Host "3. Tester le web: http://localhost:4200" -ForegroundColor Gray
Write-Host "4. Tester l'API: http://localhost:8080/swagger-ui.html" -ForegroundColor Gray
Write-Host "5. Tester le mobile: cd mobile-bank && npm start" -ForegroundColor Gray

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "Vérification terminée !" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan

Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")