const mysql = require('mysql2/promise');
require('dotenv').config();

async function runSchema() {
    try {
        console.log("Connecting to MySQL to setup schema...");
        const connection = await mysql.createConnection({
            host: '127.0.0.1',
            user: 'root',
            password: 'Raja2004@',
            multipleStatements: true
        });

        const sql = `
            -- Create the database if it doesn't exist
            CREATE DATABASE IF NOT EXISTS lost_found;
            USE lost_found;

            -- Drop existing tables to ensure a clean state
            DROP TABLE IF EXISTS items;
            DROP TABLE IF EXISTS users;

            -- USERS Table
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                firebase_uid VARCHAR(128) UNIQUE NOT NULL,
                name VARCHAR(100),
                email VARCHAR(100) UNIQUE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            -- ITEMS Table
            CREATE TABLE IF NOT EXISTS items (
                id INT AUTO_INCREMENT PRIMARY KEY,
                category VARCHAR(50),
                name VARCHAR(150) NOT NULL,
                brand VARCHAR(100),
                status ENUM('lost', 'found') NOT NULL,
                image_url VARCHAR(255),
                location VARCHAR(255),
                date DATE,
                time TIME, 
                user_id INT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            );
        `;

        await connection.query(sql);
        console.log("Database schema successfully configured!");
        await connection.end();
    } catch (err) {
        console.error("Error setting up database:", err);
    }
}

runSchema();
