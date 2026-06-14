import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const NotificationContext = createContext();

export const useNotification = () => {
  return useContext(NotificationContext);
};

export const NotificationProvider = ({ children }) => {
  const [history, setHistory] = useState([]);
  const [activeNotifications, setActiveNotifications] = useState([]);

  const triggerNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now().toString(),
      timestamp: new Date(),
      heading: notification.heading || "Challenge Complete!",
      headingColor: notification.headingColor || "#FF55FF",
      subtext: notification.subtext || "How Did We Get Here?",
      icon: notification.icon || null,
    };

    // Add to history
    setHistory(prev => [newNotification, ...prev]);

    // Show as active toast
    setActiveNotifications(prev => [...prev, newNotification]);

    // Auto dismiss toast after 5s
    setTimeout(() => {
      setActiveNotifications(current => current.filter(n => n.id !== newNotification.id));
    }, 5000);
  }, []);

  const dismissActiveNotification = useCallback((id) => {
    setActiveNotifications(current => current.filter(n => n.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  // Time-based achievement: "Still here?"
  useEffect(() => {
    const thresholdSeconds = 40; // Configurable variable
    const timer = setTimeout(() => {
      triggerNotification({
        heading: "Achievement made!",
        headingColor: "#FFFF55", // Minecraft Yellow
        subtext: "Still here?",
        icon: <img src="https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.19.2/assets/minecraft/textures/item/spyglass.png" alt="Spyglass" className="w-10 h-10 drop-shadow-md object-contain" style={{ transform: 'rotate(45deg)', imageRendering: 'pixelated' }} />
      });
    }, thresholdSeconds * 1000);

    return () => clearTimeout(timer);
  }, [triggerNotification]);

  return (
    <NotificationContext.Provider value={{
      history,
      activeNotifications,
      triggerNotification,
      dismissActiveNotification,
      clearHistory
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
