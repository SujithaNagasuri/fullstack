const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const User = require('./models/User');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Connect to MongoDB
mongoose.connect('mongodb+srv://sujithanagasuri5607:admin123@cluster0.aramu.mongodb.net/userDB?retryWrites=true&w=majority&appName=Cluster0');

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = '../uploads/';
    if (file.fieldname === 'profilePic') folder += 'images/';
    else if (file.fieldname === 'video') folder += 'videos/';
    else if (file.fieldname === 'resume') folder += 'resumes/';
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage });

app.get('/',(req,res)=>{
    res.send("hello world")
});

// Routes
app.post('/register', upload.fields([
  { name: 'profilePic', maxCount: 1 },
  { name: 'video', maxCount: 1 },
  { name: 'resume', maxCount: 1 },
]), async (req, res) => {
  try {
    const { username, email, password, dob, socialMedia } = req.body;
    const user = new User({
      username,
      email,
      password,
      dob,
      socialMedia,
      profilePic: req.files['profilePic'][0].path,
      video: req.files['video'][0].path,
      resume: req.files['resume'][0].path,
    });
    await user.save();
    res.status(201).json({ message: 'User registered successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Add this route to server.js
app.get('/user/:username', async (req, res) => {
    try {
      const username = req.params.username;
      const user = await User.findOne({ username });
  
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
  
      res.status(200).json(user);
      
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});