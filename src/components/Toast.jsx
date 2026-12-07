import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
    // Disparition automatique après 4 secondes
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 4000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const bgColor = type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--accent)';
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';

    return (
        <div style={{
            position: 'fixed',
            top: '90px',
            right: '20px',
            background: 'white',
            borderLeft: `5px solid ${bgColor}`,
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            zIndex: 9999,
            animation: 'fadeIn 0.3s ease-out',
            minWidth: '300px',
            maxWidth: '400px'
        }}>
            <span style={{ fontSize: '1.5rem' }}>{icon}</span>
            <p style={{ margin: 0, color: '#333', fontWeight: 500, flex: 1 }}>{message}</p>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#999' }}>×</button>
        </div>
    );
};

export default Toast;