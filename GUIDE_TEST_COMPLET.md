# Guide de Test Complet - WillBank

## 📋 Prérequis Détectés

✅ **Java** : Version 1.8.0_202 (installé)
✅ **Maven** : Version 3.9.9 (installé)
✅ **Node.js** : Version 22.17.1 (installé)
⚠️ **MySQL** : Non détecté dans le PATH
⚠️ **Redis** : Non détecté dans le PATH
⚠️ **RabbitMQ** : Non vérifié

---

## 🔧 Étape 1 : Installer les Services Manquants

### Option A : Installation Complète (Recommandé)

#### 1. MySQL 8.0
- **Télécharger** : https://dev.mysql.com/downloads/mysql/
- **Installer** avec les options par défaut
- **Mot de passe root** : `root` (pour correspondre à la config)
- **Ajouter au PATH** : `C:\Program Files\MySQL\MySQL Server 8.0\bin`

#### 2. Redis (Windows)
- **Télécharger** : https://github.com/microsoftarchive/redis/releases
- **Installer** : Redis-x64-3.0.504.msi
- **Démarrer** : Le service démarre automatiquement

#### 3. RabbitMQ
- **Installer Erlang** d'abord : https://www.erlang.org/downloads
- **Télécharger RabbitMQ** : https://www.rabbitmq.com/install-windows.html
- **Activer le plugin management** :
  ```powershell
  rabbitmq-plugins enable rabbitmq_management
  ```

### Option B : Test Sans Redis/RabbitMQ (Mode Simplifié)

Si vous voulez tester rapidement sans installer Redis et RabbitMQ, vous pouvez désactiver temporairement certaines fonctionnalités.

---

## 🗄️ Étape 2 : Initialiser MySQL

### 2.1 Démarrer MySQL

```powershell
# Vérifier si MySQL est démarré
Get-Service -Name MySQL*

# Démarrer MySQL si nécessaire
Start-Service -Name MySQL80
```

### 2.2 Créer les bases de données

```powershell
# Se connecter à MySQL (remplacer le chemin si nécessaire)
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p

# Ou si MySQL est dans le PATH
mysql -u root -p
```

Puis exécuter :
```sql
-- Créer les bases de données
CREATE DATABASE IF NOT EXISTS client_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS account_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS transaction_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS notification_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Vérifier
SHOW DATABASES;

-- Quitter
EXIT;
```

Ou utiliser le script :
```powershell
mysql -u root -p < init-mysql.sql
```

---

## 🚀 Étape 3 : Démarrer les Services Backend

### 3.1 Compiler le projet

```powershell
# À la racine du projet
mvn clean install -DskipTests
```

### 3.2 Démarrer les services (dans l'ordre)

**Important** : Ouvrir un terminal PowerShell séparé pour chaque service

#### Terminal 1 - Eureka Server (Service Discovery)
```powershell
cd eureka-server
mvn spring-boot:run
```
✅ Attendre le message : "Started EurekaServerApplication"
🌐 Vérifier : http://localhost:8761

#### Terminal 2 - Client Service (Authentification)
```powershell
cd client-service
mvn spring-boot:run
```
✅ Attendre : "Started ClientServiceApplication"
🌐 Swagger : http://localhost:8081/swagger-ui.html

#### Terminal 3 - Account Service
```powershell
cd account-service
mvn spring-boot:run
```
✅ Attendre : "Started AccountServiceApplication"
🌐 Swagger : http://localhost:8082/swagger-ui.html

#### Terminal 4 - Transaction Service
```powershell
cd transaction-service
mvn spring-boot:run
```
✅ Attendre : "Started TransactionServiceApplication"
🌐 Swagger : http://localhost:8083/swagger-ui.html

#### Terminal 5 - Notification Service (Optionnel si pas de RabbitMQ)
```powershell
cd notification-service
mvn spring-boot:run
```
✅ Attendre : "Started NotificationServiceApplication"

#### Terminal 6 - Dashboard Service
```powershell
cd dashboard-composite-service
mvn spring-boot:run
```
✅ Attendre : "Started DashboardCompositeServiceApplication"

#### Terminal 7 - API Gateway (En dernier)
```powershell
cd api-gateway
mvn spring-boot:run
```
✅ Attendre : "Started ApiGatewayApplication"
🌐 Gateway : http://localhost:8080

### 3.3 Vérifier Eureka Dashboard

Ouvrir http://localhost:8761 et vérifier que tous les services sont enregistrés (status UP).

---

## 🎨 Étape 4 : Démarrer le Frontend

### Terminal 8 - Frontend Angular

```powershell
cd frontend-web
npm install  # Si pas encore fait
npm start
```

✅ Attendre : "Compiled successfully"
🌐 Ouvrir : http://localhost:4200

---

## 🧪 Étape 5 : Tests Fonctionnels

### Test 1 : Enregistrement d'un Nouveau Client

#### Via l'interface web :
1. Ouvrir http://localhost:4200
2. Cliquer sur "S'inscrire" ou "Register"
3. Remplir le formulaire :
   - Prénom : `Ahmed`
   - Nom : `Alami`
   - Email : `ahmed@willbank.ma`
   - Mot de passe : `Password123!`
   - Téléphone : `+212612345678`
   - Adresse : `123 Rue Mohammed V, Casablanca`
   - CIN : `AB123456`
4. Cliquer sur "S'inscrire"
5. ✅ Vérifier la redirection vers le dashboard

#### Via cURL (alternative) :
```powershell
curl -X POST http://localhost:8080/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{
    "firstName": "Ahmed",
    "lastName": "Alami",
    "email": "ahmed@willbank.ma",
    "password": "Password123!",
    "phone": "+212612345678",
    "address": "123 Rue Mohammed V, Casablanca",
    "cin": "AB123456"
  }'
```

**Réponse attendue** :
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": 86400000,
  "client": {
    "id": 1,
    "email": "ahmed@willbank.ma",
    "firstName": "Ahmed",
    "lastName": "Alami",
    "role": "CLIENT",
    "status": "ACTIVE"
  }
}
```

### Test 2 : Connexion

#### Via l'interface web :
1. Se déconnecter si connecté
2. Cliquer sur "Se connecter" ou "Login"
3. Entrer :
   - Email : `ahmed@willbank.ma`
   - Mot de passe : `Password123!`
4. Cliquer sur "Se connecter"
5. ✅ Vérifier la redirection vers le dashboard

#### Via cURL :
```powershell
curl -X POST http://localhost:8080/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{
    "email": "ahmed@willbank.ma",
    "password": "Password123!"
  }'
```

### Test 3 : Créer un Compte Bancaire

#### Via cURL (remplacer TOKEN par le token reçu) :
```powershell
curl -X POST http://localhost:8080/api/accounts `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" `
  -d '{
    "clientId": 1,
    "accountType": "SAVINGS"
  }'
```

### Test 4 : Effectuer un Dépôt

```powershell
curl -X POST http://localhost:8080/api/transactions `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" `
  -d '{
    "type": "DEPOSIT",
    "sourceAccountId": 1,
    "amount": 5000.00,
    "description": "Dépôt initial"
  }'
```

### Test 5 : Consulter le Dashboard

```powershell
curl -X GET http://localhost:8080/api/dashboard/1 `
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Test 6 : Vérifier la Base de Données

```sql
-- Se connecter à MySQL
mysql -u root -p

-- Vérifier les clients
USE client_db;
SELECT id, email, firstName, lastName, role, status FROM clients;

-- Vérifier les comptes
USE account_db;
SELECT * FROM accounts;

-- Vérifier les transactions
USE transaction_db;
SELECT * FROM transactions;
```

---

## 🐛 Dépannage

### Problème : Port déjà utilisé

```powershell
# Trouver le processus utilisant le port 8080
netstat -ano | findstr :8080

# Tuer le processus (remplacer PID)
taskkill /PID <PID> /F
```

### Problème : MySQL ne démarre pas

```powershell
# Vérifier le service
Get-Service -Name MySQL*

# Démarrer le service
Start-Service -Name MySQL80

# Ou redémarrer
Restart-Service -Name MySQL80
```

### Problème : Erreur de connexion MySQL

Vérifier dans `application.yml` de chaque service :
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/client_db
    username: root
    password: root  # Changer si différent
```

### Problème : Redis non disponible

**Option 1** : Installer Redis (recommandé)

**Option 2** : Désactiver temporairement Redis dans :
- `api-gateway/src/main/resources/application.yml`
- `account-service/src/main/resources/application.yml`

Commenter les sections Redis :
```yaml
# spring:
#   data:
#     redis:
#       host: localhost
#       port: 6379
```

### Problème : RabbitMQ non disponible

**Option 1** : Installer RabbitMQ (recommandé)

**Option 2** : Ne pas démarrer le notification-service et transaction-service

### Problème : Services ne s'enregistrent pas dans Eureka

1. Vérifier qu'Eureka est démarré en premier
2. Attendre 30 secondes après le démarrage de chaque service
3. Vérifier les logs pour les erreurs de connexion

---

## ✅ Checklist de Vérification

### Services Backend
- [ ] Eureka Server démarré (8761)
- [ ] Client Service démarré (8081)
- [ ] Account Service démarré (8082)
- [ ] Transaction Service démarré (8083)
- [ ] Dashboard Service démarré (8085)
- [ ] API Gateway démarré (8080)
- [ ] Tous les services visibles dans Eureka Dashboard

### Base de Données
- [ ] MySQL démarré
- [ ] 4 bases de données créées
- [ ] Connexion réussie depuis les services

### Frontend
- [ ] npm install exécuté
- [ ] Frontend démarré (4200)
- [ ] Page de login accessible

### Tests Fonctionnels
- [ ] Enregistrement d'un client réussi
- [ ] Connexion réussie
- [ ] Token JWT reçu et stocké
- [ ] Dashboard accessible
- [ ] Création de compte réussie
- [ ] Transaction réussie

---

## 📊 Ordre de Démarrage Résumé

```
1. MySQL (service Windows)
2. Redis (service Windows) - Optionnel
3. RabbitMQ (service Windows) - Optionnel
4. Eureka Server (8761) ⏱️ Attendre 30s
5. Client Service (8081) ⏱️ Attendre 20s
6. Account Service (8082) ⏱️ Attendre 20s
7. Transaction Service (8083) ⏱️ Attendre 20s
8. Notification Service (8084) - Optionnel
9. Dashboard Service (8085) ⏱️ Attendre 20s
10. API Gateway (8080) ⏱️ Attendre 30s
11. Frontend Angular (4200)
```

---

## 🎯 Scénario de Test Complet

### Scénario : Nouveau client effectue un dépôt

1. **Enregistrement** : Créer un compte client via l'interface
2. **Connexion** : Se connecter avec les identifiants
3. **Créer un compte** : Créer un compte SAVINGS
4. **Dépôt** : Effectuer un dépôt de 5000 MAD
5. **Consulter** : Voir le solde mis à jour dans le dashboard
6. **Vérifier BD** : Confirmer les données dans MySQL

---

## 📞 Support

En cas de problème :
1. Vérifier les logs de chaque service
2. Consulter Eureka Dashboard (http://localhost:8761)
3. Tester les endpoints individuellement avec Swagger
4. Vérifier la connexion MySQL

---

**Bonne chance pour les tests ! 🚀**
