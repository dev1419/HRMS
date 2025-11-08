import React, { useState } from 'react';

function NewPatientForm({ onSaved }) {
    const [nDossier, setNDossier] = useState('');
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');
    const [dateNaissance, setDateNaissance] = useState('');
    const [genre, setGenre] = useState('Femme');
    const [adresse, setAdresse] = useState('');
    const [telephone, setTelephone] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!nDossier || !nom || !prenom || !dateNaissance) {
            setError('Veuillez remplir les champs obligatoires.');
            return;
        }
        setLoading(true);
        try {
            const payload = {
                n_dossier: nDossier,
                nom,
                prenom,
                date_naissance: dateNaissance,
                genre,
                adresse,
                telephone
            };
            const res = await fetch('/api/patients', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Erreur création patient');
            const data = await res.json();
            onSaved && onSaved(data.patient);
            // Reset
            setNDossier(''); setNom(''); setPrenom(''); setDateNaissance(''); setGenre('Femme'); setAdresse(''); setTelephone('');
            alert('Patient créé avec succès.');
        } catch (err) {
            console.error(err);
            setError('Erreur lors de la création du patient.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 bg-white rounded shadow">
            <h3 className="text-lg font-semibold mb-3">Nouvelle Admission</h3>
            {error && <div className="text-red-600 mb-2">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <label>Numéro dossier (n_dossier)</label>
                    <input value={nDossier} onChange={(e) => setNDossier(e.target.value)} className="w-full border rounded p-2" />
                </div>
                <div>
                    <label>Nom</label>
                    <input value={nom} onChange={(e) => setNom(e.target.value)} className="w-full border rounded p-2" />
                </div>
                <div>
                    <label>Prénom</label>
                    <input value={prenom} onChange={(e) => setPrenom(e.target.value)} className="w-full border rounded p-2" />
                </div>
                <div>
                    <label>Date de naissance</label>
                    <input type="date" value={dateNaissance} onChange={(e) => setDateNaissance(e.target.value)} className="w-full border rounded p-2" />
                </div>
                <div>
                    <label>Genre</label>
                    <select value={genre} onChange={(e) => setGenre(e.target.value)} className="w-full border rounded p-2">
                        <option>Femme</option>
                        <option>Homme</option>
                    </select>
                </div>
                <div>
                    <label>Adresse</label>
                    <input value={adresse} onChange={(e) => setAdresse(e.target.value)} className="w-full border rounded p-2" />
                </div>
                <div>
                    <label>Téléphone</label>
                    <input value={telephone} onChange={(e) => setTelephone(e.target.value)} className="w-full border rounded p-2" />
                </div>
                <div className="flex gap-2">
                    <button type="submit" disabled={loading} className="px-4 py-2 bg-indigo-600 text-white rounded">{loading ? 'Enregistrement...' : 'Enregistrer'}</button>
                </div>
            </form>
        </div>
    );
}

export default NewPatientForm;
