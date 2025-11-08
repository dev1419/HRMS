import React from 'react';

function Consultations({ user }) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Nouvelle Consultation</h1>
      <p className="text-gray-600">Enregistrez le diagnostic et les prescriptions.</p>
    </div>
  );
}

export default Consultations;