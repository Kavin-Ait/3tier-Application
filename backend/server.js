const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const crypto = require('crypto');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mydb';

// MongoDB connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  }
});

// User Model
const User = mongoose.model('User', userSchema);

// Test API
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend working!' });
});

// Save user API
app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = new User({
      name,
      email
    });

    const savedUser = await user.save();

    res.status(201).json({
      message: 'User saved successfully',
      user: savedUser
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error saving user',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});