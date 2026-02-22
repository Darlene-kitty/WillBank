@echo off
echo ============================================
echo WillBank - Diagnostic et Réparation Expo
echo ============================================
echo.

echo Vérification de l'environnement...
echo.

REM Vérifier Node.js
echo [1/8] Vérification de Node.js...
node --version
if %errorlevel% neq 0 (
    echo ERREUR: Node.js n'est pas installé ou pas dans le PATH
    echo Téléchargez Node.js depuis: https://nodejs.org/
    pause
    exit /b 1
)

REM Vérifier npm
echo [2/8] Vérification de npm...
npm --version
if %errorlevel% neq 0 (
    echo ERREUR: npm n'est pas disponible
    pause
    exit /b 1
)

REM Aller dans le dossier mobile-bank
echo [3/8] Navigation vers mobile-bank...
cd mobile-bank
if %errorlevel% neq 0 (
    echo ERREUR: Le dossier mobile-bank n'existe pas
    pause
    exit /b 1
)

REM Nettoyer les dépendances existantes
echo [4/8] Nettoyage des dépendances existantes...
if exist node_modules (
    echo Suppression de node_modules...
    rmdir /s /q node_modules
)
if exist package-lock.json (
    echo Suppression de package-lock.json...
    del package-lock.json
)

REM Nettoyer le cache npm
echo [5/8] Nettoyage du cache npm...
npm cache clean --force

REM Installer les dépendances
echo [6/8] Installation des dépendances...
echo Cela peut prendre quelques minutes...
npm install
if %errorlevel% neq 0 (
    echo ERREUR: Échec de l'installation des dépendances
    echo.
    echo Solutions possibles:
    echo 1. Vérifiez votre connexion internet
    echo 2. Essayez: npm install --legacy-peer-deps
    echo 3. Essayez: npm install --force
    pause
    exit /b 1
)

REM Vérifier Expo CLI
echo [7/8] Vérification d'Expo CLI...
npx expo --version
if %errorlevel% neq 0 (
    echo Installation d'Expo CLI...
    npm install -g @expo/cli
)

REM Test de démarrage
echo [8/8] Test de configuration...
echo Vérification de la configuration Expo...
npx expo doctor
if %errorlevel% neq 0 (
    echo ATTENTION: Problèmes détectés par expo doctor
    echo Consultez les messages ci-dessus
)

echo.
echo ============================================
echo Configuration terminée !
echo ============================================
echo.
echo Pour démarrer l'app mobile:
echo 1. cd mobile-bank
echo 2. npm start
echo    ou
echo    npx expo start
echo.
echo Pour scanner le QR code:
echo - Installez l'app "Expo Go" sur votre téléphone
echo - Scannez le QR code qui apparaîtra
echo.
echo Pour le web:
echo - npm run web
echo.
pause