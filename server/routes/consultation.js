const express = require('express');
const router = express.Router();
const pool = require('../db/db');
const authMiddleware = require('../middleware/auth'); // Assurez-vous que ce middleware existe et fonctionne

// Route pour enregistrer une nouvelle consultation (POST)
router.post('/', authMiddleware, async (req, res) => {
    const { patient_id, motif, diagnostic, traitement, notes } = req.body;
    const medecin_id = req.user.id; // ID de l'utilisateur (médecin) connecté

    if (!patient_id || !motif || !diagnostic || !traitement) {
        return res.status(400).json({ error: 'Tous les champs requis (patient_id, motif, diagnostic, traitement) doivent être fournis.' });
    }

    try {
        const result = await pool.query(
            `INSERT INTO consultations (patient_id, medecin_id, motif, diagnostic, traitement, notes)
             VALUES ($1, $2, $3, $4, $5, $6)
             RETURNING *`,
            [patient_id, medecin_id, motif, diagnostic, traitement, notes]
        );

        res.status(201).json({ 
            message: 'Consultation enregistrée avec succès.', 
            consultation: result.rows[0] 
        });

    } catch (error) {
        console.error('Erreur lors de l\'enregistrement de la consultation:', error);
        res.status(500).json({ error: 'Erreur serveur lors de l\'enregistrement de la consultation.' });
    }
});

// Route pour récupérer l'historique des consultations d'un patient (GET)
router.get('/:patientId', authMiddleware, async (req, res) => {
    const { patientId } = req.params;

    try {
        const result = await pool.query(
            `SELECT 
                c.consultation_id, 
                c.date_consultation, 
                c.motif, 
                c.diagnostic, 
                c.traitement, 
                c.notes,
                u.nom AS medecin_nom
            FROM consultations c
            JOIN users u ON c.medecin_id = u.user_id
            WHERE c.patient_id = $1
            ORDER BY c.date_consultation DESC`,
            [patientId]
        );

        res.json(result.rows);

    } catch (error) {
        console.error('Erreur lors de la récupération de l\'historique des consultations:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des consultations.' });
    }
});

module.exports = router;