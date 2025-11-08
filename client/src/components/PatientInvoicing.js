import React, { useEffect, useState } from 'react';

function PatientInvoicing({ patientId }) {
    const [services, setServices] = useState([]);
    const [selectedServices, setSelectedServices] = useState({});
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => { fetchData(); }, [patientId]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [sRes, iRes] = await Promise.all([fetch('/api/services'), fetch(`/api/invoicing/patient/${patientId}`)]);
            const [sJson, iJson] = await Promise.all([sRes.json(), iRes.json()]);
            setServices(sJson);
            setInvoices(iJson);
        } catch (err) {
            console.error(err);
        } finally { setLoading(false); }
    };

    const toggleService = (id) => {
        setSelectedServices(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const generateInvoice = async () => {
        const items = Object.keys(selectedServices).filter(id => selectedServices[id]).map(id => ({ service_id: parseInt(id, 10), quantity: 1 }));
        if (!items.length) { setMessage('Sélectionnez au moins un service.'); return; }
        try {
            const res = await fetch('/api/invoicing/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ patient_id: patientId, items }) });
            if (!res.ok) throw new Error('Erreur');
            const json = await res.json();
            setMessage('Facture générée: ' + json.invoice_id);
            setSelectedServices({});
            await fetchData();
        } catch (err) {
            console.error(err);
            setMessage('Erreur lors de la génération de la facture.');
        }
    };

    const downloadPdf = async (invoiceId) => {
        try {
            const response = await fetch(`/api/invoicing/pdf/${invoiceId}`);
            if (!response.ok) throw new Error('Erreur lors du téléchargement');
            
            // Créer un blob à partir de la réponse
            const blob = await response.blob();
            
            // Créer une URL pour le blob
            const url = window.URL.createObjectURL(blob);
            
            // Créer un lien temporaire et cliquer dessus
            const a = document.createElement('a');
            a.href = url;
            a.download = `Facture_${invoiceId}.pdf`;
            document.body.appendChild(a);
            a.click();
            
            // Nettoyer
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (err) {
            console.error('Erreur lors du téléchargement du PDF:', err);
            setMessage('Erreur lors du téléchargement du PDF');
        }
    };

    return (
        <div className="p-4 bg-white rounded shadow">
            <h3 className="text-lg font-semibold mb-3">Facturation patient</h3>
            {loading ? <div>Chargement...</div> : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <h4 className="font-medium">Sélectionnez des services</h4>
                        <ul className="space-y-2 mt-2">
                            {services.map(s => (
                                <li key={s.service_id} className="flex items-center justify-between border p-2 rounded">
                                    <div>
                                        <div className="font-medium">{s.nom} <span className="text-sm text-gray-500">({s.code_acte})</span></div>
                                        <div className="text-sm text-gray-600">{s.categorie} - {parseFloat(s.prix).toFixed(2)} €</div>
                                    </div>
                                    <div>
                                        <input type="checkbox" checked={!!selectedServices[s.service_id]} onChange={() => toggleService(s.service_id)} />
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-3">
                            <button onClick={generateInvoice} className="px-4 py-2 bg-green-600 text-white rounded">Générer facture</button>
                            {message && <div className="mt-2 text-sm text-blue-700">{message}</div>}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-medium">Factures existantes</h4>
                        {invoices.length === 0 ? <div className="text-sm text-gray-600 mt-2">Aucune facture.</div> : (
                            <ul className="mt-2 space-y-2">
                                {invoices.map(inv => (
                                    <li key={inv.invoice_id} className="border p-2 rounded">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <div className="font-semibold">Facture #{inv.invoice_id}</div>
                                                <div className="text-sm text-gray-600">Montant: {parseFloat(inv.total_amount).toFixed(2)} €</div>
                                                <div className="text-sm text-gray-500">Date: {new Date(inv.created_at).toLocaleString()}</div>
                                            </div>
                                            <button 
                                                onClick={() => downloadPdf(inv.invoice_id)}
                                                className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                                            >
                                                Télécharger PDF
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default PatientInvoicing;
