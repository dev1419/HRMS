# HRMS (Hospital Resource Management System)

Système de gestion hospitalière avec une architecture client-serveur.

## Structure du Projet

```
/
├── client/          # Frontend React
│   ├── src/
│   │   ├── components/
│   │   └── ...
│   └── package.json
└── server/          # Backend Express
    ├── routes/
    ├── db/
    └── package.json
```

## Technologies Utilisées

- **Frontend**: React
- **Backend**: Express.js
- **Base de données**: PostgreSQL

## Installation

### Prérequis

- Node.js
- PostgreSQL
- npm ou yarn

### Configuration

1. **Backend**

```bash
cd server
npm install
```

2. **Frontend**

```bash
cd client
npm install
```

## Démarrage

1. **Backend**

```bash
cd server
npm run dev
```

2. **Frontend**

```bash
cd client
npm start
```

## Utilisateurs de Test

- **Administrateur**: A-0001 / demo123
- **Médecin**: M-1025 / demo123
- **Secrétariat**: S-3001 / demo123
- **Infirmier**: I-2001 / demo123
- **Facturation**: F-4001 / demo123

## Fonctionnalités

- Gestion des patients
- Gestion des rendez-vous
- Dossiers médicaux
- Facturation
- Administration des utilisateurs
- Gestion des constantes vitales
