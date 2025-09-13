// bff/server.js
const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

// BFF chama a API original
app.get('/orders-summary', async (req, res) => {
  try {
    const response = await axios.get('http://api:4000/orders'); // nome do serviço no docker-compose
    const orders = response.data;

    // Adapta os dados só pro frontend (ex: mobile) -> mostra só id e status
    const summary = orders.map(order => ({
      id: order.id,
      status: order.status,
      total: order.total
    }));

    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar dados do BFF" });
  }
});

app.listen(PORT, () => {
  console.log(`BFF server running on port ${PORT}`);
});
