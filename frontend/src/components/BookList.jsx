// BookList.jsx - Component to display list of all books
// Shows books in a table/card format with edit and delete actions

import React from 'react';

const BookList = ({ books, onEdit, onDelete, loading }) => {
  // Show loading message while fetching data
  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  // Show message if no books found
  if (!books || books.length === 0) {
    return (
      <div className="no-books">
        <p>No books found in the library.</p>
        <p>Add your first book using the form above!</p>
      </div>
    );
  }

  return (
    <div className="book-list-container">
      <h2>Library Books ({books.length})</h2>
      
      {/* Desktop View - Table */}
      <div className="books-table-container">
        <table className="books-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Available Copies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td data-label="Title">{book.title}</td>
                <td data-label="Author">{book.author}</td>
                <td data-label="ISBN">{book.isbn}</td>
                <td data-label="Available Copies">
                  <span className={`copies-badge ${book.availableCopies === 0 ? 'out-of-stock' : ''}`}>
                    {book.availableCopies}
                  </span>
                </td>
                <td data-label="Actions" className="actions">
                  <button 
                    onClick={() => onEdit(book)} 
                    className="btn btn-edit"
                    title="Edit book"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDelete(book._id, book.title)} 
                    className="btn btn-delete"
                    title="Delete book"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View - Cards */}
      <div className="books-cards-container">
        {books.map((book) => (
          <div key={book._id} className="book-card">
            <div className="book-card-header">
              <h3>{book.title}</h3>
              <span className={`copies-badge ${book.availableCopies === 0 ? 'out-of-stock' : ''}`}>
                {book.availableCopies} {book.availableCopies === 1 ? 'copy' : 'copies'}
              </span>
            </div>
            <div className="book-card-body">
              <p><strong>Author:</strong> {book.author}</p>
              <p><strong>ISBN:</strong> {book.isbn}</p>
            </div>
            <div className="book-card-actions">
              <button 
                onClick={() => onEdit(book)} 
                className="btn btn-edit"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(book._id, book.title)} 
                className="btn btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
