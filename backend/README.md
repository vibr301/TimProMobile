# Tenex Workforce — Documentation API (Backend)

Ce document décrit **toutes les routes HTTP exposées par le backend Express** (`backend/server.js`) et explique **à quoi elles servent**, avec des exemples `curl`.

---

## 1) Informations générales

### Base URL (dev Docker Compose)

- Backend exposé en local : `http://localhost:5000`

### Format des requêtes

- Corps en JSON : `Content-Type: application/json`
- Réponses en JSON (sauf `204 No Content`).

### Codes HTTP courants

- `200` : OK
- `201` : créé
- `204` : supprimé (pas de body)
- `400` : requête invalide
- `401` : identifiants invalides
- `404` : ressource non trouvée
- `500` : erreur serveur
- `501` : route/feature non implémentée

### CORS

Le serveur active `cors()` sans restriction : le backend répond avec `Access-Control-Allow-Origin: *`.

---

## 2) Authentification (JWT)

Les routes de login renvoient un objet `{ token, user }` et le token expire en **1h**.

Important :

- Le backend attend la variable d’environnement `JWT_SECRET`.
- Si `JWT_SECRET` n’est **pas** définie, un login valide retournera **500** avec `secretOrPrivateKey must have a value`.
- À l’heure actuelle, le middleware de vérification de token est commenté (routes non protégées).

Exemple d’en-tête (si une route nécessite un token plus tard) :

```bash
Authorization: Bearer <token>
```

---

## 3) Routes — Techniciens (préfixe `/people`)

Fichier : `backend/routes/techniciansRoutes.js`

### GET `/people/get-peoples`

Récupère la liste de tous les techniciens.

- Réponse : `200` + tableau d’objets technicien
- Note : la réponse inclut actuellement le champ `password` (hash bcrypt).

```bash
curl -sS http://localhost:5000/people/get-peoples
```

### GET `/people/get-people/:id`

Récupère un technicien par son `id`.

- Réponse : `200` + objet technicien (sans `password`)
- Erreurs : `404` si introuvable

```bash
curl -sS http://localhost:5000/people/get-people/1
```

### POST `/people/register`

Crée un compte technicien.

Body JSON attendu :

- `name` (string) : nom
- `firstname` (string) : prénom (stocké dans `surname`)
- `email` (string)
- `password` (string) : doit respecter une règle de complexité

Règle mot de passe (regex) :

- ≥ 8 caractères
- 1 majuscule, 1 minuscule, 1 chiffre, 1 caractère spécial (ex: `@#$!%*?&`)

Dépendances externes importantes :

- Cette route appelle le service T4S via `backend/utils/t4s_requests.js`.
- Variables attendues : `T4S_HOST`, `T4S_EMAIL`, `T4S_PASSWORD` (et `T4S_TOKEN` optionnel).
- Le code tente aussi d’écrire un token dans `backend/.env` (fichier requis sinon erreur).

```bash
curl -sS -X POST http://localhost:5000/people/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Dupont","firstname":"Alice","email":"alice.dupont@example.com","password":"Password123!"}'
```

### POST `/people/login`

Connecte un technicien (email + mot de passe) et renvoie un JWT.

Body JSON attendu :

- `email` (string)
- `password` (string)

Réponse :

- `200` : `{ "token": "...", "user": { ... , "userType": "people" } }`
- `401` : identifiants invalides
- `500` : si `JWT_SECRET` est manquante

```bash
curl -sS -X POST http://localhost:5000/people/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"<email>","password":"<password>"}'
```

### PUT `/people/update-people/:id`

Met à jour un technicien.

Body JSON : accepte de nombreux champs (tous optionnels), par exemple :

- `email`, `firstname`, `name`, `codePostal`
- `hasDrivingLicense`, `hasCaces`, `englishLevel`, `diplomaHighest`
- `mobility`, `mobilityTravel`, `isHandicapped`, `handicapDetails`
- `cacesProofUrl`, `englishProofUrl`, `diplomaProofUrl`, `drivingLicenseProofUrl`
- `state`, `t4sId`

Réponse :

- `200` : `{ message, data }` où `data` correspond au retour Sequelize `update(...)` (nb de lignes modifiées).
- `404` : utilisateur non trouvé

```bash
curl -sS -X PUT http://localhost:5000/people/update-people/1 \
  -H 'Content-Type: application/json' \
  -d '{"firstname":"Alice","codePostal":75001,"mobility":true}'
```

### DELETE `/people/delete-people/:id`

Supprime un technicien.

- `200` : `{ message: "Utilisateur supprimé avec succès" }`
- `404` : utilisateur non trouvé

```bash
curl -sS -X DELETE http://localhost:5000/people/delete-people/1
```

---

## 4) Routes — Entreprises (préfixe `/company`)

Fichier : `backend/routes/companyRoutes.js`

### GET `/company/get-companies`

Récupère la liste des entreprises.

- Réponse : `200` + tableau d’objets entreprise
- Note : la réponse inclut actuellement le champ `password` (hash bcrypt).

```bash
curl -sS http://localhost:5000/company/get-companies
```

### GET `/company/get-company/:id`

Récupère une entreprise par `id`.

- Réponse : `200` + objet entreprise (sans `password`)
- `404` : entreprise non trouvée

```bash
curl -sS http://localhost:5000/company/get-company/1
```

### POST `/company/register`

Crée une entreprise.

Body JSON attendu :

- `name` (string)
- `email` (string)
- `password` (string) : règle de complexité (maj/min/chiffre/special, ≥ 8)
- `city` (string)
- `region` (string)

```bash
curl -sS -X POST http://localhost:5000/company/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"ACME","email":"acme@example.com","password":"Password123!","city":"Paris","region":"Île-de-France"}'
```

### POST `/company/login`

Connecte une entreprise et renvoie un JWT.

- `200` : `{ token, user: { ... , "userType": "company" } }`
- `401` : identifiants invalides
- `500` : si `JWT_SECRET` est manquante

```bash
curl -sS -X POST http://localhost:5000/company/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"<email>","password":"<password>"}'
```

### PUT `/company/update-company/:id`

Met à jour une entreprise.

Body JSON (optionnel) :

- `name`, `email`, `city`, `region`

Réponse : tableau Sequelize `update(...)` (nb de lignes modifiées).

```bash
curl -sS -X PUT http://localhost:5000/company/update-company/1 \
  -H 'Content-Type: application/json' \
  -d '{"city":"Lyon"}'
```

### DELETE `/company/:id`

Supprime une entreprise.

⚠️ Attention : l’implémentation actuelle supprime via `id_company` au lieu de `id`, donc la suppression retournera souvent `404` même si l’entreprise existe.

```bash
curl -sS -X DELETE http://localhost:5000/company/1
```

---

## 5) Routes — Annonces / Missions (préfixe `/advertisement`)

Fichier : `backend/routes/advertisementRoutes.js`

### GET `/advertisement/all`

Liste toutes les annonces.

```bash
curl -sS http://localhost:5000/advertisement/all
```

### GET `/advertisement/:id`

Récupère une annonce par `id`.

```bash
curl -sS http://localhost:5000/advertisement/1
```

### GET `/advertisement/title/:title`

Recherche les annonces par titre exact (match strict).

Note : si aucun résultat, la route renvoie généralement `[]` (pas de `404`).

```bash
curl -sS "http://localhost:5000/advertisement/title/Technicien%20Support"
```

### GET `/advertisement/company/:companyid`

Liste les annonces d’une entreprise.

```bash
curl -sS http://localhost:5000/advertisement/company/1
```

### POST `/advertisement/create`

Crée une annonce.

Champs fréquents (JSON) :

- requis : `title`, `description`, `city`
- optionnels : `companyId`, `n_project`, `sector`, `region`, `startingDate`, `endingDate`

Note :

- Le champ `contractType` existe en base mais n’est pas pris en compte par l’endpoint `create` (il est géré dans `update`).

```bash
curl -sS -X POST http://localhost:5000/advertisement/create \
  -H 'Content-Type: application/json' \
  -d '{"title":"Mission test","description":"Une mission de test","city":"Paris","companyId":1}'
```

### PUT `/advertisement/update/:id`

Met à jour une annonce.

Exemples de champs :

- `title`, `description`, `city`, `region`, `contractType`, `sector`
- `startingDate`, `endingDate`, `closingDate`
- `workingDays` (array de string)
- `techniciansId` (array d’int)
- `statut` (boolean)

```bash
curl -sS -X PUT http://localhost:5000/advertisement/update/1 \
  -H 'Content-Type: application/json' \
  -d '{"statut":true,"workingDays":["Lundi matin","Mardi après-midi"]}'
```

### DELETE `/advertisement/delete/:id`

Supprime une annonce.

- Réponse : `204 No Content` si supprimée

```bash
curl -sS -i -X DELETE http://localhost:5000/advertisement/delete/1
```

---

## 6) Routes — Admin (préfixe `/admin`)

Fichier : `backend/routes/adminRoutes.js`

### POST `/admin/register`

Non implémenté (retourne `501`).

```bash
curl -sS -i -X POST http://localhost:5000/admin/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"Password123!"}'
```

### POST `/admin/login`

Non implémenté (retourne `501`).

```bash
curl -sS -i -X POST http://localhost:5000/admin/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"Password123!"}'
```

### POST `/admin/maintenance/cleanup-profiles`

Déclenche manuellement le nettoyage automatique des profils (job cron).

Note : l’implémentation s’appuie sur des colonnes `createdAt`/`updatedAt` mais les modèles Sequelize ont `timestamps: false` → selon votre schéma actuel, l’endpoint peut retourner une erreur SQL.

```bash
curl -sS -i -X POST http://localhost:5000/admin/maintenance/cleanup-profiles
```

---

## 7) Routes — Signalements (préfixe `/reports`)

Fichier : `backend/routes/reports.js`

### POST `/reports/company-posts`

Crée un signalement sur une “company post” et écrit aussi un message dans une messagerie admin (fichier JSON).

Body JSON attendu :

- `postId` (string|number) — requis
- `reason` (string) — requis (3 à 200 chars)
- `details` (string) — optionnel

⚠️ Configuration requise :

- Cette route utilise `pg` avec `process.env.DATABASE_URL`.
- Si `DATABASE_URL` n’est pas définie, l’insertion DB échouera (réponse `500`).

```bash
curl -sS -X POST http://localhost:5000/reports/company-posts \
  -H 'Content-Type: application/json' \
  -d '{"postId":"123","reason":"Contenu inapproprié","details":"Détails optionnels"}'
```

### GET `/reports/admin-messages`

Lit la “messagerie admin” stockée dans `backend/data/admin-messages.json`.

```bash
curl -sS http://localhost:5000/reports/admin-messages
```

---

## 8) Astuces dev (seed / comptes)

En dev, `npm run seed` crée des comptes aléatoires :

- mot de passe techniciens/entreprises : `password123`
- emails : aléatoires (utilisez `GET /people/get-peoples` ou `GET /company/get-companies` pour en récupérer un)

Note : pour que le login fonctionne, il faut définir `JWT_SECRET` dans l’environnement du backend.
