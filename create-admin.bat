@echo off
chcp 65001 >nul
echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║         CRÉATION D'UN ADMINISTRATEUR WILLBANK          ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Vérifier si MySQL est accessible
echo [1/3] Vérification de MySQL...
mysql --version >nul 2>&1
if errorlevel 1 (
    echo ❌ MySQL n'est pas accessible dans le PATH
    echo.
    echo Solutions possibles:
    echo 1. Ajouter MySQL au PATH système
    echo 2. Utiliser le chemin complet: "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
    echo 3. Démarrer MySQL via XAMPP/WAMP
    echo.
    pause
    exit /b 1
)
echo ✅ MySQL trouvé

echo.
echo [2/3] Connexion à MySQL...
echo.
echo Entrez le mot de passe root de MySQL:

REM Exécuter le script SQL
mysql -u root -p < create-admin.sql

if errorlevel 1 (
    echo.
    echo ❌ Erreur lors de l'exécution du script
    echo.
    echo Vérifiez:
    echo - Le mot de passe MySQL est correct
    echo - La base de données client_db existe
    echo - Le service MySQL est démarré
    echo.
    pause
    exit /b 1
)

echo.
echo [3/3] Vérification...
echo ✅ Script exécuté avec succès!
echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║         ADMINISTRATEUR CRÉÉ                            ║
echo ╠════════════════════════════════════════════════════════╣
echo ║  Email:        admin@willbank.com                      ║
echo ║  Mot de passe: Admin123!                               ║
echo ║  Accès Web:    http://localhost:4200                   ║
echo ╚════════════════════════════════════════════════════════╝
echo.
echo Prochaines étapes:
echo 1. Démarrer le backend: start-all.bat
echo 2. Démarrer le frontend: cd frontend-web ^&^& npm start
echo 3. Se connecter avec les identifiants ci-dessus
echo.
pause
