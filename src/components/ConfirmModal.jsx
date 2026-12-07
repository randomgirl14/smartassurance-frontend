import React from 'react';

const ConfirmModal = ({ message, onConfirm, onCancel }) => {
    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999
        }}>
            <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                maxWidth: '400px',
                width: '90%',
                textAlign: 'center'
            }}>
                <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Confirmation</h3>
                <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>{message}</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button onClick={onConfirm} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem' }}>
                        Oui, confirmer
                    </button>
                    <button onClick={onCancel} className="btn btn-outline" style={{ padding: '0.6rem 1.5rem' }}>
                        Annuler
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;