const express = require('express');
const router = express.Router();
const pool = require('../db/db');
const bcrypt = require('bcrypt');

// GET /api/users - liste (pour admin)
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT user_id, matricule, nom, role, is_active FROM users ORDER BY user_id');
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur récupération users:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des utilisateurs.' });
    }
});

// POST /api/users - créer utilisateur
router.post('/', async (req, res) => {
    const { matricule, nom, role, password } = req.body;
    if (!matricule || !nom || !role || !password) return res.status(400).json({ error: 'Champs requis manquants.' });
    try {
        const hash = await bcrypt.hash(password, 10);
        const result = await pool.query(
            `INSERT INTO users (matricule, nom, role, password_hash) VALUES ($1,$2,$3,$4) RETURNING user_id, matricule, nom, role, is_active`,
            [matricule, nom, role, hash]
        );
        res.status(201).json({ message: 'Utilisateur créé.', user: result.rows[0] });
    } catch (error) {
        console.error('Erreur création user:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la création de l\'utilisateur.' });
    }
});

// PUT /api/users/:id - mise à jour (ex: is_active)
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nom, role, is_active } = req.body;
    try {
        const result = await pool.query(
            `UPDATE users SET nom=$1, role=$2, is_active=$3 WHERE user_id=$4 RETURNING user_id, matricule, nom, role, is_active`,
            [nom, role, is_active, id]
        );
        if (result.rowCount === 0) return res.status(404).json({ error: 'Utilisateur non trouvé.' });
        res.json({ message: 'Utilisateur mis à jour.', user: result.rows[0] });
    } catch (error) {
        console.error('Erreur mise à jour user:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la mise à jour.' });
    }
});

module.exports = router;
