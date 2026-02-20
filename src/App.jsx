import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import VideoPlayer from './pages/VideoPlayer';
import './App.css';

// Simple placeholder for missing pages
const Placeholder = ({ title }) => (
  <div style={{ color: 'white', padding: '50px', textAlign: 'center' }}>
    <h1>{title}</h1>
    <p>Coming Soon</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reels" element={<Home />} /> {/* Reuse Home for Reels for now */}
          <Route path="/profile" element={<Placeholder title="Profile" />} />
          <Route path="/video/:id" element={<VideoPlayer />} />
          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
