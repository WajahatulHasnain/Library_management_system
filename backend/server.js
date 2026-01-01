// Server.js - Main backend server file
// Express server with MongoDB connection and REST API routes

// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import routes
const bookRoutes = require('./routes/bookRoutes');

// Initialize Express app
const app = express();

// Middleware Configuration
// -----------------------

// 1. CORS - Allow frontend to communicate with backend
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3003', 'http://localhost:8080'],
  credentials: true
}));

// 2. JSON Parser - Parse incoming JSON data
app.use(express.json());

// 3. URL Encoded - Parse URL encoded data
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
// ------------------
const connectDB = async () => {
  try {
    // Connect to MongoDB using connection string from .env file
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('✅ MongoDB Connected Successfully');
    console.log('📚 Database: library_db');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1); // Exit process with failure
  }
};

// Connect to database
connectDB();

// API Routes
// ----------

// Root endpoint - API information
app.get('/', (req, res) => {
  res.json({
    message: 'Book Library Management System API',
    version: '1.0.0',
    endpoints: {
      books: '/api/books'
    }
  });
});

// Book routes - Mount at /api/books
app.use('/api/books', bookRoutes);

// 404 Error Handler - Route not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Global Error Handler
app.use((error, req, res, next) => {
  console.error('Server Error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: error.message
  });
});

// Start Server
// ------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('=================================');
  console.log('🚀 Server is running!');
  console.log(`📡 Port: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`📚 API: http://localhost:${PORT}/api/books`);
  console.log('=================================');
});
