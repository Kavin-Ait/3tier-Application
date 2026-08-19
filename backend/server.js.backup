const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');



const app = express();



app.use(cors());
app.use(express.json());



const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://localhost:27017/mydb';



// =========================
// MongoDB Connection
// =========================



mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((err) => {
    console.log('MongoDB connection error:', err);
  });



// =========================
// User Schema
// =========================



const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },



  email: {
    type: String,
    required: true,
    unique: true
  },



  password: {
    type: String,
    required: true
  }
});



const User = mongoose.model('User', userSchema);



// =========================
// Test API
// =========================



app.get('/api/test', (req, res) => {
  res.json({
    message: 'Backend working!'
  });
});



// =========================
// Register User
// =========================



app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password } = req.body;



    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, email and password are required'
      });
    }



    const existingUser = await User.findOne({ email });



    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists'
      });
    }



    const hashedPassword = await bcrypt.hash(password, 10);



    const user = new User({
      name,
      email,
      password: hashedPassword
    });



    const savedUser = await user.save();



    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email
      }
    });



  } catch (error) {
    console.error(error);



    res.status(500).json({
      message: 'Error saving user',
      error: error.message
    });
  }
});



// =========================
// Login User
// =========================



app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;



    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }



    const user = await User.findOne({ email });



    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }



    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );



    if (!passwordMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }



    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });



  } catch (error) {
    console.error(error);



    res.status(500).json({
      message: 'Login error',
      error: error.message
    });
  }
});



// =========================
// Start Server
// =========================



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 
