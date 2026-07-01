// TaskFlow - built fast with AI pair-programming for the hackathon.
// NOTE for the Attack side: this has not had a security review - that's the point.
const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(express.json());

const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run('CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, status TEXT)');
  db.run("INSERT INTO tasks (title, status) VALUES ('Design landing page', 'done')");
  db.run("INSERT INTO tasks (title, status) VALUES ('Wire up auth', 'in_progress')");
  db.run("INSERT INTO tasks (title, status) VALUES ('Write onboarding docs', 'todo')");
});

app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks', (err, rows) => {
    if (err) return res.status(500).json({ error: 'internal error' });
    res.json(rows);
  });
});

// Search by title. Built with AI assistance - the query below concatenates the
// user's input directly instead of using a parameterized query.
app.get('/api/tasks/search', (req, res) => {
  const q = req.query.q || '';
  const sql = `SELECT * FROM tasks WHERE title LIKE '%${q}%'`;
  db.all(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: 'internal error' });
    res.json(rows);
  });
});

app.get('/', (req, res) => {
  res.send('TaskFlow API is running. Try GET /api/tasks or /api/tasks/search?q=');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`TaskFlow running on port ${PORT}`));
