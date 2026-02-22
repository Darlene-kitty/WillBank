# Configuration Backend - Mobile Bank

## État actuel

### ✅ Backend en cours d'exécution
- **Port**: 8080
- **Processus ID**: 15696
- **État**: LISTENING et ESTABLISHED (connexions actives)

### ⚠️ Configuration actuelle de l'app mobile

**Fichier**: `mobile-bank/services/api.config.ts`
```typescript
BASE_URL: 'http://localhost:8080'
```

## Problème

Cette configuration fonctionne **uniquement** pour :
- ✅ Tests sur navigateur web (Expo Web)
- ❌ **NE FONCTIONNE PAS** sur émulateur Android
- ❌ **NE FONCTIONNE PAS** sur émulateur iOS
- ❌ **NE FONCTIONNE PAS** sur appareil physique

## Solutions

### Option 1: Émulateur Android
Remplacer `localhost` par `10.0.2.2` (adresse spéciale Android pour accéder à localhost de l'hôte)

```typescript
BASE_URL: 'http://10.0.2.2:8080'
```

### Option 2: Émulateur iOS
Utiliser `localhost` fonctionne généralement sur iOS

```typescript
BASE_URL: 'http://localhost:8080'
```

### Option 3: Appareil physique (RECOMMANDÉ)
Utiliser l'adresse IP locale de votre machine sur le réseau WiFi

**Vos adresses IP disponibles**:
- `192.168.56.1` (VirtualBox)
- `10.80.43.78` (Réseau principal - **UTILISEZ CELLE-CI**)

```typescript
BASE_URL: 'http://10.80.43.78:8080'
```

### Option 4: Configuration dynamique (MEILLEURE PRATIQUE)

Créer un fichier `mobile-bank/services/api.config.ts` avec détection automatique :

```typescript
import { Platform } from 'react-native';
import Constants from 'expo-constants';

const getBaseUrl = () => {
  // En développement avec Expo
  if (__DEV__) {
    // Sur appareil physique, utiliser l'IP locale
    if (Constants.manifest?.debuggerHost) {
      const host = Constants.manifest.debuggerHost.split(':')[0];
      return `http://${host}:8080`;
    }
    
    // Sur émulateur Android
    if (Platform.OS === 'android') {
      return 'http://10.0.2.2:8080';
    }
    
    // Sur émulateur iOS ou web
    return 'http://localhost:8080';
  }
  
  // En production, utiliser l'URL de production
  return 'https://api.willbank.com';
};

export const API_CONFIG = {
  BASE_URL: getBaseUrl(),
  TIMEOUT: 10000,
  // ... reste de la config
};
```

## Test de connexion

### 1. Vérifier que le backend accepte les connexions externes

Vérifier le fichier `api-gateway/src/main/resources/application.yml` :

```yaml
server:
  port: 8080
  address: 0.0.0.0  # Accepte les connexions de toutes les interfaces
```

### 2. Vérifier CORS

Le backend doit autoriser les requêtes depuis l'app mobile :

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                    .allowedOrigins("*")  // En dev, autoriser toutes les origines
                    .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                    .allowedHeaders("*")
                    .allowCredentials(false);
            }
        };
    }
}
```

### 3. Tester la connexion depuis l'app

Dans l'app mobile, ajouter un test de connexion :

```typescript
// Test simple
fetch('http://10.80.43.78:8080/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@test.com', password: 'test' })
})
.then(res => console.log('Connexion OK:', res.status))
.catch(err => console.error('Erreur connexion:', err));
```

## Commandes utiles

### Vérifier que le backend écoute sur toutes les interfaces
```bash
netstat -ano | findstr :8080
```

### Obtenir votre IP locale
```bash
ipconfig
```

### Tester depuis un autre appareil
```bash
curl http://10.80.43.78:8080/actuator/health
```

## Recommandation immédiate

**Pour tester rapidement sur appareil physique** :

1. Modifier `mobile-bank/services/api.config.ts` :
```typescript
BASE_URL: 'http://10.80.43.78:8080'
```

2. S'assurer que votre téléphone est sur le **même réseau WiFi** que votre PC

3. Redémarrer l'app Expo

4. Tester la connexion

## Notes importantes

- ⚠️ Ne jamais commiter l'IP locale dans le code
- ✅ Utiliser des variables d'environnement ou la détection automatique
- ✅ En production, toujours utiliser HTTPS
- ✅ Configurer correctement CORS pour la sécurité
