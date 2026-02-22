@echo off
echo ========================================
echo Rebuilding ALL Services
echo ========================================
echo.
echo This will rebuild all microservices with the -parameters flag fix.
echo.

echo Cleaning and building from parent...
call mvn clean install -DskipTests

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Build successful!
    echo ========================================
    echo.
    echo All services have been rebuilt with parameter names preserved.
    echo Now restart ALL services to apply changes:
    echo   - client-service
    echo   - dashboard-composite-service
    echo   - account-service
    echo   - transaction-service
    echo   - notification-service
    echo.
    echo Or simply run: start-all.bat
    echo.
    echo Press any key to exit...
    pause >nul
) else (
    echo.
    echo ========================================
    echo Build failed! Check the errors above.
    echo ========================================
    pause
)

