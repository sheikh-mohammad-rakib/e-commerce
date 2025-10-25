const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./ecommerce.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    price REAL,
    description TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    quantity INTEGER,
    FOREIGN KEY (product_id) REFERENCES products(id)
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    total REAL,
    items TEXT,
    date DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Seed data only if products table is empty
  db.get('SELECT COUNT(*) as count FROM products', [], (err, row) => {
    if (!err && row.count === 0) {
      db.run(`INSERT INTO products (name, price, description) VALUES 
        ('Laptop', 999, 'High-performance laptop for work and gaming'),
        ('Mouse', 25, 'Wireless ergonomic mouse'),
        ('Keyboard', 75, 'Mechanical keyboard with RGB lights')`);
    }
  });
});

app.use('/api/products', require('./routes/products')(db));
app.use('/api/cart', require('./routes/cart')(db));

app.listen(5000, () => console.log('Server running on port 5000'));
