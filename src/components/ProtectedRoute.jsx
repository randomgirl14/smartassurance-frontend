import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            setUser(JSON.parse(userStr));
        }
        setIsLoading(false);
    }, []);

    // On attend que le localStorage soit lu
    if (isLoading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Vérification de la session...</div>;
    }

    // Si pas connecté
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Si le rôle n'est pas autorisé
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
        if (user.role === 'GESTIONNAIRE') return <Navigate to="/gestionnaire/dashboard" replace />;
        if (user.role === 'CLIENT') return <Navigate to="/client/dashboard" replace />;
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;