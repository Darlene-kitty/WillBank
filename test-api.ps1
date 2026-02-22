# Script de test des APIs WillBank
# Remplacer YOUR_TOKEN par le token reçu lors de la connexion

$TOKEN = "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJqYWNreS5rb3VhbmdAc2FpbnRqZWFuaW5nZW5pZXVyLm9yZyIsImlhdCI6MTc2NTE3MDMzNiwiZXhwIjoxNzY1MjU2NzM2fQ.W5Y65_ofjcg2C1-VaW_nOj3AxAJJ6QkOoKlp9NNqnqIoQ1wIF7scjjKpVDNbN_j0_4TJ5cE9uEW41fHyUvUr0g"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Tests API WillBank" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Créer un compte SAVINGS
Write-Host "Test 1: Créer un compte SAVINGS..." -ForegroundColor Yellow
$createAccountBody = @{
    clientId = 1
    accountType = "SAVINGS"
} | ConvertTo-Json

try {
    $account = Invoke-RestMethod -Uri "http://localhost:8080/api/accounts" `
        -Method Post `
        -Headers @{
            "Authorization" = "Bearer $TOKEN"
            "Content-Type" = "application/json"
        } `
        -Body $createAccountBody
    
    Write-Host "✅ Compte créé avec succès!" -ForegroundColor Green
    Write-Host "   ID: $($account.id)" -ForegroundColor White
    Write-Host "   Numéro: $($account.accountNumber)" -ForegroundColor White
    Write-Host "   Type: $($account.accountType)" -ForegroundColor White
    Write-Host "   Solde: $($account.balance) MAD" -ForegroundColor White
    Write-Host ""
    
    $accountId = $account.id
    
    # Test 2: Effectuer un dépôt
    Write-Host "Test 2: Effectuer un dépôt de 5000 MAD..." -ForegroundColor Yellow
    $depositBody = @{
        type = "DEPOSIT"
        sourceAccountId = $accountId
        amount = 5000.00
        description = "Dépôt initial"
    } | ConvertTo-Json
    
    $transaction = Invoke-RestMethod -Uri "http://localhost:8080/api/transactions" `
        -Method Post `
        -Headers @{
            "Authorization" = "Bearer $TOKEN"
            "Content-Type" = "application/json"
        } `
        -Body $depositBody
    
    Write-Host "✅ Dépôt effectué avec succès!" -ForegroundColor Green
    Write-Host "   Transaction ID: $($transaction.id)" -ForegroundColor White
    Write-Host "   Montant: $($transaction.amount) MAD" -ForegroundColor White
    Write-Host "   Status: $($transaction.status)" -ForegroundColor White
    Write-Host ""
    
    # Test 3: Consulter le solde
    Write-Host "Test 3: Consulter le solde du compte..." -ForegroundColor Yellow
    $balance = Invoke-RestMethod -Uri "http://localhost:8080/api/accounts/$accountId/balance" `
        -Method Get `
        -Headers @{
            "Authorization" = "Bearer $TOKEN"
        }
    
    Write-Host "✅ Solde récupéré avec succès!" -ForegroundColor Green
    Write-Host "   Solde actuel: $($balance.balance) MAD" -ForegroundColor White
    Write-Host ""
    
    # Test 4: Créer un deuxième compte CHECKING
    Write-Host "Test 4: Créer un compte CHECKING..." -ForegroundColor Yellow
    $createAccount2Body = @{
        clientId = 1
        accountType = "CHECKING"
    } | ConvertTo-Json
    
    $account2 = Invoke-RestMethod -Uri "http://localhost:8080/api/accounts" `
        -Method Post `
        -Headers @{
            "Authorization" = "Bearer $TOKEN"
            "Content-Type" = "application/json"
        } `
        -Body $createAccount2Body
    
    Write-Host "✅ Deuxième compte créé avec succès!" -ForegroundColor Green
    Write-Host "   ID: $($account2.id)" -ForegroundColor White
    Write-Host "   Numéro: $($account2.accountNumber)" -ForegroundColor White
    Write-Host ""
    
    $account2Id = $account2.id
    
    # Test 5: Effectuer un virement entre comptes
    Write-Host "Test 5: Virement de 1000 MAD du compte SAVINGS vers CHECKING..." -ForegroundColor Yellow
    $transferBody = @{
        type = "TRANSFER"
        sourceAccountId = $accountId
        destinationAccountId = $account2Id
        amount = 1000.00
        description = "Virement interne"
    } | ConvertTo-Json
    
    $transfer = Invoke-RestMethod -Uri "http://localhost:8080/api/transactions" `
        -Method Post `
        -Headers @{
            "Authorization" = "Bearer $TOKEN"
            "Content-Type" = "application/json"
        } `
        -Body $transferBody
    
    Write-Host "✅ Virement effectué avec succès!" -ForegroundColor Green
    Write-Host "   Transaction ID: $($transfer.id)" -ForegroundColor White
    Write-Host "   Montant: $($transfer.amount) MAD" -ForegroundColor White
    Write-Host ""
    
    # Test 6: Consulter le dashboard
    Write-Host "Test 6: Consulter le dashboard complet..." -ForegroundColor Yellow
    $dashboard = Invoke-RestMethod -Uri "http://localhost:8080/api/dashboard/1" `
        -Method Get `
        -Headers @{
            "Authorization" = "Bearer $TOKEN"
        }
    
    Write-Host "✅ Dashboard récupéré avec succès!" -ForegroundColor Green
    Write-Host "   Client: $($dashboard.client.firstName) $($dashboard.client.lastName)" -ForegroundColor White
    Write-Host "   Nombre de comptes: $($dashboard.accounts.Count)" -ForegroundColor White
    Write-Host "   Solde total: $($dashboard.totalBalance) MAD" -ForegroundColor White
    Write-Host "   Transactions récentes: $($dashboard.recentTransactions.Count)" -ForegroundColor White
    Write-Host ""
    
    # Test 7: Lister toutes les transactions du compte
    Write-Host "Test 7: Lister les transactions du compte SAVINGS..." -ForegroundColor Yellow
    $transactions = Invoke-RestMethod -Uri "http://localhost:8080/api/transactions/account/$accountId" `
        -Method Get `
        -Headers @{
            "Authorization" = "Bearer $TOKEN"
        }
    
    Write-Host "✅ Transactions récupérées avec succès!" -ForegroundColor Green
    Write-Host "   Nombre de transactions: $($transactions.Count)" -ForegroundColor White
    foreach ($tx in $transactions) {
        Write-Host "   - $($tx.type): $($tx.amount) MAD - $($tx.description)" -ForegroundColor White
    }
    Write-Host ""
    
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "✅ TOUS LES TESTS SONT RÉUSSIS!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    
} catch {
    Write-Host "❌ Erreur lors du test:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    if ($_.ErrorDetails.Message) {
        Write-Host $_.ErrorDetails.Message -ForegroundColor Red
    }
}
