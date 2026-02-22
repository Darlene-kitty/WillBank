# 🔐 Créer un Administrateur WillBank

## ⚡ Méthode Rapide (Recommandée)

### Option 1: Script Automatique
```bash
# Double-cliquer sur:
create-admin.bat
```

### Option 2: Ligne de Commande
```bash
cd C:\Users\surface\willbank\WillBank
mysql -u root -p < create-admin.sql
```

### Option 3: MySQL Workbench
1. Ouvrir MySQL Workbench
2. File → Open SQL Script → `create-admin.sql`
3. Cliquer sur Execute ⚡

---

## 🔑 Identifiants Créés

| Rôle | Email | Mot de passe | Accès |
|------|-------|--------------|-------|
| **ADMIN** | admin@willbank.com | Admin123! | Frontend Web |
| CLIENT | client@willbank.com | Client123! | App Mobile |
| AGENT | agent@willbank.com | Agent123! | Frontend Web (limité) |

---

## ✅ Vérification

```sql
-- Dans MySQL
SELECT id, email, role, status FROM client_db.clients WHERE role = 'ADMIN';
```

---

## 🚀 Utilisation

1. **Démarrer le backend**: `start-all.bat`
2. **Démarrer le frontend**: `cd frontend-web && npm start`
3. **Se connecter**: http://localhost:4200
   - Email: `admin@willbank.com`
   - Mot de passe: `Admin123!`

---

## 🔧 Commandes Utiles

### Promouvoir un client en admin
```sql
UPDATE client_db.clients SET role = 'ADMIN' WHERE email = 'email@example.com';
```

### Réinitialiser le mot de passe
```sql
UPDATE client_db.clients 
SET password = '$2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta' 
WHERE email = 'admin@willbank.com';
-- Mot de passe: Admin123!
```

---

## ❓ Problèmes Courants

### "Database doesn't exist"
```bash
mysql -u root -p < create-databases.sql
```

### "Table 'clients' doesn't exist"
```bash
# Démarrer le client-service une fois pour créer les tables
cd client-service
mvn spring-boot:run
```

### "Duplicate entry"
➡️ L'admin existe déjà, utilisez les identifiants ci-dessus

---

## 📚 Documentation

- **Démarrage**: `DEMARRAGE_RAPIDE.md`
- **Connexion**: `GUIDE_CONNEXION.md`
- **Vérification**: `VERIFICATION_COMPLETE_FRONTEND_BACKEND.md`
