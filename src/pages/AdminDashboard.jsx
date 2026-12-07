import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div className="container animate-fade-in">
            {/* Bannière Admin (Dégradé Bleu Doux) */}
            <div style={{
                background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
                border: '1px solid #7dd3fc',
                padding: '3rem',
                borderRadius: 'var(--radius-lg)',
                marginBottom: '2rem',
                boxShadow: 'var(--shadow-sm)'
            }}>
                <h1 style={{ marginBottom: '0.5rem', color: '#0369a1', fontSize: '2rem' }}>Espace Administrateur 🛡️</h1>
                <p style={{ color: '#0c4a6e', fontSize: '1.1rem' }}>Gérez les comptes utilisateurs et surveillez l'activité du système.</p>
            </div>

            {/* Grille de fonctionnalités */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <Link to="/admin/utilisateurs" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ cursor: 'pointer', height: '100%', borderTop: '4px solid #3b82f6' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👥</div>
                        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>Gestion des Utilisateurs</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                            Créer, modifier ou désactiver des comptes Gestionnaires et Clients.
                        </p>
                    </div>
                </Link>

                {/* Carte informative */}
                <div className="card" style={{ height: '100%', borderTop: '4px solid #60a5fa' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📈</div>
                    <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>Statistiques Globales</h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                        Visualisez l'activité de la plateforme (fonctionnalité à venir).
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;