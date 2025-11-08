-- Fichier de Schéma de Base de Données (PostgreSQL)
-- HRMS (Hospital Resource Management System)

-- --------------------------------------------------------------------------
-- 1. TABLE 'users' (Gestion des utilisateurs et rôles)
-- --------------------------------------------------------------------------
DROP TABLE IF EXISTS consultations CASCADE;
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS patients CASCADE;
DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    matricule VARCHAR(10) UNIQUE NOT NULL,
    nom VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL, -- Ex: 'Médecin', 'Secrétariat', 'Infirmier', 'Administrateur'
    password_hash VARCHAR(255) NOT NULL, -- Stocke le mot de passe hashé
    is_active BOOLEAN DEFAULT TRUE
);

-- Insertion des utilisateurs de test
INSERT INTO users (matricule, nom, role, password_hash) VALUES
-- Mot de passe: 'demo123'
('M-1025', 'Dr. Daniel Martin', 'Médecin', '$2b$10$wE9s9rR3y.1nJ7D.J7S3w.yB8Zp5R0yP9.lE9F.e2B6H5b0p5Q0.4'),
('S-2010', 'Sophie Dubois', 'Secrétariat', '$2b$10$wE9s9rR3y.1nJ7D.J7S3w.yB8Zp5R0yP9.lE9F.e2B6H5b0p5Q0.4'),
('I-3040', 'Jean Lemoine', 'Infirmier', '$2b$10$wE9s9rR3y.1nJ7D.J7S3w.yB8Zp5R0yP9.lE9F.e2B6H5b0p5Q0.4'),
('A-0001', 'Admin Principal', 'Administrateur', '$2b$10$wE9s9rR3y.1nJ7D.J7S3w.yB8Zp5R0yP9.lE9F.e2B6H5b0p5Q0.4');


-- --------------------------------------------------------------------------
-- 2. TABLE 'patients' (Dossiers de base des patients)
-- --------------------------------------------------------------------------

CREATE TABLE patients (
    patient_id SERIAL PRIMARY KEY,
    n_dossier VARCHAR(20) UNIQUE NOT NULL,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    date_naissance DATE NOT NULL,
    genre VARCHAR(10) NOT NULL, -- 'Homme' ou 'Femme'
    adresse TEXT,
    telephone VARCHAR(20),
    medecin_traitant_id INT REFERENCES users(user_id) ON DELETE SET NULL, -- Clé étrangère vers le médecin traitant
    date_admission TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insertion des patients de test
INSERT INTO patients (n_dossier, nom, prenom, date_naissance, genre, medecin_traitant_id) VALUES
('P-0001', 'DUPONT', 'Marie', '1985-05-15', 'Femme', (SELECT user_id FROM users WHERE matricule = 'M-1025')),
('P-0002', 'LEGRAND', 'Marc', '1970-11-20', 'Homme', (SELECT user_id FROM users WHERE matricule = 'M-1025')),
('P-0003', 'PETIT', 'Sophie', '1998-02-01', 'Femme', (SELECT user_id FROM users WHERE matricule = 'M-1025')),
('P-0004', 'DURAND', 'Alexandre', '2015-07-25', 'Homme', (SELECT user_id FROM users WHERE matricule = 'M-1025'));


-- --------------------------------------------------------------------------
-- 3. TABLE 'consultations' (Actes et diagnostics médicaux)
-- --------------------------------------------------------------------------

CREATE TABLE consultations (
    consultation_id SERIAL PRIMARY KEY,
    patient_id INT NOT NULL REFERENCES patients(patient_id) ON DELETE CASCADE,
    medecin_id INT NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT,
    date_consultation TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    motif TEXT,
    diagnostic TEXT,
    traitement TEXT,
    notes TEXT
);

-- Données de test pour les consultations
INSERT INTO consultations (patient_id, medecin_id, motif, diagnostic, traitement) VALUES
((SELECT patient_id FROM patients WHERE n_dossier = 'P-0001'), (SELECT user_id FROM users WHERE matricule = 'M-1025'), 'Fièvre persistante et toux', 'Grippe saisonnière', 'Repos, hydratation, et Paracétamol'),
((SELECT patient_id FROM patients WHERE n_dossier = 'P-0002'), (SELECT user_id FROM users WHERE matricule = 'M-1025'), 'Douleur lombaire aigue', 'Lumbago', 'Anti-inflammatoires et kinésithérapie'),
((SELECT patient_id FROM patients WHERE n_dossier = 'P-0003'), (SELECT user_id FROM users WHERE matricule = 'M-1025'), 'Bilan annuel de santé', 'RAS', 'Continuer le suivi.');


-- --------------------------------------------------------------------------
-- 4. TABLE 'appointments' (Rendez-vous et Agenda)
-- --------------------------------------------------------------------------

CREATE TABLE appointments (
    appointment_id SERIAL PRIMARY KEY,
    patient_id INT REFERENCES patients(patient_id) ON DELETE CASCADE,
    medecin_id INT REFERENCES users(user_id) ON DELETE RESTRICT,
    date_heure TIMESTAMP WITH TIME ZONE NOT NULL,
    motif VARCHAR(255) NOT NULL,
    statut VARCHAR(50) DEFAULT 'Prévu', -- Ex: 'Prévu', 'Confirmé', 'Annulé', 'Terminé'
    created_by_id INT REFERENCES users(user_id) ON DELETE SET NULL, -- Le secrétariat qui a créé le RDV
    notes TEXT
);

-- Données de test pour les rendez-vous
INSERT INTO appointments (patient_id, medecin_id, date_heure, motif, created_by_id, statut) VALUES
((SELECT patient_id FROM patients WHERE n_dossier = 'P-0001'), (SELECT user_id FROM users WHERE matricule = 'M-1025'), NOW() + interval '2 hours', 'Suivi post-grippe', (SELECT user_id FROM users WHERE matricule = 'S-2010'), 'Prévu'),
((SELECT patient_id FROM patients WHERE n_dossier = 'P-0002'), (SELECT user_id FROM users WHERE matricule = 'M-1025'), NOW() + interval '1 day', 'Contrôle kinésithérapie', (SELECT user_id FROM users WHERE matricule = 'S-2010'), 'Prévu'),
(NULL, (SELECT user_id FROM users WHERE matricule = 'M-1025'), NOW() + interval '3 days', 'Rendez-vous Nouveau Patient (M. Smith)', (SELECT user_id FROM users WHERE matricule = 'S-2010'), 'Prévu');