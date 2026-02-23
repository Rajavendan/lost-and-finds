import React from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiPlusCircle } from 'react-icons/fi';

const Home = () => {
    return (
        <div className="container page-wrapper">
            <div style={{ textAlign: 'center', maxWidth: '800px', margin: '4rem auto', padding: '2rem' }}>
                <h1 className="animate-fade-in" style={{ fontSize: '4rem', marginBottom: '1.5rem', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Lost something? <br /> Found something?
                </h1>

                <p className="animate-fade-in animate-delay-1" style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: '1.8' }}>
                    FindIt is the premier community platform to report missing items and unite them with their rightful owners. Let's make the world a little more connected.
                </p>

                <div className="animate-fade-in animate-delay-2" style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/report" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        <FiPlusCircle size={24} /> Report an Item
                    </Link>
                    <Link to="/lost" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        <FiSearch size={24} /> Browse Lost Items
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-3 animate-fade-in animate-delay-3" style={{ marginTop: '5rem' }}>
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>
                        📝
                    </div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Report</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Quickly upload details and an image of the item you've lost or found.</p>
                </div>

                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(236, 72, 153, 0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>
                        🤖
                    </div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Smart Match</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Our algorithm instantly checks for possible matches when you post.</p>
                </div>

                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>
                        🤝
                    </div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Connect</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Find your item safely and connect to coordinate the return.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
