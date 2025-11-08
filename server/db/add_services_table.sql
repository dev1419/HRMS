-- --------------------------------------------------------------------------
-- 6. TABLE 'services' (Catalogue des Actes, Examens et Frais de l'Hôpital)
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS services (
    service_id SERIAL PRIMARY KEY,
    code_acte VARCHAR(50) UNIQUE NOT NULL, -- Ex: 'CONSULT-01', 'LABO-HEMA', 'CHIR-05'
    nom VARCHAR(255) NOT NULL,
    description TEXT,
    prix NUMERIC(10, 2) NOT NULL, -- Le prix unitaire de l'acte (en EUR ou devise locale)
    categorie VARCHAR(50) NOT NULL, -- Ex: 'Consultation', 'Laboratoire', 'Hospitalisation', 'Fourniture'
    is_active BOOLEAN DEFAULT TRUE
);

-- Création d'un index pour accélérer la recherche par code (très fréquent en facturation)
CREATE UNIQUE INDEX IF NOT EXISTS idx_services_code ON services (code_acte);

-- Insertion de données de test
INSERT INTO services (code_acte, nom, description, prix, categorie) VALUES
('CONSULT-01', 'Consultation Standard', 'Consultation généraliste simple de 20 minutes.', 50.00, 'Consultation'),
('LABO-HEMA', 'Hémogramme Complet', 'Analyse sanguine standard (NFS).', 35.50, 'Laboratoire'),
('HOSP-JOUR', 'Journée d''hospitalisation standard', 'Frais d''hébergement et de soins généraux par jour.', 150.00, 'Hospitalisation'),
('FOURN-KIT', 'Kit de Pansement stérile', 'Matériel de pansement simple.', 15.00, 'Fourniture');
