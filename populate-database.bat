@echo off
echo ============================================
echo WillBank - Remplissage Rapide de la BD
echo ============================================
echo.

echo Connexion à MySQL et exécution du script...
echo.

REM Exécuter le script SQL
mysql -u root -p < populate-test-data.sql

echo.
echo ============================================
echo Script terminé !
echo.
echo Vérifiez les résultats ci-dessus.
echo.
echo Pour tester :
echo - Web Dashboard : http://localhost:4200
echo - API Gateway   : http://localhost:8080
echo.
echo Comptes de test :
echo - Admin : admin@willbank.com / Admin123!
echo - Client: ahmed.client@willbank.com / Client123!
echo ============================================
pause