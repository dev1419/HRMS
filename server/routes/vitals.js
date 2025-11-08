const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// Ensure vitals table exists (simple migration on startup)
const ensureTable = async () => {
    const create = `
    CREATE TABLE IF NOT EXISTS vitals (
        vital_id SERIAL PRIMARY KEY,
        patient_id INT NOT NULL REFERENCES patients(patient_id) ON DELETE CASCADE,
        temperature NUMERIC,
        systolic INT,
        diastolic INT,
        pulse INT,
        respiration INT,
        notes TEXT,
        recorded_by INT REFERENCES users(user_id) ON DELETE SET NULL,
        recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );`;
    try {
        await pool.query(create);
    } catch (err) {
        console.error('Erreur lors de la création/verification de la table vitals:', err.message);
    }
};

// GET /api/vitals/:patientId - historique des constantes
router.get('/:patientId', async (req, res) => {
    const { patientId } = req.params;
    try {
        await ensureTable();
        const result = await pool.query(
            `SELECT v.*, u.nom AS recorded_by_name
             FROM vitals v
             LEFT JOIN users u ON v.recorded_by = u.user_id
             WHERE v.patient_id = $1
             ORDER BY v.recorded_at DESC`,
            [patientId]
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur récupération vitals:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des constantes.' });
    }
});

// POST /api/vitals - enregistrer une prise de constantes
router.post('/', async (req, res) => {
    const { patient_id, temperature, systolic, diastolic, pulse, respiration, notes, recorded_by } = req.body;
    if (!patient_id) return res.status(400).json({ error: 'patient_id est requis.' });
    try {
        await ensureTable();
        const result = await pool.query(
            `INSERT INTO vitals (patient_id, temperature, systolic, diastolic, pulse, respiration, notes, recorded_by)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
            [patient_id, temperature || null, systolic || null, diastolic || null, pulse || null, respiration || null, notes || null, recorded_by || null]
        );
        res.status(201).json({ message: 'Constantes enregistrées.', vital: result.rows[0] });
    } catch (error) {
        console.error('Erreur création vitals:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de l\'enregistrement des constantes.' });
    }
});

module.exports = router;
