const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // replace with your MySQL root password if you set one
    database: 'user_app'
});

module.exports = pool.promise();

