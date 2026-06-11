const express = require('express');
const cors = require('cors');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');

const adapter = new FileSync('db.json');
const db = low(adapter);

// Create empty database if none exists
db.defaults({ tasks: [] }).write();

const app = express();
app.use(cors());
app.use(express.json());

// Get all tasks
app.get('/tasks', (req, res) => {
  res.json(db.get('tasks').value());
});

// Add new task
app.post('/tasks', (req, res) => {
  const task = {
    id: Date.now(),
    text: req.body.text,
    done: false
  };
  db.get('tasks').push(task).write();
  res.json(task);
});

// Mark done / undone
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = db.get('tasks').find({ id }).value();
  if (task) {
    db.get('tasks').find({ id }).assign({ done: !task.done }).write();
    res.json({ ok: true });
  }
});

// Delete task
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  db.get('tasks').remove({ id }).write();
  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log('✅ Server running at http://localhost:3000');
});