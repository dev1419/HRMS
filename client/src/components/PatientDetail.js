import React, { useEffect, useState } from 'react';
import PatientInvoicing from './PatientInvoicing';

function PatientDetail({ patient }) {
    // patient can be an object with patient_id etc.
    const [vitals, setVitals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [tab, setTab] = useState('details');

    useEffect(() => {
        const fetchVitals = async () => {
            if (!patient || !patient.patient_id) return;
            setLoading(true);
            try {
                const res = await fetch(`/api/vitals/${patient.patient_id}`);
                if (!res.ok) throw new Error('Erreur');
                const data = await res.json();
                setVitals(data);
            } catch (err) {
                console.error('Erreur récupération constantes:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchVitals();
    }, [patient]);

    if (!patient) return <div>Sélectionnez un patient</div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h2 className="text-xl font-semibold">Détail patient: {patient.nom} {patient.prenom}</h2>
                    <div className="text-sm text-gray-600">N° dossier: {patient.n_dossier} • Date naissance: {patient.date_naissance}</div>
                </div>
                <div className="space-x-2">
                    <button onClick={() => setTab('details')} className={`px-3 py-1 rounded ${tab==='details'? 'bg-indigo-600 text-white':'bg-gray-100'}`}>Détails</button>
                    <button onClick={() => setTab('vitals')} className={`px-3 py-1 rounded ${tab==='vitals'? 'bg-indigo-600 text-white':'bg-gray-100'}`}>Constantes</button>
                    <button onClick={() => setTab('invoicing')} className={`px-3 py-1 rounded ${tab==='invoicing'? 'bg-indigo-600 text-white':'bg-gray-100'}`}>Facturation</button>
                </div>
            </div>

            {tab === 'details' && (
                <div className="mb-4">
                    <div>Genre: {patient.genre}</div>
                    <div>Adresse: {patient.adresse || patient.address || 'N/A'}</div>
                    <div>Téléphone: {patient.telephone || patient.phone || 'N/A'}</div>
                </div>
            )}

            {tab === 'vitals' && (
                <div>
                    <h3 className="text-lg font-semibold mb-2">Historique des constantes</h3>
                    {loading ? (
                        <div>Chargement...</div>
                    ) : (
                        <div className="space-y-2">
                            {vitals.length === 0 && <div>Aucune prise trouvée.</div>}
                            {vitals.map(v => (
                                <div key={v.vital_id} className="p-2 border rounded">
                                    <div className="text-sm text-gray-600">{new Date(v.recorded_at).toLocaleString()} — enregistré par: {v.recorded_by_name || 'N/A'}</div>
                                    <div>Température: {v.temperature || '-'} °C</div>
                                    <div>Tension: {v.systolic || '-'} / {v.diastolic || '-'} mmHg</div>
                                    <div>Pouls: {v.pulse || '-'} / Resp: {v.respiration || '-'}</div>
                                    {v.notes && <div className="text-sm">Notes: {v.notes}</div>}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {tab === 'invoicing' && (
                <div className="mt-2">
                    <PatientInvoicing patientId={patient.patient_id || patient.id} />
                </div>
            )}
        </div>
    );
}

export default PatientDetail;
