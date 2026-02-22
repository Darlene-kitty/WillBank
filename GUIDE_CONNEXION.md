# 🔐 Guide de Connexion - WillBank

## ✅ Modifications Effectuées

- ✅ Route par défaut (`/`) redirige maintenant vers `/login`
- ✅ Page de login accessible en premier
- ✅ Lien "Créer un compte" fonctionnel
- ✅ Formulaire d'inscription complet (avec phone, address, cin)
- ✅ Navigation entre login et register

---

## 🚀 Comment Se Connecter

### Option 1 : Utiliser le Compte Existant

Tu as déjà créé un compte via l'API :

**Email** : `jacky.kouang@saintjeaningenieur.org`
**Mot de passe** : Le mot de passe que tu as utilisé lors de l'inscription

1. Ouvrir http://localhost:4200
2. Tu arrives automatiquement sur la page de login
3. Entrer :
   - Email : `jacky.kouang@saintjeaningenieur.org`
   - Mot de passe : [ton mot de passe]
4. Cliquer sur "Se connecter"
5. Tu seras redirigé vers le dashboard

---

### Option 2 : Créer un Nouveau Compte via l'Interface

1. Ouvrir http://localhost:4200
2. Cliquer sur "Créer un compte"
3. Remplir le formulaire :
   - **Prénom** : Ahmed
   - **Nom** : Alami
   - **Email** : ahmed.alami@willbank.ma
   - **Téléphone** : +212612345678
   - **Adresse** : 123 Rue Mohammed V, Casablanca
   - **CIN** : AB123456
   - **Mot de passe** : Password123!
   - **Confirmer** : Password123!
4. Cliquer sur "Créer mon compte"
5. Tu seras automatiquement connecté et redirigé vers le dashboard

---

## 🎯 Flux de Navigation

```
http://localhost:4200
    ↓
/login (Page de connexion)
    ↓
[Cliquer "Créer un compte"]
    ↓
/register (Page d'inscription)
    ↓
[Remplir le formulaire]
    ↓
/dashboard (Après connexion réussie)
```

---

## 🔑 Comptes de Test Disponibles

### 👨‍💼 Compte ADMIN (Frontend Web)
- **Email** : admin@willbank.com
- **Mot de passe** : Admin123!
- **Nom** : Admin WillBank
- **Rôle** : ADMIN
- **Accès** : Frontend Web (http://localhost:4200)
- **Permissions** : Gestion complète du système

### 👤 Compte CLIENT (Application Mobile)
- **Email** : client@willbank.com
- **Mot de passe** : Client123!
- **Nom** : Jean Dupont
- **Rôle** : CLIENT
- **Accès** : Application Mobile uniquement
- **Permissions** : Gestion de ses propres comptes

### 🏢 Compte AGENT (Support)
- **Email** : agent@willbank.com
- **Mot de passe** : Agent123!
- **Nom** : Marie Martin
- **Rôle** : AGENT
- **Accès** : Frontend Web (accès limité)
- **Permissions** : Assistance aux clients

---

## 🆕 Créer un Administrateur

### Méthode Rapide (Recommandée)
```bash
# Exécuter le script automatique
create-admin.bat
```

### Méthode Manuelle
```bash
# Se connecter à MySQL
mysql -u root -p

# Exécuter le script
source create-admin.sql
```

**📖 Guide complet** : Voir `CREER_ADMIN.md` pour toutes les méthodes

---

## 🔐 Différence entre ADMIN et CLIENT

| Fonctionnalité | ADMIN | CLIENT | AGENT |
|----------------|-------|--------|-------|
| Frontend Web | ✅ | ❌ | ✅ (limité) |
| Application Mobile | ❌ | ✅ | ❌ |
| Gestion des clients | ✅ | ❌ | ✅ (lecture) |
| Gestion des comptes | ✅ | Ses comptes | ✅ (lecture) |
| Statistiques globales | ✅ | ❌ | ❌ |
| Virements | ✅ | ✅ | ❌ |

---

## 🧪 Test Complet du Flux

### 1. Test de Connexion

```
1. Ouvrir http://localhost:4200
2. Vérifier que la page de login s'affiche
3. Entrer les identifiants
4. Cliquer "Se connecter"
5. Vérifier la redirection vers /dashboard
```

### 2. Test d'Inscription

```
1. Sur la page de login, cliquer "Créer un compte"
2. Remplir tous les champs du formulaire
3. Cliquer "Créer mon compte"
4. Vérifier la redirection automatique vers /dashboard
5. Vérifier que le nom s'affiche dans le header
```

### 3. Test de Déconnexion

```
1. Dans le dashboard, cliquer sur le profil (en haut à droite)
2. Cliquer "Se déconnecter"
3. Vérifier la redirection vers /login
4. Vérifier qu'on ne peut plus accéder au dashboard sans connexion
```

---

## 🐛 Problèmes Possibles

### Problème : Page tourne indéfiniment

**Cause** : Boucle de redirection entre `/` et `/dashboard`

**Solution** : ✅ Corrigé ! La route par défaut redirige maintenant vers `/login`

---

### Problème : "Email ou mot de passe incorrect"

**Causes possibles** :
1. Mot de passe incorrect
2. Email mal orthographié
3. Compte pas encore créé

**Solution** :
- Vérifier l'email et le mot de passe
- Créer un nouveau compte via "Créer un compte"
- Vérifier dans MySQL :
  ```sql
  USE client_db;
  SELECT id, email, firstName, lastName, status FROM clients;
  ```

---

### Problème : Erreur 401 Unauthorized

**Cause** : Token JWT expiré ou invalide

**Solution** :
- Se déconnecter et se reconnecter
- Vider le localStorage du navigateur (F12 > Application > Local Storage > Clear)

---

### Problème : Erreur de connexion au backend

**Symptôme** : "Failed to fetch" ou erreur réseau

**Solution** :
1. Vérifier que tous les services backend sont démarrés
2. Vérifier Eureka Dashboard : http://localhost:8761
3. Vérifier l'API Gateway : http://localhost:8080/actuator/health
4. Vérifier la console du navigateur (F12) pour les erreurs

---

## 📊 Vérification de l'État de l'Application

### Backend
```powershell
# Vérifier les services
curl http://localhost:8761  # Eureka
curl http://localhost:8080/actuator/health  # API Gateway
curl http://localhost:8081/actuator/health  # Client Service
```

### Frontend
```
Ouvrir : http://localhost:4200
Vérifier : Page de login s'affiche correctement
```

### Base de Données
```sql
-- Vérifier les clients
USE client_db;
SELECT * FROM clients;
```

---

## ✅ Checklist de Connexion

- [ ] Frontend démarré (http://localhost:4200)
- [ ] Page de login s'affiche
- [ ] Formulaire de login visible
- [ ] Lien "Créer un compte" fonctionne
- [ ] Formulaire d'inscription complet
- [ ] Connexion réussie avec compte existant
- [ ] Redirection vers dashboard après connexion
- [ ] Nom de l'utilisateur affiché dans le header

---

## 🎯 Prochaines Étapes Après Connexion

Une fois connecté au dashboard, tu pourras :

1. **Voir tes comptes** : Liste de tous tes comptes bancaires
2. **Créer un compte** : Ajouter un compte SAVINGS ou CHECKING
3. **Effectuer des transactions** :
   - Dépôts
   - Retraits
   - Virements entre comptes
4. **Consulter l'historique** : Voir toutes tes transactions
5. **Gérer ton profil** : Modifier tes informations

---

**Prêt à te connecter ? Ouvre http://localhost:4200 ! 🚀**
