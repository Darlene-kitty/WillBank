# 🚀 Commandes Rapides - WillBank Mobile

## Installation

```bash
# Installer toutes les dépendances
npm install

# Installer AsyncStorage (si pas déjà fait)
npm install @react-native-async-storage/async-storage
```

## Démarrage

```bash
# Démarrer le serveur de développement
npm start

# Démarrer sur Android
npm run android

# Démarrer sur iOS
npm run ios

# Démarrer sur Web
npm run web

# Nettoyer le cache et redémarrer
npm start -- --clear
```

## Développement

```bash
# Vérifier les erreurs TypeScript
npx tsc --noEmit

# Linter le code
npm run lint

# Formater le code (si prettier configuré)
npx prettier --write "**/*.{ts,tsx,js,jsx,json}"
```

## Debugging

```bash
# Ouvrir le menu de debug (dans l'émulateur)
# Android: Ctrl + M (Windows) ou Cmd + M (Mac)
# iOS: Cmd + D

# Recharger l'application
# Android: R + R (double tap)
# iOS: Cmd + R

# Activer le Fast Refresh
# Activé par défaut dans Expo
```

## Tests Backend

```bash
# Tester l'inscription
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "Password123!",
    "phone": "+33612345678",
    "address": "123 Test Street",
    "cin": "AB123456"
  }'

# Tester la connexion
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!"
  }'

# Tester le dashboard (remplacer TOKEN et CLIENT_ID)
curl -X GET http://localhost:8080/api/dashboard/client/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Commandes Utiles

```bash
# Voir les logs en temps réel
npx expo start --dev-client

# Générer un build de production
# Android
eas build --platform android

# iOS
eas build --platform ios

# Publier sur Expo
eas update

# Vérifier la configuration
npx expo-doctor
```

## Résolution de Problèmes

```bash
# Nettoyer complètement le projet
rm -rf node_modules
npm install
npm start -- --clear

# Réinitialiser le cache Metro
npx expo start -c

# Réinitialiser AsyncStorage (dans le code)
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.clear();

# Vérifier les ports utilisés
# Windows
netstat -ano | findstr :8081
netstat -ano | findstr :19000

# Linux/Mac
lsof -i :8081
lsof -i :19000
```

## Configuration Android Emulator

```bash
# Lister les émulateurs disponibles
emulator -list-avds

# Démarrer un émulateur spécifique
emulator -avd Pixel_5_API_30

# Installer l'APK sur l'émulateur
adb install app-release.apk

# Voir les logs Android
adb logcat
```

## Configuration iOS Simulator

```bash
# Lister les simulateurs disponibles
xcrun simctl list devices

# Démarrer un simulateur spécifique
open -a Simulator --args -CurrentDeviceUDID DEVICE_UDID

# Installer l'app sur le simulateur
xcrun simctl install booted path/to/app.app
```

## Variables d'Environnement

```bash
# Créer un fichier .env (optionnel)
echo "API_BASE_URL=http://localhost:8080" > .env

# Utiliser dans le code
import Constants from 'expo-constants';
const API_URL = Constants.expoConfig?.extra?.apiUrl || 'http://localhost:8080';
```

## Git

```bash
# Créer une branche pour une nouvelle fonctionnalité
git checkout -b feature/nom-fonctionnalite

# Commit avec message descriptif
git add .
git commit -m "feat: ajout de la fonctionnalité X"

# Push vers le remote
git push origin feature/nom-fonctionnalite
```

## Documentation

```bash
# Générer la documentation TypeScript (si configuré)
npx typedoc --out docs src

# Ouvrir la documentation
open docs/index.html
```

## Performance

```bash
# Analyser la taille du bundle
npx expo export --dump-sourcemap

# Profiler les performances
# Activer le profiler dans React DevTools
# Puis utiliser l'onglet Profiler
```

## Raccourcis Clavier (Expo)

```
a - Ouvrir sur Android
i - Ouvrir sur iOS
w - Ouvrir sur Web
r - Recharger l'application
m - Basculer le menu
d - Ouvrir les DevTools
j - Ouvrir le debugger
c - Nettoyer le cache
? - Afficher l'aide
```

## Commandes Backend (Rappel)

```bash
# Démarrer tous les services
start-all.bat  # Windows
./start-all.sh  # Linux/Mac

# Vérifier Eureka
http://localhost:8761

# Vérifier API Gateway
http://localhost:8080/actuator/health

# Vérifier Client Service
http://localhost:8081/actuator/health
```

## Postman Collection

```bash
# Importer la collection Postman
# Fichier: WillBank_Client_Service.postman_collection.json

# Variables d'environnement Postman
base_url: http://localhost:8080
access_token: (sera rempli automatiquement après login)
refresh_token: (sera rempli automatiquement après login)
```

## Astuces

### Changer l'URL de l'API rapidement

```typescript
// services/api.config.ts
export const API_CONFIG = {
  // Développement local
  BASE_URL: 'http://localhost:8080',
  
  // Android Emulator
  // BASE_URL: 'http://10.0.2.2:8080',
  
  // Appareil physique (remplacer par votre IP)
  // BASE_URL: 'http://192.168.1.100:8080',
  
  // Production
  // BASE_URL: 'https://api.willbank.com',
};
```

### Débugger les requêtes API

```typescript
// Ajouter dans api.service.ts
console.log('Request URL:', url);
console.log('Request Headers:', headers);
console.log('Request Body:', body);
console.log('Response:', response);
```

### Vider le cache AsyncStorage

```typescript
// Dans un composant ou écran
import { StorageService } from '@/services/storage.service';

const clearStorage = async () => {
  await StorageService.clearAll();
  console.log('Storage cleared!');
};
```

### Tester sans backend

```typescript
// Créer des données mockées dans le service
const mockDashboard: DashboardData = {
  client: { /* ... */ },
  accounts: [ /* ... */ ],
  totalBalance: 1000,
  recentTransactions: [ /* ... */ ],
};

// Retourner les données mockées
return Promise.resolve(mockDashboard);
```

## Liens Utiles

- **Expo Documentation**: https://docs.expo.dev
- **React Native Documentation**: https://reactnative.dev
- **React Navigation**: https://reactnavigation.org
- **AsyncStorage**: https://react-native-async-storage.github.io/async-storage
- **TypeScript**: https://www.typescriptlang.org

---

**Bon développement ! 🚀**
