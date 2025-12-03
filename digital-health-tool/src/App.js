 // src/App.js
import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './components/register';
import Login from './components/login';
import Upload from './components/upload';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Register</Link> | 
        <Link to="/login">Login</Link> | 
        <Link to="/upload">Upload</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </Router>
  );
}

export default App;