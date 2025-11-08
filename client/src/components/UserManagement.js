import React, { useEffect, useState } from 'react';

// Composant de gestion des utilisateurs réservé aux administrateurs
function UserManagement({ user }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ matricule: '', username: '', password: '', role: 'Secrétariat' });
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) return;
        fetchUsers();
    }, [user]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/users');
            if (!res.ok) throw new Error('Erreur récupération');
            const data = await res.json();
            setUsers(data);
        } catch (err) {
            console.error('fetchUsers error', err);
            setError('Impossible de récupérer la liste des utilisateurs.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleCreate = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.matricule || !form.username || !form.password) { setError('Remplir les champs requis'); return; }
        try {
            const res = await fetch('/api/users', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(form) });
            if (!res.ok) {
                const txt = await res.text();
                throw new Error(txt || 'Erreur création utilisateur');
            }
            setForm({ matricule: '', username: '', password: '', role: 'Secrétariat' });
            await fetchUsers();
        } catch (err) {
            console.error(err);
            setError('Erreur création utilisateur. ' + (err.message || ''));
        }
    };

    // Protection côté client: n'affiche rien si pas admin
    if (!user || user.role !== 'Administrateur') {
        return (
            <div className="p-6 bg-white rounded shadow">
                <h2 className="text-xl font-semibold">Accès refusé</h2>
                <p className="text-sm text-gray-600">Cette section est réservée aux utilisateurs ayant le rôle Administrateur.</p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-white rounded shadow">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold">Gestion des utilisateurs</h2>
                <div className="text-sm text-gray-500">Administrateur connecté: {user.username || user.nom || user.matricule}</div>
            </div>

            {error && <div className="text-red-600 mb-2">{error}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 className="font-semibold mb-2">Ajouter un utilisateur</h3>
                    <form onSubmit={handleCreate} className="space-y-2">
                        <input name="matricule" value={form.matricule} onChange={handleChange} placeholder="Matricule (ex: A-0001)" className="w-full border p-2 rounded" />
                        <input name="username" value={form.username} onChange={handleChange} placeholder="Nom d'utilisateur" className="w-full border p-2 rounded" />
                        <input name="password" value={form.password} onChange={handleChange} placeholder="Mot de passe" type="password" className="w-full border p-2 rounded" />
                        <select name="role" value={form.role} onChange={handleChange} className="w-full border p-2 rounded">
                            <option>Administrateur</option>
                            <option>Secrétariat</option>
                            <option>Infirmier</option>
                            <option>Médecin</option>
                            <option>Facturation</option>
                        </select>
                        <div>
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded">+ Ajouter un Utilisateur</button>
                        </div>
                    </form>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Utilisateurs existants</h3>
                    {loading ? <div>Chargement...</div> : (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Matricule</th>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Nom</th>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Rôle</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {users.map(u => (
                                    <tr key={u.user_id || u.id || u.matricule}>
                                        <td className="px-3 py-2 text-sm">{u.matricule || 'N/A'}</td>
                                        <td className="px-3 py-2 text-sm">{u.username || u.nom || u.email || 'N/A'}</td>
                                        <td className="px-3 py-2 text-sm">{u.role}</td>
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

export default UserManagement;
