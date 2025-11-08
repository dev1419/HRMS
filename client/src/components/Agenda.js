import React, { useEffect, useState } from 'react';
import NewAppointment from './NewAppointment';

function Agenda() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/appointments');
            const data = await res.json();
            setAppointments(data);
        } catch (err) {
            console.error('Impossible de charger l\'agenda', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Agenda / Rendez-vous</h2>
                <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-green-500 text-white rounded">+ Ajouter un RDV</button>
            </div>

            {showForm && (
                <div className="mb-4">
                    <NewAppointment onClose={() => { setShowForm(false); fetchAppointments(); }} onSaved={() => fetchAppointments()} />
                </div>
            )}

            {loading ? (
                <div>Chargement...</div>
            ) : (
                <div className="space-y-3">
                    {appointments.length === 0 && <div>Aucun rendez-vous trouvé.</div>}
                    {appointments.map(a => (
                        <div key={a.appointment_id} className="p-3 border rounded">
                            <div className="font-semibold">{a.motif}</div>
                            <div className="text-sm text-gray-600">Date: {new Date(a.date_heure).toLocaleString()}</div>
                            <div className="text-sm">Patient: {a.patient_nom ? `${a.patient_nom} ${a.patient_prenom}` : 'Non renseigné'}</div>
                            <div className="text-sm">Médecin: {a.medecin_nom || a.medecin_matricule || 'Non renseigné'}</div>
                            <div className="text-sm">Statut: {a.statut}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Agenda;
