import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import DevSite from './pages/DevSite';
import { NotificationProvider } from './context/NotificationContext';
import MinecraftNotification from './components/MinecraftNotification';
import NotificationBell from './components/NotificationBell';
import Jukebox from './components/Jukebox';

const GlobalUI = () => {
  const location = useLocation();
  if (location.pathname === '/devsite') return null;
  
  return (
    <>
      <Jukebox />
      <NotificationBell />
      <MinecraftNotification />
    </>
  );
};

function App() {
  return (
    <NotificationProvider>
      <Router>
        <GlobalUI />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/devsite" element={<DevSite />} />
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;
