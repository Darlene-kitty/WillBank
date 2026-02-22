-- ============================================
-- Script de Création d'un Administrateur
-- WillBank - Système Bancaire
-- ============================================

USE client_db;

-- Afficher les admins existants
SELECT '=== ADMINS EXISTANTS ===' AS '';
SELECT id, email, role, status FROM clients WHERE role = 'ADMIN';

-- Créer un nouvel administrateur
-- Email: admin@willbank.com
-- Mot de passe: Admin123!
INSERT INTO clients (
    first_name, 
    last_name, 
    email, 
    password, 
    phone, 
    address, 
    cin, 
    role, 
    status, 
    last_login,
    created_at, 
    updated_at
) VALUES (
    'Admin',
    'WillBank',
    'admin@willbank.com',
    '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta',
    '+212600000000',
    '1 Avenue Mohammed V, Casablanca, Maroc',
    'ADMIN001',
    'ADMIN',
    'ACTIVE',
    NOW(),
    NOW(),
    NOW()
) ON DUPLICATE KEY UPDATE 
    updated_at = NOW(),
    status = 'ACTIVE';

-- Afficher le résultat
SELECT '=== ADMIN CRÉÉ AVEC SUCCÈS ===' AS '';
SELECT 
    id,
    CONCAT(first_name, ' ', last_name) AS nom_complet,
    email,
    phone,
    role,
    status,
    DATE_FORMAT(created_at, '%d/%m/%Y %H:%i') AS date_creation
FROM clients
WHERE email = 'admin@willbank.com';

-- Afficher les informations de connexion
SELECT '
╔════════════════════════════════════════════════════════╗
║         ADMINISTRATEUR CRÉÉ AVEC SUCCÈS                ║
╠════════════════════════════════════════════════════════╣
║  Email:        admin@willbank.com                      ║
║  Mot de passe: Admin123!                               ║
║  Rôle:         ADMIN                                   ║
║  Statut:       ACTIVE                                  ║
╠════════════════════════════════════════════════════════╣
║  ACCÈS WEB                                             ║
║  URL:          http://localhost:4200                   ║
║                                                        ║
║  ACCÈS API                                             ║
║  Gateway:      http://localhost:8080                   ║
║  Login:        POST /api/clients/auth/login            ║
╠════════════════════════════════════════════════════════╣
║  IMPORTANT:                                            ║
║  - Changez le mot de passe après la première connexion ║
║  - Gardez ces informations confidentielles             ║
╚════════════════════════════════════════════════════════╝
' AS 'INFORMATIONS DE CONNEXION';

-- Afficher tous les utilisateurs par rôle
SELECT '=== RÉSUMÉ DES UTILISATEURS ===' AS '';
SELECT 
    role,
    COUNT(*) AS nombre,
    SUM(CASE WHEN status = 'ACTIVE' THEN 1 ELSE 0 END) AS actifs,
    SUM(CASE WHEN status = 'BLOCKED' THEN 1 ELSE 0 END) AS bloques
FROM clients
GROUP BY role
ORDER BY 
    CASE role 
        WHEN 'ADMIN' THEN 1 
        WHEN 'AGENT' THEN 2 
        WHEN 'CLIENT' THEN 3 
    END;
