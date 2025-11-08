// server/index.js

const express = require('express');
const cors = require('cors');
// Si vous utilisez une base de données, vous devriez inclure le fichier de configuration DB ici
// Par exemple:
// const db = require('./config/db'); 

// Importation des routeurs
const authRouter = require('./routes/auth');
const patientsRouter = require('./routes/patients');
const consultationsRouter = require('./routes/consultations');
const appointmentsRouter = require('./routes/appointments'); // Pour l'Agenda/Secrétariat

const app = express();

// --- Configuration CORS Explicite et Robuste ---
// C'est la configuration recommandée pour les environnements de développement avec un client sur un port différent (3000)
const corsOptions = {
    origin: 'http://localhost:3000', // L'URL de votre client React
    credentials: true, // IMPORTANT: Autorise l'envoi de cookies/headers d'authentification (tokens)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type,Authorization'
};

// --- Middleware ---
app.use(cors(corsOptions)); // Utilisation de la configuration CORS explicite
app.use(express.json()); // Permet de parser les requêtes JSON

// --- Définition des Routes ---
// Toutes les routes de l'API commencent par /api/...
app.use('/api/auth', authRouter); // Ex: /api/auth/login, /api/auth/register
app.use('/api/patients', patientsRouter); // Ex: /api/patients, /api/patients/:id
app.use('/api/consultations', consultationsRouter); // Ex: /api/consultations (POST)
app.use('/api/appointments', appointmentsRouter); // Ex: /api/appointments (Agenda)

// Route de base de l'API (pour vérification rapide de l'état du serveur)
app.get('/api', (req, res) => {
    res.json({ message: 'API HRMS fonctionne. Les routeurs actifs sont: /auth, /patients, /consultations, /appointments.' });
});

// --- Démarrage du serveur ---
const PORT = process.env.PORT || 5000;

// NOTE : Si la logique de connexion à la DB est incluse dans un fichier './config/db.js', 
// vous devriez vous assurer qu'elle est appelée et réussie avant de lancer le serveur.
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
    console.log(`URL de l'API: http://localhost:${PORT}/api`);
});