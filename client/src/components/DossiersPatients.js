import React, { useState, useEffect } from 'react';
import { Search, FolderOpen, HeartPulse, Stethoscope, Loader2 } from 'lucide-react'; // Icônes Lucide-React

// NOTE: Les icônes Lucide-React sont utilisées ici, assurez-vous qu'elles sont gérées dans votre environnement.
// Si elles ne s'affichent pas, le design restera fonctionnel.

// Formatage de la date pour un affichage lisible
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'numeric', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
};

function DossiersPatients({ user, onSelectPatient }) {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // --- Fonction de chargement des données depuis l'API ---
    useEffect(() => {
        const fetchPatients = async () => {
            setLoading(true);
            try {
                // Appel de l'endpoint API que nous avons créé dans server/routes/patients.js
                const response = await fetch('/api/patients');
                
                if (!response.ok) {
                    throw new Error(`Erreur HTTP: ${response.status}`);
                }
                
                const data = await response.json();
                setPatients(data);
                setError(null);
            } catch (err) {
                console.error("Erreur de récupération des patients:", err);
                setError("Impossible de charger les dossiers. Vérifiez la connexion au serveur API.");
            } finally {
                setLoading(false);
            }
        };

        fetchPatients();
    }, []); // Le tableau vide garantit que le fetch ne s'exécute qu'une fois au montage

    // --- Logique de recherche (filtrage local) ---
    const filteredPatients = patients.filter(patient =>
        patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.telephone.includes(searchTerm)
    );

    // --- Affichage des états de chargement et d'erreur ---
    if (loading) {
        return (
            <div className="flex justify-center items-center h-full min-h-[300px]">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mr-2" />
                <p className="text-lg text-indigo-600">Chargement des dossiers...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                <p className="font-semibold">Erreur de connexion :</p>
                <p>{error}</p>
            </div>
        );
    }
    
    // --- Rendu du tableau des patients ---
    return (
        <div className="p-6 bg-white rounded-xl shadow-2xl">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2 flex items-center">
                <FolderOpen className="w-7 h-7 mr-3 text-indigo-600" />
                Liste des Dossiers Patients
            </h1>
            <p className="text-gray-600 mb-6 border-b pb-4">Accès rapide à tous les dossiers médicaux.</p>

            {/* Barre de Recherche */}
            <div className="mb-6 flex space-x-4">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Rechercher par nom, prénom ou téléphone..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                {/* Bouton pour une future action (ex: Ajouter un patient) */}
                <button 
                    className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 transition duration-150 whitespace-nowrap"
                    onClick={() => console.log('Action: Ajouter un nouveau patient')}
                >
                    + Nouveau Patient
                </button>
            </div>

            {/* Tableau Responsif */}
            <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-indigo-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Patient</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Naissance / Genre</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Téléphone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Médecin Traitant</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-indigo-700 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredPatients.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                                    Aucun patient trouvé correspondant à la recherche.
                                </td>
                            </tr>
                        ) : (
                            filteredPatients.map((patient) => (
                                <tr key={patient.patient_id} className="hover:bg-gray-50 transition duration-100">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        P-{patient.patient_id.toString().padStart(4, '0')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-semibold text-gray-900">{patient.prenom} {patient.nom}</div>
                                        <div className="text-xs text-gray-500">{patient.email || 'N/A'}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatDate(patient.date_naissance)} ({patient.genre})
                                        <div className={`mt-1 text-xs font-semibold inline-flex items-center px-2 py-0.5 rounded-full ${
                                            patient.groupe_sanguin === 'O-' ? 'bg-red-100 text-red-800' : 
                                            patient.groupe_sanguin === 'A+' ? 'bg-green-100 text-green-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            <HeartPulse className="w-3 h-3 mr-1" />
                                            {patient.groupe_sanguin}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {patient.telephone}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                        <div className="font-medium">{patient.nom_medecin_traitant}</div>
                                        <div className="text-xs text-indigo-500">{patient.matricule_medecin}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        <button 
                                            className="inline-flex items-center px-3 py-1 border border-transparent text-xs leading-4 font-medium rounded-full shadow-sm text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
                                            onClick={() => onSelectPatient ? onSelectPatient(patient) : console.log('Consulter Dossier:', patient.patient_id)}
                                            title="Consulter le dossier complet"
                                        >
                                            <Stethoscope className="w-4 h-4 mr-1" />
                                            Consulter
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer Statistique */}
            <div className="mt-4 text-sm text-gray-600">
                Affichage de {filteredPatients.length} patient(s) sur {patients.length} au total.
            </div>
        </div>
    );
}

export default DossiersPatients;