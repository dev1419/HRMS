const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// POST /api/invoicing/generate
// Payload attendu: { patient_id, created_by_id, items: [{service_id, description_acte, quantite, prix_unitaire}] }
router.post('/generate', async (req, res) => {
    const { patient_id, created_by_id, items, due_date, notes } = req.body;
    if (!patient_id || !items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'patient_id et items sont requis.' });
    }

    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const invoiceRes = await client.query(
            `INSERT INTO invoices (patient_id, due_date, created_by_id, notes) VALUES ($1,$2,$3,$4) RETURNING *`,
            [patient_id, due_date || null, created_by_id || null, notes || null]
        );
        const invoice = invoiceRes.rows[0];

        let total = 0;
        for (const it of items) {
            const qty = parseInt(it.quantite, 10) || 1;
            const unit = parseFloat(it.prix_unitaire);
            const lineTotal = qty * unit;
            total += lineTotal;
            await client.query(
                `INSERT INTO invoice_items (invoice_id, service_id, description_acte, quantite, prix_unitaire, total_ligne)
                 VALUES ($1,$2,$3,$4,$5,$6)`,
                [invoice.invoice_id, it.service_id || null, it.description_acte || '', qty, unit, lineTotal]
            );
        }

        await client.query('UPDATE invoices SET total_amount=$1 WHERE invoice_id=$2', [total, invoice.invoice_id]);
        await client.query('COMMIT');

        const full = await pool.query('SELECT * FROM invoices WHERE invoice_id=$1', [invoice.invoice_id]);
        res.status(201).json({ message: 'Facture générée', invoice: full.rows[0] });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Erreur génération facture:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la génération de la facture.' });
    } finally {
        client.release();
    }
});

// GET /api/invoicing/patient/:patientId - toutes les factures d'un patient
router.get('/patient/:patientId', async (req, res) => {
    const { patientId } = req.params;
    try {
        const result = await pool.query('SELECT * FROM invoices WHERE patient_id=$1 ORDER BY invoice_date DESC', [patientId]);
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur récupération factures patient:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des factures.' });
    }
});

// GET /api/invoicing/:invoiceId - détail facture + items
router.get('/:invoiceId', async (req, res) => {
    const { invoiceId } = req.params;
    try {
        const inv = await pool.query('SELECT * FROM invoices WHERE invoice_id=$1', [invoiceId]);
        if (inv.rowCount === 0) return res.status(404).json({ error: 'Facture non trouvée.' });
        const items = await pool.query('SELECT * FROM invoice_items WHERE invoice_id=$1', [invoiceId]);
        res.json({ invoice: inv.rows[0], items: items.rows });
    } catch (error) {
        console.error('Erreur récupération facture:', error.message);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération de la facture.' });
    }
});

module.exports = router;
