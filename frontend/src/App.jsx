import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import LostItems from './pages/LostItems';
import FoundItems from './pages/FoundItems';
import ReportItem from './pages/ReportItem';

const App = () => {
    return (
        <AuthProvider>
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                    <Navbar />
                    <main style={{ flexGrow: 1 }}>
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/lost" element={<LostItems />} />
                            <Route path="/found" element={<FoundItems />} />

                            {/* Protected Routes */}
                            <Route
                                path="/report"
                                element={
                                    <ProtectedRoute>
                                        <ReportItem />
                                    </ProtectedRoute>
                                }
                            />
                        </Routes>
                    </main>
                    <footer style={{ marginTop: 'auto', padding: '2rem 0', textAlign: 'center', background: 'var(--bg-darker)', color: 'var(--text-muted)' }}>
                        <div className="container">
                            <p>&copy; {new Date().getFullYear()} FindIt Portal. No rights reserved. Built for showcase.</p>
                        </div>
                    </footer>
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;
