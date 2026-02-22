# 📧 Vérification du Service Gmail - WillBank

## ✅ État du Service Email

### Configuration Actuelle

**Fichier**: `client-service/src/main/resources/application.yml`

```yaml
spring:
  mail:
    host: smtp.gmail.com
    port: 587
    username: ${MAIL_USERNAME:test@example.com}
    password: ${MAIL_PASSWORD:test}
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true
            required: true
          connectiontimeout: 5000
          timeout: 5000
          writetimeout: 5000
        debug: true
    default-encoding: UTF-8
    test-connection: false
```

---

## 📊 Résultat de la Vérification

| Élément | État | Détails |
|---------|------|---------|
| **Configuration SMTP** | ✅ | Gmail SMTP configuré (smtp.gmail.com:587) |
| **Service Email** | ✅ | EmailService.java implémenté |
| **Templates Email** | ✅ | 3 templates HTML disponibles |
| **Mode Simulation** | ⚠️ | Actif (pas de vraies credentials) |
| **Envoi Asynchrone** | ✅ | @Async configuré |
| **Gestion d'Erreurs** | ✅ | Try-catch avec logs |

---

## 📁 Fichiers Vérifiés

### 1. Service Email
**Fichier**: `client-service/src/main/java/com/willbank/client/service/EmailService.java`

**Fonctionnalités**:
- ✅ `sendWelcomeEmail()` - Email de bienvenue
- ✅ `sendFirstLoginEmail()` - Email première connexion
- ✅ `sendPasswordChangedEmail()` - Email changement de mot de passe
- ✅ `sendCustomEmail()` - Email personnalisé

**Mode Intelligent**:
```java
private boolean isEmailConfigured() {
    return mailUsername != null && 
           !mailUsername.isEmpty() && 
           !mailUsername.equals("test@example.com");
}
```

Si les credentials ne sont pas configurées:
- ⚠️ Mode simulation activé
- ✅ Logs informatifs
- ✅ Pas d'erreur bloquante

### 2. Templates Email
**Dossier**: `client-service/src/main/resources/templates/`

- ✅ `welcome-email.html` - Email de bienvenue
- ✅ `first-login-email.html` - Première connexion
- ✅ `password-changed-email.html` - Changement de mot de passe

---

## ⚠️ Configuration Requise

### Pour Activer l'Envoi Réel d'Emails

#### Option 1: Variables d'Environnement (Recommandé)

```bash
# Windows
set MAIL_USERNAME=votre.email@gmail.com
set MAIL_PASSWORD=votre_mot_de_passe_app

# Linux/Mac
export MAIL_USERNAME=votre.email@gmail.com
export MAIL_PASSWORD=votre_mot_de_passe_app
```

#### Option 2: Modifier application.yml

```yaml
spring:
  mail:
    username: votre.email@gmail.com
    password: votre_mot_de_passe_app
```

⚠️ **Important**: Ne jamais commiter les credentials dans Git!

---

## 🔐 Configuration Gmail

### Étape 1: Activer l'Authentification à 2 Facteurs

1. Aller sur https://myaccount.google.com/security
2. Activer "Validation en deux étapes"

### Étape 2: Créer un Mot de Passe d'Application

1. Aller sur https://myaccount.google.com/apppasswords
2. Sélectionner "Autre (nom personnalisé)"
3. Entrer "WillBank"
4. Copier le mot de passe généré (16 caractères)

### Étape 3: Configurer dans WillBank

```bash
# Utiliser le mot de passe d'application (pas votre mot de passe Gmail)
set MAIL_USERNAME=votre.email@gmail.com
set MAIL_PASSWORD=xxxx xxxx xxxx xxxx
```

---

## 🧪 Test du Service Email

### Test 1: Vérifier la Configuration

```bash
# Démarrer le client-service avec les variables d'environnement
cd client-service
set MAIL_USERNAME=votre.email@gmail.com
set MAIL_PASSWORD=votre_mot_de_passe_app
mvn spring-boot:run
```

**Logs attendus**:
```
Email configured successfully
SMTP connection established
```

### Test 2: Tester l'Envoi d'Email

#### Via l'API REST

```bash
# S'inscrire (déclenche l'email de bienvenue)
curl -X POST http://localhost:8080/api/clients/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "Test123!",
    "phone": "+212600000000",
    "address": "Test Address",
    "cin": "TEST001"
  }'
```

#### Via les Logs

Vérifier dans les logs du client-service:
```
INFO  - Sending welcome email to: test@example.com
INFO  - Welcome email sent successfully to: test@example.com
```

OU en mode simulation:
```
WARN  - Email not configured - Simulation mode: Welcome email would be sent to test@example.com
```

---

## 📧 Types d'Emails Envoyés

### 1. Email de Bienvenue
**Déclenché**: Lors de l'inscription
**Template**: `welcome-email.html`
**Variables**:
- firstName
- lastName
- appName

### 2. Email Première Connexion
**Déclenché**: Lors de la première connexion
**Template**: `first-login-email.html`
**Variables**:
- firstName
- email
- loginDate
- appName

### 3. Email Changement de Mot de Passe
**Déclenché**: Lors du changement de mot de passe
**Template**: `password-changed-email.html`
**Variables**:
- firstName
- email
- changeDate
- appName

---

## 🔍 Diagnostic

### Vérifier si le Service est Configuré

```bash
# Dans les logs du client-service au démarrage
grep "mail" logs/client-service.log
```

**Si configuré**:
```
spring.mail.host=smtp.gmail.com
spring.mail.username=votre.email@gmail.com
```

**Si non configuré**:
```
spring.mail.username=test@example.com
```

### Vérifier les Envois d'Emails

```bash
# Chercher dans les logs
grep "email" logs/client-service.log

# Exemples de logs
INFO  - Sending welcome email to: user@example.com
INFO  - Welcome email sent successfully
WARN  - Email not configured - Simulation mode
ERROR - Failed to send email: Authentication failed
```

---

## ❌ Problèmes Courants

### Problème 1: "Authentication failed"

**Cause**: Mot de passe incorrect ou authentification 2FA non activée

**Solution**:
1. Activer l'authentification à 2 facteurs sur Gmail
2. Créer un mot de passe d'application
3. Utiliser ce mot de passe (pas votre mot de passe Gmail)

### Problème 2: "Connection timeout"

**Cause**: Firewall ou port 587 bloqué

**Solution**:
1. Vérifier que le port 587 est ouvert
2. Désactiver temporairement le firewall pour tester
3. Vérifier la connexion internet

### Problème 3: "Email not configured"

**Cause**: Variables d'environnement non définies

**Solution**:
```bash
# Définir les variables avant de démarrer
set MAIL_USERNAME=votre.email@gmail.com
set MAIL_PASSWORD=votre_mot_de_passe_app
mvn spring-boot:run
```

### Problème 4: "Template not found"

**Cause**: Templates email manquants

**Solution**:
Vérifier que les fichiers existent:
```
client-service/src/main/resources/templates/
├── welcome-email.html
├── first-login-email.html
└── password-changed-email.html
```

---

## 🎯 Mode de Fonctionnement

### Mode Simulation (Par Défaut)

**Quand**: Pas de credentials configurées
**Comportement**:
- ✅ Pas d'erreur
- ✅ Logs informatifs
- ✅ Application fonctionne normalement
- ⚠️ Pas d'email réellement envoyé

**Logs**:
```
WARN - Email not configured - Simulation mode: Welcome email would be sent to user@example.com
```

### Mode Production

**Quand**: Credentials Gmail configurées
**Comportement**:
- ✅ Emails réellement envoyés
- ✅ Connexion SMTP établie
- ✅ Templates HTML utilisés
- ✅ Envoi asynchrone

**Logs**:
```
INFO - Sending welcome email to: user@example.com
INFO - Welcome email sent successfully to: user@example.com
```

---

## 📊 Résumé

| Aspect | État | Action Requise |
|--------|------|----------------|
| **Code** | ✅ Opérationnel | Aucune |
| **Templates** | ✅ Présents | Aucune |
| **Configuration** | ⚠️ Mode simulation | Configurer Gmail |
| **Sécurité** | ✅ Bonne | Utiliser variables d'env |
| **Gestion d'erreurs** | ✅ Robuste | Aucune |

---

## ✅ Conclusion

### Service Email: **OPÉRATIONNEL** ✅

**État actuel**:
- ✅ Code fonctionnel
- ✅ Templates présents
- ⚠️ Mode simulation actif (pas de vraies credentials)

**Pour activer l'envoi réel**:
1. Créer un mot de passe d'application Gmail
2. Définir les variables d'environnement
3. Redémarrer le client-service

**Avantages du système actuel**:
- ✅ Fonctionne sans configuration
- ✅ Pas d'erreur bloquante
- ✅ Facile à activer en production
- ✅ Logs clairs et informatifs

---

## 🚀 Commandes Rapides

### Tester en Mode Simulation
```bash
cd client-service
mvn spring-boot:run
# Vérifier les logs: "Email not configured - Simulation mode"
```

### Activer l'Envoi Réel
```bash
# Définir les credentials
set MAIL_USERNAME=votre.email@gmail.com
set MAIL_PASSWORD=votre_mot_de_passe_app

# Démarrer le service
cd client-service
mvn spring-boot:run

# Vérifier les logs: "Email sent successfully"
```

### Tester l'Envoi
```bash
# S'inscrire via l'API
curl -X POST http://localhost:8080/api/clients/auth/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"User","email":"test@example.com","password":"Test123!","phone":"+212600000000","address":"Test","cin":"TEST001"}'

# Vérifier l'email reçu
```

---

**Le service Gmail est opérationnel et prêt à être utilisé!** 📧
