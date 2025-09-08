const express = require('express');
const router = express.Router();
const db = require('../db');
const { auth } = require('../middleware/auth');

// GET /items?minPrice=&maxPrice=&category=&q=
router.get('/', (req, res) => {
  const { minPrice, maxPrice, category, q } = req.query;
  let sql = 'SELECT * FROM items WHERE 1=1';
  const params = [];
  if (minPrice) { sql += ' AND price >= ?'; params.push(minPrice); }
  if (maxPrice) { sql += ' AND price <= ?'; params.push(maxPrice); }
  if (category) { sql += ' AND category = ?'; params.push(category); }
  if (q) { sql += ' AND (title LIKE ? OR description LIKE ?)'; params.push('%'+q+'%', '%'+q+'%'); }
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST create (auth required)
router.post('/', auth, (req, res) => {
  const { title, description, price, category } = req.body;
  db.run('INSERT INTO items (title, description, price, category) VALUES (?, ?, ?, ?)', [title, description, price, category], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM items WHERE id = ?', [this.lastID], (e, row) => res.json(row));
  });
});

// PUT update
router.put('/:id', auth, (req, res) => {
  const { id } = req.params;
  const { title, description, price, category } = req.body;
  db.run('UPDATE items SET title=?, description=?, price=?, category=? WHERE id=?', [title, description, price, category, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM items WHERE id=?', [id], (e, row) => res.json(row));
  });
});

// DELETE
router.delete('/:id', auth, (req, res) => {
  db.run('DELETE FROM items WHERE id=?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: true });
  });
});

module.exports = router;
