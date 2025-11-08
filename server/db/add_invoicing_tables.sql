-- --------------------------------------------------------------------------
-- 7 & 8. TABLES 'invoices' et 'invoice_items' (Facturation)
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS invoices (
    invoice_id SERIAL PRIMARY KEY,
    patient_id INT NOT NULL REFERENCES patients(patient_id) ON DELETE RESTRICT,
    invoice_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    due_date DATE,
    total_amount NUMERIC(10, 2) DEFAULT 0.00,
    status VARCHAR(50) NOT NULL DEFAULT 'Pending', -- Ex: 'Pending', 'Paid', 'Partial', 'Cancelled'
    created_by_id INT REFERENCES users(user_id) ON DELETE SET NULL,
    notes TEXT
);

-- Création d'un index pour accélérer la recherche par patient
CREATE INDEX IF NOT EXISTS idx_invoices_patient_id ON invoices (patient_id);

CREATE TABLE IF NOT EXISTS invoice_items (
    item_id SERIAL PRIMARY KEY,
    invoice_id INT NOT NULL REFERENCES invoices(invoice_id) ON DELETE CASCADE,
    service_id INT REFERENCES services(service_id) ON DELETE RESTRICT,
    description_acte VARCHAR(255) NOT NULL,
    quantite INT NOT NULL DEFAULT 1,
    prix_unitaire NUMERIC(10, 2) NOT NULL,
    total_ligne NUMERIC(10, 2) NOT NULL
);

-- Création d'un index pour accélérer la recherche par facture
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice_id ON invoice_items (invoice_id);
