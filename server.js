// Optional Backend Simulation (Node.js Express)
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/register', (req, res) => {
  // Simulate registration logic (no DB)
  setTimeout(() => {
    res.json({ success: true, message: 'Registration Successful!' });
  }, 800);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
