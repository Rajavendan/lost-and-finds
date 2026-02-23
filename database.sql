    -- Create the database if it doesn't exist
    CREATE DATABASE IF NOT EXISTS lost_and_found_db;
    USE lost_and_found_db;

    -- USERS Table
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- ITEMS Table
    CREATE TABLE IF NOT EXISTS items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category VARCHAR(50) NOT NULL,
        name VARCHAR(150) NOT NULL,
        brand VARCHAR(100),
        status ENUM('lost', 'found') NOT NULL,
        image_url VARCHAR(255),
        location VARCHAR(255) NOT NULL,
        date DATE NOT NULL,
        time TIME,
        user_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
