# 📚 Book Library Management System

A complete **full-stack web application** for managing a book library using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). This project demonstrates CRUD operations, REST API design, Single Page Application (SPA) architecture, and responsive web design.

---

## 🎯 Project Overview

**Project Type:** Book Library Management System  
**Architecture:** MERN Stack (MongoDB + Express.js + React.js + Node.js)  
**Application Type:** Single Page Application (SPA)  
**Design Approach:** Mobile-First Responsive Design

### Key Features

✅ **Add new books** - Create book records with title, author, ISBN, and copies  
✅ **View all books** - Display books in responsive table (desktop) or cards (mobile)  
✅ **Update books** - Edit existing book information  
✅ **Delete books** - Remove books with confirmation  
✅ **Real-time updates** - Instant UI updates after any operation  
✅ **Form validation** - Client-side and server-side validation  
✅ **Error handling** - User-friendly error messages  
✅ **Responsive design** - Works on all devices (320px and above)

---

## 🏗️ Technology Stack

### Frontend
- **React.js 18.2** - UI library for building user interfaces
- **React Router 6** - Client-side routing (SPA navigation)
- **Axios** - HTTP client for API requests
- **CSS3** - Styling with Flexbox for responsive layout

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js 4.18** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose 7.0** - MongoDB object modeling
- **CORS** - Cross-Origin Resource Sharing middleware
- **dotenv** - Environment variable management

---

## 📁 Project Structure

```
Website/
├── backend/                    # Backend server (Node.js + Express)
│   ├── models/                 # Database models (Mongoose schemas)
│   │   └── Book.js            # Book model definition
│   ├── routes/                # API routes
│   │   └── bookRoutes.js      # Book CRUD routes
│   ├── config/                # Configuration files
│   ├── .env                   # Environment variables (MongoDB URI, Port)
│   ├── server.js              # Main server file
│   └── package.json           # Backend dependencies
│
└── frontend/                   # Frontend application (React SPA)
    ├── public/                # Static files
    │   └── index.html         # HTML template
    ├── src/                   # Source code
    │   ├── components/        # Reusable React components
    │   │   ├── BookForm.jsx   # Form for add/edit books
    │   │   └── BookList.jsx   # Display books table/cards
    │   ├── pages/             # Page components
    │   │   └── Home.jsx       # Main home page
    │   ├── services/          # API service layer
    │   │   └── api.js         # Axios API functions
    │   ├── App.js             # Main App component
    │   ├── App.css            # Global styles
    │   └── index.js           # React entry point
    └── package.json           # Frontend dependencies
```

---

## 🚀 Installation & Setup

### Prerequisites

Before you begin, make sure you have the following installed:

1. **Node.js** (version 14 or above)  
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **npm** (comes with Node.js)  
   - Verify: `npm --version`

3. **MongoDB** account (MongoDB Atlas - free cloud database)  
   - Sign up at: https://www.mongodb.com/cloud/atlas
   - Create a cluster and get connection string

4. **Code Editor** (VS Code recommended)  
   - Download from: https://code.visualstudio.com/

---

## 📝 Step-by-Step Installation

### Step 1: Clone or Download the Project

```bash
# If you have the project as a ZIP file, extract it
# Navigate to the project folder
cd Website
```

### Step 2: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install backend dependencies
npm install

# This will install:
# - express (web framework)
# - mongoose (MongoDB driver)
# - cors (enable cross-origin requests)
# - dotenv (environment variables)
# - nodemon (auto-restart server during development)
```

### Step 3: Configure Environment Variables

Create or edit the `.env` file in the `backend` folder:

```env
# MongoDB Connection String
MONGODB_URI=your_mongodb_connection_string_here

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
```

**How to get MongoDB connection string:**

1. Go to MongoDB Atlas (https://cloud.mongodb.com/)
2. Click on your cluster → "Connect" button
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password
6. Replace `test` with your database name (e.g., `library_db`)

Example connection string:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/library_db?retryWrites=true&w=majority
```

### Step 4: Start Backend Server

```bash
# Make sure you're in the backend folder
cd backend

# Start server with nodemon (auto-restart on changes)
npm run dev

# OR start with regular node
npm start
```

**Expected output:**
```
=================================
🚀 Server is running!
📡 Port: 5000
🌐 URL: http://localhost:5000
📚 API: http://localhost:5000/api/books
=================================
✅ MongoDB Connected Successfully
📚 Database: library_db
```

✅ **Backend is now running on http://localhost:5000**

---

### Step 5: Setup Frontend

Open a **new terminal** window (keep backend running in the first terminal):

```bash
# Navigate to frontend folder
cd frontend

# Install frontend dependencies
npm install

# This will install:
# - react (UI library)
# - react-dom (React rendering)
# - react-router-dom (routing)
# - axios (HTTP requests)
# - react-scripts (build tools)
```

### Step 6: Start Frontend Application

```bash
# Make sure you're in the frontend folder
cd frontend

# Start React development server
npm start
```

The browser will automatically open at **http://localhost:3000**

**If port 3000 is in use:**
```bash
# Use a different port (e.g., 3001)
$env:PORT=3001; npm start  # For PowerShell
# OR
set PORT=3001 && npm start  # For CMD
```

✅ **Frontend is now running on http://localhost:3000 (or 3001)**

---

## 🧪 Testing the Application

### 1. Test Backend APIs (Optional)

You can test the backend independently using a browser or Postman:

**Get all books:**
```
GET http://localhost:5000/api/books
```

**Add a new book:**
```
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "availableCopies": 3
}
```

### 2. Test Full Application

1. **Open browser:** Go to http://localhost:3000
2. **Add a book:**
   - Fill in the form (Title, Author, ISBN, Copies)
   - Click "Add Book"
   - Book should appear in the list below
3. **Edit a book:**
   - Click "Edit" button on any book
   - Form will populate with book data
   - Make changes and click "Update Book"
4. **Delete a book:**
   - Click "Delete" button
   - Confirm deletion in the popup
   - Book will be removed from the list

---

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/books` | Get all books | None |
| GET | `/books/:id` | Get single book | None |
| POST | `/books` | Add new book | `{ title, author, isbn, availableCopies }` |
| PUT | `/books/:id` | Update book | `{ title, author, isbn, availableCopies }` |
| DELETE | `/books/:id` | Delete book | None |

### Example Request (Add Book):

```javascript
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "To Kill a Mockingbird",
  "author": "Harper Lee",
  "isbn": "978-0-06-112008-4",
  "availableCopies": 5
}
```

### Example Response:

```json
{
  "success": true,
  "message": "Book added successfully",
  "book": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "isbn": "978-0-06-112008-4",
    "availableCopies": 5,
    "createdAt": "2026-01-01T10:00:00.000Z"
  }
}
```

---

## 💡 Key Concepts Explained

### 1. React Single Page Application (SPA)

**What is SPA?**
- A web application that loads a single HTML page
- Dynamically updates content without page reloads
- Provides smooth, app-like user experience

**How it works in this project:**
- React Router handles navigation
- All CRUD operations update the UI instantly
- No full page refreshes - only API calls

**Benefits:**
- Faster user experience
- Reduced server load
- Better performance
- Modern, responsive interface

### 2. REST API Architecture

**What is REST API?**
- REpresentational State Transfer
- Standard way for frontend and backend to communicate
- Uses HTTP methods (GET, POST, PUT, DELETE)

**Why REST API?**
- Clear separation between frontend and backend
- Frontend and backend can be developed independently
- Easy to test and debug
- Can be used by mobile apps or other clients

**RESTful Routes in this project:**
- `GET /api/books` - Retrieve all books (READ)
- `POST /api/books` - Create new book (CREATE)
- `PUT /api/books/:id` - Update existing book (UPDATE)
- `DELETE /api/books/:id` - Remove book (DELETE)

### 3. MongoDB (NoSQL Database)

**Why MongoDB?**
- **Flexible Schema:** Easy to add/modify fields without migrations
- **JSON-like Documents:** Natural fit with JavaScript/Node.js
- **Scalable:** Handles large amounts of data efficiently
- **Cloud-Ready:** MongoDB Atlas provides free cloud hosting
- **Fast Development:** Quick to set up and use

**Book Schema:**
```javascript
{
  title: String (required),
  author: String (required),
  isbn: String (required, unique),
  availableCopies: Number (required, min: 0),
  createdAt: Date (auto-generated)
}
```

### 4. State Management in React

**What is State?**
- Data that changes over time
- Determines what is displayed on the screen

**State in this project:**

1. **Books Array (`books`)**: Stores all books from database
2. **Loading State (`loading`)**: Shows loading indicator
3. **Editing Book (`editingBook`)**: Tracks which book is being edited
4. **Form Data**: Stores user input in the form

**How State Updates:**
```
User Action → API Call → Database Update → State Update → UI Re-renders
```

Example:
```
User clicks "Add Book" 
  → POST request to backend 
  → Book saved in MongoDB 
  → New book added to `books` array 
  → React re-renders list with new book
```

### 5. Responsive Design

**Mobile-First Approach:**
- Design for mobile screens first (320px+)
- Enhance layout for larger screens

**How it works:**
- **Mobile (< 768px):** Books displayed as cards
- **Tablet/Desktop (>= 768px):** Books displayed in table
- **CSS Flexbox:** Flexible layout that adapts to screen size
- **Media Queries:** Different styles for different screen sizes

---

## 🛠️ Troubleshooting

### Problem: MongoDB Connection Error

**Error:** `MongoDB Connection Error: querySrv ENOTFOUND`

**Solution:**
1. Check your `.env` file has correct MongoDB URI
2. Make sure your MongoDB Atlas cluster is active
3. Verify your IP address is whitelisted in MongoDB Atlas
4. Check your database password is correct
5. Restart the backend server

---

### Problem: Cannot GET /api/books

**Error:** API endpoints not responding

**Solution:**
1. Make sure backend server is running (`npm start` in backend folder)
2. Check server is running on port 5000
3. Verify MongoDB connection is successful
4. Check console for any error messages

---

### Problem: CORS Error in Browser

**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution:**
- CORS middleware is already included in `server.js`
- Make sure backend server is running
- Check API URL in `frontend/src/services/api.js` matches your backend URL

---

### Problem: Port Already in Use

**Error:** `Something is already running on port 3000`

**Solution:**
```bash
# Use a different port for frontend
$env:PORT=3001; npm start

# OR kill the process using port 3000
netstat -ano | findstr :3000
taskkill /PID <process_id> /F
```

---

### Problem: Dependencies Not Installing

**Error:** `npm install` fails

**Solution:**
1. Delete `node_modules` folder and `package-lock.json`
2. Run `npm cache clean --force`
3. Run `npm install` again
4. Make sure you have stable internet connection

---

## 📚 Learning Resources

### React Concepts Used:
- **Functional Components:** Modern React component syntax
- **useState Hook:** Managing component state
- **useEffect Hook:** Side effects (API calls)
- **Props:** Passing data between components
- **Event Handling:** User interactions
- **Conditional Rendering:** Show/hide elements

### Node.js/Express Concepts:
- **Express Middleware:** CORS, JSON parsing
- **Routing:** Define API endpoints
- **Error Handling:** Try-catch blocks
- **Async/Await:** Handling promises

### MongoDB Concepts:
- **Schema Definition:** Structure of documents
- **Validation:** Required fields, data types
- **CRUD Operations:** Create, Read, Update, Delete
- **Mongoose Methods:** find(), create(), findByIdAndUpdate(), etc.

---

## 🎓 Project Highlights for Exam/Viva

### 1. Architecture & Design
- **Three-tier architecture:** Frontend (React) → Backend (Express) → Database (MongoDB)
- **Separation of concerns:** Each layer has specific responsibility
- **RESTful API design:** Standard HTTP methods and status codes

### 2. Key Technologies
- **React SPA:** No page reloads, smooth user experience
- **Mongoose ODM:** Object modeling for MongoDB
- **Axios:** Promise-based HTTP client
- **CSS Flexbox:** Modern, flexible layout system

### 3. Best Practices
- **Component-based architecture:** Reusable React components
- **API service layer:** Centralized API calls
- **Environment variables:** Secure configuration
- **Input validation:** Both client and server side
- **Error handling:** User-friendly messages
- **Code comments:** Clear documentation

### 4. Responsive Design
- **Mobile-first approach:** Works on all devices
- **Flexible layouts:** CSS Flexbox
- **Breakpoints:** Different layouts for different screen sizes
- **Accessibility:** Semantic HTML

---

## 🚀 Future Enhancements

Possible improvements for the project:

1. **User Authentication:** Login/Register functionality
2. **Search & Filter:** Find books by title, author, or ISBN
3. **Pagination:** Display books in pages (10, 20, 50 per page)
4. **Book Categories:** Organize books by genres
5. **Borrowing System:** Track who borrowed which book
6. **Due Date Tracking:** Notifications for overdue books
7. **Image Upload:** Add book cover images
8. **Export Data:** Download book list as CSV/PDF
9. **Analytics Dashboard:** Statistics and charts
10. **Dark Mode:** Theme toggle

---

## 👨‍💻 Development Team

- **Developer:** [Your Name]
- **Course:** Full-Stack Web Development
- **Year:** 2026
- **Project Type:** Book Library Management System

---

## 📄 License

This project is created for educational purposes. Feel free to use and modify for learning.

---

## 📧 Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Review error messages in browser console and terminal
3. Verify all dependencies are installed correctly
4. Make sure MongoDB connection is working

---

## 🎯 Project Summary

This Book Library Management System demonstrates:

✅ Full-stack development with MERN stack  
✅ RESTful API design and implementation  
✅ Single Page Application architecture  
✅ Responsive web design principles  
✅ State management in React  
✅ MongoDB database operations  
✅ CRUD operations implementation  
✅ Error handling and validation  
✅ Professional code structure  
✅ Clean, commented, and maintainable code  

**Perfect for:** College projects, portfolios, learning MERN stack, and understanding full-stack development concepts.

---

**Made with ❤️ using React, Node.js, Express, and MongoDB**
