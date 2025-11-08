const { Pool } = require('pg');

// Les informations de connexion doivent correspondre à votre configuration locale PostgreSQL.
const pool = new Pool({
    // Ces identifiants sont basés sur ceux que vous avez fournis (user: postgres, password: 1234, database: hrms_db)
    user: 'postgres',       // Votre utilisateur PostgreSQL
    host: 'localhost',
    database: 'hrms_db',    // NOM DE VOTRE BASE DE DONNÉES (en minuscules pour être sûr)
    password: '1234',       // VOTRE MOT DE PASSE POSTGRESQL (que vous avez utilisé)
    port: 5432,             // Port par défaut de PostgreSQL
});

// Test de connexion pour diagnostiquer les erreurs au démarrage du serveur
pool.connect((err, client, release) => {
    if (err) {
        // Cette erreur fera planter le serveur au démarrage si PostgreSQL n'est pas accessible
        console.error('----------------------------------------------------');
        console.error('❌ ERREUR DE CONNEXION À POSTGRESQL :');
        console.error('Vérifiez les identifiants (user/password) dans server/db/db.js et que le service PostgreSQL est démarré.');
        console.error('Message d\'erreur PostgreSQL :', err.message);
        console.error('----------------------------------------------------');
        return;
    }
    console.log('✅ Connexion à la base de données PostgreSQL réussie.');
    release(); // Relâche le client pour le pool
});

// IMPORTANT : Nous exportons l'objet pool directement, comme attendu par les routeurs.
module.exports = pool;