import React, { useEffect, useState } from 'react';

function NewAppointment({ onClose, onSaved }) {
    const [patients, setPatients] = useState([]);
    const [patientId, setPatientId] = useState('');
    const [medecinId, setMedecinId] = useState('');
    const [dateHeure, setDateHeure] = useState('');
    const [motif, setMotif] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await fetch('/api/patients');
                const data = await res.json();
                setPatients(data);
            } catch (err) {
                console.error('Impossible de récupérer les patients', err);
            }
        };
        fetchPatients();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!dateHeure || !motif) {
            setError('Date/heure et motif sont requis.');
            return;
        }
        setLoading(true);
        try {
            const payload = {
                patient_id: patientId || null,
                medecin_id: medecinId || null,
                date_heure: dateHeure,
                motif,
                created_by_id: null
            };
            const res = await fetch('/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Erreur création');
            const data = await res.json();
            onSaved && onSaved(data.appointment);
            onClose && onClose();
        } catch (err) {
            console.error(err);
            setError('Erreur lors de la création du rendez-vous.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3">Nouveau Rendez-vous</h3>
            {error && <div className="text-red-600 mb-2">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <label className="block text-sm">Patient (optionnel)</label>
                    <select value={patientId} onChange={(e) => setPatientId(e.target.value)} className="w-full border rounded p-2">
                        <option value="">-- Choisir un patient --</option>
                        {patients.map(p => (
                            <option key={p.patient_id} value={p.patient_id}>{p.n_dossier} - {p.nom} {p.prenom}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm">Médecin (optionnel)</label>
                    <input value={medecinId} onChange={(e) => setMedecinId(e.target.value)} placeholder="ID du médecin (ex: user_id)" className="w-full border rounded p-2" />
                </div>

                <div>
                    <label className="block text-sm">Date et heure</label>
                    <input type="datetime-local" value={dateHeure} onChange={(e) => setDateHeure(e.target.value)} className="w-full border rounded p-2" />
                </div>

                <div>
                    <label className="block text-sm">Motif</label>
                    <input value={motif} onChange={(e) => setMotif(e.target.value)} className="w-full border rounded p-2" />
                </div>

                <div className="flex gap-2">
                    <button type="submit" disabled={loading} className="px-4 py-2 bg-indigo-600 text-white rounded">{loading ? 'Enregistrement...' : 'Enregistrer'}</button>
                    <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Annuler</button>
                </div>
            </form>
        </div>
    );
}

export default NewAppointment;
