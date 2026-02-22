-- ============================================
-- Script de Vérification des Données de Test
-- WillBank - Vérification Rapide
-- ============================================

-- Vérifier les clients
USE client_db;
SELECT '=== VÉRIFICATION CLIENTS ===' AS '';
SELECT 
    id,
    CONCAT(first_name, ' ', last_name) AS nom_complet,
    email,
    role,
    status,
    DATE_FORMAT(created_at, '%d/%m/%Y %H:%i') AS date_creation
FROM clients
ORDER BY role DESC, id;

-- Vérifier les comptes
USE account_db;
SELECT '=== VÉRIFICATION COMPTES ===' AS '';
SELECT 
    id,
    account_number,
    client_id,
    account_type,
    FORMAT(balance, 2) AS solde_mad,
    status,
    DATE_FORMAT(created_at, '%d/%m/%Y') AS date_creation
FROM accounts
ORDER BY client_id, account_type;

-- Vérifier les transactions récentes
USE transaction_db;
SELECT '=== TRANSACTIONS RÉCENTES ===' AS '';
SELECT 
    id,
    transaction_reference,
    type,
    source_account_id AS compte_source,
    destination_account_id AS compte_dest,
    FORMAT(amount, 2) AS montant_mad,
    status,
    description,
    DATE_FORMAT(created_at, '%d/%m/%Y %H:%i') AS date_creation
FROM transactions
ORDER BY created_at DESC
LIMIT 10;

-- Vérifier les notifications
USE notification_db;
SELECT '=== NOTIFICATIONS RÉCENTES ===' AS '';
SELECT 
    id,
    type,
    LEFT(recipient, 30) AS destinataire,
    LEFT(message, 50) AS message_court,
    status,
    DATE_FORMAT(created_at, '%d/%m/%Y %H:%i') AS date_creation,
    CASE 
        WHEN sent_at IS NOT NULL THEN DATE_FORMAT(sent_at, '%d/%m/%Y %H:%i')
        ELSE 'Non envoyé'
    END AS date_envoi
FROM notifications
ORDER BY created_at DESC
LIMIT 10;

-- Statistiques globales
SELECT '=== STATISTIQUES GLOBALES ===' AS '';

USE client_db;
SELECT 'Total Clients' AS Métrique, COUNT(*) AS Valeur FROM clients
UNION ALL
SELECT 'Clients Actifs', COUNT(*) FROM clients WHERE status = 'ACTIVE'
UNION ALL
SELECT 'Administrateurs', COUNT(*) FROM clients WHERE role = 'ADMIN';

USE account_db;
SELECT 'Total Comptes' AS Métrique, COUNT(*) AS Valeur FROM accounts
UNION ALL
SELECT 'Comptes Actifs', COUNT(*) FROM accounts WHERE status = 'ACTIVE'
UNION ALL
SELECT 'Solde Total (MAD)', ROUND(SUM(balance), 0) FROM accounts WHERE status = 'ACTIVE';

USE transaction_db;
SELECT 'Total Transactions' AS Métrique, COUNT(*) AS Valeur FROM transactions
UNION ALL
SELECT 'Transactions Complètes', COUNT(*) FROM transactions WHERE status = 'COMPLETED'
UNION ALL
SELECT 'Volume Total (MAD)', ROUND(SUM(amount), 0) FROM transactions WHERE status = 'COMPLETED';

USE notification_db;
SELECT 'Total Notifications' AS Métrique, COUNT(*) AS Valeur FROM notifications
UNION ALL
SELECT 'Notifications Envoyées', COUNT(*) FROM notifications WHERE status = 'SENT'
UNION ALL
SELECT 'Notifications En Attente', COUNT(*) FROM notifications WHERE status = 'PENDING';

-- Test de connexion des comptes
SELECT '=== TEST CONNEXION ADMIN ===' AS '';
USE client_db;
SELECT 
    'ADMIN LOGIN TEST' AS test_type,
    email,
    CASE 
        WHEN role = 'ADMIN' AND status = 'ACTIVE' THEN '✓ OK - Peut se connecter au dashboard web'
        ELSE '✗ ERREUR - Problème de connexion'
    END AS resultat
FROM clients 
WHERE email = 'admin@willbank.com';

SELECT '=== TEST CONNEXION CLIENT MOBILE ===' AS '';
SELECT 
    'CLIENT LOGIN TEST' AS test_type,
    email,
    CASE 
        WHEN role = 'CLIENT' AND status = 'ACTIVE' THEN '✓ OK - Peut se connecter à l\'app mobile'
        ELSE '✗ ERREUR - Problème de connexion'
    END AS resultat
FROM clients 
WHERE email = 'ahmed.client@willbank.com';

-- Vérifier les comptes associés
SELECT '=== COMPTES ASSOCIÉS AU CLIENT AHMED ===' AS '';
USE account_db;
SELECT 
    account_number,
    account_type,
    FORMAT(balance, 2) AS solde,
    status
FROM accounts 
WHERE client_id = (SELECT id FROM client_db.clients WHERE email = 'ahmed.client@willbank.com');

SELECT '
╔════════════════════════════════════════════════════════╗
║                VÉRIFICATION TERMINÉE                   ║
╠════════════════════════════════════════════════════════╣
║  Si tous les tests montrent ✓ OK, votre base de       ║
║  données est prête pour les tests !                    ║
║                                                        ║
║  Prochaines étapes :                                   ║
║  1. Démarrer les services : start-all.bat             ║
║  2. Tester le dashboard : http://localhost:4200       ║
║  3. Tester l\'API : http://localhost:8080              ║
║  4. Tester l\'app mobile avec Expo                     ║
╚════════════════════════════════════════════════════════╝
' AS 'INSTRUCTIONS FINALES';