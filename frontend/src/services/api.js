// api.js - API Service Layer
// Handles all HTTP requests to the backend server using Axios

import axios from 'axios';

// Base URL for API - Backend server address
const API_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Book API Functions
// ------------------

/**
 * Get all books from database
 * @returns {Promise} Array of all books
 */
export const getAllBooks = async () => {
  try {
    const response = await api.get('/books');
    return response.data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

/**
 * Get single book by ID
 * @param {string} id - Book ID
 * @returns {Promise} Book object
 */
export const getBookById = async (id) => {
  try {
    const response = await api.get(`/books/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching book:', error);
    throw error;
  }
};

/**
 * Add new book to database
 * @param {object} bookData - Book details (title, author, isbn, availableCopies)
 * @returns {Promise} Created book object
 */
export const addBook = async (bookData) => {
  try {
    const response = await api.post('/books', bookData);
    return response.data;
  } catch (error) {
    console.error('Error adding book:', error);
    throw error;
  }
};

/**
 * Update existing book
 * @param {string} id - Book ID
 * @param {object} bookData - Updated book details
 * @returns {Promise} Updated book object
 */
export const updateBook = async (id, bookData) => {
  try {
    const response = await api.put(`/books/${id}`, bookData);
    return response.data;
  } catch (error) {
    console.error('Error updating book:', error);
    throw error;
  }
};

/**
 * Delete book from database
 * @param {string} id - Book ID
 * @returns {Promise} Deletion confirmation
 */
export const deleteBook = async (id) => {
  try {
    const response = await api.delete(`/books/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting book:', error);
    throw error;
  }
};

// Export API instance for custom requests if needed
export default api;
