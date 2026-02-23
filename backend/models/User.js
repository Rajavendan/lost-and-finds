const db = require('../config/db');

// The User model provides methods to interact with the 'users' table
class User {
    // Find a user by their email address
    static async findByEmail(email) {
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    // Find a user by their Firebase UID
    static async findById(id) {
        // Here id means firebase_uid from the token
        const [rows] = await db.query('SELECT * FROM users WHERE firebase_uid = ?', [id]);
        return rows[0];
    }

    // Create a new user in the database
    static async create(firebase_uid, name, email) {
        const [result] = await db.query(
            'INSERT INTO users (firebase_uid, name, email) VALUES (?, ?, ?)',
            [firebase_uid, name, email]
        );
        return { id: result.insertId, firebase_uid, name, email };
    }
}

module.exports = User;
