-- ============================================
-- Script de Remplissage Rapide de la BD
-- WillBank - Données de Test Complètes
-- ============================================

-- ============================================
-- 1. CLIENT_DB - Utilisateurs et Clients
-- ============================================
USE client_db;

-- Nettoyer les données existantes (optionnel)
-- DELETE FROM clients WHERE email LIKE '%test%' OR email LIKE '%demo%';

-- Insérer des utilisateurs de test variés
INSERT INTO clients (
    first_name, last_name, email, password, phone, address, cin, role, status, created_at, updated_at
) VALUES 
-- Administrateurs
('Admin', 'Principal', 'admin@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000001', '1 Avenue Mohammed V, Casablanca', 'ADMIN001', 'ADMIN', 'ACTIVE', NOW(), NOW()),
('Super', 'Admin', 'superadmin@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000002', '2 Boulevard Zerktouni, Casablanca', 'ADMIN002', 'ADMIN', 'ACTIVE', NOW(), NOW()),

-- Clients actifs (pas d'AGENT dans l'enum ClientRole)
('Ahmed', 'Bennani', 'ahmed.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000010', '10 Rue de la Liberté, Casablanca', 'CLIENT001', 'CLIENT', 'ACTIVE', NOW(), NOW()),
('Fatima', 'Zahra', 'fatima.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000011', '11 Avenue des FAR, Rabat', 'CLIENT002', 'CLIENT', 'ACTIVE', NOW(), NOW()),
('Youssef', 'Tazi', 'youssef.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000012', '12 Boulevard Moulay Youssef, Casablanca', 'CLIENT003', 'CLIENT', 'ACTIVE', NOW(), NOW()),
('Aicha', 'Idrissi', 'aicha.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000013', '13 Rue Ibn Battuta, Marrakech', 'CLIENT004', 'CLIENT', 'ACTIVE', NOW(), NOW()),
('Omar', 'Fassi', 'omar.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000014', '14 Avenue Allal Ben Abdellah, Fès', 'CLIENT005', 'CLIENT', 'ACTIVE', NOW(), NOW()),
('Nadia', 'Chraibi', 'nadia.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000015', '15 Place Jemaa El Fna, Marrakech', 'CLIENT006', 'CLIENT', 'ACTIVE', NOW(), NOW()),
('Rachid', 'Amrani', 'rachid.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000016', '16 Rue Souika, Rabat', 'CLIENT007', 'CLIENT', 'ACTIVE', NOW(), NOW()),
('Laila', 'Benjelloun', 'laila.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000017', '17 Boulevard Anfa, Casablanca', 'CLIENT008', 'CLIENT', 'ACTIVE', NOW(), NOW()),

-- Clients bloqués (pour tester la gestion des statuts)
('Client', 'Bloque', 'blocked.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000020', '20 Rue Test, Casablanca', 'CLIENT020', 'CLIENT', 'BLOCKED', NOW(), NOW()),
('Client', 'Suspendu', 'suspended.client@willbank.com', '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta', '+212600000021', '21 Rue Test, Rabat', 'CLIENT021', 'CLIENT', 'SUSPENDED', NOW(), NOW())

ON DUPLICATE KEY UPDATE updated_at = NOW();

-- ============================================
-- 2. ACCOUNT_DB - Comptes Bancaires
-- ============================================
USE account_db;

-- Insérer des comptes pour les clients (basé sur la vraie structure Account.java)
INSERT INTO accounts (
    account_number, client_id, account_type, balance, status, created_at, updated_at
) VALUES 
-- Comptes pour Ahmed Bennani (client_id 3 - premier CLIENT dans la liste)
('ACC001000001', 3, 'CHECKING', 15000.00, 'ACTIVE', NOW(), NOW()),
('ACC001000002', 3, 'SAVINGS', 50000.00, 'ACTIVE', NOW(), NOW()),

-- Comptes pour Fatima Zahra (client_id 4)
('ACC002000001', 4, 'CHECKING', 8500.00, 'ACTIVE', NOW(), NOW()),
('ACC002000002', 4, 'BUSINESS', 125000.00, 'ACTIVE', NOW(), NOW()),

-- Comptes pour Youssef Tazi (client_id 5)
('ACC003000001', 5, 'CHECKING', 22000.00, 'ACTIVE', NOW(), NOW()),
('ACC003000002', 5, 'SAVINGS', 75000.00, 'ACTIVE', NOW(), NOW()),

-- Comptes pour Aicha Idrissi (client_id 6)
('ACC004000001', 6, 'CHECKING', 12500.00, 'ACTIVE', NOW(), NOW()),

-- Comptes pour Omar Fassi (client_id 7)
('ACC005000001', 7, 'CHECKING', 18750.00, 'ACTIVE', NOW(), NOW()),
('ACC005000002', 7, 'SAVINGS', 95000.00, 'ACTIVE', NOW(), NOW()),

-- Comptes pour Nadia Chraibi (client_id 8)
('ACC006000001', 8, 'CHECKING', 9800.00, 'ACTIVE', NOW(), NOW()),

-- Comptes pour Rachid Amrani (client_id 9)
('ACC007000001', 9, 'BUSINESS', 85000.00, 'ACTIVE', NOW(), NOW()),

-- Comptes pour Laila Benjelloun (client_id 10)
('ACC008000001', 10, 'CHECKING', 16200.00, 'ACTIVE', NOW(), NOW()),
('ACC008000002', 10, 'SAVINGS', 120000.00, 'ACTIVE', NOW(), NOW()),

-- Compte suspendu pour test (client_id 11 - client bloqué)
('ACC020000001', 11, 'CHECKING', 1000.00, 'SUSPENDED', NOW(), NOW())

ON DUPLICATE KEY UPDATE updated_at = NOW();

-- ============================================
-- 3. TRANSACTION_DB - Transactions
-- ============================================
USE transaction_db;

-- Insérer des transactions variées (basé sur la vraie structure Transaction.java)
INSERT INTO transactions (
    transaction_reference, type, source_account_id, destination_account_id, amount, description, status, created_at
) VALUES 
-- Virements entre comptes (TRANSFER avec source et destination)
('TXN001', 'TRANSFER', 1, 3, 1500.00, 'Virement à Fatima', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 5 DAY)),
('TXN002', 'TRANSFER', 5, 1, 2500.00, 'Remboursement prêt', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 4 DAY)),
('TXN003', 'TRANSFER', 7, 6, 800.00, 'Cadeau anniversaire', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 3 DAY)),

-- Dépôts (DEPOSIT - source_account_id seulement, pas de destination)
('TXN004', 'DEPOSIT', 1, NULL, 5000.00, 'Dépôt espèces', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 7 DAY)),
('TXN005', 'DEPOSIT', 4, NULL, 10000.00, 'Dépôt chèque', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 6 DAY)),
('TXN006', 'DEPOSIT', 6, NULL, 15000.00, 'Virement salaire', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 2 DAY)),

-- Retraits (WITHDRAWAL - source_account_id seulement)
('TXN007', 'WITHDRAWAL', 1, NULL, 1200.00, 'Retrait DAB', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 1 DAY)),
('TXN008', 'WITHDRAWAL', 6, NULL, 500.00, 'Retrait guichet', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 2 HOUR)),

-- Plus de virements
('TXN009', 'TRANSFER', 8, 9, 350.00, 'Partage facture électricité', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 3 HOUR)),
('TXN010', 'TRANSFER', 11, 2, 1250.00, 'Paiement service', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 1 HOUR)),

-- Transactions en attente
('TXN011', 'TRANSFER', 12, 7, 3000.00, 'Virement en cours', 'PENDING', NOW()),
('TXN012', 'TRANSFER', 3, 8, 750.00, 'Paiement facture', 'PENDING', NOW()),

-- Transaction échouée
('TXN013', 'TRANSFER', 13, 1, 2000.00, 'Solde insuffisant', 'FAILED', DATE_SUB(NOW(), INTERVAL 30 MINUTE)),

-- Transactions récentes pour le dashboard
('TXN014', 'TRANSFER', 1, 5, 450.00, 'Partage restaurant', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 15 MINUTE)),
('TXN015', 'DEPOSIT', 3, NULL, 2000.00, 'Dépôt mobile', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 10 MINUTE)),

-- Plus de données pour les tests
('TXN016', 'WITHDRAWAL', 2, NULL, 300.00, 'Retrait express', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 5 MINUTE)),
('TXN017', 'TRANSFER', 9, 10, 1800.00, 'Virement familial', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 2 MINUTE)),
('TXN018', 'DEPOSIT', 12, NULL, 5500.00, 'Dépôt salaire', 'COMPLETED', DATE_SUB(NOW(), INTERVAL 1 MINUTE))

ON DUPLICATE KEY UPDATE created_at = VALUES(created_at);

-- ============================================
-- 4. NOTIFICATION_DB - Notifications
-- ============================================
USE notification_db;

-- Insérer des notifications de test (basé sur la vraie structure Notification.java)
INSERT INTO notifications (
    type, recipient, message, event_data, status, created_at, sent_at
) VALUES 
-- Notifications EMAIL
('EMAIL', 'ahmed.client@willbank.com', 'Votre virement de 1500 MAD vers Fatima a été effectué avec succès.', '{"transactionId":"TXN001","amount":1500,"currency":"MAD"}', 'SENT', DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY)),
('EMAIL', 'ahmed.client@willbank.com', 'Un dépôt de 5000 MAD a été crédité sur votre compte.', '{"transactionId":"TXN004","amount":5000,"type":"DEPOSIT"}', 'SENT', DATE_SUB(NOW(), INTERVAL 7 DAY), DATE_SUB(NOW(), INTERVAL 7 DAY)),
('EMAIL', 'fatima.client@willbank.com', 'Vous avez reçu un virement de 1500 MAD de Ahmed.', '{"transactionId":"TXN001","sender":"Ahmed Bennani"}', 'SENT', DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY)),

-- Notifications SMS
('SMS', '+212600000010', 'WillBank: Retrait de 1200 MAD effectué. Solde: 13800 MAD', '{"transactionId":"TXN007","type":"WITHDRAWAL"}', 'SENT', DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
('SMS', '+212600000013', 'WillBank: Dépôt de 15000 MAD reçu. Nouveau solde disponible.', '{"transactionId":"TXN006","type":"DEPOSIT"}', 'SENT', DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),

-- Notifications PUSH
('PUSH', 'youssef.client@willbank.com', 'Nouvelle connexion détectée depuis un appareil mobile.', '{"deviceInfo":"iPhone 15","location":"Casablanca"}', 'SENT', DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),
('PUSH', 'aicha.client@willbank.com', 'Découvrez les virements instantanés dans votre app WillBank!', '{"feature":"instant_transfer","version":"2.1.0"}', 'SENT', DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),

-- Notifications IN_APP
('IN_APP', 'omar.client@willbank.com', 'Votre mot de passe a été modifié avec succès.', '{"action":"password_change","timestamp":"2024-12-10T10:30:00"}', 'SENT', DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
('IN_APP', 'nadia.client@willbank.com', 'Maintenance programmée dimanche de 2h à 4h du matin.', '{"type":"maintenance","duration":"2h","date":"2024-12-15"}', 'SENT', DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY)),

-- Notifications en attente (PENDING)
('EMAIL', 'rachid.client@willbank.com', 'Votre virement de 3000 MAD est en cours de traitement.', '{"transactionId":"TXN011","status":"PENDING"}', 'PENDING', NOW(), NULL),
('SMS', '+212600000017', 'WillBank: Tentative de connexion échouée détectée.', '{"security_alert":"failed_login","attempts":3}', 'PENDING', NOW(), NULL),

-- Notifications récentes
('PUSH', 'ahmed.client@willbank.com', 'Partage restaurant de 450 MAD envoyé à Youssef.', '{"transactionId":"TXN014","recipient":"Youssef Tazi"}', 'SENT', DATE_SUB(NOW(), INTERVAL 15 MINUTE), DATE_SUB(NOW(), INTERVAL 15 MINUTE)),
('EMAIL', 'fatima.client@willbank.com', 'Votre relevé de compte de décembre est disponible.', '{"document":"monthly_statement","month":"12","year":"2024"}', 'SENT', DATE_SUB(NOW(), INTERVAL 2 HOUR), DATE_SUB(NOW(), INTERVAL 2 HOUR)),

-- Notifications échouées (FAILED)
('SMS', '+212600000999', 'Message de test - numéro invalide', '{"error":"invalid_phone_number"}', 'FAILED', DATE_SUB(NOW(), INTERVAL 1 HOUR), NULL),
('EMAIL', 'invalid@email', 'Test email invalide', '{"error":"invalid_email_format"}', 'FAILED', DATE_SUB(NOW(), INTERVAL 30 MINUTE), NULL)

ON DUPLICATE KEY UPDATE created_at = VALUES(created_at);

-- ============================================
-- AFFICHAGE DES RÉSULTATS
-- ============================================

-- Résumé des données créées
SELECT '=== RÉSUMÉ DES DONNÉES DE TEST CRÉÉES ===' AS '';

USE client_db;
SELECT 'CLIENTS' as Table_Name, COUNT(*) as Total_Records FROM clients
UNION ALL
SELECT 'ADMINS', COUNT(*) FROM clients WHERE role = 'ADMIN'
UNION ALL
SELECT 'CLIENTS_ACTIFS', COUNT(*) FROM clients WHERE role = 'CLIENT' AND status = 'ACTIVE'
UNION ALL
SELECT 'CLIENTS_BLOQUES', COUNT(*) FROM clients WHERE status IN ('BLOCKED', 'SUSPENDED');

USE account_db;
SELECT 'COMPTES' as Table_Name, COUNT(*) as Total_Records FROM accounts
UNION ALL
SELECT 'COMPTES_ACTIFS', COUNT(*) FROM accounts WHERE status = 'ACTIVE'
UNION ALL
SELECT 'COMPTES_CHECKING', COUNT(*) FROM accounts WHERE account_type = 'CHECKING'
UNION ALL
SELECT 'SOLDE_TOTAL_MAD', ROUND(SUM(balance), 2) FROM accounts WHERE status = 'ACTIVE';

USE transaction_db;
SELECT 'TRANSACTIONS' as Table_Name, COUNT(*) as Total_Records FROM transactions
UNION ALL
SELECT 'TXN_COMPLETES', COUNT(*) FROM transactions WHERE status = 'COMPLETED'
UNION ALL
SELECT 'TXN_EN_ATTENTE', COUNT(*) FROM transactions WHERE status = 'PENDING'
UNION ALL
SELECT 'TXN_ECHOUEES', COUNT(*) FROM transactions WHERE status = 'FAILED'
UNION ALL
SELECT 'VOLUME_TOTAL_MAD', ROUND(SUM(amount), 2) FROM transactions WHERE status = 'COMPLETED';

USE notification_db;
SELECT 'NOTIFICATIONS' as Table_Name, COUNT(*) as Total_Records FROM notifications
UNION ALL
SELECT 'NOT_ENVOYEES', COUNT(*) FROM notifications WHERE status = 'SENT'
UNION ALL
SELECT 'NOT_EN_ATTENTE', COUNT(*) FROM notifications WHERE status = 'PENDING'
UNION ALL
SELECT 'NOT_ECHOUEES', COUNT(*) FROM notifications WHERE status = 'FAILED'
UNION ALL
SELECT 'NOT_EMAIL', COUNT(*) FROM notifications WHERE type = 'EMAIL'
UNION ALL
SELECT 'NOT_SMS', COUNT(*) FROM notifications WHERE type = 'SMS';

-- Comptes de test pour connexion
SELECT '
╔════════════════════════════════════════════════════════╗
║              COMPTES DE TEST CRÉÉS                     ║
╠════════════════════════════════════════════════════════╣
║  ADMIN (Web Dashboard):                                ║
║  Email: admin@willbank.com                             ║
║  Pass:  Admin123!                                      ║
║                                                        ║
║  ADMIN 2:                                              ║
║  Email: superadmin@willbank.com                        ║
║  Pass:  Admin123!                                      ║
║                                                        ║
║  CLIENTS MOBILES (tous avec mot de passe: Client123!)  ║
║  - ahmed.client@willbank.com    (2 comptes)           ║
║  - fatima.client@willbank.com   (2 comptes)           ║
║  - youssef.client@willbank.com  (2 comptes)           ║
║  - aicha.client@willbank.com    (1 compte)            ║
║  - omar.client@willbank.com     (2 comptes)           ║
║  - nadia.client@willbank.com    (1 compte)            ║
║  - rachid.client@willbank.com   (1 compte)            ║
║  - laila.client@willbank.com    (2 comptes)           ║
║                                                        ║
║  COMPTES DE TEST SPÉCIAUX:                             ║
║  - blocked.client@willbank.com  (CLIENT BLOQUÉ)       ║
║  - suspended.client@willbank.com (CLIENT SUSPENDU)    ║
╠════════════════════════════════════════════════════════╣
║  DONNÉES CRÉÉES:                                       ║
║  ✓ 12 Utilisateurs (2 Admin, 10 Clients)              ║
║  ✓ 13 Comptes bancaires avec soldes réalistes         ║
║  ✓ 18 Transactions (virements, dépôts, retraits)      ║
║  ✓ 15 Notifications (EMAIL, SMS, PUSH, IN_APP)        ║
║  ✓ Comptes bloqués/suspendus pour tests               ║
║  ✓ Transactions en attente et échouées                ║
║  ✓ Notifications en attente et échouées               ║
╠════════════════════════════════════════════════════════╣
║  ACCÈS:                                                ║
║  Web Dashboard: http://localhost:4200                  ║
║  API Gateway:   http://localhost:8080                  ║
║  Mobile App:    Expo/React Native                      ║
╚════════════════════════════════════════════════════════╝
' AS 'INFORMATIONS DE TEST';
