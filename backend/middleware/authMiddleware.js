const admin = require('../config/firebaseAdmin');
const User = require('../models/User'); // We still need the User model to attach the DB user to the request

// Middleware to protect routes that require authentication
// It expects a header: Authorization: Bearer <firebase_token>
const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header (split "Bearer <token>" and take the second part)
            token = req.headers.authorization.split(' ')[1];

            // Verify the Firebase token using Admin SDK
            const decodedToken = await admin.auth().verifyIdToken(token);

            // Get user from the database using the firebase_uid
            req.user = await User.findById(decodedToken.uid);

            if (!req.user) {
                // If user doesn't exist in our DB yet, but has a valid Firebase token, we can inject minimal info
                // so the authController can create the user during the initial login.
                req.user = { firebase_uid: decodedToken.uid, email: decodedToken.email, name: decodedToken.name || '' };
            }

            // Go to the next middleware or controller
            next();
        } catch (error) {
            console.error('Authorization Error:', error);
            res.status(401).json({ message: 'Not authorized, token failed or expired' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

module.exports = { protect };
