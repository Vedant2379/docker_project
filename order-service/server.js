// const express = require('express');
// const axios = require('axios');
// const app = express();
// const PORT = 3002;

// app.use(express.json());

// // In-memory orders
// let orders = [
//   { id: 1, productId: 1, userId: 1, quantity: 2 },
//   { id: 2, productId: 2, userId: 2, quantity: 1 }
// ];

// // GET all orders
// app.get('/orders', (req, res) => {
//   res.json(orders);
// });

// // POST create new order
// app.post('/orders', (req, res) => {
//   const { productId, userId, quantity } = req.body;
//   const newOrder = { id: orders.length + 1, productId, userId, quantity };
//   orders.push(newOrder);
//   res.status(201).json(newOrder);
// });

// // Example: fetch product details for an order (calls product-service)
// app.get('/orders/:id/details', async (req, res) => {
//   const order = orders.find(o => o.id == req.params.id);
//   if (!order) return res.status(404).send('Order not found');

//   try {
//     const productResponse = await axios.get('http://product-service:3001/products');
//     const product = productResponse.data.find(p => p.id === order.productId);
//     res.json({ ...order, product });
//   } catch (err) {
//     console.error('Error contacting product-service:', err.message);
//     res.status(500).send('Error retrieving product details');
//   }
// });

// app.listen(PORT, () => console.log(`Order Service running on port ${PORT}`));
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = 3002;

app.use(bodyParser.json());

mongoose.connect('mongodb://mongo:27017/orders', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const orderSchema = new mongoose.Schema({
  productId: mongoose.Schema.Types.ObjectId,
  userId: mongoose.Schema.Types.ObjectId,
  quantity: Number
});

const Order = mongoose.model('Order', orderSchema);

app.get('/orders', async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

app.post('/orders', async (req, res) => {
  const { productId, userId, quantity } = req.body;
  const newOrder = new Order({ productId, userId, quantity });
  await newOrder.save();
  res.json(newOrder);
});

// Join example: order with product + user details
app.get('/orders/:id/details', async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).send("Order not found");

  const product = await axios.get(`http://product-service:3001/products`);
  const user = await axios.get(`http://user-service:3003/users`);

  const productDetails = product.data.find(p => p._id == order.productId);
  const userDetails = user.data.find(u => u._id == order.userId);

  res.json({
    ...order.toObject(),
    product: productDetails,
    user: userDetails
  });
});

app.get('/health', (req, res) => res.status(200).send('OK'));

app.listen(PORT, () => console.log(`Order Service on port ${PORT}`));