# 🚀 Test de l'Application Mobile WillBank

## ✅ Application démarrée avec succès !

### 📱 Accès à l'application

**Version Web (Navigateur)**
- URL : http://localhost:8081
- ✅ Ouverte automatiquement dans votre navigateur

**Version Mobile (Téléphone/Tablette)**
- Scannez le QR Code affiché dans le terminal
- Ou utilisez l'URL : `exp://127.0.0.1:8081`
- Nécessite l'app **Expo Go** (gratuite sur App Store/Play Store)

### 🔧 Commandes disponibles dans le terminal

Appuyez sur ces touches dans le terminal Expo :

- `w` → Ouvrir dans le navigateur web
- `a` → Ouvrir sur Android (si émulateur connecté)
- `i` → Ouvrir sur iOS (si simulateur connecté)
- `r` → Recharger l'application
- `j` → Ouvrir le debugger
- `m` → Afficher le menu développeur
- `Ctrl+C` → Arrêter le serveur

### 🧪 Tests à effectuer

#### 1. Test de l'interface (Version Web)
- ✅ Vérifier que l'écran de connexion s'affiche
- ✅ Tester la navigation entre les écrans
- ✅ Vérifier les animations et transitions

#### 2. Test de connexion au backend
**Identifiants de test disponibles :**

```
Email: john.doe@example.com
Mot de passe: password123
```

```
Email: jane.smith@example.com  
Mot de passe: password123
```

```
Email: admin@willbank.com
Mot de passe: admin123
```

#### 3. Fonctionnalités à tester

**Authentification :**
- [ ] Connexion avec identifiants valides
- [ ] Gestion des erreurs de connexion
- [ ] Inscription nouveau compte
- [ ] Déconnexion

**Dashboard :**
- [ ] Affichage du solde total
- [ ] Liste des comptes
- [ ] Transactions récentes
- [ ] Navigation vers les détails

**Virements :**
- [ ] Nouveau virement
- [ ] Sélection bénéficiaire
- [ ] Confirmation transaction
- [ ] Écran de succès

**Profil :**
- [ ] Affichage informations utilisateur
- [ ] Modification profil
- [ ] Paramètres application

### 🐛 Problèmes connus et solutions

#### Backend non accessible depuis mobile physique
**Problème :** L'app mobile ne peut pas se connecter au backend
**Solution :** Modifier `mobile-bank/services/api.config.ts`

```typescript
// Pour appareil physique sur même WiFi
BASE_URL: 'http://10.80.43.78:8080'

// Pour émulateur Android
BASE_URL: 'http://10.0.2.2:8080'

// Pour web/iOS simulator
BASE_URL: 'http://localhost:8080'
```

#### Erreurs de CORS
**Problème :** Erreurs de Cross-Origin depuis le navigateur
**Solution :** Vérifier la configuration CORS du backend

#### Données de test manquantes
**Problème :** Pas de données dans l'application
**Solution :** Exécuter les scripts SQL d'initialisation :
```sql
-- Voir : client-service/src/main/resources/init-test-users.sql
```

### 📊 Monitoring en temps réel

**Logs de l'application :**
- Visibles dans le terminal Expo
- Erreurs affichées en rouge
- Warnings en jaune

**Logs du backend :**
- Vérifier les terminaux des services Java
- API Gateway : port 8080
- Eureka Server : port 8761

### 🔄 Rechargement à chaud

L'application se recharge automatiquement quand vous modifiez :
- ✅ Fichiers TypeScript/TSX
- ✅ Styles et composants
- ✅ Configuration

### 📱 Installation Expo Go

**Android :**
- Play Store → "Expo Go"
- Ou APK direct depuis expo.dev

**iOS :**
- App Store → "Expo Go"
- Nécessite iOS 13+

### 🚨 En cas de problème

1. **Redémarrer le serveur Expo :**
   ```bash
   Ctrl+C dans le terminal
   npm start
   ```

2. **Vider le cache :**
   ```bash
   npx expo start --clear
   ```

3. **Réinstaller les dépendances :**
   ```bash
   rm -rf node_modules
   npm install
   ```

4. **Vérifier les ports :**
   ```bash
   netstat -ano | findstr :8081
   netstat -ano | findstr :8080
   ```

### ✨ Prochaines étapes

Une fois les tests terminés :
- [ ] Tester sur appareil physique
- [ ] Optimiser les performances
- [ ] Ajouter les tests automatisés
- [ ] Préparer le build de production

---

**🎉 L'application est prête à être testée !**

Ouvrez http://localhost:8081 dans votre navigateur pour commencer.