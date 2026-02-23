import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ItemCard from '../components/ItemCard';

const LostItems = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const fetchItems = async () => {
        try {
            const res = await api.get('/items/lost');
            setItems(res.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch items');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await api.delete(`/items/${id}`);
                setItems(items.filter(item => item.id !== id));
            } catch (err) {
                alert(err.response?.data?.message || 'Error deleting item');
            }
        }
    };

    // Simple local filtering or we could use the /search endpoint
    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container page-wrapper">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Lost Items</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Help people find what they belong.</p>
                </div>

                <div style={{ minWidth: '300px' }}>
                    <input
                        type="text"
                        placeholder="Search by keyword, location, or category..."
                        className="form-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ borderRadius: 'var(--radius-full)' }}
                    />
                </div>
            </div>

            {error && <div style={{ color: 'var(--color-danger)', textAlign: 'center', padding: '2rem' }}>{error}</div>}

            {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-primary)' }}>Loading items...</div>
            ) : filteredItems.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>No lost items found.</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Looks like everything is exactly where it should be!</p>
                </div>
            ) : (
                <div className="grid grid-cols-4">
                    {filteredItems.map(item => (
                        <ItemCard key={item.id} item={item} onDelete={handleDelete} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default LostItems;
