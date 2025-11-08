const express = require('express');
const router = express.Router();
// Assurez-vous d'importer le module de connexion à la base de données
const pool = require('../db/db');

/**
 * PROCESSUS : Récupérer la liste de tous les patients
 * * 1. Endpoint : GET /api/patients
 * 2. Rôle : Accessible uniquement par les utilisateurs qui sont connectés.
 */
router.get('/', async (req, res) => {
    // 1. Début du bloc try/catch pour gérer les erreurs de la base de données
    try {
        // NOTE: Dans une vraie application, vous ajouteriez ici une vérification 
        // d'authentification et d'autorisation (ex: 'req.user.role === "Médecin"').
        // Pour l'instant, nous faisons confiance que l'utilisateur est connecté.

        // 2. Requête SQL pour sélectionner tous les patients.
        // Nous utilisons un JOIN pour récupérer le nom complet du médecin traitant 
        // car la table 'patients' ne stocke que le 'medecin_traitant_id'.
        const query = `
            SELECT 
                p.patient_id, 
                p.nom, 
                p.prenom, 
                p.date_naissance, 
                p.genre, 
                p.telephone,
                p.groupe_sanguin,
                p.date_admission,
                -- Concaténation pour afficher le nom complet du médecin traitant
                CASE 
                    WHEN u.nom IS NOT NULL THEN u.prenom || ' ' || u.nom 
                    ELSE 'Non assigné' 
                END AS nom_medecin_traitant,
                u.matricule AS matricule_medecin
            FROM 
                patients p
            LEFT JOIN 
                users u ON p.medecin_traitant_id = u.user_id
            ORDER BY 
                p.patient_id DESC;
        `;
        
        // 3. Exécution de la requête dans la base de données PostgreSQL
        const result = await pool.query(query);

        // 4. Succès : Renvoyer la liste des patients (lignes de la table)
        // La réponse sera un tableau d'objets (les dossiers patients).
        res.json(result.rows);

    } catch (error) {
        // 5. Erreur : Gérer et logger toute erreur survenue lors de l'accès DB
        console.error('Erreur lors de la récupération des patients:', error.message);
        // Renvoyer un statut 500 (Internal Server Error) avec un message d'erreur
        res.status(500).json({ error: "Erreur serveur lors de la récupération des patients." });
    }
});

// Créer un nouveau patient (POST /api/patients)
router.post('/', async (req, res) => {
    const { n_dossier, nom, prenom, date_naissance, genre, adresse, telephone, medecin_traitant_id } = req.body;

    if (!n_dossier || !nom || !prenom || !date_naissance || !genre) {
        return res.status(400).json({ error: 'Champs requis manquants (n_dossier, nom, prenom, date_naissance, genre).' });
    }

    try {
        const result = await pool.query(
            `INSERT INTO patients (n_dossier, nom, prenom, date_naissance, genre, adresse, telephone, medecin_traitant_id)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
            [n_dossier, nom, prenom, date_naissance, genre, adresse || null, telephone || null, medecin_traitant_id || null]
        );

        res.status(201).json({ message: 'Patient créé avec succès.', patient: result.rows[0] });
    } catch (error) {
        console.error('Erreur lors de la création du patient:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la création du patient.' });
    }
});

// Exporter le routeur pour qu'il puisse être utilisé dans server/index.js
module.exports = router;