# 🚀 GUIDE DE DÉPLOIEMENT - FODIO TERRAIN

Ce guide vous explique comment déployer votre application sur **Render.com** (gratuit).

---

## 📋 PRÉREQUIS

| Outil | Description | Lien |
|-------|-------------|------|
| GitHub | Héberger le code | https://github.com |
| Render | Héberger l'application | https://render.com |

---

## 🔧 ÉTAPE 1 : PRÉPARER LE CODE

### 1.1 Modifier la base de données

Le fichier `prisma/schema.prisma` a été modifié pour utiliser **PostgreSQL** :

```prisma
datasource db {
  provider = "postgresql"  // ✓ Changé de "sqlite"
  url      = env("DATABASE_URL")
}
```

### 1.2 Les fichiers de configuration

✅ `render.yaml` - Configuration Render
✅ `prisma/migrations/` - Migrations base de données
✅ `package.json` - Scripts de déploiement

---

## 📤 ÉTAPE 2 : POUSSER SUR GITHUB

### 2.1 Créer un repository GitHub

1. Allez sur https://github.com/new
2. Nom du repo : `fodio-terrain`
3. Visibilité : **Public** ou **Private**
4. Cliquez **"Create repository"**

### 2.2 Pousser le code

Ouvrez un terminal dans le dossier du projet :

```bash
# Initialiser Git si ce n'est pas fait
git init

# Ajouter tous les fichiers
git add .

# Créer un commit
git commit -m "Préparation pour le déploiement"

# Ajouter le remote GitHub
git remote add origin https://github.com/VOTRE-USERNAME/fodio-terrain.git

# Changer la branche en main
git branch -M main

# Pousser le code
git push -u origin main
```

---

## 🌐 ÉTAPE 3 : CRÉER UN COMPTE RENDER

1. Allez sur https://render.com
2. Cliquez sur **"Get Started for Free"**
3. Inscrivez-vous avec GitHub (recommandé) ou email
4. Confirmez votre email

---

## 🗄️ ÉTAPE 4 : CRÉER LA BASE DE DONNÉES POSTGRESQL

### 4.1 Accéder au dashboard

1. Connectez-vous à Render
2. Cliquez sur **"New"** (en haut à droite)
3. Sélectionnez **"PostgreSQL"**

### 4.2 Configurer la base de données

| Champ | Valeur |
|-------|--------|
| **Name** | `fodio-terrain-db` |
| **Database** | `fodio_terrain` |
| **User** | (laisser automatique) |
| **Region** | `Frankfurt (EU Central)` ou `Oregon (US West)` |
| **PostgreSQL Version** | `15` |
| **Plan** | `Free` |

### 4.3 Créer

Cliquez sur **"Create Database"**

### 4.4 Noter les informations

Une fois créée, vous verrez :
- **Internal Database URL** : Pour connecter l'application
- **External Database URL** : Pour connecter depuis l'extérieur

---

## 🚀 ÉTAPE 5 : CRÉER LE WEB SERVICE

### 5.1 Créer un nouveau service

1. Cliquez sur **"New"**
2. Sélectionnez **"Web Service"**

### 5.2 Connecter GitHub

1. Cliquez sur **"Connect account"**
2. Autorisez Render à accéder à vos repositories
3. Sélectionnez le repository `fodio-terrain`

### 5.3 Configurer le service

| Paramètre | Valeur |
|-----------|--------|
| **Name** | `fodio-terrain-app` |
| **Region** | Même que la base de données |
| **Branch** | `main` |
| **Root Directory** | (laisser vide) |
| **Runtime** | `Node` |
| **Build Command** | `npm install && npx prisma generate && npm run build` |
| **Start Command** | `npx prisma migrate deploy && npm start` |
| **Plan** | `Free` |

### 5.4 Ajouter les variables d'environnement

Cliquez sur **"Advanced"** → **"Add Environment Variable"** :

| Variable | Valeur |
|----------|--------|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | (cliquez sur "Add from Database" → sélectionnez `fodio-terrain-db`) |

### 5.5 Créer le service

Cliquez sur **"Create Web Service"**

---

## ⏳ ÉTAPE 6 : ATTENDRE LE DÉPLOIEMENT

### 6.1 Le processus automatique

Render va exécuter dans l'ordre :

```
1. npm install          → Installation des dépendances
2. prisma generate      → Génération du client Prisma
3. npm run build        → Compilation de l'application
4. prisma migrate deploy → Migration de la base de données
5. npm start            → Démarrage du serveur
```

### 6.2 Surveiller les logs

- Cliquez sur votre service
- Allez dans l'onglet **"Logs"**
- Vous verrez le progression en temps réel

### 6.3 Temps estimé

⏱️ **3-5 minutes** pour le premier déploiement

---

## ✅ ÉTAPE 7 : VÉRIFIER LE DÉPLOIEMENT

### 7.1 Obtenir l'URL

Une fois le déploiement terminé, vous verrez :
- Une URL comme : `https://fodio-terrain-app.onrender.com`
- Un indicateur **"Live"** en vert

### 7.2 Tester l'application

1. Cliquez sur l'URL
2. Vérifiez que la page d'accueil s'affiche
3. Testez les fonctionnalités :
   - Recherche de terrain
   - Ajout de terrain
   - Statistiques

---

## 📥 ÉTAPE 8 : IMPORTER LES DONNÉES

Après le déploiement, votre base est vide. Pour importer les données :

### Option 1 : Importer via l'interface

1. Accédez à votre application
2. Cliquez sur le bouton **"Importer Excel"**
3. Sélectionnez votre fichier Excel
4. Cliquez sur **"Importer"**

### Option 2 : Via la base de données

Si vous avez les données en local :

```bash
# Exporter les données locales
sqlite3 db/custom.db ".dump" > data.sql

# Convertir pour PostgreSQL (manuellement ou avec un outil)
# Puis importer dans Render via le dashboard PostgreSQL
```

---

## 🔄 ÉTAPE 9 : MISES À JOUR

Pour mettre à jour l'application :

```bash
# Modifier le code
git add .
git commit -m "Mise à jour de l'application"
git push origin main
```

Render redéploiera **automatiquement** !

---

## 🌍 ÉTAPE 10 : DOMAINE PERSONNALISÉ (Optionnel)

### 10.1 Configurer le domaine

1. Dans Render, allez dans **Settings** → **Custom Domains**
2. Cliquez sur **"Add Custom Domain"**
3. Entrez votre domaine (ex: `terrain.votredomaine.com`)

### 10.2 Configurer les DNS

Chez votre registrar (OVH, Gandi, GoDaddy, etc.) :

| Type | Nom | Valeur |
|------|-----|--------|
| CNAME | terrain | `fodio-terrain-app.onrender.com` |

---

## ⚠️ PROBLÈMES COURANTS

### Erreur : "Cannot reach database"

```
Solution : Vérifiez que DATABASE_URL est bien configuré
```

### Erreur : "Build failed"

```
Solution : Vérifiez les logs pour l'erreur exacte
Souvent : dépendance manquante ou erreur de syntaxe
```

### Erreur : "Memory limit exceeded"

```
Solution : Le plan gratuit a 512MB de RAM
Optimisez le code ou passez à un plan payant
```

### Erreur : "Application sleeping"

```
Solution : Le plan gratuit " dort " après 15 min d'inactivité
Le premier chargement prend ~30 secondes
```

---

## 💰 COÛTS

| Plan | Prix | RAM | CPU | Avantages |
|------|------|-----|-----|-----------|
| **Free** | $0/mois | 512MB | 0.1 CPU | Parfait pour tester |
| Starter | $7/mois | 512MB | 0.5 CPU | Pas de "sleep" |
| Standard | $25/mois | 2GB | 1 CPU | Production |

---

## 📊 MONITORING

### Logs en temps réel

Dashboard → Votre Service → **Logs**

### Métriques

Dashboard → Votre Service → **Metrics**

- CPU
- Mémoire
- Réseau

---

## ✅ CHECKLIST FINALE

- [ ] Code poussé sur GitHub
- [ ] Compte Render créé
- [ ] Base PostgreSQL créée
- [ ] Web Service configuré
- [ ] DATABASE_URL configuré
- [ ] Déploiement réussi
- [ ] Application accessible
- [ ] Données importées
- [ ] Fonctionnalités testées

---

## 🆘 SUPPORT

| Ressource | Lien |
|-----------|------|
| Documentation Render | https://render.com/docs |
| Documentation Next.js | https://nextjs.org/docs |
| Documentation Prisma | https://prisma.io/docs |
| Support Render | https://render.com/support |

---

**Félicitations !** 🎉 Votre application FODIO TERRAIN est maintenant en ligne !
