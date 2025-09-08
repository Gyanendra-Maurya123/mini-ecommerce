const express = require('express');
const router = express.Router();
const db = require('../db');
const { auth } = require('../middleware/auth');

// Get cart for user
router.get('/', auth, (req, res) => {
  const userId = req.user.id;
  const sql = `SELECT c.item_id, c.qty, i.title, i.price, i.description, i.category
               FROM carts c JOIN items i ON c.item_id = i.id
               WHERE c.user_id = ?`;
  db.all(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Add item (or increment)
router.post('/', auth, (req, res) => {
  const userId = req.user.id;
  const { item_id, qty = 1 } = req.body;
  db.run(`INSERT INTO carts (user_id, item_id, qty) VALUES (?, ?, ?)
          ON CONFLICT(user_id, item_id) DO UPDATE SET qty = qty + ?`, [userId, item_id, qty, qty], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true });
  });
});

// Remove item or set qty
router.delete('/:itemId', auth, (req, res) => {
  const userId = req.user.id;
  const itemId = req.params.itemId;
  db.run('DELETE FROM carts WHERE user_id = ? AND item_id = ?', [userId, itemId], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true });
  });
});

module.exports = router;
