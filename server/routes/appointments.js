const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// Récupérer la liste des rendez-vous (GET /api/appointments)
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT a.appointment_id, a.date_heure, a.motif, a.statut, a.notes,
                   p.patient_id, p.n_dossier, p.nom AS patient_nom, p.prenom AS patient_prenom,
                   u.user_id AS medecin_id, u.matricule AS medecin_matricule, u.nom AS medecin_nom
            FROM appointments a
            LEFT JOIN patients p ON a.patient_id = p.patient_id
            LEFT JOIN users u ON a.medecin_id = u.user_id
            ORDER BY a.date_heure DESC
        `;
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des rendez-vous:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des rendez-vous.' });
    }
});

// Créer un nouveau rendez-vous (POST /api/appointments)
router.post('/', async (req, res) => {
    const { patient_id, medecin_id, date_heure, motif, created_by_id, statut, notes } = req.body;

    if (!date_heure || !motif) {
        return res.status(400).json({ error: 'Les champs date_heure et motif sont requis.' });
    }

    try {
        const result = await pool.query(
            `INSERT INTO appointments (patient_id, medecin_id, date_heure, motif, created_by_id, statut, notes)
             VALUES ($1, $2, $3, $4, $5, COALESCE($6, 'Prévu'), $7)
             RETURNING *`,
            [patient_id || null, medecin_id || null, date_heure, motif, created_by_id || null, statut || 'Prévu', notes || null]
        );

        res.status(201).json({ message: 'Rendez-vous créé.', appointment: result.rows[0] });
    } catch (error) {
        console.error('Erreur lors de la création du rendez-vous:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la création du rendez-vous.' });
    }
});

module.exports = router;