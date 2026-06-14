import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, FileText, Mail, Monitor, Gamepad2 } from 'lucide-react';
import { FaGithub, FaWhatsapp, FaLinkedin } from 'react-icons/fa';
import { SiUpwork } from 'react-icons/si';
import MinecraftHUD from './MinecraftHUD';

const navItems = [
  { id: 'home', icon: Home, label: 'Home', activeColor: 'text-[#ef4444]', type: 'section' },
  { id: 'resume', icon: FileText, label: 'Resume', activeColor: 'text-[#eab308]', type: 'link' },
  { id: 'github', icon: FaGithub, label: 'GitHub', activeColor: 'text-[#000000]', type: 'link' },
  { id: 'whatsapp', icon: FaWhatsapp, label: 'WhatsApp', activeColor: 'text-[#25D366]', type: 'link' },
  { id: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', activeColor: 'text-[#0A66C2]', type: 'link' },
  { id: 'upwork', icon: SiUpwork, label: 'Upwork', activeColor: 'text-[#6fda44]', type: 'link' },
  { id: 'contact', icon: Mail, label: 'Email', activeColor: 'text-[#f97316]', type: 'section' },
  { id: 'projects', icon: Monitor, label: 'Portfolio', activeColor: 'text-[#a855f7]', type: 'section' },
  { id: 'game', icon: Gamepad2, label: 'Fun', activeColor: 'text-[#ec4899]', type: 'link' }
];

const BottomNav = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredNode, setHoveredNode] = useState(null);

  const handleClick = (item) => {
    setActiveSection(item.id);
    if (item.type === 'section') {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center w-max">
      <MinecraftHUD />
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="bg-[#8B8B8B] border-2 border-black p-[2px] shadow-[inset_2px_2px_0_#FFFFFF,inset_-2px_-2px_0_#373737,0_10px_40px_rgba(0,0,0,0.5)] flex items-center gap-0"
      >
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.92 }}
              className="relative w-[44px] h-[44px] md:w-[52px] md:h-[52px] flex items-center justify-center cursor-pointer group bg-[#8B8B8B] hover:bg-[#9E9E9E] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#FFFFFF] transition-colors duration-0"
              onMouseEnter={() => setHoveredNode(item.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => handleClick(item)}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSlot"
                  className="absolute -inset-[2px] border-[3px] border-white z-10 pointer-events-none"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}

              <AnimatePresence>
                {hoveredNode === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute -top-12 px-3 py-1.5 bg-[#0a0a0a] text-white border border-purple-900/40 rounded-[2px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] whitespace-nowrap z-50 font-pixel tracking-widest uppercase text-xs"
                  >
                    {item.label}
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                className={`relative z-0 transition-all duration-200 ${item.activeColor} group-hover:drop-shadow-[0_0_2px_rgba(255,255,255,0.6)]`}
              >
                <Icon size={24} />
              </div>

              <div className="absolute bottom-1 right-1 font-pixel text-[8px] text-[#373737] drop-shadow-[1px_1px_0_#FFFFFF] pointer-events-none">
                {index + 1}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default BottomNav;
