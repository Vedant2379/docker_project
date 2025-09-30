// const express = require('express');
// const app = express();
// const PORT = 3001;

// app.get('/products', (req, res) => {
//   res.json([
//     { id: 1, name: "Laptop", price: 1000 },
//     { id: 2, name: "Phone", price: 500 }
//   ]);
// });

// app.listen(PORT, () => console.log(`Product Service running on port ${PORT}`));
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/productdb';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Product DB connected'))
  .catch(err => console.error('Product DB connect error', err));

const productSchema = new mongoose.Schema({
  name: String,
  price: Number
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

// Get all products
app.get('/products', async (req, res) => {
  const products = await Product.find().lean();
  res.json(products);
});

// Create product
app.post('/products', async (req, res) => {
  const { name, price } = req.body;
  const p = new Product({ name, price });
  await p.save();
  res.status(201).json(p);
});

app.get('/health', (req, res) => res.status(200).send('OK'));

app.listen(PORT, () => console.log(`Product Service running on port ${PORT}`));