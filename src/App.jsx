import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DevSite from './pages/DevSite';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/devsite" element={<DevSite />} />
      </Routes>
    </Router>
  );
}

export default App;
