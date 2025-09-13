// api/server.js
const express = require('express');
const app = express();
const PORT = 4000;

app.get('/orders', (req, res) => {
  res.json([
    { id: 1, customer: "Everton", total: 250, items: ["mouse", "teclado"], status: "shipped" },
    { id: 2, customer: "Maria", total: 120, items: ["fone"], status: "pending" }
  ]);
});

app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});
