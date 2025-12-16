# 🛠️ Tenex Workforce

**Tenex Workforce** est une plateforme de mise en relation entre entreprises et techniciens qualifiés dans les métiers techniques (IT, maintenance, etc.)
, développée en ReactJS (frontend) et Node.js / Express (backend) avec une base de données PostgreSQL. Le stockage de fichiers se fait via AWS S3 Bucket.

---

## 🔍 Objectifs de la plateforme

- Faciliter la **création, gestion et publication d'annonces de missions** pour les entreprises.
- Offrir aux **techniciens une interface personnalisée** pour postuler à des missions et gérer leur profil.
- Fournir un **dashboard interne** à Tenexa pour centraliser toutes les annonces, contrôler leur qualité, et suivre l’évolution des missions.
- Assurer une **sécurité robuste** des accès (authentification JWT, permissions par rôles).

---

## ✨ Fonctionnalités Clés

### 👷‍♀️ Techniciens
- Création de compte, mise à jour du profil (CV, diplômes, mobilité, etc.).
- Postulation aux missions disponibles selon leur profil.
- Suivi des candidatures via un dashboard.
- Upload sécurisé de documents (CV, justificatifs...).

### 🏢 Entreprises
- Création et gestion d’annonces de mission.
- Dashboard entreprise personnalisé : listing des missions créées, état d’avancement, édition.
- Filtrage et tri des missions.

### 🔐 Administration Tenexa
- Vue globale sur toutes les annonces.
- Création, édition et suppression de toute mission.
- Système de recherche + filtres multi-critères (ville, secteur, type de contrat…).

---

## 🧱 Stack Technique

| Côté | Techs                              |
|------|------------------------------------|
| **Frontend** | React, Tailwind CSS                |
| **Backend** | Node.js, Express, Sequelize        |
| **Base de données** | PostgreSQL (via AWS RDS Aurora)    |
| **Stockage fichiers** | AWS S3 (PDF, CV, justificatifs...) |
| **Auth** | JWT                                |

---

## 🚀 Environnement de Dev

### Installation
Commande à réaliser dans des terminaux ou "environment ide pour process" séparés

```bash
# Installer les dépendances front - React app
cd ./web
npm install

# Lancer l'application React
npm start
```


```bash
# Installer les dépendances Back - Server
cd ./backend
npm install

# Lancer l'application React  
npm start dev #nodemon ou npm start node
```

