// File: backend/server.js

const express = require('express');
const cors = require('cors');
const path = require('path'); // <-- ADDED to handle file paths
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// Connect Database
connectDB();

// Init Middleware
app.use(cors()); // Allow cross-origin requests
app.use(express.json({ extended: false })); // Allow us to accept JSON data in the body

// <-- ADDED to serve profile images -->
// This makes the 'uploads' folder publicly accessible so images can be displayed.
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => res.send('IntelliPath API is running...'));

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/teacher', require('./routes/teacher'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/academics', require('./routes/academicRoutes'));
app.use('/api/profile', require('./routes/profileRoutes')); // <-- ADDED for profile routes

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));