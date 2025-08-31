const express = require('express');
res.json(rows.map(r => ({ ...r, completed: !!r.completed })));
});
});


// Get single task
router.get('/:id', (req, res) => {
const id = req.params.id;
db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
if (err) return res.status(500).json({ error: err.message });
if (!row) return res.status(404).json({ error: 'Not found' });
row.completed = !!row.completed;
res.json(row);
});
});


// Create task
router.post('/', (req, res) => {
const { title, description } = req.body;
if (!title) return res.status(400).json({ error: 'Title is required' });
const q = 'INSERT INTO tasks (title, description) VALUES (?, ?)';
db.run(q, [title, description || ''], function (err) {
if (err) return res.status(500).json({ error: err.message });
const id = this.lastID;
db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
if (err) return res.status(500).json({ error: err.message });
row.completed = !!row.completed;
res.status(201).json(row);
});
});
});


// Update task
router.put('/:id', (req, res) => {
const id = req.params.id;
const { title, description, completed } = req.body;
db.run(
'UPDATE tasks SET title = COALESCE(?, title), description = COALESCE(?, description), completed = COALESCE(?, completed) WHERE id = ?',
[title, description, completed == null ? null : (completed ? 1 : 0), id],
function (err) {
if (err) return res.status(500).json({ error: err.message });
if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
if (err) return res.status(500).json({ error: err.message });
row.completed = !!row.completed;
res.json(row);
});
}
);
});


// Delete task
router.delete('/:id', (req, res) => {
const id = req.params.id;
db.run('DELETE FROM tasks WHERE id = ?', [id], function (err) {
if (err) return res.status(500).json({ error: err.message });
if (this.changes === 0) return res.status(404).json({ error: 'Not found' });
res.json({ success: true });
});
});


module.exports = router;