import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DevSite from './pages/DevSite';
import { NotificationProvider } from './context/NotificationContext';
import MinecraftNotification from './components/MinecraftNotification';
import NotificationBell from './components/NotificationBell';

function App() {
  return (
    <NotificationProvider>
      <Router>
        <NotificationBell />
        <MinecraftNotification />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/devsite" element={<DevSite />} />
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;
