// Configuration globale de l'application
module.exports = {
    // Configuration du serveur
    server: {
        port: process.env.PORT || 5000,
        nodeEnv: process.env.NODE_ENV || 'development'
    },
    
    // Configuration de la base de données
    database: {
        host: 'localhost',
        port: 5432,
        name: 'hrms_db',
        user: 'postgres',
        password: '1234'
    },
    
    // Configuration du client
    client: {
        url: 'http://localhost:3000'
    }
};