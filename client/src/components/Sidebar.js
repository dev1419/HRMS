import React from 'react';

// Liste des menus par rôle
const menuItems = {
    'Administrateur': [
        { name: 'Dashboard Admin', page: 'dashboard-admin', icon: 'Settings' },
        { name: 'Gestion Utilisateurs', page: 'gestion-users', icon: 'Users' },
        { name: 'Catalogue des Services', page: 'services-catalogue', icon: 'Box' },
    ],
    'Médecin': [
        { name: 'Dashboard', page: 'dashboard-medecin', icon: 'Home' },
        { name: 'Dossiers Patients', page: 'patients-list', icon: 'FolderOpen' },
        { name: 'Consultations', page: 'new-consultation', icon: 'Stethoscope' },
    ],
    'Infirmier': [
        { name: 'Dashboard Infirmier', page: 'dashboard-infirmier', icon: 'Home' },
        { name: 'Prises Constantes', page: 'vitals-entry', icon: 'HeartPulse' },
    ],
    'Secrétariat': [
        { name: 'Agenda / RDV', page: 'agenda', icon: 'Calendar' },
        { name: 'Admissions', page: 'new-admission', icon: 'UserPlus' },
    ],
    'Technicien Labo': [
        { name: 'Dashboard Labo', page: 'dashboard-labo', icon: 'Microscope' },
        { name: 'Examens en attente', page: 'lab-requests', icon: 'FlaskConical' },
    ],
    'Facturation': [
        { name: 'Facturation', page: 'dashboard-facturation', icon: 'DollarSign' },
        { name: 'Paiements', page: 'payments', icon: 'CreditCard' },
    ]
};

// SVG pour l'icône de déconnexion
const LogoutIcon = () => (
    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
);

// SVG générique pour les autres éléments du menu
const GenericIcon = () => (
    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>
);


function Sidebar({ user, onNavigate, onLogout }) { // onLogout est reçu en prop ici
    if (!user) return null;

    const role = user.role;
    const items = menuItems[role] || [];

    const containerStyle = {
        width: '260px',
        background: '#1f2937',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        padding: '16px',
        boxSizing: 'border-box',
        fontFamily: 'Inter, Arial, sans-serif'
    };

    const headerStyle = {
        fontSize: '18px',
        fontWeight: 700,
        marginBottom: '12px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        paddingBottom: '10px',
        color: '#c7d2fe'
    };

    const userBoxStyle = {
        background: '#111827',
        padding: '10px',
        borderRadius: '8px',
        marginBottom: '14px',
        color: '#e5e7eb'
    };

    const buttonStyle = {
        width: '100%',
        textAlign: 'left',
        display: 'flex',
        alignItems: 'center',
        padding: '10px',
        borderRadius: '8px',
        color: '#d1d5db',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '15px'
    };

    const buttonHover = {
        background: '#3b82f6',
        color: '#fff'
    };

    const logoutStyle = {
        marginTop: 'auto',
        background: '#111827',
        color: '#fb7185',
        fontWeight: 600,
        padding: '10px',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer'
    };

    return (
        <div style={containerStyle}>
            <div style={headerStyle}>HRMS Mobile</div>

            <div style={userBoxStyle}>
                <p style={{ margin: 0, fontWeight: 700 }}>{user.nom}</p>
                <p style={{ margin: 0, fontSize: '12px', color: '#93c5fd', marginTop: '6px' }}>Rôle: {role}</p>
                <p style={{ margin: 0, fontSize: '12px', color: '#9ca3af' }}>Matricule: {user.matricule}</p>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {items.map((item) => (
                    <button
                        key={item.page}
                        onClick={() => onNavigate(item.page)}
                        style={buttonStyle}
                        onMouseOver={(e) => { Object.assign(e.currentTarget.style, buttonHover); }}
                        onMouseOut={(e) => { Object.assign(e.currentTarget.style, { background: 'transparent', color: '#d1d5db' }); }}
                    >
                        <GenericIcon />
                        <span>{item.name}</span>
                    </button>
                ))}
            </nav>

            <button onClick={onLogout} style={logoutStyle}>
                <LogoutIcon />
                <span style={{ marginLeft: '8px' }}>Déconnexion</span>
            </button>
        </div>
    );
}

export default Sidebar;