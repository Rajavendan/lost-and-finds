import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiSearch, FiPlusCircle, FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass-navbar" style={{ padding: '1rem 0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'var(--font-heading)' }}>
                    <span style={{ color: 'var(--color-primary)' }}>Find</span>It
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <Link to="/lost" style={{ fontWeight: 500 }}>Lost Items</Link>
                    <Link to="/found" style={{ fontWeight: 500 }}>Found Items</Link>

                    {user ? (
                        <>
                            <Link to="/report" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                                <FiPlusCircle /> Report Item
                            </Link>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid var(--border-light)', paddingLeft: '1rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                                    <FiUser /> {user.name}
                                </span>
                                <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem', border: 'none', color: 'var(--color-danger)' }} title="Logout">
                                    <FiLogOut size={20} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Login</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
