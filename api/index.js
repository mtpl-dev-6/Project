const express = require('express');
const app = express();
const PORT = 5000;

// --- Mock Data ---
const users = [
  { id: 1, name: 'Alice', role: 'Admin' },
  { id: 2, name: 'Bob', role: 'Developer' },
  { id: 3, name: 'Charlie', role: 'Designer' },
];

// --- API Routes ---

// Original greeting route
app.get('/api/greeting', (req, res) => {
  res.json({ message: 'Hello from the Node.js API! 👋' });
});

// NEW: Get all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// NEW: Get a single user by ID
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ API server is running on http://localhost:${PORT}`);
});
