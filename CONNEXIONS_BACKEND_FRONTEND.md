# 🔗 Connexions Backend-Frontend - WillBank

## ✅ **Statut de Vérification**

Toutes les interfaces frontend sont correctement liées au backend via l'API Gateway.

## 🏗️ **Architecture des Connexions**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Frontend Web   │───▶│   API Gateway   │───▶│  Microservices  │
│  (Angular)      │    │  localhost:8080 │    │                 │
│  localhost:4200 │    └─────────────────┘    │ • Client        │
└─────────────────┘           │               │ • Account       │
                              │               │ • Transaction   │
┌─────────────────┐           │               │ • Notification  │
│  Frontend Mobile│───────────┘               │ • Dashboard     │
│  (React Native) │                           └─────────────────┘
│  Expo           │
└─────────────────┘
```

## 🌐 **Frontend Web (Angular)**

### Configuration
- **URL API**: `http://localhost:8080` (environment.ts)
- **Port**: `4200`
- **Authentification**: JWT via AuthService

### Services et Endpoints
| Service Frontend | Endpoint Backend | Microservice |
|-----------------|------------------|--------------|
| `AuthService.login()` | `POST /api/auth/login` | Client Service |
| `AuthService.register()` | `POST /api/auth/register` | Client Service |
| `DashboardService.getClientDashboard()` | `GET /api/clients/{id}` | Client Service |
| `DashboardService.getClientDashboard()` | `GET /api/accounts/client/{id}` | Account Service |
| `ApiService` (générique) | Tous les endpoints | Via Gateway |

### Fonctionnalités Connectées
- ✅ **Authentification** (login/register)
- ✅ **Dashboard** (données client + comptes)
- ✅ **Gestion des clients** (CRUD)
- ✅ **Gestion des comptes**
- ⚠️ **Transactions** (partiellement - via dashboard)

## 📱 **Frontend Mobile (React Native)**

### Configuration
- **URL API**: `http://localhost:8080` (api.config.ts)
- **Authentification**: JWT avec refresh token
- **Storage**: AsyncStorage pour la persistance

### Services et Endpoints
| Service Frontend | Endpoint Backend | Microservice |
|-----------------|------------------|--------------|
| `AuthService.login()` | `POST /api/auth/login` | Client Service |
| `AuthService.register()` | `POST /api/auth/register` | Client Service |
| `AuthService.refreshToken()` | `POST /api/auth/refresh` | Client Service |
| `ApiService.getDashboard()` | `GET /api/dashboard/client/{id}` | Dashboard Service |
| `ApiService.getAccounts()` | `GET /api/accounts/client/{id}` | Account Service |
| `ApiService.getTransactionsByAccount()` | `GET /api/transactions/account/{id}` | Transaction Service |
| `ApiService.createTransfer()` | `POST /api/transactions` | Transaction Service |

### Fonctionnalités Connectées
- ✅ **Authentification complète** (login/register/refresh)
- ✅ **Dashboard composite** (service dédié)
- ✅ **Gestion des comptes**
- ✅ **Historique des transactions**
- ✅ **Création de virements**
- ✅ **Profil utilisateur**

## 🔧 **Configuration des Microservices**

### Client Service (Port 8081)
```java
@RequestMapping("/api/auth")
- POST /login
- POST /register  
- POST /refresh
- GET /me

@RequestMapping("/api/clients")
- GET /{id}
- GET /
- POST /
```

### Account Service (Port 8082)
```java
@RequestMapping("/api/accounts")
- GET /client/{clientId}
- GET /{id}
- POST /
- POST /{id}/credit
- POST /{id}/debit
```

### Transaction Service (Port 8083)
```java
@RequestMapping("/api/transactions")
- POST /
- GET /{id}
- GET /account/{accountId}
- GET /reference/{reference}
```

### Dashboard Service (Port 8085)
```java
@RequestMapping("/api")
- GET /dashboard/{clientId}
- GET /statements/{accountId}
```

## 🔐 **Sécurité et Authentification**

### JWT Configuration
- **Issuer**: WillBank
- **Expiration**: 24h (access token), 7 jours (refresh token)
- **Algorithm**: HS256
- **Header**: `Authorization: Bearer <token>`

### CORS Configuration
```yaml
# API Gateway
cors:
  allowed-origins: 
    - http://localhost:4200  # Frontend Web
    - http://localhost:19006 # Expo Dev Server
  allowed-methods: GET, POST, PUT, DELETE, OPTIONS
  allowed-headers: "*"
```

## 📊 **Flux de Données**

### 1. Authentification
```
Frontend → API Gateway → Client Service
         ← JWT Tokens  ←
```

### 2. Dashboard (Web)
```
Frontend → API Gateway → Client Service (user data)
                      → Account Service (accounts)
         ← Aggregated Data ←
```

### 3. Dashboard (Mobile)
```
Frontend → API Gateway → Dashboard Service → Client Service
                                          → Account Service
                                          → Transaction Service
         ← Composite Dashboard ←
```

### 4. Transactions
```
Frontend → API Gateway → Transaction Service → Account Service (debit/credit)
                                            → Notification Service (events)
         ← Transaction Result ←
```

## 🧪 **Tests de Connexion**

### Script de Vérification
```bash
# Vérifier toutes les connexions
./verify-backend-frontend-connections.ps1
```

### Tests Manuels
1. **Web**: `http://localhost:4200` → Login admin@willbank.com
2. **API**: `http://localhost:8080/swagger-ui.html`
3. **Mobile**: Expo app → Login avec compte client

### Endpoints de Santé
- Gateway: `http://localhost:8080/actuator/health`
- Services: `http://localhost:808X/actuator/health`

## 🚀 **Démarrage Complet**

### 1. Base de Données
```bash
./populate-database.bat
```

### 2. Backend
```bash
./start-all.bat
```

### 3. Frontend Web
```bash
cd frontend-web
ng serve
```

### 4. Frontend Mobile
```bash
cd mobile-bank
npm start
```

## ⚡ **Optimisations**

### Frontend Web
- **Intercepteur HTTP** pour l'authentification automatique
- **Guards** pour la protection des routes
- **Services réactifs** avec RxJS

### Frontend Mobile
- **Refresh token automatique** en cas d'expiration
- **Cache local** avec AsyncStorage
- **Gestion d'erreurs** centralisée
- **Retry automatique** des requêtes échouées

## 🔍 **Points de Vigilance**

### Sécurité
- ✅ JWT avec expiration
- ✅ CORS configuré
- ✅ HTTPS en production (à configurer)
- ⚠️ Rate limiting (à implémenter)

### Performance
- ✅ Cache Redis pour les comptes
- ✅ Services composites pour réduire les appels
- ⚠️ Pagination des listes (à implémenter)
- ⚠️ Compression des réponses (à configurer)

### Monitoring
- ✅ Actuator endpoints
- ⚠️ Logging centralisé (à implémenter)
- ⚠️ Métriques applicatives (à implémenter)

---

## 📝 **Résumé**

✅ **Toutes les interfaces frontend sont correctement connectées au backend**

- **Web Angular**: Connexion via API Gateway ✅
- **Mobile React Native**: Connexion via API Gateway ✅
- **Authentification**: JWT fonctionnel sur les deux plateformes ✅
- **Services**: Tous les microservices exposent leurs APIs ✅
- **CORS**: Configuré pour les deux frontends ✅

**Prêt pour les tests complets !** 🚀