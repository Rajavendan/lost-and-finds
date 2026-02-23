import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import ItemCard from '../components/ItemCard';

const ReportItem = () => {
    const [formData, setFormData] = useState({
        name: '',
        brand: '',
        category: '',
        status: 'lost', // default
        location: '',
        date: '',
        time: ''
    });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Store exact suggestions after submission
    const [suggestions, setSuggestions] = useState([]);
    const [successMsg, setSuccessMsg] = useState('');

    const categories = [
        'Electronics',
        'Wallet/Purse',
        'Keys',
        'Documents/IDs',
        'Clothing',
        'Bags/Luggage',
        'Jewelry',
        'Pets',
        'Other'
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuggestions([]);
        setSuccessMsg('');

        try {
            // Because we're uploading a file, we must use FormData
            const submitData = new FormData();
            submitData.append('name', formData.name);
            submitData.append('brand', formData.brand);
            submitData.append('category', formData.category);
            submitData.append('status', formData.status);
            submitData.append('location', formData.location);
            submitData.append('date', formData.date);
            submitData.append('time', formData.time);
            if (image) {
                submitData.append('image', image);
            }

            // The content-type 'multipart/form-data' is handled by axios automatically when passing FormData
            const res = await api.post('/items', submitData);

            setSuccessMsg('Your item has been posted successfully!');

            // If algorithm found matches, display them instead of redirecting
            if (res.data.suggestions && res.data.suggestions.length > 0) {
                setSuggestions(res.data.suggestions);
            } else {
                // Optionally redirect if no matches
                // navigate(`/${formData.status}`); 
            }

        } catch (err) {
            setError(err.response?.data?.message || 'Error creating item. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Render matches view if we have suggestions
    if (suggestions.length > 0) {
        return (
            <div className="container page-wrapper">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '2.5rem' }}>
                        🎉
                    </div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Item Posted!</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>We analyzed your post and found some possible matches.</p>
                </div>

                <div className="glass-panel" style={{ padding: '2rem', border: '1px solid var(--color-primary)' }}>
                    <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                        <span style={{ color: 'var(--color-primary)' }}>⚡</span> Possible Matches ({suggestions.length})
                    </h2>

                    <div className="grid grid-cols-3">
                        {suggestions.map((match) => (
                            <div key={match.id} style={{ position: 'relative' }}>
                                {/* Show Match Score Badge */}
                                <div style={{ position: 'absolute', top: '-10px', left: '-10px', zIndex: 10, background: 'var(--color-warning)', color: '#000', fontWeight: 'bold', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-md)', border: '2px solid var(--bg-card)' }}>
                                    Match: {match.match_score}%
                                </div>
                                <ItemCard
                                    item={match}
                                    onDelete={() => { }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <a href={`/${formData.status === 'lost' ? 'lost' : 'found'}`} className="btn btn-primary">
                        View All {formData.status === 'lost' ? 'Lost' : 'Found'} Items
                    </a>
                </div>
            </div>
        );
    }

    // Default Form View
    return (
        <div className="container page-wrapper" style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '700px', padding: '2.5rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Report an Item</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Provide details about the item you lost or found.</p>

                {error && <div style={{ color: 'var(--color-danger)', border: '1px solid var(--color-danger)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', background: 'rgba(239, 68, 68, 0.1)' }}>{error}</div>}

                {successMsg && !suggestions.length && (
                    <div style={{ color: 'var(--color-success)', border: '1px solid var(--color-success)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', background: 'rgba(16, 185, 129, 0.1)' }}>
                        {successMsg} <br /><br />
                        <a href={`/${formData.status === 'lost' ? 'lost' : 'found'}`} style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>View in {formData.status} items list</a>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-2" style={{ gap: '1.5rem', display: 'grid' }}>

                    {/* Left Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label className="form-label" htmlFor="status">I have...</label>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flex: 1, padding: '0.75rem', background: formData.status === 'lost' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${formData.status === 'lost' ? 'var(--color-danger)' : 'var(--border-light)'}`, borderRadius: 'var(--radius-md)', transition: 'all 0.2s' }}>
                                    <input type="radio" name="status" value="lost" checked={formData.status === 'lost'} onChange={handleChange} style={{ display: 'none' }} />
                                    🔴 Lost Something
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flex: 1, padding: '0.75rem', background: formData.status === 'found' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${formData.status === 'found' ? 'var(--color-success)' : 'var(--border-light)'}`, borderRadius: 'var(--radius-md)', transition: 'all 0.2s' }}>
                                    <input type="radio" name="status" value="found" checked={formData.status === 'found'} onChange={handleChange} style={{ display: 'none' }} />
                                    🟢 Found Something
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="form-label" htmlFor="name">Item Name</label>
                            <input type="text" id="name" name="name" className="form-input" value={formData.name} onChange={handleChange} required placeholder="E.g. Leather Wallet" />
                        </div>

                        <div>
                            <label className="form-label" htmlFor="brand">Brand (Optional)</label>
                            <input type="text" id="brand" name="brand" className="form-input" value={formData.brand} onChange={handleChange} placeholder="E.g. Gucci, Apple" />
                        </div>

                        <div>
                            <label className="form-label" htmlFor="category">Category</label>
                            <select id="category" name="category" className="form-input" value={formData.category} onChange={handleChange} required style={{ appearance: 'none' }}>
                                <option value="" disabled>Select category</option>
                                {categories.map(c => <option key={c} value={c} style={{ background: 'var(--bg-dark)', color: 'white' }}>{c}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="form-label" htmlFor="location">Location (City/Area/Landmark)</label>
                            <input type="text" id="location" name="location" className="form-input" value={formData.location} onChange={handleChange} required placeholder="Central Park, NY" />
                        </div>

                        <div>
                            <label className="form-label" htmlFor="date">Date</label>
                            <input type="date" id="date" name="date" className="form-input" value={formData.date} onChange={handleChange} required />
                        </div>

                        <div>
                            <label className="form-label" htmlFor="time">Time</label>
                            <input type="time" id="time" name="time" className="form-input" value={formData.time} onChange={handleChange} required />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        <div>
                            <label className="form-label" htmlFor="image">Upload Image</label>
                            <div style={{ position: 'relative', border: '2px dashed var(--border-light)', borderRadius: 'var(--radius-md)', padding: '2rem', textAlign: 'center', transition: 'all 0.3s', background: imagePreview ? 'none' : 'rgba(0,0,0,0.2)' }}>
                                <input type="file" id="image" accept="image/*" onChange={handleImageChange} style={{ opacity: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', cursor: 'pointer', zIndex: 10 }} />

                                {imagePreview ? (
                                    <div>
                                        <img src={imagePreview} alt="Preview" style={{ maxHeight: '150px', borderRadius: 'var(--radius-sm)', objectFit: 'contain' }} />
                                        <p style={{ marginTop: '0.5rem', color: 'var(--color-primary)', fontSize: '0.8rem' }}>Click to change photo</p>
                                    </div>
                                ) : (
                                    <div>
                                        <div style={{ fontSize: '2rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>📷</div>
                                        <div style={{ color: 'var(--text-muted)' }}>Click or Drag photo here</div>
                                        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: '#64748b' }}>JPG, PNG up to 5MB</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Full Width Submit Button */}
                    <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ padding: '1rem', fontSize: '1.1rem' }}>
                            {loading ? 'Processing...' : `Submit ${formData.status === 'lost' ? 'Lost' : 'Found'} Report`}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default ReportItem;
