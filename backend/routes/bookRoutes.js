// Book Routes - REST API endpoints for book operations
// Handles GET, POST, PUT, DELETE requests

const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

/**
 * @route   GET /api/books
 * @desc    Get all books from database
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    // Fetch all books, sorted by creation date (newest first)
    const books = await Book.find().sort({ createdAt: -1 });
    
    // Send success response with books data
    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    console.error('Get books error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching books',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/books/:id
 * @desc    Get single book by ID
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    // Find book by ID from URL parameter
    const book = await Book.findById(req.params.id);
    
    // Check if book exists
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    // Send success response with book data
    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    console.error('Get book error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching book',
      error: error.message
    });
  }
});

/**
 * @route   POST /api/books
 * @desc    Add new book to database
 * @access  Public
 */
router.post('/', async (req, res) => {
  try {
    // Extract book data from request body
    const { title, author, isbn, availableCopies } = req.body;
    
    // Validate required fields
    if (!title || !author || !isbn) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, author, and ISBN'
      });
    }
    
    // Check if book with same ISBN already exists
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({
        success: false,
        message: 'Book with this ISBN already exists'
      });
    }
    
    // Create new book document
    const book = new Book({
      title,
      author,
      isbn,
      availableCopies: availableCopies || 1
    });
    
    // Save book to database
    await book.save();
    
    // Send success response with created book
    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: book
    });
  } catch (error) {
    console.error('Create book error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding book',
      error: error.message
    });
  }
});

/**
 * @route   PUT /api/books/:id
 * @desc    Update book details
 * @access  Public
 */
router.put('/:id', async (req, res) => {
  try {
    // Find book by ID
    const book = await Book.findById(req.params.id);
    
    // Check if book exists
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    // Update book with new data
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated document
        runValidators: true // Run schema validators
      }
    );
    
    // Send success response with updated book
    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    console.error('Update book error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating book',
      error: error.message
    });
  }
});

/**
 * @route   DELETE /api/books/:id
 * @desc    Delete book from database
 * @access  Public
 */
router.delete('/:id', async (req, res) => {
  try {
    // Find and delete book by ID
    const book = await Book.findByIdAndDelete(req.params.id);
    
    // Check if book exists
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Book deleted successfully'
    });
  } catch (error) {
    console.error('Delete book error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting book',
      error: error.message
    });
  }
});

module.exports = router;
