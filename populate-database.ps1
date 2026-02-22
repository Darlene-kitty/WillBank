#!/usr/bin/env pwsh

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "WillBank - Remplissage Rapide de la BD" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Connexion à MySQL et exécution du script..." -ForegroundColor Yellow
Write-Host ""

try {
    # Exécuter le script SQL
    $password = Read-Host "Mot de passe MySQL root" -AsSecureString
    $plainPassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($password))
    
    # Créer un fichier temporaire avec le mot de passe
    $tempFile = [System.IO.Path]::GetTempFileName()
    "[client]`npassword=$plainPassword" | Out-File -FilePath $tempFile -Encoding ASCII
    
    # Exécuter MySQL avec le fichier de configuration
    & mysql --defaults-extra-file="$tempFile" -u root < populate-test-data.sql
    
    # Supprimer le fichier temporaire
    Remove-Item $tempFile -Force
    
    Write-Host ""
    Write-Host "============================================" -ForegroundColor Green
    Write-Host "Script terminé avec succès !" -ForegroundColor Green
    Write-Host ""
    Write-Host "Pour tester :" -ForegroundColor White
    Write-Host "- Web Dashboard : http://localhost:4200" -ForegroundColor White
    Write-Host "- API Gateway   : http://localhost:8080" -ForegroundColor White
    Write-Host ""
    Write-Host "Comptes de test :" -ForegroundColor White
    Write-Host "- Admin : admin@willbank.com / Admin123!" -ForegroundColor White
    Write-Host "- Client: ahmed.client@willbank.com / Client123!" -ForegroundColor White
    Write-Host "============================================" -ForegroundColor Green
}
catch {
    Write-Host ""
    Write-Host "Erreur lors de l'exécution :" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    Write-Host "Vérifiez que :" -ForegroundColor Yellow
    Write-Host "1. MySQL est démarré" -ForegroundColor Yellow
    Write-Host "2. Le mot de passe root est correct" -ForegroundColor Yellow
    Write-Host "3. Les bases de données existent" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")