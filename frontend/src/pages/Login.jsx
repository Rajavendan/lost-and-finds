import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { signInWithGoogle } from '../services/firebase';

const Login = () => {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);

        try {
            // 1. Authenticate with Firebase via Google
            const firebaseUser = await signInWithGoogle();

            // 2. Get the JWT token from Firebase
            const token = await firebaseUser.getIdToken();

            // 3. Send the token to our backend to register/login the user
            const res = await api.post('/auth/register', { token });

            // 4. Update the context and local storage
            login({ ...res.data, token });

            // 5. Navigate to default page
            navigate('/lost');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Google Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>FindIt</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Login securely to report or find an item</p>
                </div>

                {error && (
                    <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', textAlign: 'center', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                        {error}
                    </div>
                )}

                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="btn btn-primary btn-block"
                    disabled={loading}
                    style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                >
                    {loading ? 'Authenticating...' : 'Sign in with Google'}
                </button>
            </div>
        </div>
    );
};

export default Login;
