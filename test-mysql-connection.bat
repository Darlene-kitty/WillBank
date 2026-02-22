@echo off
echo ========================================
echo Test de connexion MySQL pour WillBank
echo ========================================
echo.
echo Entrez le mot de passe root MySQL quand demande
echo.
"C:\Program Files\MySQL\MySQL Workbench 8.0 CE\mysql.exe" -u root -p < create-databases.sql
echo.
echo ========================================
echo Si vous voyez les 4 bases de donnees ci-dessus, c'est OK!
echo.
pause
