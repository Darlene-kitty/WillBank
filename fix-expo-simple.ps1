#!/usr/bin/env pwsh

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "WillBank - Réparation Expo Simplifiée" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier Node.js
Write-Host "[1/6] Vérification de Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js installé: $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "✗ Node.js non trouvé" -ForegroundColor Red
    Write-Host "Installez Node.js depuis: https://nodejs.org/" -ForegroundColor White
    exit 1
}

# Vérifier npm
Write-Host "[2/6] Vérification de npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm installé: $npmVersion" -ForegroundColor Green
}
catch {
    Write-Host "✗ npm non trouvé" -ForegroundColor Red
    exit 1
}

# Aller dans mobile-bank
Write-Host "[3/6] Navigation vers mobile-bank..." -ForegroundColor Yellow
if (Test-Path "mobile-bank") {
    Set-Location "mobile-bank"
    Write-Host "✓ Dossier mobile-bank trouvé" -ForegroundColor Green
}
else {
    Write-Host "✗ Dossier mobile-bank non trouvé" -ForegroundColor Red
    exit 1
}

# Nettoyer
Write-Host "[4/6] Nettoyage..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
    Write-Host "✓ node_modules supprimé" -ForegroundColor Green
}
if (Test-Path "package-lock.json") {
    Remove-Item "package-lock.json" -ErrorAction SilentlyContinue
    Write-Host "✓ package-lock.json supprimé" -ForegroundColor Green
}

# Installer
Write-Host "[5/6] Installation des dépendances..." -ForegroundColor Yellow
Write-Host "Cela peut prendre quelques minutes..." -ForegroundColor Gray

try {
    npm install --legacy-peer-deps
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Dépendances installées" -ForegroundColor Green
    }
    else {
        throw "Erreur d'installation"
    }
}
catch {
    Write-Host "⚠ Tentative avec --force..." -ForegroundColor Yellow
    npm install --force
    if ($LASTEXITCODE -ne 0) {
        Write-Host "✗ Échec de l'installation" -ForegroundColor Red
        Write-Host "Essayez manuellement: npm install" -ForegroundColor White
        exit 1
    }
}

# Test
Write-Host "[6/6] Test de configuration..." -ForegroundColor Yellow
try {
    npx expo --version | Out-Null
    Write-Host "✓ Expo CLI disponible" -ForegroundColor Green
}
catch {
    Write-Host "⚠ Installation d'Expo CLI..." -ForegroundColor Yellow
    npm install -g @expo/cli
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "Réparation terminée !" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""

Write-Host "POUR DÉMARRER:" -ForegroundColor White
Write-Host "1. npm start" -ForegroundColor Cyan
Write-Host "2. Scannez le QR code avec Expo Go" -ForegroundColor Gray
Write-Host "3. Ou appuyez sur 'w' pour le web" -ForegroundColor Gray
Write-Host ""

Write-Host "SI PROBLÈMES:" -ForegroundColor White
Write-Host "- npx expo start --tunnel" -ForegroundColor Gray
Write-Host "- npm run web" -ForegroundColor Gray
Write-Host ""

Read-Host "Appuyez sur Entrée pour continuer"