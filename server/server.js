const express = require('express');
const cors = require('cors');
const config = require('./config');
const patientsRoute = require('./routes/patients');
const appointmentsRoute = require('./routes/appointments');
const vitalsRoute = require('./routes/vitals');
const servicesRoute = require('./routes/services');
const invoicingRoute = require('./routes/invoicing');
const usersRoute = require('./routes/users');

const app = express();
const PORT = process.env.PORT || config.server.port || 5000;

// Configuration CORS pour autoriser le client React (port 3000)
app.use(cors({
    origin: config.client.url || 'http://localhost:3000'
}));
app.use(express.json());

// Routes
app.use('/api/patients', patientsRoute);
app.use('/api/appointments', appointmentsRoute);
app.use('/api/vitals', vitalsRoute);
app.use('/api/services', servicesRoute);
app.use('/api/invoicing', invoicingRoute);
app.use('/api/users', usersRoute);

// Route d'Authentification (POST /api/auth/login)
app.post('/api/auth/login', (req, res) => {
    const { matricule, password } = req.body;

    // Logique de Mock de l'Authentification (Vérification du Rôle)
    if (matricule === 'M-1025' && password === 'demo123') {
        const user = { matricule, nom: 'Dr. Daniel', role: 'Médecin' };
        return res.json({ success: true, user, token: 'mock-jwt-medecin' });
    }
    if (matricule === 'S-2001' && password === 'secu456') {
        const user = { matricule, nom: 'Mme. Sarah', role: 'Secrétariat' };
        return res.json({ success: true, user, token: 'mock-jwt-secretariat' });
    }

    return res.status(401).json({ success: false, message: 'Matricule ou mot de passe incorrect.' });
});

// Lance le serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`); // [00:04:43]
});