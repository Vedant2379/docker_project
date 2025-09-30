// const express = require('express');
// const app = express();
// const PORT = 3003;

// app.use(express.json());

// // Example in-memory user list
// let users = [
//   { id: 1, name: "Alice", email: "alice@example.com" },
//   { id: 2, name: "Bob", email: "bob@example.com" }
// ];

// // GET all users
// app.get('/users', (req, res) => {
//   res.json(users);
// });

// // POST create new user
// app.post('/users', (req, res) => {
//   const { name, email } = req.body;
//   const newUser = { id: users.length + 1, name, email };
//   users.push(newUser);
//   res.status(201).json(newUser);
// });

// app.listen(PORT, () => console.log(`User Service running on port ${PORT}`));
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3003;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/userdb';

mongoose.connect(MONGO_URI)
  .then(() => console.log('User DB connected'))
  .catch(err => console.error('User DB connect error', err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Get users
app.get('/users', async (req, res) => {
  const users = await User.find().lean();
  res.json(users);
});

// Create user
app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  const u = new User({ name, email });
  await u.save();
  res.status(201).json(u);
});

app.get('/health', (req, res) => res.status(200).send('OK'));

app.listen(PORT, () => console.log(`User Service running on port ${PORT}`));