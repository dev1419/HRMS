import React from 'react';

function DashboardSecretariat({ user }) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Agenda et Admissions - Secrétariat</h1>
      <p className="text-gray-600 mb-6">
        Bienvenue {user ? user.nom : 'Secrétariat'}. Gérez les rendez-vous et les admissions de la journée.
      </p>
      
      {/* Contenu Mock */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-yellow-100 p-4 rounded-lg shadow">
          <p className="text-lg font-semibold text-yellow-800">15</p>
          <p className="text-sm text-yellow-600">Rendez-vous Aujourd'hui</p>
        </div>
        <div className="bg-indigo-100 p-4 rounded-lg shadow">
          <p className="text-lg font-semibold text-indigo-800">4</p>
          <p className="text-sm text-indigo-600">Nouvelles Admissions</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardSecretariat;