const db = require('../config/db');

class Item {
    // Create a new item (Lost or Found)
    static async create(category, name, brand, status, image_url, location, date, time, user_id) {
        const [result] = await db.query(
            `INSERT INTO items 
            (category, name, brand, status, image_url, location, date, time, user_id) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [category, name, brand, status, image_url, location, date, time, user_id]
        );
        return result.insertId;
    }

    // Get an item by ID
    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM items WHERE id = ?', [id]);
        return rows[0];
    }

    // Get all items based on status (lost or found)
    static async findByStatus(status) {
        // We join the users table to get the reporter's name instead of just their ID
        const [rows] = await db.query(`
            SELECT items.*, users.name as reporter_name 
            FROM items 
            JOIN users ON items.user_id = users.id 
            WHERE items.status = ? 
            ORDER BY items.created_at DESC
        `, [status]);
        return rows;
    }

    // Search items generically with filters
    static async search({ status, category, name, brand, location }) {
        let query = `
            SELECT items.*, users.name as reporter_name 
            FROM items 
            JOIN users ON items.user_id = users.id 
            WHERE 1=1
        `;
        let queryParams = [];

        if (status) {
            query += ` AND items.status = ?`;
            queryParams.push(status);
        }

        if (name) {
            query += ` AND (items.name LIKE ?)`;
            queryParams.push(`%${name}%`);
        }

        if (category) {
            query += ` AND items.category = ?`;
            queryParams.push(category);
        }

        if (brand) {
            query += ` AND items.brand LIKE ?`;
            queryParams.push(`%${brand}%`);
        }

        if (location) {
            query += ` AND items.location LIKE ?`;
            queryParams.push(`%${location}%`);
        }

        query += ` ORDER BY items.created_at DESC`;

        const [rows] = await db.query(query, queryParams);
        return rows;
    }

    // Delete an item
    static async delete(id) {
        const [result] = await db.query('DELETE FROM items WHERE id = ?', [id]);
        return result.affectedRows;
    }

    // Advanced logic for matching items of the opposite status.
    // e.g., if finding a 'lost' item, we check against all 'found' items to see if there's a match.
    static async getPotentialMatches(status) {
        // We look for opposite status items
        const oppositeStatus = status === 'lost' ? 'found' : 'lost';

        // Select all opposite items
        const [rows] = await db.query(
            'SELECT * FROM items WHERE status = ?',
            [oppositeStatus]
        );

        return rows;
    }
}

module.exports = Item;
