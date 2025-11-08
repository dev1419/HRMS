import React, { useState } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
// Composants de Tableau de Bord (Dashboards)
import DashboardMedecin from './components/DashboardMedecin';
import DashboardSecretariat from './components/DashboardSecretariat';
import DashboardInfirmier from './components/DashboardInfirmier';
import DashboardLabo from './components/DashboardLabo';
import DashboardFacturation from './components/DashboardFacturation';
import DashboardAdmin from './components/DashboardAdmin';
// Pages de Navigation
import DossiersPatients from './components/DossiersPatients';
import Consultations from './components/Consultations';
import Agenda from './components/Agenda';
import NewPatientForm from './components/NewPatientForm';
import VitalsEntry from './components/VitalsEntry';
import PatientDetail from './components/PatientDetail';
import ServicesCatalogue from './components/ServicesCatalogue';
import UserManagement from './components/UserManagement';

// --- Fonction de détermination de la page d'accueil après connexion ---
const getHomePageByRole = (role) => {
  switch (role) {
    case 'Médecin':
      return 'dashboard-medecin';
    case 'Secrétariat':
      return 'agenda';
    case 'Infirmier':
      return 'dashboard-infirmier';
    case 'Technicien Labo':
      return 'dashboard-labo';
    case 'Facturation':
      return 'dashboard-facturation';
    case 'Administrateur':
      return 'dashboard-admin';
    default:
      return 'dashboard-default';
  }
};

function App() {
  // État d'authentification et de l'utilisateur
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Navigation
  const handleNavigate = (page) => {
    if (page === 'patients-list') setSelectedPatient(null);
    setCurrentPage(page);
  };

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
    setCurrentPage('patient-detail');
  };

  // Connexion
  const handleLogin = async (matricule, password) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matricule, password }),
      });
      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        setIsAuthenticated(true);
        const homePage = getHomePageByRole(data.user.role);
        setCurrentPage(homePage);
      } else {
        alert('Erreur de connexion : ' + data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Impossible de joindre le serveur API.');
    }
  };

  // Déconnexion
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('login');
  };

  // Rendu centralisé avec protection de routes
  const renderContent = () => {
    if (!user) return null;

    // Les pages réservées à l'administration
    if (currentPage === 'gestion-users') {
      if (user.role !== 'Administrateur') {
        return (
          <div className="p-6 bg-white rounded shadow">
            <h2 className="text-xl font-semibold">Accès refusé</h2>
            <p className="text-sm text-gray-600">Vous n'avez pas les droits pour accéder à cette section.</p>
          </div>
        );
      }
      return <UserManagement user={user} />;
    }

    if (currentPage === 'services-catalogue') {
      if (user.role !== 'Administrateur') {
        return (
          <div className="p-6 bg-white rounded shadow">
            <h2 className="text-xl font-semibold">Accès refusé</h2>
            <p className="text-sm text-gray-600">Section réservée aux administrateurs.</p>
          </div>
        );
      }
      return <ServicesCatalogue user={user} />;
    }

    switch (currentPage) {
      case 'dashboard-medecin':
        return <DashboardMedecin user={user} />;
      case 'patients-list':
        return <DossiersPatients user={user} onSelectPatient={handleSelectPatient} />;
      case 'new-consultation':
        return <Consultations user={user} />;
      case 'agenda':
        return <Agenda user={user} />;
      case 'new-admission':
        return <NewPatientForm user={user} />;
      case 'dashboard-infirmier':
        return <DashboardInfirmier user={user} />;
      case 'vitals-entry':
        return <VitalsEntry user={user} />;
      case 'patient-detail':
        return <PatientDetail patient={selectedPatient} />;
      case 'dashboard-labo':
        return <DashboardLabo user={user} />;
      case 'dashboard-facturation':
        return <DashboardFacturation user={user} />;
      case 'dashboard-admin':
        return <DashboardAdmin user={user} />;
      default:
        return (
          <div className="p-6">
            <h1 className="text-2xl font-semibold">Bienvenue, {user.nom || user.username}</h1>
            <p className="text-gray-500">Rôle: {user.role}</p>
            <p className="mt-4 text-gray-700">Sélectionnez une option dans la barre latérale.</p>
          </div>
        );
    }
  };

  if (!isAuthenticated) return <Login onLogin={handleLogin} />;

  const appContainerStyle = {
    display: 'flex',
    height: '100vh',
    background: '#f3f4f6'
  };

  const mainStyle = {
    flex: 1,
    overflowY: 'auto',
    padding: '24px'
  };

  return (
    <div style={appContainerStyle}>
      <Sidebar user={user} onNavigate={handleNavigate} onLogout={handleLogout} />
      <main style={mainStyle}>{renderContent()}</main>
    </div>
  );
}

export default App;

