const express = require('express');
const router = express.Router();
// The register endpoint now handles both login and registration to ensure the user exists in our DB
const { register, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/auth/register - Register/Login a user based on Firebase token
router.post('/register', register);

// GET /api/auth/me - Get currently logged in user details (Protected Route)
router.get('/me', protect, getMe);

module.exports = router;
