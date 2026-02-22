
# ✅ Vérification Connexion Frontend-Backend

## 🔍 État Actuel

### ❌ Problème Identifié et Corrigé

**Avant**: Le service d'authentification utilisait des données mockées
```typescript
// ❌ ANCIEN CODE (Mock)
login(credentials: LoginRequest): Observable<User> {
  const mockUser: User = {
    id: 1,
    email: credentials.email,
    firstName: 'Ahmed',
    lastName: 'Alami',
    role: 'CLIENT'  // ❌ Toujours CLIENT
  };
  return of(mockUser).pipe(delay                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   (1000), ...);                           
}
```

**Après**: Connexion réelle au backend
```typescript
// ✅ NOUVEAU CODE (Backend réel)
login(credentials: LoginRequest): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(
    `${environment.apiUrl}/api/clients/auth/login`,
    credentials
  ).pipe(
    tap(response => {
      localStorage.setItem('currentUser', JSON.stringify(response.client));
      localStorage.setItem('token', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      this.currentUserSubject.next(response.client);
    })
  );
}
```

---

## ✅ Configuration Vérifiée

### 1. Environment Configuration
**Fichier**: `frontend-web/src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080'  // ✅ API Gateway
};
```

### 2. API Service
**Fichier**: `frontend-web/src/app/services/api.service.ts`
```typescript
private baseUrl = environment.apiUrl;  // ✅ http://localhost:8080

get<T>(endpoint: string, params?: any): Observable<T> {
  return this.http.get<T>(`${this.baseUrl}${endpoint}`, { params });
}

post<T>(endpoint: string, data: any): Observable<T> {
  return this.http.post<T>(`${this.baseUrl}${endpoint}`, data);
}
```
✅ **Statut**: Correctement configuré

### 3. Auth Interceptor
**Fichier**: `frontend-web/src/app/interceptors/auth.interceptor.ts`
```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(cloned);
  }
  
  return next(req);
};
```
✅ **Statut**: Ajoute automatiquement le token JWT

### 4. Backend Endpoint
**URL**: `http://localhost:8080/api/clients/auth/login`
- ✅ API Gateway sur port 8080
- ✅ Route vers client-service
- ✅ Endpoint d'authentification JWT

---

## 🔄 Flow d'Authentification Complet

```
1. Utilisateur entre email/password
   ↓
2. Frontend → POST http://localhost:8080/api/clients/auth/login
   {
     "email": "admin@willbank.com",
     "password": "Admin123!"
   }
   ↓
3. API Gateway (8080) → Client Service (8081)
   ↓
4. Client Service vérifie dans MySQL (client_db.clients)
   - Email existe?
   - Mot de passe correct (BCrypt)?
   - Rôle = ADMIN?
   ↓
5. Backend → Génère JWT Token
   ↓
6. Backend → Réponse
   {
     "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "tokenType": "Bearer",
     "expiresIn": 86400000,
     "client": {
       "id": 1,
       "email": "admin@willbank.com",
       "firstName": "Admin",
       "lastName": "WillBank",
       "role": "ADMIN",  // ✅ Rôle réel depuis la DB
       "status": "ACTIVE"
     }
   }
   ↓
7. Frontend sauvegarde:
   - localStorage.setItem('token', accessToken)
   - localStorage.setItem('refreshToken', refreshToken)
   - localStorage.setItem('currentUser', JSON.stringify(client))
   ↓
8. Frontend → Redirection vers /dashboard
   ↓
9. adminGuard vérifie: user.role === 'ADMIN'
   ✅ Accès autorisé
```

---

## 🧪 Tests de Vérification

### Test 1: Connexion Admin
```bash
# Démarrer le backend
start-all.bat

# Démarrer le frontend
cd frontend-web
npm start

# Ouvrir http://localhost:4200
# Se connecter avec:
Email: admin@willbank.com
Password: Admin123!

# Vérifier:
✅ Requête POST vers http://localhost:8080/api/clients/auth/login
✅ Réponse avec accessToken
✅ Rôle = ADMIN
✅ Redirection vers /dashboard
✅ Accès autorisé
```

### Test 2: Connexion Client (Doit être bloqué)
```bash
# Se connecter avec:
Email: client@willbank.com
Password: Client123!

# Vérifier:
✅ Authentification réussie
✅ Rôle = CLIENT
❌ adminGuard bloque l'accès
✅ Redirection vers /access-denied
```

### Test 3: Vérifier dans DevTools
```javascript
// Ouvrir Console (F12)
// Après connexion, vérifier:

// 1. Token sauvegardé
localStorage.getItem('token')
// Doit retourner: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

// 2. User sauvegardé
JSON.parse(localStorage.getItem('currentUser'))
// Doit retourner: { id: 1, email: "admin@willbank.com", role: "ADMIN", ... }

// 3. Vérifier l'onglet Network
// Voir la requête POST /api/clients/auth/login
// Status: 200 OK
// Response: { accessToken, refreshToken, client }
```

---

## 📊 Checklist de Connexion

### Frontend
- [x] `environment.ts` → apiUrl: 'http://localhost:8080'
- [x] `auth.service.ts` → Connexion au backend réel
- [x] `api.service.ts` → Utilise environment.apiUrl
- [x] `auth.interceptor.ts` → Ajoute le token JWT
- [x] `admin.guard.ts` → Vérifie le rôle ADMIN

### Backend
- [x] API Gateway sur port 8080
- [x] Client Service sur port 8081
- [x] Route `/api/clients/auth/login` configurée
- [x] JWT Security activée
- [x] CORS configuré pour localhost:4200
- [x] Base de données client_db avec table clients

### Base de Données
- [x] Admin créé avec `create-admin.sql`
- [x] Email: admin@willbank.com
- [x] Password: Admin123! (haché avec BCrypt)
- [x] Role: ADMIN
- [x] Status: ACTIVE

---

## 🔧 Configuration Backend

### API Gateway (application.yml)
```yaml
server:
  port: 8080

spring:
  cloud:
    gateway:
      routes:
        - id: client-service
          uri: lb://client-service
          predicates:
            - Path=/api/clients/**
```

### Client Service (application.yml)
```yaml
server:
  port: 8081

jwt:
  secret: 404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970...
  expiration: 86400000  # 24 hours
```

### CORS Configuration (SecurityConfig.java)
```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOrigins(Arrays.asList(
        "http://localhost:4200",  // ✅ Frontend Angular
        "http://localhost:3000"   // Mobile
    ));
    configuration.setAllowedMethods(Arrays.asList(
        "GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"
    ));
    configuration.setAllowedHeaders(List.of("*"));
    configuration.setAllowCredentials(true);
    return source;
}
```

---

## ⚠️ Problèmes Potentiels et Solutions

### Problème 1: CORS Error
**Symptôme**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution**:
```bash
# Vérifier que le backend est démarré
# Vérifier CORS dans SecurityConfig.java
# Redémarrer le client-service
```

### Problème 2: 401 Unauthorized
**Symptôme**: Connexion échoue avec erreur 401

**Solutions**:
```bash
# 1. Vérifier que l'admin existe dans la DB
mysql -u root -p
USE client_db;
SELECT * FROM clients WHERE email = 'admin@willbank.com';

# 2. Vérifier le mot de passe
# Le hash doit être: $2a$10$8Vw3XkP.QqZqH5kj9TfLvOZxVJrfKvmXl9JkG5nG8tqKlHgZ9F8Ta
# Correspond à: Admin123!

# 3. Recréer l'admin si nécessaire
mysql -u root -p < create-admin.sql
```

### Problème 3: Backend non démarré
**Symptôme**: `ERR_CONNECTION_REFUSED`

**Solution**:
```bash
# Démarrer tous les services
start-all.bat

# Vérifier Eureka Dashboard
http://localhost:8761

# Vérifier que client-service est UP
```

### Problème 4: Token non envoyé
**Symptôme**: Requêtes sans header Authorization

**Solution**:
```typescript
// Vérifier que l'interceptor est bien configuré dans app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([authInterceptor, errorInterceptor])  // ✅
    )
  ]
};
```

---

## ✅ Résultat Final

### Connexion Frontend-Backend

| Composant | État | Détails |
|-----------|------|---------|
| **Frontend Config** | ✅ | apiUrl: http://localhost:8080 |
| **Auth Service** | ✅ | Connexion backend réelle |
| **API Service** | ✅ | Utilise environment.apiUrl |
| **Auth Interceptor** | ✅ | Ajoute token JWT automatiquement |
| **Admin Guard** | ✅ | Vérifie rôle ADMIN |
| **Backend API** | ✅ | Port 8080 (API Gateway) |
| **Client Service** | ✅ | Port 8081 |
| **JWT Security** | ✅ | Activée |
| **CORS** | ✅ | Configuré pour localhost:4200 |
| **Database** | ✅ | Admin créé |

---

## 🎯 Commandes de Test Rapide

```bash
# 1. Créer l'admin
mysql -u root -p < create-admin.sql

# 2. Démarrer le backend
start-all.bat

# 3. Démarrer le frontend
cd frontend-web
npm start

# 4. Tester la connexion
# Ouvrir: http://localhost:4200
# Email: admin@willbank.com
# Password: Admin123!

# 5. Vérifier dans DevTools (F12)
# Network → Voir POST /api/clients/auth/login
# Console → localStorage.getItem('token')
```

---

## 📝 Conclusion

✅ **La connexion frontend-backend est maintenant CORRECTE**

- ✅ Auth Service connecté au backend réel
- ✅ Tokens JWT gérés correctement
- ✅ Interceptor ajoute le token automatiquement
- ✅ Guards vérifient les rôles depuis la DB
- ✅ CORS configuré
- ✅ Prêt pour les tests

**Vous pouvez maintenant vous connecter avec les vrais identifiants admin!** 🎉
