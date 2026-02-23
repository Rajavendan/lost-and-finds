import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Basic user state: null when logged out, object when logged in
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Run once on load to check if token exists and fetch user profile
    useEffect(() => {
        const checkLoggedIn = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Get current user profile from /api/auth/me
                    const res = await api.get('/auth/me');
                    // Store both user data and raw token in state
                    setUser({ ...res.data, token });
                } catch (error) {
                    // Token invalid or expired
                    console.error('Session expired or invalid token');
                    localStorage.removeItem('token');
                    setUser(null);
                }
            }
            setLoading(false);
        };
        checkLoggedIn();
    }, []);

    const login = (userData) => {
        // We receiveuserData including the token from login API response
        localStorage.setItem('token', userData.token);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
