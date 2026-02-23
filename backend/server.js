const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Require routes and database configuration
const authRoutes = require('./routes/authRoutes');
const itemRoutes = require('./routes/itemRoutes');

// Initialize express app
const app = express();

// Middleware
app.use(cors()); // Allow cross-origin requests from frontend Let's enable all CORS initially
app.use(express.json()); // Parse incoming JSON requests
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies (for form data)

// Serve the 'uploads' directory as statically accessible files
// This allows frontend to fetch images like: http://localhost:5000/uploads/filename.jpg
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Simple test route to check if server is running
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Lost & Found API' });
});

// API Routes setup
// Base path for auth routes is /api/auth
app.use('/api/auth', authRoutes);
// Base path for items routes is /api/items
app.use('/api/items', itemRoutes);

// Global Error Handler Middleware
// Catch any unexpected errors that happen in routes/controllers
app.use((err, req, res, next) => {
    console.error('Unhandled Error:', err);
    res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

// Start listening on the specified port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
