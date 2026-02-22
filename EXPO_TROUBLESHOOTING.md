# 🔧 Guide de Dépannage Expo - WillBank Mobile

## 🚨 **Problèmes Courants et Solutions**

### **1. Expo ne démarre pas**

#### **Symptômes**
- `npm start` ne fonctionne pas
- Erreurs de dépendances
- QR code n'apparaît pas

#### **Solutions**
```bash
# Solution 1: Réinstallation complète
./fix-expo-setup.bat
# ou
./fix-expo-setup.ps1

# Solution 2: Nettoyage manuel
cd mobile-bank
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Solution 3: Installation avec options
npm install --legacy-peer-deps
# ou
npm install --force
```

### **2. Erreurs de dépendances**

#### **Erreur: "peer dependency warnings"**
```bash
npm install --legacy-peer-deps
```

#### **Erreur: "ERESOLVE unable to resolve dependency tree"**
```bash
npm install --force
```

#### **Erreur: "Module not found"**
```bash
# Réinstaller la dépendance spécifique
npm install @expo/vector-icons
npm install expo-router
```

### **3. Problèmes de réseau**

#### **QR Code ne se charge pas**
```bash
# Utiliser le mode tunnel
npx expo start --tunnel
```

#### **Impossible de se connecter au serveur de développement**
```bash
# Vérifier l'IP locale
ipconfig
# Démarrer avec une IP spécifique
npx expo start --host 192.168.1.XXX
```

### **4. Problèmes avec Expo Go**

#### **App ne se charge pas sur le téléphone**
1. Vérifiez que le téléphone et l'ordinateur sont sur le même réseau WiFi
2. Désactivez temporairement le firewall/antivirus
3. Utilisez le mode tunnel: `npx expo start --tunnel`
4. Redémarrez Expo Go sur le téléphone

#### **Erreur "Unable to resolve module"**
```bash
# Clear cache et redémarrer
npx expo start --clear
```

### **5. Problèmes de version**

#### **Version de Node.js incompatible**
- **Recommandé**: Node.js 18.x ou 20.x
- **Éviter**: Node.js 22.x (peut causer des problèmes)

```bash
# Vérifier la version
node --version

# Si nécessaire, installer Node.js LTS depuis:
# https://nodejs.org/
```

#### **Version d'Expo incompatible**
```bash
# Mettre à jour Expo CLI
npm install -g @expo/cli@latest

# Vérifier la version
npx expo --version
```

## 🛠️ **Scripts de Réparation**

### **Script Automatique**
```bash
# Windows
./fix-expo-setup.bat

# PowerShell/Linux/Mac
./fix-expo-setup.ps1
```

### **Commandes Manuelles**
```bash
# 1. Aller dans le dossier mobile
cd mobile-bank

# 2. Nettoyer complètement
rm -rf node_modules package-lock.json
npm cache clean --force

# 3. Réinstaller
npm install

# 4. Tester
npm start
```

## 📱 **Modes de Démarrage**

### **Mode Normal**
```bash
npm start
# ou
npx expo start
```

### **Mode Tunnel (pour problèmes réseau)**
```bash
npx expo start --tunnel
```

### **Mode Web**
```bash
npm run web
# ou
npx expo start --web
```

### **Mode avec Clear Cache**
```bash
npx expo start --clear
```

### **Mode Offline**
```bash
npx expo start --offline
```

## 🔍 **Diagnostic**

### **Vérifier l'environnement**
```bash
# Versions
node --version
npm --version
npx expo --version

# Diagnostic Expo
npx expo doctor

# Informations système
npx expo config
```

### **Logs détaillés**
```bash
# Démarrer avec logs verbeux
npx expo start --verbose

# Logs en temps réel
npx expo logs
```

## 🌐 **Alternatives de Test**

### **1. Web Browser**
```bash
npm run web
# Puis ouvrir: http://localhost:19006
```

### **2. Simulateur iOS (Mac uniquement)**
```bash
npx expo run:ios
```

### **3. Émulateur Android**
```bash
npx expo run:android
```

### **4. Expo Go sur téléphone**
1. Installer "Expo Go" depuis l'App Store/Play Store
2. Scanner le QR code
3. Ou entrer l'URL manuellement

## ⚙️ **Configuration Réseau**

### **Firewall Windows**
1. Ouvrir "Pare-feu Windows Defender"
2. Cliquer "Autoriser une application"
3. Ajouter Node.js et npm
4. Autoriser sur réseaux privés et publics

### **Antivirus**
- Ajouter le dossier `mobile-bank` aux exclusions
- Désactiver temporairement la protection en temps réel

### **Réseau d'entreprise**
```bash
# Utiliser le mode tunnel si le réseau bloque les ports
npx expo start --tunnel
```

## 📋 **Checklist de Dépannage**

- [ ] Node.js version 18.x ou 20.x installé
- [ ] npm fonctionne correctement
- [ ] Dossier `mobile-bank` existe
- [ ] `package.json` présent et valide
- [ ] `node_modules` installé sans erreurs
- [ ] Expo CLI accessible via `npx expo`
- [ ] Firewall/antivirus configuré
- [ ] Téléphone et PC sur même réseau WiFi
- [ ] Expo Go installé sur le téléphone

## 🆘 **Si Rien ne Fonctionne**

### **Réinstallation Complète**
```bash
# 1. Supprimer le dossier mobile-bank
rm -rf mobile-bank

# 2. Recréer le projet
npx create-expo-app mobile-bank --template tabs

# 3. Copier vos fichiers sources
# Copier app/, contexts/, services/, types/, etc.

# 4. Réinstaller les dépendances spécifiques
cd mobile-bank
npm install @expo/vector-icons @react-native-async-storage/async-storage
npm install expo-linear-gradient react-native-reanimated
```

### **Alternative: Expo Web uniquement**
```bash
cd mobile-bank
npm run web
# Tester sur http://localhost:19006
```

## 📞 **Support**

### **Documentation Officielle**
- [Expo Docs](https://docs.expo.dev/)
- [Expo Troubleshooting](https://docs.expo.dev/troubleshooting/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)

### **Communauté**
- [Expo Discord](https://discord.gg/expo)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/expo)
- [GitHub Issues](https://github.com/expo/expo/issues)

---

## 🚀 **Démarrage Rapide après Réparation**

```bash
# 1. Exécuter le script de réparation
./fix-expo-setup.ps1

# 2. Aller dans le dossier mobile
cd mobile-bank

# 3. Démarrer l'app
npm start

# 4. Scanner le QR code avec Expo Go
# ou appuyer sur 'w' pour le web
```

**Si tu as encore des problèmes, partage-moi l'erreur exacte que tu obtiens !** 🔧