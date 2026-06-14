import React, { useState } from 'react';
import { Bell, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotification } from '../context/NotificationContext';

const NotificationBell = () => {
  const { history, clearHistory } = useNotification();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-6 right-8 z-[110]">
      {/* Bell Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-[#212121] border-2 border-[#555] p-2 rounded-md hover:bg-[#333] transition-colors shadow-lg"
      >
        <Bell size={24} className="text-white" />
        {history.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#212121]">
            {history.length}
          </span>
        )}
      </button>

      {/* History Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 1.10 }}
            animate={{ opacity: 1, y: 0, scale: 1.15 }}
            exit={{ opacity: 0, y: -10, scale: 1.10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-3 w-80 bg-[#212121] border-[3px] border-[#373737] rounded-md shadow-2xl overflow-hidden origin-top-right"
          >
            <div className="absolute inset-0 border-[2px] border-[#555] rounded-sm pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-center p-3 border-b border-[#444] bg-[#1a1a1a]">
                <h4 className="text-white font-pixel text-xs tracking-wide">Achievements Log</h4>
                <div className="flex gap-2">
                  {history.length > 0 && (
                    <button 
                      onClick={clearHistory}
                      className="text-gray-400 hover:text-red-400 text-[10px] font-pixel uppercase tracking-wider"
                    >
                      Clear
                    </button>
                  )}
                  <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="max-h-[300px] overflow-y-auto custom-scrollbar p-2">
                {history.length === 0 ? (
                  <div className="text-center text-gray-500 font-pixel text-[10px] py-8 uppercase tracking-wider">
                    No achievements yet
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    {history.map((note) => (
                      <div key={note.id} className="flex gap-3 bg-[#2a2a2a] p-2 rounded border border-[#444]">
                        <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#1a1a1a] rounded border border-[#333]">
                          {note.icon ? note.icon : (
                            <img 
                              src="https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.19.2/assets/minecraft/textures/item/bucket.png" 
                              alt="icon" 
                              className="w-6 h-6"
                              style={{ imageRendering: 'pixelated' }}
                            />
                          )}
                        </div>
                        <div className="flex flex-col justify-center">
                          <span 
                            className="font-pixel text-[9px] drop-shadow-[1px_1px_0_rgba(0,0,0,0.8)]"
                            style={{ color: note.headingColor }}
                          >
                            {note.heading}
                          </span>
                          <span className="font-pixel text-[11px] text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.8)]">
                            {note.subtext}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
