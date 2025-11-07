import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import UsersPage from './pages/UsersPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>React and Node App</h1>
          <nav style={{ marginBottom: '20px' }}>
            <Link to="/home" style={{ marginRight: '15px' }}>Home</Link>
            <Link to="/users" style={{ marginRight: '15px' }}>Users</Link>
            <Link to="/about">About</Link>
          </nav>

          {/* Define the routes */}
          <Routes>
            <Route path="/home" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/users" element={<UsersPage />} />
          </Routes>
        </header>
      </div>
    </Router>
  );
}

export default App;
