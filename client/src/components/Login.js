import React, { useState } from 'react';

function Login({ onLogin }) {
    const [matricule, setMatricule] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await onLogin(matricule, password);
        } catch (err) {
            setError('Échec de la connexion. Vérifiez le matricule/mot de passe.');
        } finally {
            setLoading(false);
        }
    };

    const containerStyle = {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#2f365f',
        fontFamily: 'Inter, Arial, sans-serif',
        padding: '24px'
    };

    const cardStyle = {
        width: '100%',
        maxWidth: '420px',
        background: '#ffffff',
        padding: '28px',
        borderRadius: '12px',
        boxShadow: '0 10px 30px rgba(19, 23, 33, 0.2)'
    };

    const inputStyle = {
        width: '100%',
        padding: '10px 12px',
        marginTop: '8px',
        border: '1px solid #cbd5e1',
        borderRadius: '6px',
        fontSize: '14px'
    };

    const labelStyle = {
        display: 'block',
        fontSize: '14px',
        color: '#374151'
    };

    const buttonStyle = {
        width: '100%',
        padding: '10px 14px',
        marginTop: '12px',
        background: '#4f46e5',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        cursor: 'pointer'
    };

    const errorStyle = { color: '#dc2626', textAlign: 'center', marginTop: '10px' };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h2 style={{ textAlign: 'center', margin: 0, fontSize: '22px', marginBottom: '8px' }}>HRMS | Identification</h2>
                <p style={{ textAlign: 'center', color: '#6b7280', marginTop: '6px', marginBottom: '18px' }}>
                    Entrez votre matricule et mot de passe.
                </p>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="matricule" style={labelStyle}>Matricule</label>
                        <input
                            id="matricule"
                            name="matricule"
                            type="text"
                            required
                            style={inputStyle}
                            value={matricule}
                            onChange={(e) => setMatricule(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    <div style={{ marginTop: '12px' }}>
                        <label htmlFor="password" style={labelStyle}>Mot de passe</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            style={inputStyle}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    {error && <p style={errorStyle}>{error}</p>}

                    <button type="submit" disabled={loading} style={buttonStyle}>
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;