# Employee Management System

Application de gestion des employés conçue pour un exercice pratique Docker Compose.

## Stack technique

- Frontend : React + Vite
- Backend : Node.js + Express
- Base de données : PostgreSQL
- Communication : API REST / JSON

> **Consigne Docker :** ce dépôt ne contient volontairement aucun `Dockerfile` ni fichier `docker-compose.yml`. Tu dois les créer toi-même dans le cadre de l'exercice.

## Fonctionnalités

- Consulter les employés
- Ajouter un employé
- Modifier un employé
- Supprimer un employé
- Rechercher par nom, prénom, e-mail ou département
- Consulter quelques statistiques
- Endpoint de santé du backend

## Arborescence

```text
employee-management-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── routes/
│   │   │   └── employees.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── database/
│   └── init.sql
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeTable.jsx
│   │   │   └── StatsCards.jsx
│   │   ├── services/
│   │   │   └── employeeService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
└── README.md
```

## Prérequis pour exécuter sans Docker

- Node.js 20 ou version ultérieure
- npm
- PostgreSQL 16 ou version ultérieure

## 1. Préparer la base de données

Crée une base de données PostgreSQL nommée `employees_db`, puis exécute le script SQL :

```bash
psql -U postgres -d employees_db -f database/init.sql
```

Le script crée la table `employees` et insère quelques données de démonstration.

## 2. Configurer le backend

Depuis le dossier `backend` :

```bash
cp .env.example .env
npm install
```

Adapte les valeurs de `backend/.env` à ton environnement PostgreSQL.

Démarre le backend :

```bash
npm run dev
```

Par défaut, l'API écoute sur `http://localhost:5000`.

## 3. Configurer le frontend

Depuis le dossier `frontend` :

```bash
cp .env.example .env
npm install
npm run dev
```

Ouvre l'adresse affichée par Vite, généralement `http://localhost:5173`.

Le frontend utilise par défaut `http://localhost:5000/api` pour communiquer avec le backend.

## API REST

URL de base : `http://localhost:5000/api`

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/health` | État du backend et de la base |
| GET | `/employees` | Liste des employés |
| GET | `/employees/:id` | Détail d'un employé |
| POST | `/employees` | Créer un employé |
| PUT | `/employees/:id` | Modifier un employé |
| DELETE | `/employees/:id` | Supprimer un employé |
| GET | `/employees/stats/summary` | Statistiques |

### Exemple de création

```json
{
  "first_name": "Sara",
  "last_name": "Alaoui",
  "email": "sara.alaoui@example.com",
  "department": "Engineering",
  "position": "DevOps Engineer",
  "salary": 14500,
  "hire_date": "2025-03-10"
}
```

Les champs `first_name`, `last_name`, `email`, `department` et `position` sont obligatoires. Le salaire et la date d'embauche sont facultatifs.

## Travail Docker à réaliser

Tu dois créer les fichiers nécessaires pour conteneuriser les trois composants.

### Étape 1 — Backend

Crée `backend/Dockerfile`.

Pistes :
- Utilise une image Node.js adaptée.
- Travaille dans un répertoire dédié.
- Installe les dépendances à partir des fichiers de manifeste.
- Lance l'application avec la commande appropriée.
- Réfléchis à l'utilisateur qui exécutera le processus.

### Étape 2 — Frontend

Crée `frontend/Dockerfile`.

Pistes :
- Réfléchis à la différence entre environnement de développement et production.
- Un build multi-stage est un bon exercice.
- Le résultat de compilation Vite se trouve dans `dist/`.

### Étape 3 — Docker Compose

Crée `docker-compose.yml` à la racine du projet.

Tu dois orchestrer les services :
- `frontend`
- `backend`
- `db` (PostgreSQL)

Réfléchis aux éléments suivants :
- ports publiés ;
- réseau privé entre les services ;
- variables d'environnement ;
- volume nommé pour les données PostgreSQL ;
- healthcheck PostgreSQL ;
- dépendance du backend vis-à-vis de la disponibilité de PostgreSQL ;
- persistance des données ;
- politique de redémarrage.

### Étape 4 — Tests

Après avoir démarré les services, vérifie :
1. Que les trois conteneurs sont démarrés.
2. Que le backend peut joindre PostgreSQL.
3. Que le frontend peut appeler l'API.
4. Que tu peux créer un employé.
5. Que les données sont toujours présentes après un redémarrage des conteneurs.

Commandes utiles :

```bash
docker compose config
docker compose build
docker compose up -d
docker compose ps
docker compose logs -f
docker compose down
```

Attention : `docker compose down -v` supprime aussi les volumes nommés et donc les données persistées. Ne l'utilise pas pendant tes tests de persistance.

## Notes importantes pour le réseau

Le navigateur de l'utilisateur exécute le JavaScript du frontend sur sa propre machine. Un nom DNS Docker comme `backend` est résolu entre conteneurs, mais pas automatiquement par le navigateur de l'utilisateur.

Pour cet exercice, le frontend utilise une URL d'API configurable via `VITE_API_URL`. Si tu publies le port du backend sur l'hôte, une URL comme `http://localhost:5000/api` peut convenir pour un accès depuis le navigateur local.

Le backend, lui, doit utiliser le nom du service PostgreSQL comme hôte lorsqu'il communique depuis le réseau Compose (par exemple `db` si le service s'appelle `db`), et non `localhost`.

## Variables d'environnement

Backend (`backend/.env`) :

| Variable | Description |
|---|---|
| `PORT` | Port d'écoute du backend |
| `DATABASE_URL` | Chaîne de connexion PostgreSQL |
| `FRONTEND_ORIGIN` | Origine autorisée par CORS |

Frontend (`frontend/.env`) :

| Variable | Description |
|---|---|
| `VITE_API_URL` | URL de base de l'API visible par le navigateur |

Ne commite jamais de vrais secrets ou mots de passe dans Git.

## Objectifs pédagogiques

À la fin de l'exercice, tu devrais être capable d'expliquer :
- la différence entre image et conteneur ;
- le rôle d'un Dockerfile ;
- le rôle de Docker Compose ;
- la différence entre réseau hôte et réseau Docker ;
- pourquoi `localhost` n'est pas le même dans chaque conteneur ;
- pourquoi PostgreSQL a besoin d'un volume ;
- pourquoi un ordre de démarrage n'est pas toujours une garantie de disponibilité ;
- le rôle des healthchecks et des variables d'environnement.
