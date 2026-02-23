const User = require('../models/User');

// @desc    Register a new user (or login an existing one) based on Firebase token
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
    try {
        // We get the user details from the decoded Firebase token (handled by protect middleware)
        // Note: For registration, we can just use the verifyIdToken logic
        // But the frontend will send the token in the body for this route to initiate the session

        const { token } = req.body;
        if (!token) {
            return res.status(400).json({ message: 'No token provided' });
        }

        const admin = require('../config/firebaseAdmin');
        const decodedToken = await admin.auth().verifyIdToken(token);

        const { uid, email, name: fbName } = decodedToken;
        const name = req.body.name || fbName || email.split('@')[0];

        // Check if user already exists
        let user = await User.findById(uid);

        if (!user) {
            // Create the user using Firebase UID instead of auto-incrementing ID
            user = await User.create(uid, name, email);
            res.status(201).json(user);
        } else {
            // User already exists, behave like a login
            res.status(200).json(user);
        }

    } catch (error) {
        console.error('Auth Error:', error);
        if (error.code && error.code.startsWith('auth/')) {
            return res.status(401).json({ message: 'Invalid or expired token', error: error.message });
        }
        res.status(500).json({ message: 'Server error during authentication', error: error.message });
    }
};

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    // req.user is set by the protect middleware
    res.status(200).json(req.user);
};

module.exports = {
    register,
    getMe,
};
