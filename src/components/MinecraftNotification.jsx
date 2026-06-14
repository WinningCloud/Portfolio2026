import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotification } from '../context/NotificationContext';

const FallbackBucket = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
    <path d="M10 8h12v2H10V8zm-2 2h2v2H8v-2zm14 0h-2v2h2v-2zM8 12h2v10H8V12zm14 0h-2v10h2V12zM10 22h12v2H10v-2z" fill="#000"/>
    <path d="M10 10h12v2H10v-2z" fill="#444"/>
    <path d="M10 12h12v10H10V12z" fill="#999"/>
    <path d="M10 12h2v10h-2V12z" fill="#ddd"/>
  </svg>
);

const MinecraftNotification = () => {
  const { activeNotifications, dismissActiveNotification } = useNotification();
  const [imgErrors, setImgErrors] = useState({});

  return (
    <div className="fixed top-20 right-8 z-[100] flex flex-col gap-4 pointer-events-none">
      <AnimatePresence>
        {activeNotifications.map((notification) => (
          <motion.div
            layout
            key={notification.id}
            initial={{ x: 300, opacity: 0, scale: 1.1 }}
            animate={{ x: 0, opacity: 1, scale: 1.1 }}
            exit={{ x: 300, opacity: 0, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="relative flex items-center bg-[#212121] border-[3px] border-[#373737] rounded-md p-3 shadow-2xl min-w-[320px] gap-4 cursor-pointer pointer-events-auto origin-top-right"
            onClick={() => dismissActiveNotification(notification.id)}
          >
            {/* Inner highlight border to mimic Minecraft's UI shading */}
            <div className="absolute inset-0 border-[2px] border-[#555] rounded-sm pointer-events-none" />
            
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center pl-1 z-10">
              {notification.icon ? (
                notification.icon
              ) : imgErrors[notification.id] ? (
                <FallbackBucket />
              ) : (
                <img 
                  src="https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.19.2/assets/minecraft/textures/item/bucket.png" 
                  alt="Bucket" 
                  className="w-10 h-10 drop-shadow-md"
                  style={{ imageRendering: 'pixelated' }}
                  onError={() => setImgErrors(prev => ({ ...prev, [notification.id]: true }))}
                />
              )}
            </div>
            
            <div className="flex flex-col gap-1 z-10">
              <h3 
                className="font-pixel text-[13px] tracking-wide drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)]" 
                style={{ color: notification.headingColor }}
              >
                {notification.heading}
              </h3>
              <p className="font-pixel text-white text-[15px] tracking-wide drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)]">
                {notification.subtext}
              </p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MinecraftNotification;
