const express = require('express');
const cors = require('cors'); // still here just in case
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db'); // connects to MySQL

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ✅ Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// ✅ API route: Save user and assign products
app.post('/api/users', async (req, res) => {
    const { name, email } = req.body;
    try {
        const [existing] = await db.query(`SELECT id FROM users WHERE email = ?`, [email]);

        let userId;
        if (existing.length > 0) {
            userId = existing[0].id;
        } else {
            const [result] = await db.query(`INSERT INTO users (name, email) VALUES (?, ?)`, [name, email]);
            userId = result.insertId;

            await db.query(
                `INSERT INTO products (name, price, user_id) VALUES 
                ('Laptop', 1200, ?),
                ('Mouse', 25, ?),
                ('Keyboard', 45, ?)`,
                [userId, userId, userId]
            );
        }

        res.json({ message: 'User saved and products added', userId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// ✅ API route: Get products by user email
app.get('/api/products', async (req, res) => {
    const email = req.query.email;
    try {
        const [users] = await db.query(`SELECT id FROM users WHERE email = ?`, [email]);

        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const userId = users[0].id;
        const [products] = await db.query(`SELECT name, price FROM products WHERE user_id = ?`, [userId]);

        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// ✅ Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});


