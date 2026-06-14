import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const useNotification = () => {
  return useContext(NotificationContext);
};

export const NotificationProvider = ({ children }) => {
  const [history, setHistory] = useState([]);
  const [activeNotification, setActiveNotification] = useState(null);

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
    setActiveNotification(newNotification);

    // Auto dismiss toast after 5s
    setTimeout(() => {
      setActiveNotification(current => {
        if (current && current.id === newNotification.id) {
          return null;
        }
        return current;
      });
    }, 5000);
  }, []);

  const dismissActiveNotification = useCallback(() => {
    setActiveNotification(null);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return (
    <NotificationContext.Provider value={{
      history,
      activeNotification,
      triggerNotification,
      dismissActiveNotification,
      clearHistory
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
