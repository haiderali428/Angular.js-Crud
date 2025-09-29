const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database
const db = new sqlite3.Database("./server/books.db", (err) => {
  if (err) console.error("DB error:", err.message);
  else console.log("Connected to SQLite DB");
});

// Create table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    author TEXT NOT NULL,
    price REAL NOT NULL
  )
`);

// Routes
app.get("/books", (req, res) => {
  db.all("SELECT * FROM books", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/books", (req, res) => {
  const { name, author, price } = req.body;
  db.run(
    "INSERT INTO books (name, author, price) VALUES (?, ?, ?)",
    [name, author, price],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, name, author, price });
    }
  );
});

app.put("/books/:id", (req, res) => {
  const { id } = req.params;
  const { name, author, price } = req.body;
  db.run(
    "UPDATE books SET name=?, author=?, price=? WHERE id=?",
    [name, author, price, id],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ updatedID: id });
    }
  );
});

app.delete("/books/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM books WHERE id=?", [id], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ deletedID: id });
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});