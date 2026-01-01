// Home.jsx - Main page component
// Integrates BookForm and BookList components

import React from 'react';
import BookForm from '../components/BookForm';
import BookList from '../components/BookList';

const Home = ({ 
  books, 
  loading, 
  editingBook, 
  onAddBook, 
  onUpdateBook, 
  onDeleteBook, 
  onEditBook, 
  onCancelEdit 
}) => {
  return (
    <div className="home-page">
      <header className="page-header">
        <h1>📚 Book Library Management System</h1>
        <p>Manage your library collection with ease</p>
      </header>

      <main className="page-content">
        {/* Book Form Section */}
        <section className="form-section">
          <BookForm 
            onSubmit={editingBook ? onUpdateBook : onAddBook}
            editingBook={editingBook}
            onCancel={onCancelEdit}
          />
        </section>

        {/* Book List Section */}
        <section className="list-section">
          <BookList 
            books={books}
            loading={loading}
            onEdit={onEditBook}
            onDelete={onDeleteBook}
          />
        </section>
      </main>

      <footer className="page-footer">
        <p>&copy; 2026 Book Library Management System | Made with React + Node.js + MongoDB</p>
      </footer>
    </div>
  );
};

export default Home;
