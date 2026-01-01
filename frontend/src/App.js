// App.js - Main application component
// Manages global state and handles all CRUD operations

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { getAllBooks, addBook, updateBook, deleteBook } from './services/api';

function App() {
  // State Management
  // ----------------
  
  // Books array - stores all books from database
  const [books, setBooks] = useState([]);
  
  // Loading state - shows loading indicator while fetching data
  const [loading, setLoading] = useState(true);
  
  // Editing book - stores book being edited (null if not editing)
  const [editingBook, setEditingBook] = useState(null);
  
  // Message state - for success/error notifications
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch Books on Component Mount
  // -------------------------------
  useEffect(() => {
    fetchBooks();
  }, []);

  // Auto-hide messages after 3 seconds
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  /**
   * Fetch all books from backend
   */
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await getAllBooks();
      setBooks(data.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching books:', error);
      showMessage('error', 'Failed to load books. Make sure the backend server is running.');
      setLoading(false);
    }
  };

  /**
   * Add new book
   * @param {object} bookData - New book details
   */
  const handleAddBook = async (bookData) => {
    try {
      const response = await addBook(bookData);
      setBooks([response.data, ...books]); // Add new book to beginning of array
      showMessage('success', 'Book added successfully!');
    } catch (error) {
      console.error('Error adding book:', error);
      showMessage('error', error.response?.data?.message || 'Failed to add book');
    }
  };

  /**
   * Update existing book
   * @param {object} bookData - Updated book details
   */
  const handleUpdateBook = async (bookData) => {
    try {
      const response = await updateBook(editingBook._id, bookData);
      // Update book in array
      setBooks(books.map(book => 
        book._id === editingBook._id ? response.data : book
      ));
      setEditingBook(null); // Clear editing state
      showMessage('success', 'Book updated successfully!');
    } catch (error) {
      console.error('Error updating book:', error);
      showMessage('error', error.response?.data?.message || 'Failed to update book');
    }
  };

  /**
   * Delete book
   * @param {string} id - Book ID
   * @param {string} title - Book title (for confirmation)
   */
  const handleDeleteBook = async (id, title) => {
    // Confirm before deleting
    const confirmed = window.confirm(`Are you sure you want to delete "${title}"?`);
    
    if (confirmed) {
      try {
        await deleteBook(id);
        // Remove book from array
        setBooks(books.filter(book => book._id !== id));
        showMessage('success', 'Book deleted successfully!');
      } catch (error) {
        console.error('Error deleting book:', error);
        showMessage('error', error.response?.data?.message || 'Failed to delete book');
      }
    }
  };

  /**
   * Set book for editing
   * @param {object} book - Book to edit
   */
  const handleEditBook = (book) => {
    setEditingBook(book);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Cancel editing
   */
  const handleCancelEdit = () => {
    setEditingBook(null);
  };

  /**
   * Show notification message
   * @param {string} type - 'success' or 'error'
   * @param {string} text - Message text
   */
  const showMessage = (type, text) => {
    setMessage({ type, text });
  };

  return (
    <Router>
      <div className="App">
        {/* Notification Message */}
        {message.text && (
          <div className={`notification ${message.type}`}>
            {message.text}
          </div>
        )}

        {/* Routes */}
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                books={books}
                loading={loading}
                editingBook={editingBook}
                onAddBook={handleAddBook}
                onUpdateBook={handleUpdateBook}
                onDeleteBook={handleDeleteBook}
                onEditBook={handleEditBook}
                onCancelEdit={handleCancelEdit}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
