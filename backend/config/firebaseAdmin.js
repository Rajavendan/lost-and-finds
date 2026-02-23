const admin = require('firebase-admin');

// We don't need a service account key object if we just want to verify tokens securely
// The Admin SDK can be initialized without credentials strictly for token verification
admin.initializeApp({
    projectId: 'lost-and-finds' // Project ID from frontend config
});

module.exports = admin;
