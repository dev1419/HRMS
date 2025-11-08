const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// GET /api/services - liste de tous les services
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM services ORDER BY nom');
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur récupération services:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des services.' });
    }
});

// POST /api/services - créer un nouveau service
router.post('/', async (req, res) => {
    const { code_acte, nom, description, prix, categorie, is_active } = req.body;
    if (!code_acte || !nom || !prix || !categorie) {
        return res.status(400).json({ error: 'Champs requis manquants (code_acte, nom, prix, categorie).' });
    }
    try {
        const result = await pool.query(
            `INSERT INTO services (code_acte, nom, description, prix, categorie, is_active)
             VALUES ($1,$2,$3,$4,$5,COALESCE($6, true)) RETURNING *`,
            [code_acte, nom, description || null, prix, categorie, is_active]
        );
        res.status(201).json({ message: 'Service créé.', service: result.rows[0] });
    } catch (error) {
        console.error('Erreur création service:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la création du service.' });
    }
});

// PUT /api/services/:id - mettre à jour un service
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { code_acte, nom, description, prix, categorie, is_active } = req.body;
    try {
        const result = await pool.query(
            `UPDATE services SET code_acte=$1, nom=$2, description=$3, prix=$4, categorie=$5, is_active=$6
             WHERE service_id=$7 RETURNING *`,
            [code_acte, nom, description, prix, categorie, is_active, id]
        );
        if (result.rowCount === 0) return res.status(404).json({ error: 'Service non trouvé.' });
        res.json({ message: 'Service mis à jour.', service: result.rows[0] });
    } catch (error) {
        console.error('Erreur mise à jour service:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la mise à jour.' });
    }
});

// DELETE /api/services/:id - supprimer (ou désactiver) un service
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        // Soft-delete: set is_active=false
        const result = await pool.query('UPDATE services SET is_active=false WHERE service_id=$1 RETURNING *', [id]);
        if (result.rowCount === 0) return res.status(404).json({ error: 'Service non trouvé.' });
        res.json({ message: 'Service désactivé.', service: result.rows[0] });
    } catch (error) {
        console.error('Erreur suppression service:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la suppression.' });
    }
});

module.exports = router;
