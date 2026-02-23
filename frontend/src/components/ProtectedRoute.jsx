import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// A Higher Order Component to protect routes 
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return (
            <div className="container page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>Loading...</div>
            </div>
        );
    }

    if (!user) {
        // Redirect them to the /login page, but save the current location they were
        // trying to go to when they were redirected. This helps in UX.
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // User is logged in, render the protected component
    return children;
};

export default ProtectedRoute;
