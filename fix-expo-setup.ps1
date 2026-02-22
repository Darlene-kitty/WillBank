#!/usr/bin/env pwsh

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "WillBank - Diagnostic et Réparation Expo" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

function Test-Command {
    param([string]$Command)
    try {
        & $Command --version | Out-Null
        return $true
    }
    catch {
        return $false
    }
}

function Write-Step {
    param([string]$Step, [string]$Message)
    Write-Host "[$Step] $Message..." -ForegroundColor Yellow
}

function Write-Success {
    param([string]$Message)
    Write-Host "✓ $Message" -ForegroundColor Green
}

function Write-Error {
    param([string]$Message)
    Write-Host "✗ $Message" -ForegroundColor Red
}

function Write-Warning {
    param([string]$Message)
    Write-Host "⚠ $Message" -ForegroundColor Yellow
}

# Vérification de l'environnement
Write-Step "1/9" "Vérification de Node.js"
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Success "Node.js installé: $nodeVersion"
} else {
    Write-Error "Node.js n'est pas installé ou pas dans le PATH"
    Write-Host "Téléchargez Node.js depuis: https://nodejs.org/" -ForegroundColor White
    exit 1
}

Write-Step "2/9" "Vérification de npm"
if (Test-Command "npm") {
    $npmVersion = npm --version
    Write-Success "npm installé: $npmVersion"
} else {
    Write-Error "npm n'est pas disponible"
    exit 1
}

Write-Step "3/9" "Vérification du dossier mobile-bank"
if (Test-Path "mobile-bank") {
    Write-Success "Dossier mobile-bank trouvé"
    Set-Location "mobile-bank"
} else {
    Write-Error "Le dossier mobile-bank n'existe pas"
    exit 1
}

Write-Step "4/9" "Vérification de package.json"
if (Test-Path "package.json") {
    Write-Success "package.json trouvé"
} else {
    Write-Error "package.json manquant"
    exit 1
}

Write-Step "5/9" "Nettoyage des dépendances existantes"
if (Test-Path "node_modules") {
    Write-Host "Suppression de node_modules..." -ForegroundColor Gray
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
}
if (Test-Path "package-lock.json") {
    Write-Host "Suppression de package-lock.json..." -ForegroundColor Gray
    Remove-Item "package-lock.json" -ErrorAction SilentlyContinue
}
Write-Success "Nettoyage terminé"

Write-Step "6/9" "Nettoyage du cache npm"
try {
    npm cache clean --force | Out-Null
    Write-Success "Cache npm nettoyé"
}
catch {
    Write-Warning "Impossible de nettoyer le cache npm"
}

Write-Step "7/9" "Installation des dépendances"
Write-Host "Cela peut prendre quelques minutes..." -ForegroundColor Gray
try {
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Dépendances installées avec succès"
    } else {
        throw "Échec de l'installation"
    }
}
catch {
    Write-Error "Échec de l'installation des dépendances"
    Write-Host ""
    Write-Host "Solutions possibles:" -ForegroundColor White
    Write-Host "1. Vérifiez votre connexion internet" -ForegroundColor Gray
    Write-Host "2. Essayez: npm install --legacy-peer-deps" -ForegroundColor Gray
    Write-Host "3. Essayez: npm install --force" -ForegroundColor Gray
    Write-Host "4. Supprimez node_modules et réessayez" -ForegroundColor Gray
    
    Write-Host ""
    $retry = Read-Host "Voulez-vous essayer avec --legacy-peer-deps? (y/n)"
    if ($retry -eq "y" -or $retry -eq "Y") {
        Write-Host "Tentative avec --legacy-peer-deps..." -ForegroundColor Yellow
        npm install --legacy-peer-deps
        if ($LASTEXITCODE -ne 0) {
            Write-Error "Échec même avec --legacy-peer-deps"
            exit 1
        }
    } else {
        exit 1
    }
}

Write-Step "8/9" "Vérification d'Expo CLI"
try {
    $expoVersion = npx expo --version
    Write-Success "Expo CLI disponible: $expoVersion"
}
catch {
    Write-Warning "Installation d'Expo CLI globalement..."
    npm install -g @expo/cli
}

Write-Step "9/9" "Diagnostic de la configuration"
Write-Host "Exécution d'expo doctor..." -ForegroundColor Gray
try {
    npx expo doctor
    Write-Success "Configuration Expo vérifiée"
}
catch {
    Write-Warning "Problèmes détectés par expo doctor - consultez les messages ci-dessus"
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "Configuration terminée !" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""

Write-Host "COMMANDES POUR DÉMARRER L'APP MOBILE:" -ForegroundColor White
Write-Host ""
Write-Host "1. Démarrage normal:" -ForegroundColor Cyan
Write-Host "   npm start" -ForegroundColor Gray
Write-Host "   ou" -ForegroundColor Gray
Write-Host "   npx expo start" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Démarrage avec tunnel (si problèmes réseau):" -ForegroundColor Cyan
Write-Host "   npx expo start --tunnel" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Démarrage web:" -ForegroundColor Cyan
Write-Host "   npm run web" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Mode développement avec clear cache:" -ForegroundColor Cyan
Write-Host "   npx expo start --clear" -ForegroundColor Gray

Write-Host ""
Write-Host "POUR TESTER SUR TÉLÉPHONE:" -ForegroundColor White
Write-Host "1. Installez l'app 'Expo Go' depuis:" -ForegroundColor Gray
Write-Host "   - Google Play Store (Android)" -ForegroundColor Gray
Write-Host "   - App Store (iOS)" -ForegroundColor Gray
Write-Host "2. Scannez le QR code qui apparaîtra" -ForegroundColor Gray
Write-Host "3. Ou utilisez l'URL exp://... dans Expo Go" -ForegroundColor Gray

Write-Host ""
Write-Host "POUR TESTER SUR WEB:" -ForegroundColor White
Write-Host "Appuyez sur 'w' dans le terminal Expo ou visitez:" -ForegroundColor Gray
Write-Host "http://localhost:19006" -ForegroundColor Gray

Write-Host ""
Write-Host "DÉPANNAGE:" -ForegroundColor White
Write-Host "Si vous avez encore des problèmes:" -ForegroundColor Gray
Write-Host "1. Redémarrez votre terminal" -ForegroundColor Gray
Write-Host "2. Vérifiez votre firewall/antivirus" -ForegroundColor Gray
Write-Host "3. Essayez le mode tunnel: npx expo start --tunnel" -ForegroundColor Gray
Write-Host "4. Consultez: https://docs.expo.dev/troubleshooting/" -ForegroundColor Gray

Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")