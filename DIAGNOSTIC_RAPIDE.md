# 🔍 Diagnostic Rapide - Déblocage Connexion

## ❌ Problème Actuel

Le health check retourne `{"status":"DOWN"}` à cause de Redis, mais **ce n'est pas le vrai problème**.

Le vrai problème: **Le client-service ne répond pas** ou n'est pas démarré.

---

## ✅ Solution: Vérifier et Démarrer les Services

### 1. Vérifier Quels Services Sont Démarrés

Ouvrez Eureka Dashboard dans votre navigateur:
```
http://localhost:8761
```

Vous devriez voir ces services enregistrés:
- ✅ API-GATEWAY
- ✅ CLIENT-SERVICE ← **Important!**
- ✅ ACCOUNT-SERVICE
- ✅ TRANSACTION-SERVICE
- ✅ NOTIFICATION-SERVICE
- ✅ DASHBOARD-COMPOSITE-SERVICE

---

### 2. Si CLIENT-SERVICE N'est PAS dans la Liste

**Le client-service n'est pas démarré!** C'est pour ça que vous ne pouvez pas vous connecter.

#### Démarrer le client-service:

```bash
# Ouvrir un nouveau terminal
cd client-service
mvn spring-boot:run
```

**Attendre** de voir ce message:
```
Started ClientServiceApplication
```

---

### 3. Vérifier la Connexion

Une fois le client-service démarré:

```bash
# Tester le health du client-service directement
curl http://localhost:8081/actuator/health
# Devrait retourner: {"status":"UP"}
```

---

### 4. Se Connecter au Frontend

1. Ouvrir: http://localhost:4200
2. Email: `admin@willbank.com`
3. Mot de passe: `Admin123!`
4. Cliquer "Se connecter"

---

## 🎯 Checklist des Services à Démarrer

Pour que WillBank fonctionne, vous devez avoir **au minimum**:

- [ ] **Eureka Server** (port 8761)
  ```bash
  cd eureka-server
  mvn spring-boot:run
  ```

- [ ] **API Gateway** (port 8080) ✅ Déjà démarré
  ```bash
  cd api-gateway
  mvn spring-boot:run
  ```

- [ ] **Client Service** (port 8081) ← **ESSENTIEL pour la connexion**
  ```bash
  cd client-service
  mvn spring-boot:run
  ```

Les autres services sont optionnels pour juste se connecter.

---

## 🚀 Script de Démarrage Rapide

Au lieu de démarrer manuellement, utilisez:

```bash
# À la racine du projet
start-all.bat
```

Ce script démarre automatiquement tous les services dans l'ordre correct.

---

## 🔍 Diagnostic Détaillé

### Vérifier Eureka
```
http://localhost:8761
```
Regardez la section "Instances currently registered with Eureka"

### Vérifier API Gateway
```bash
curl http://localhost:8080/actuator/gateway/routes
```
Devrait lister toutes les routes

### Vérifier Client Service
```bash
curl http://localhost:8081/actuator/health
```
Devrait retourner `{"status":"UP"}`

### Tester l'Authentification
```bash
curl -X POST http://localhost:8080/api/clients/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@willbank.com\",\"password\":\"Admin123!\"}"
```

---

## ⚠️ Note sur Redis

L'erreur Redis que vous voyez:
```
Redis health check failed
Unable to connect to Redis
```

**N'est PAS bloquante!** L'API Gateway fonctionne sans Redis. Le health check global est DOWN, mais les routes API fonctionnent.

---

## 📝 Résumé

**Votre problème**: Client-service pas démarré

**Solution**: 
1. Vérifier Eureka (http://localhost:8761)
2. Démarrer client-service si absent
3. Attendre qu'il s'enregistre dans Eureka
4. Essayer de se connecter

**OU simplement**:
```bash
start-all.bat
```

Et attendre 2-3 minutes que tous les services démarrent.

---

## ✅ Quand C'est Bon

Vous saurez que tout fonctionne quand:
- ✅ Eureka montre CLIENT-SERVICE
- ✅ `curl http://localhost:8081/actuator/health` retourne UP
- ✅ La page de connexion ne tourne plus indéfiniment
- ✅ Vous pouvez vous connecter avec admin@willbank.com

---

**Prochaine étape**: Vérifiez Eureka et démarrez client-service! 🚀
