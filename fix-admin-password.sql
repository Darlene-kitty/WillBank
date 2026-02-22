-- Fix admin password
USE client_db;

-- Update admin password to Admin123!
-- Copy the hash from the test user
UPDATE clients 
SET password = (SELECT password FROM (SELECT password FROM clients WHERE email = 'testuser@test.com') AS temp)
WHERE email = 'admin@willbank.com';

-- Verify the update
SELECT id, email, role, status, password 
FROM clients 
WHERE email = 'admin@willbank.com';
