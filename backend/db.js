const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.sqlite');

// initialize tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    price REAL,
    category TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS carts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    item_id INTEGER,
    qty INTEGER DEFAULT 1,
    UNIQUE(user_id, item_id)
  )`);

  // seed items if empty
  db.get("SELECT COUNT(*) as cnt FROM items", (err, row) => {
    if (!err && row.cnt === 0) {
      const stmt = db.prepare("INSERT INTO items (title, description, price, category) VALUES (?, ?, ?, ?)");
      const seed = [
        ['Red T-Shirt', 'Comfortable cotton', 19.99, 'clothing'],
        ['Blue Jeans', 'Denim', 49.99, 'clothing'],
        ['Running Shoes', 'Sport shoes', 89.99, 'footwear'],
        ['Coffee Mug', 'Ceramic mug', 9.5, 'home'],
        ['Water Bottle', '1L bottle', 14.0, 'sports']
      ];
      seed.forEach(s => stmt.run(s));
      stmt.finalize();
    }
  });
});

module.exports = db;
