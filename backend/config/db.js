// config/db.js
const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool to MySQL database
// We use a pool instead of a single connection for better performance and to handle multiple concurrent requests.
const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: 'Raja2004@',
    database: 'lost_found',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Convert pool to use async/await with promises instead of callbacks
const promisePool = pool.promise();

// Initial connection test
promisePool.getConnection()
    .then(connection => {
        console.log('Successfully connected to the MySQL database.');
        connection.release(); // release back to pool
    })
    .catch(err => {
        console.error('Error connecting to MySQL database:', err.message);
    });

// Export the promise-wrapped pool so we can use await db.query() in models
module.exports = promisePool;
