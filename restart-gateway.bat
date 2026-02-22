@echo off
echo ========================================
echo Redemarrage de l'API Gateway
echo ========================================
echo.

cd api-gateway

echo [1/3] Nettoyage et compilation...
call mvn clean install -DskipTests

if errorlevel 1 (
    echo.
    echo Erreur lors de la compilation!
    pause
    exit /b 1
)

echo.
echo [2/3] Demarrage du Gateway...
echo.
echo IMPORTANT: Le Gateway va demarrer dans cette fenetre
echo Pour l'arreter, appuyez sur Ctrl+C
echo.
pause

echo.
echo [3/3] Lancement...
call mvn spring-boot:run
