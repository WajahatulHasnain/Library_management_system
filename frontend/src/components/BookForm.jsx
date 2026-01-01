// BookForm.jsx - Form component for adding/editing books
// Handles user input and form submission

import React, { useState, useEffect } from 'react';

const BookForm = ({ onSubmit, editingBook, onCancel }) => {
  // State for form inputs
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    availableCopies: 1
  });

  // State for form validation errors
  const [errors, setErrors] = useState({});

  // Populate form when editing a book
  useEffect(() => {
    if (editingBook) {
      setFormData({
        title: editingBook.title || '',
        author: editingBook.author || '',
        isbn: editingBook.isbn || '',
        availableCopies: editingBook.availableCopies || 1
      });
    }
  }, [editingBook]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form inputs
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    if (!formData.isbn.trim()) {
      newErrors.isbn = 'ISBN is required';
    }

    if (formData.availableCopies < 0) {
      newErrors.availableCopies = 'Copies cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
      // Reset form if not editing
      if (!editingBook) {
        setFormData({
          title: '',
          author: '',
          isbn: '',
          availableCopies: 1
        });
      }
    }
  };

  return (
    <div className="book-form-container">
      <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
      
      <form onSubmit={handleSubmit} className="book-form">
        {/* Title Input */}
        <div className="form-group">
          <label htmlFor="title">Book Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter book title"
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        {/* Author Input */}
        <div className="form-group">
          <label htmlFor="author">Author *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter author name"
            className={errors.author ? 'error' : ''}
          />
          {errors.author && <span className="error-message">{errors.author}</span>}
        </div>

        {/* ISBN Input */}
        <div className="form-group">
          <label htmlFor="isbn">ISBN *</label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            placeholder="Enter ISBN (e.g., 978-0-123-45678-9)"
            className={errors.isbn ? 'error' : ''}
            disabled={editingBook} // ISBN shouldn't be changed when editing
          />
          {errors.isbn && <span className="error-message">{errors.isbn}</span>}
        </div>

        {/* Available Copies Input */}
        <div className="form-group">
          <label htmlFor="availableCopies">Available Copies *</label>
          <input
            type="number"
            id="availableCopies"
            name="availableCopies"
            value={formData.availableCopies}
            onChange={handleChange}
            min="0"
            className={errors.availableCopies ? 'error' : ''}
          />
          {errors.availableCopies && <span className="error-message">{errors.availableCopies}</span>}
        </div>

        {/* Form Buttons */}
        <div className="form-buttons">
          <button type="submit" className="btn btn-primary">
            {editingBook ? 'Update Book' : 'Add Book'}
          </button>
          {editingBook && (
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BookForm;
