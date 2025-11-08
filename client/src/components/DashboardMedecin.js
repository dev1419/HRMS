import React from 'react';

function DashboardMedecin({ user }) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Tableau de Bord - Médecin</h1>
      <p className="text-gray-600 mb-6">
        Bienvenue Dr. {user ? user.nom.split(' ')[1] : 'Médecin'}. Accès rapide à vos patients et consultations.
      </p>
      
      {/* Contenu Mock */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-100 p-4 rounded-lg shadow">
          <p className="text-lg font-semibold text-blue-800">5</p>
          <p className="text-sm text-blue-600">Consultations en attente</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg shadow">
          <p className="text-lg font-semibold text-green-800">30</p>
          <p className="text-sm text-green-600">Dossiers traités ce mois</p>
        </div>
        <div className="bg-red-100 p-4 rounded-lg shadow">
          <p className="text-lg font-semibold text-red-800">2</p>
          <p className="text-sm text-red-600">Urgences</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardMedecin;