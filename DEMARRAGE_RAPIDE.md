# 🚀 Démarrage Rapide - WillBank

## ✅ Statut Actuel

- ✅ Java 1.8 installé
- ✅ Maven 3.9.9 installé
- ✅ Node.js 22.17.1 installé
- ✅ MySQL service démarré (service `mysql`)
- ⚠️ Redis non installé (optionnel pour les tests de base)
- ⚠️ RabbitMQ non installé (optionnel pour les tests de base)

---

## 📝 Étape 1 : Créer les Bases de Données MySQL

### Option A : Via le script automatique (Recommandé)

Double-cliquer sur le fichier : **`test-mysql-connection.bat`**

Entrer le mot de passe root MySQL quand demandé.

### Option B : Manuellement

1. Ouvrir MySQL Workbench
2. Se connecter à MySQL (localhost, root)
3. Exécuter le script `create-databases.sql`

### Option C : Via ligne de commande

```powershell
& "C:\Program Files\MySQL\MySQL Workbench 8.0 CE\mysql.exe" -u root -p < create-databases.sql
```

**Vérification** : Vous devriez voir 4 bases créées :
- `client_db`
- `account_db`
- `transaction_db`
- `notification_db`

---

## 🔨 Étape 2 : Compiler le Projet

```powershell
mvn clean install -DskipTests
```

⏱️ Durée : 2-5 minutes

---

## 🚀 Étape 3 : Démarrer les Services Backend

**Important** : Ouvrir un terminal PowerShell séparé pour chaque service et les démarrer dans cet ordre.

### Terminal 1 - Eureka Server (Service Discovery)

```powershell
cd eureka-server
mvn spring-boot:run
```

✅ **Attendre** le message : `Started EurekaServerApplication`
🌐 **Vérifier** : http://localhost:8761

⏱️ **Attendre 30 secondes** avant de démarrer les autres services

---

### Terminal 2 - Client Service (Authentification)

```powershell
cd client-service
mvn spring-boot:run
```

✅ **Attendre** : `Started ClientServiceApplication`
🌐 **Swagger** : http://localhost:8081/swagger-ui.html

---

### Terminal 3 - Account Service

```powershell
cd account-service
mvn spring-boot:run
```

✅ **Attendre** : `Started AccountServiceApplication`
🌐 **Swagger** : http://localhost:8082/swagger-ui.html

**Note** : Si erreur Redis, voir section Dépannage ci-dessous

---

### Terminal 4 - Transaction Service

```powershell
cd transaction-service
mvn spring-boot:run
```

✅ **Attendre** : `Started TransactionServiceApplication`
🌐 **Swagger** : http://localhost:8083/swagger-ui.html

**Note** : Si erreur RabbitMQ, voir section Dépannage ci-dessous

---

### Terminal 5 - Dashboard Service

```powershell
cd dashboard-composite-service
mvn spring-boot:run
```

✅ **Attendre** : `Started DashboardCompositeServiceApplication`
🌐 **Swagger** : http://localhost:8085/swagger-ui.html

---

### Terminal 6 - API Gateway

```powershell
cd api-gateway
mvn spring-boot:run
```

✅ **Attendre** : `Started ApiGatewayApplication`
🌐 **Gateway** : http://localhost:8080

**Note** : Si erreur Redis, voir section Dépannage ci-dessous

---

### ✅ Vérification des Services

Ouvrir **Eureka Dashboard** : http://localhost:8761

Vous devriez voir tous les services enregistrés avec le statut **UP** :
- CLIENT-SERVICE
- ACCOUNT-SERVICE
- TRANSACTION-SERVICE
- DASHBOARD-COMPOSITE-SERVICE
- API-GATEWAY

---

## 🎨 Étape 4 : Démarrer le Frontend

### Terminal 7 - Frontend Angular

```powershell
cd frontend-web
npm start
```

✅ **Attendre** : `Compiled successfully`
🌐 **Ouvrir** : http://localhost:4200

---

## 🧪 Étape 5 : Premier Test

### Test via l'Interface Web

1. **Ouvrir** : http://localhost:4200
2. **Cliquer** sur "S'inscrire" ou "Register"
3. **Remplir** le formulaire :
   - Prénom : `Ahmed`
   - Nom : `Alami`
   - Email : `ahmed@willbank.ma`
   - Mot de passe : `Password123!`
   - Téléphone : `+212612345678`
   - Adresse : `123 Rue Mohammed V, Casablanca`
   - CIN : `AB123456`
4. **Cliquer** sur "S'inscrire"
5. ✅ **Vérifier** la redirection vers le dashboard

### Test via cURL (Alternative)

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

**Réponse attendue** : Un objet JSON avec `accessToken`, `refreshToken` et les infos du client.

---

## 🐛 Dépannage

### Erreur : Redis Connection Refused

**Symptôme** : `Unable to connect to Redis`

**Solution 1** : Installer Redis (recommandé)
- Télécharger : https://github.com/microsoftarchive/redis/releases
- Installer Redis-x64-3.0.504.msi
- Le service démarre automatiquement

**Solution 2** : Désactiver temporairement Redis

Éditer ces fichiers et commenter les sections Redis :

**`api-gateway/src/main/resources/application.yml`** :
```yaml
# spring:
#   data:
#     redis:
#       host: localhost
#       port: 6379
```

**`account-service/src/main/resources/application.yml`** :
```yaml
# spring:
#   data:
#     redis:
#       host: localhost
#       port: 6379
#   cache:
#     type: redis
```

Puis redémarrer les services concernés.

---

### Erreur : RabbitMQ Connection Refused

**Symptôme** : `Failed to connect to RabbitMQ`

**Solution 1** : Installer RabbitMQ (recommandé)
1. Installer Erlang : https://www.erlang.org/downloads
2. Installer RabbitMQ : https://www.rabbitmq.com/install-windows.html
3. Activer le plugin management :
   ```powershell
   rabbitmq-plugins enable rabbitmq_management
   ```

**Solution 2** : Ne pas démarrer transaction-service et notification-service

Les autres services fonctionneront normalement.

---

### Erreur : Port Already in Use

**Symptôme** : `Port 8080 is already in use`

**Solution** :
```powershell
# Trouver le processus
netstat -ano | findstr :8080

# Tuer le processus (remplacer PID)
taskkill /PID <PID> /F
```

---

### Erreur : MySQL Access Denied

**Symptôme** : `Access denied for user 'root'@'localhost'`

**Solution** : Vérifier le mot de passe dans les fichiers `application.yml` :

```yaml
spring:
  datasource:
    username: root
    password: root  # Changer si votre mot de passe est différent
```

---

### Services ne s'enregistrent pas dans Eureka

**Solution** :
1. Vérifier qu'Eureka est bien démarré en premier
2. Attendre 30-60 secondes après le démarrage de chaque service
3. Rafraîchir la page Eureka Dashboard

---

## 📊 Résumé de l'Ordre de Démarrage

```
1. MySQL (déjà démarré) ✅
2. Créer les bases de données
3. Compiler le projet (mvn clean install)
4. Eureka Server (8761) ⏱️ Attendre 30s
5. Client Service (8081) ⏱️ Attendre 20s
6. Account Service (8082) ⏱️ Attendre 20s
7. Transaction Service (8083) ⏱️ Attendre 20s
8. Dashboard Service (8085) ⏱️ Attendre 20s
9. API Gateway (8080) ⏱️ Attendre 30s
10. Frontend Angular (4200)
```

---

## 🎯 URLs Importantes

| Service | URL |
|---------|-----|
| Frontend | http://localhost:4200 |
| API Gateway | http://localhost:8080 |
| Eureka Dashboard | http://localhost:8761 |
| Client Service Swagger | http://localhost:8081/swagger-ui.html |
| Account Service Swagger | http://localhost:8082/swagger-ui.html |
| Transaction Service Swagger | http://localhost:8083/swagger-ui.html |
| Dashboard Service Swagger | http://localhost:8085/swagger-ui.html |

---

## ✅ Checklist de Démarrage

- [ ] MySQL démarré
- [ ] Bases de données créées (4 bases)
- [ ] Projet compilé (mvn clean install)
- [ ] Eureka Server démarré et accessible
- [ ] Client Service démarré
- [ ] Account Service démarré
- [ ] Transaction Service démarré
- [ ] Dashboard Service démarré
- [ ] API Gateway démarré
- [ ] Tous les services visibles dans Eureka (status UP)
- [ ] Frontend démarré
- [ ] Test d'enregistrement réussi

---

**Prêt à démarrer ? Commencez par l'Étape 1 ! 🚀**
