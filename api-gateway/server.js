// const express = require('express');
// const axios = require('axios');

// const app = express();
// const PORT = 3000;

// app.get('/', (req, res) => res.send('API Gateway running'));

// // Explicit forwarding route
// app.get('/products', async (req, res) => {
//   try {
//     const response = await axios.get('http://product-service:3001/products');
//     res.json(response.data);
//   } catch (err) {
//     console.error('Error contacting product-service:', err.message);
//     res.status(500).send('Error forwarding request');
//   }
// });

// // Forward to user-service
// app.get('/users', async (req, res) => {
//   try {
//     const response = await axios.get('http://user-service:3003/users');
//     res.json(response.data);
//   } catch (err) {
//     console.error('Error contacting user-service:', err.message);
//     res.status(500).send('Error forwarding request');
//   }
// });

// // Forward to order-service
// app.get('/orders', async (req, res) => {
//   try {
//     const response = await axios.get('http://order-service:3002/orders');
//     res.json(response.data);
//   } catch (err) {
//     console.error('Error contacting order-service:', err.message);
//     res.status(500).send('Error forwarding request');
//   }
// });

// app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // serves frontend

const PORT = process.env.PORT || 3000;
const PRODUCT_BASE = process.env.PRODUCT_BASE || 'http://product-service:3001';
const USER_BASE = process.env.USER_BASE || 'http://user-service:3003';
const ORDER_BASE = process.env.ORDER_BASE || 'http://order-service:3002';

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));

// Forward /products
app.get('/products', async (req, res) => {
  try {
    const r = await axios.get(`${PRODUCT_BASE}/products`);
    res.json(r.data);
  } catch (err) { res.status(500).send('Error'); }
});
app.post('/products', async (req, res) => {
  try {
    const r = await axios.post(`${PRODUCT_BASE}/products`, req.body);
    res.status(r.status).json(r.data);
  } catch (err) { res.status(500).send('Error'); }
});

// Forward /users
app.get('/users', async (req, res) => {
  try {
    const r = await axios.get(`${USER_BASE}/users`);
    res.json(r.data);
  } catch (err) { res.status(500).send('Error'); }
});
app.post('/users', async (req, res) => {
  try {
    const r = await axios.post(`${USER_BASE}/users`, req.body);
    res.status(r.status).json(r.data);
  } catch (err) { res.status(500).send('Error'); }
});

// Forward /orders
app.get('/orders', async (req, res) => {
  try {
    const r = await axios.get(`${ORDER_BASE}/orders`);
    res.json(r.data);
  } catch (err) { res.status(500).send('Error'); }
});
app.post('/orders', async (req, res) => {
  try {
    const r = await axios.post(`${ORDER_BASE}/orders`, req.body);
    res.status(r.status).json(r.data);
  } catch (err) { res.status(500).send('Error'); }
});

app.get('/health', (req, res) => res.status(200).send('OK'));

app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));