// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware simples
app.use(express.json());

// Endpoint de exemplo
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Node BFF in Docker!' });
});

// Exemplo de POST
app.post('/api/data', (req, res) => {
  res.json({ received: req.body });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
