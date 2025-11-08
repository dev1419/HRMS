import React, { useEffect, useState } from 'react';

function VitalsEntry() {
    const [patients, setPatients] = useState([]);
    const [patientId, setPatientId] = useState('');
    const [temperature, setTemperature] = useState('');
    const [systolic, setSystolic] = useState('');
    const [diastolic, setDiastolic] = useState('');
    const [pulse, setPulse] = useState('');
    const [respiration, setRespiration] = useState('');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await fetch('/api/patients');
                const data = await res.json();
                setPatients(data);
            } catch (err) {
                console.error('Erreur récupération patients', err);
            }
        };
        fetchPatients();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        if (!patientId) {
            setMessage('Veuillez sélectionner un patient.');
            return;
        }
        setLoading(true);
        try {
            const payload = {
                patient_id: patientId,
                temperature: temperature || null,
                systolic: systolic || null,
                diastolic: diastolic || null,
                pulse: pulse || null,
                respiration: respiration || null,
                notes: notes || null,
                recorded_by: null
            };
            const res = await fetch('/api/vitals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Erreur');
            const data = await res.json();
            setMessage('Constantes enregistrées.');
            // reset
            setTemperature(''); setSystolic(''); setDiastolic(''); setPulse(''); setRespiration(''); setNotes('');
        } catch (err) {
            console.error(err);
            setMessage('Erreur lors de l enregistrement.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Prises de constantes</h2>
            <form onSubmit={handleSubmit} className="space-y-3 max-w-lg">
                <div>
                    <label className="block text-sm">Patient</label>
                    <select className="w-full border p-2 rounded" value={patientId} onChange={(e)=>setPatientId(e.target.value)}>
                        <option value="">-- sélectionner --</option>
                        {patients.map(p => (
                            <option key={p.patient_id} value={p.patient_id}>{p.n_dossier} - {p.nom} {p.prenom}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm">Température (°C)</label>
                    <input className="w-full border p-2 rounded" value={temperature} onChange={(e)=>setTemperature(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="block text-sm">Tension systolique</label>
                        <input className="w-full border p-2 rounded" value={systolic} onChange={(e)=>setSystolic(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm">Tension diastolique</label>
                        <input className="w-full border p-2 rounded" value={diastolic} onChange={(e)=>setDiastolic(e.target.value)} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="block text-sm">Pouls</label>
                        <input className="w-full border p-2 rounded" value={pulse} onChange={(e)=>setPulse(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm">Respiration</label>
                        <input className="w-full border p-2 rounded" value={respiration} onChange={(e)=>setRespiration(e.target.value)} />
                    </div>
                </div>
                <div>
                    <label className="block text-sm">Notes</label>
                    <textarea className="w-full border p-2 rounded" value={notes} onChange={(e)=>setNotes(e.target.value)} />
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={loading}>{loading? 'Enregistrement...':'Enregistrer'}</button>
                </div>
                {message && <div className="text-sm text-gray-700 mt-2">{message}</div>}
            </form>
        </div>
    );
}

export default VitalsEntry;
