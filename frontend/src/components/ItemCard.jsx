import React, { useState, useEffect, useContext } from 'react';
import { FiMapPin, FiCalendar, FiTrash2 } from 'react-icons/fi';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const ItemCard = ({ item, onDelete }) => {
    const { user } = useContext(AuthContext);

    // Construct the full image URL. For production, you might need a different handling
    const imageUrl = item.image_url ? `http://localhost:5001${item.image_url}` : 'https://placehold.co/600x400/1e293b/94a3b8?text=No+Image';

    return (
        <div className="glass-panel item-card animate-fade-in">
            <div className="item-card-img-wrapper">
                <img src={imageUrl} alt={item.name} className="item-card-img" />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                    <span className={`badge ${item.status === 'lost' ? 'badge-lost' : 'badge-found'}`}>
                        {item.status}
                    </span>
                </div>
            </div>

            <div className="item-card-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 className="item-card-title" title={item.name}>{item.name}</h3>
                    {user && user.id === item.user_id && (
                        <button
                            onClick={() => onDelete(item.id)}
                            style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', padding: '0.25rem' }}
                            title="Delete Item"
                        >
                            <FiTrash2 size={18} />
                        </button>
                    )}
                </div>

                <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'block' }}>
                    {item.category}
                </span>

                {item.brand && <p className="item-card-desc">Brand: {item.brand}</p>}
                {item.time && <p className="item-card-desc">Time: {item.time}</p>}

                <div className="item-card-footer">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <FiMapPin /> {item.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <FiCalendar /> {new Date(item.date).toLocaleDateString()}
                    </span>
                </div>
                {item.reporter_name && (
                    <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Reported by: <span style={{ color: 'var(--text-main)' }}>{item.reporter_name}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ItemCard;
