-- --------------------------------------------------------------------------
-- 5. TABLE 'vitals' (Constantes Vitales saisies par les Infirmiers)
-- --------------------------------------------------------------------------

-- Note: La table est créée SANS DROP pour ne pas effacer les autres tables, 
-- mais il faut s'assurer qu'elle n'existe pas déjà.
CREATE TABLE IF NOT EXISTS vitals (
    vital_id SERIAL PRIMARY KEY,
    patient_id INT NOT NULL REFERENCES patients(patient_id) ON DELETE CASCADE,
    nurse_id INT NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT, -- L'utilisateur (Infirmier) qui a saisi la mesure
    
    -- Mesures principales
    date_saisie TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    temperature NUMERIC(4, 2),        -- Température en Celsius (ex: 37.50)
    pressure_systolic INT,            -- Pression artérielle systolique
    pressure_diastolic INT,           -- Pression artérielle diastolique
    heart_rate INT,                   -- Fréquence cardiaque (BPM)
    respiration_rate INT,             -- Fréquence respiratoire
    spo2 INT,                         -- Saturation en oxygène (%)
    weight NUMERIC(7, 2),             -- Poids en Kg
    height NUMERIC(7, 2),             -- Taille en cm
    
    -- Notes
    notes TEXT
);

-- Création d'un index pour accélérer la recherche par patient (très fréquent)
CREATE INDEX IF NOT EXISTS idx_vitals_patient_id ON vitals (patient_id);

-- Insertion de données de test (pour patient P-0001)
INSERT INTO vitals (patient_id, nurse_id, temperature, pressure_systolic, pressure_diastolic, heart_rate, spo2) VALUES
(
    (SELECT patient_id FROM patients WHERE n_dossier = 'P-0001'), 
    (SELECT user_id FROM users WHERE matricule = 'I-3040'), 
    38.2, 
    135, 
    85, 
    92, 
    97
);

INSERT INTO vitals (patient_id, nurse_id, temperature, pressure_systolic, pressure_diastolic, heart_rate) VALUES
(
    (SELECT patient_id FROM patients WHERE n_dossier = 'P-0001'), 
    (SELECT user_id FROM users WHERE matricule = 'I-3040'), 
    37.1, 
    120, 
    80, 
    75
);
