const express = require('express');
const router = express.Router();

module.exports = (db) => {
  router.get('/', (req, res) => {
    db.all('SELECT cart.id, products.name, products.price, cart.quantity FROM cart JOIN products ON cart.product_id = products.id', [], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });

  router.post('/add', (req, res) => {
    const { product_id, quantity = 1 } = req.body;
    db.run('INSERT INTO cart (product_id, quantity) VALUES (?, ?)', [product_id, quantity], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    });
  });

  router.delete('/:id', (req, res) => {
    db.run('DELETE FROM cart WHERE id = ?', [req.params.id], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ deleted: this.changes });
    });
  });

  router.post('/checkout', (req, res) => {
    const { total, items } = req.body;
    db.run('INSERT INTO orders (total, items) VALUES (?, ?)', [total, JSON.stringify(items)], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      db.run('DELETE FROM cart', [], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ orderId: this.lastID });
      });
    });
  });

  return router;
};
