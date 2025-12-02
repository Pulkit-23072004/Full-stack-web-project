const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const db = new sqlite3.Database('./database.db');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Initialize tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS donors (
    id INTEGER PRIMARY KEY,
    name TEXT,
    blood_group TEXT,
    contact TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY,
    name TEXT,
    blood_group TEXT,
    units INTEGER,
    contact TEXT
  )`);
});

// Register donor
app.post('/donate', (req, res) => {
  const { name, blood_group, contact } = req.body;
  db.run(
    `INSERT INTO donors (name, blood_group, contact) VALUES (?,?,?)`,
    [name, blood_group, contact],
    (err) => {
      if (err) return res.send('Error saving donor.');
      res.redirect('/donate.html?status=success');
    }
  );
});

// Submit request
app.post('/request', (req, res) => {
  const { name, blood_group, units, contact } = req.body;
  db.run(
    `INSERT INTO requests (name, blood_group, units, contact) VALUES (?,?,?,?)`,
    [name, blood_group, units, contact],
    (err) => {
      if (err) return res.send('Error saving request.');
      res.redirect('/request.html?status=success');
    }
  );
});

// Search
app.get('/search', (req, res) => {
  const bg = req.query.blood_group;
  db.all(
    `SELECT * FROM donors WHERE blood_group = ?`,
    [bg],
    (err, rows) => {
      if (err) return res.json({ error: err });
      res.json(rows);
    }
  );
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});

