# TaskFlow MEAN — Gestionnaire de tâches Full Stack

Application web Full Stack de gestion de tâches et de projets développée avec la stack **MEAN** (MongoDB, Express.js, Angular, Node.js).

## Stack Technique
- **Front-End :** Angular (Standalone Components, Signals, Reactive Routing, HTTP Interceptors, Route Guards), TypeScript, RxJS (`BehaviorSubject`, `combineLatest`, `map`), CSS3 Responsive.
- **Back-End :** Node.js, Express.js, API RESTful, Authentification sécurisée JWT (`jsonwebtoken`) & hachage des mots de passe (`bcryptjs`).
- **Base de données :** MongoDB Atlas & Mongoose (Modèles relationnels `User` et `Task`).

## Fonctionnalités
- Inscription et connexion sécurisées avec persistance de session par token JWT.
- Protection des routes Front-End (`authGuard`) et Back-End (middleware Express).
- Opérations CRUD complètes sur les tâches (Création, Lecture, Mise à jour du statut, Suppression).
- Filtrage et recherche dynamique en temps réel via flux réactifs **RxJS**.

## Installation en local
1. **Back-End :** `cd backend && npm install && npm run dev` (configurer `MONGO_URI` et `JWT_SECRET` dans `.env`).
2. **Front-End :** `cd frontend && npm install && npm start` (accessible sur `http://localhost:4200`).
