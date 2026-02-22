# Architecture Mobile WillBank

## Vue d'ensemble

L'application mobile WillBank est construite avec **React Native** et **Expo Router**, intégrant une authentification JWT complète avec le backend Spring Boot.

## Architecture Client Authentifié

### Principe
Le client s'authentifie une fois et peut ensuite effectuer toutes ses opérations bancaires personnelles via l'application mobile.

## Structure des Services

### 1. Services d'Authentification

#### `services/auth.service.ts`
Gère toutes les opérations d'authentification :
- **login()** - Connexion avec email/mot de passe
- **register()** - Inscription d'un nouveau client
- **refreshToken()** - Rafraîchissement automatique du token
- **changePassword()** - Changement de mot de passe
- **logout()** - Déconnexion
- **isAuthenticated()** - Vérification de l'état d'authentification
- **getCurrentUser()** - Récupération des données utilisateur

#### `services/storage.service.ts`
Gestion du stockage local sécurisé :
- Tokens JWT (access + refresh)
- Données utilisateur
- Utilise AsyncStorage de React Native

### 2. Services API

#### `services/api.service.ts`
Gère toutes les requêtes API authentifiées :
- **getDashboard()** - Récupère le dashboard du client
- **getAccounts()** - Liste des comptes du client
- **getAccountById()** - Détails d'un compte
- **getTransactionsByAccount()** - Historique des transactions
- **createTransfer()** - Créer un virement
- **getClientProfile()** - Profil du client
- **updateClientProfile()** - Mise à jour du profil

**Fonctionnalités clés :**
- Ajout automatique du token JWT dans les headers
- Rafraîchissement automatique du token si expiré
- Gestion des erreurs avec déconnexion automatique si nécessaire

### 3. Configuration API

#### `services/api.config.ts`
Configuration centralisée :
```typescript
BASE_URL: 'http://localhost:8080' // API Gateway
ENDPOINTS: {
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  DASHBOARD: (clientId) => `/api/dashboard/client/${clientId}`,
  ACCOUNTS_BY_CLIENT: (clientId) => `/api/accounts/client/${clientId}`,
  // ... autres endpoints
}
```

## Contextes React

### 1. AuthContext (`contexts/auth-context.tsx`)

Gère l'état global d'authentification :

```typescript
interface AuthContextType {
  client: Client | null;           // Client authentifié
  isLoading: boolean;              // Chargement initial
  isAuthenticated: boolean;        // État d'authentification
  login: (credentials) => Promise<void>;
  register: (data) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}
```

**Utilisation dans les composants :**
```typescript
const { client, isAuthenticated, login, logout } = useAuth();
```

### 2. ThemeContext (`contexts/theme-context.tsx`)

Gère le thème clair/sombre de l'application.

## Types TypeScript

### `types/index.ts`

Définit tous les types de données :

```typescript
// Client authentifié
interface Client {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'CLIENT' | 'ADMIN' | 'AGENT';
  status: 'ACTIVE' | 'BLOCKED' | 'PENDING' | 'SUSPENDED';
}

// Réponse d'authentification
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  client: Client;
}

// Compte bancaire
interface Account {
  id: number;
  accountNumber: string;
  accountType: 'CHECKING' | 'SAVINGS' | 'BUSINESS';
  balance: number;
  currency: string;
  status: 'ACTIVE' | 'BLOCKED' | 'CLOSED';
  clientId: number;
  iban?: string;
}

// Transaction
interface Transaction {
  id: number;
  transactionType: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER' | 'PAYMENT';
  amount: number;
  description: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  sourceAccountId: number;
  destinationAccountId?: number;
  createdAt: string;
}

// Dashboard
interface DashboardData {
  client: Client;
  accounts: Account[];
  totalBalance: number;
  recentTransactions: Transaction[];
  monthlyExpenses: number;
  monthlyIncome: number;
}
```

## Écrans Principaux

### 1. Login (`app/login.tsx`)
- Authentification avec email/mot de passe
- Connexion biométrique (Face ID / Touch ID)
- Validation des champs
- Gestion des erreurs
- Redirection vers le dashboard après connexion

### 2. Register (`app/register.tsx`)
- Inscription complète avec tous les champs requis :
  - Prénom, Nom
  - Email, Téléphone
  - Adresse, CIN
  - Mot de passe
- Validation côté client
- Création automatique du compte après inscription

### 3. Dashboard (`app/(tabs)/index.tsx`)
- **Affichage personnalisé** avec le nom du client
- **Solde total** de tous les comptes
- **Liste des comptes** avec détails
- **Activité récente** (5 dernières transactions)
- **Actions rapides** : Virement, Historique, Bénéficiaires, Profil
- **Pull-to-refresh** pour actualiser les données
- **Protection** : Redirection vers login si non authentifié

### 4. Profile (`app/profile.tsx`)
- Informations du client authentifié
- Changement de mot de passe
- Paramètres de l'application
- Déconnexion

### 5. Transaction History (`app/transaction-history.tsx`)
- Historique complet des transactions
- Filtrage par type et date
- Détails de chaque transaction

### 6. New Transfer (`app/new-transfer.tsx`)
- Formulaire de virement
- Sélection du compte source
- Saisie du bénéficiaire
- Montant et description
- Confirmation avant envoi

## Flux d'Authentification

### 1. Connexion
```
User → Login Screen
  ↓ (email + password)
AuthService.login()
  ↓ POST /api/auth/login
Backend → JWT Tokens + Client Data
  ↓
StorageService.saveTokens()
StorageService.saveUserData()
  ↓
AuthContext.setClient()
  ↓
Router → Dashboard
```

### 2. Requête API Authentifiée
```
Component → ApiService.getDashboard()
  ↓
StorageService.getAccessToken()
  ↓
fetch() with Authorization: Bearer {token}
  ↓
Backend validates JWT
  ↓ (if 401 Unauthorized)
AuthService.refreshToken()
  ↓ (retry request)
  ↓ (if refresh fails)
AuthService.logout() → Login Screen
```

### 3. Rafraîchissement Automatique
```
API Request → 401 Unauthorized
  ↓
ApiService detects expired token
  ↓
StorageService.getRefreshToken()
  ↓
POST /api/auth/refresh
  ↓
New Access Token + Refresh Token
  ↓
StorageService.saveTokens()
  ↓
Retry original request
```

## Sécurité

### 1. Stockage des Tokens
- Utilisation d'**AsyncStorage** (sécurisé sur mobile)
- Tokens jamais exposés dans l'URL
- Nettoyage automatique à la déconnexion

### 2. Protection des Routes
- Vérification de `isAuthenticated` dans les écrans
- Redirection automatique vers login si non authentifié
- Rafraîchissement automatique des tokens expirés

### 3. Gestion des Erreurs
- Affichage d'alertes utilisateur en cas d'erreur
- Déconnexion automatique si le refresh token est invalide
- Logs des erreurs pour le debugging

## Opérations du Client

Le client authentifié peut effectuer les opérations suivantes :

### Consultation
- ✅ Voir son dashboard personnalisé
- ✅ Consulter ses comptes et soldes
- ✅ Voir l'historique de ses transactions
- ✅ Consulter son profil

### Actions
- ✅ Effectuer des virements
- ✅ Gérer ses bénéficiaires
- ✅ Changer son mot de passe
- ✅ Mettre à jour son profil
- ✅ Recevoir des notifications

### Restrictions
- ❌ Ne peut pas voir les comptes d'autres clients
- ❌ Ne peut pas effectuer d'opérations administratives
- ❌ Ne peut pas accéder aux données sans authentification

## Installation des Dépendances

```bash
npm install @react-native-async-storage/async-storage
```

## Configuration

### 1. Modifier l'URL de l'API

Dans `services/api.config.ts` :
```typescript
export const API_CONFIG = {
  BASE_URL: 'http://votre-serveur:8080', // Modifier selon votre environnement
  // ...
};
```

### 2. Variables d'environnement (optionnel)

Créer un fichier `.env` :
```
API_BASE_URL=http://localhost:8080
```

## Tests

### Test de Connexion
1. Lancer l'application : `npm start`
2. Créer un compte via l'écran Register
3. Se connecter avec les identifiants
4. Vérifier que le dashboard affiche les données du client

### Test des Opérations
1. Consulter les comptes
2. Effectuer un virement
3. Voir l'historique des transactions
4. Modifier le profil
5. Se déconnecter

## Debugging

### Logs
Les services loguent les erreurs dans la console :
```typescript
console.error('Erreur lors du chargement du dashboard:', error);
```

### Vérifier les Tokens
```typescript
import { StorageService } from '@/services/storage.service';

// Dans un composant
const token = await StorageService.getAccessToken();
console.log('Token:', token);
```

### Vérifier l'État d'Authentification
```typescript
const { client, isAuthenticated } = useAuth();
console.log('Client:', client);
console.log('Authenticated:', isAuthenticated);
```

## Améliorations Futures

### Fonctionnalités
- [ ] Notifications push en temps réel
- [ ] Authentification biométrique native
- [ ] Mode hors ligne avec synchronisation
- [ ] Gestion des cartes bancaires
- [ ] Paiements par QR code
- [ ] Chat avec le support

### Sécurité
- [ ] Chiffrement des données sensibles
- [ ] Détection de jailbreak/root
- [ ] Timeout de session automatique
- [ ] Authentification à deux facteurs (2FA)
- [ ] Révocation des tokens côté serveur

### Performance
- [ ] Cache des données avec React Query
- [ ] Optimisation des images
- [ ] Lazy loading des écrans
- [ ] Pagination des listes

## Support

Pour toute question ou problème :
- Consulter la documentation du backend : `client-service/AUTHENTICATION_README.md`
- Vérifier les logs de l'application
- Tester les endpoints avec Postman

---

**Version**: 1.0.0  
**Date**: Décembre 2025  
**Auteur**: WillBank Development Team
