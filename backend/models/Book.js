// Book Model - MongoDB Schema for books
// This defines the structure of book documents in the database

const mongoose = require('mongoose');

// Define Book Schema with validation
const bookSchema = new mongoose.Schema({
  // Book title - required field
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true,
    minlength: [2, 'Title must be at least 2 characters long'],
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  
  // Author name - required field
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true,
    minlength: [2, 'Author name must be at least 2 characters long'],
    maxlength: [100, 'Author name cannot exceed 100 characters']
  },
  
  // ISBN (International Standard Book Number) - unique identifier
  isbn: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true,
    trim: true,
    match: [/^[0-9-]+$/, 'ISBN must contain only numbers and hyphens']
  },
  
  // Number of available copies in library
  availableCopies: {
    type: Number,
    required: [true, 'Available copies is required'],
    min: [0, 'Available copies cannot be negative'],
    default: 1
  },
  
  // Timestamp when book was added
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Create and export Book model
const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
