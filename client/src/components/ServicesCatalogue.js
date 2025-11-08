import React, { useEffect, useState } from 'react';

function ServicesCatalogue() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ code_acte: '', nom: '', description: '', prix: '', categorie: '' });
    const [error, setError] = useState('');

    const fetchServices = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/services');
            const data = await res.json();
            setServices(data);
        } catch (err) {
            console.error('Erreur récupération services', err);
            setError('Impossible de récupérer la liste des services.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchServices(); }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.code_acte || !form.nom || !form.prix || !form.categorie) {
            setError('Veuillez remplir les champs requis.');
            return;
        }
        try {
            const res = await fetch('/api/services', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ ...form, prix: parseFloat(form.prix) }) });
            if (!res.ok) throw new Error('Erreur');
            await fetchServices();
            setForm({ code_acte: '', nom: '', description: '', prix: '', categorie: '' });
        } catch (err) {
            console.error(err);
            setError('Erreur lors de la création du service.');
        }
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow">
            <h2 className="text-2xl font-semibold mb-4">Catalogue des Services</h2>
            {error && <div className="text-red-600 mb-2">{error}</div>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 className="font-semibold mb-2">Ajouter un service</h3>
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <input name="code_acte" value={form.code_acte} onChange={handleChange} placeholder="Code acte" className="w-full border p-2 rounded" />
                        <input name="nom" value={form.nom} onChange={handleChange} placeholder="Nom du service" className="w-full border p-2 rounded" />
                        <input name="prix" value={form.prix} onChange={handleChange} placeholder="Prix" className="w-full border p-2 rounded" />
                        <input name="categorie" value={form.categorie} onChange={handleChange} placeholder="Catégorie" className="w-full border p-2 rounded" />
                        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full border p-2 rounded" />
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded">Ajouter</button>
                        </div>
                    </form>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Liste des services</h3>
                    {loading ? <div>Chargement...</div> : (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Code</th>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Nom</th>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Catégorie</th>
                                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-500">Prix</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {services.map(s => (
                                    <tr key={s.service_id}>
                                        <td className="px-3 py-2 text-sm">{s.code_acte}</td>
                                        <td className="px-3 py-2 text-sm">{s.nom}</td>
                                        <td className="px-3 py-2 text-sm">{s.categorie}</td>
                                        <td className="px-3 py-2 text-sm text-right">{parseFloat(s.prix).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ServicesCatalogue;
