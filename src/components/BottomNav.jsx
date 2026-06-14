import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, FileText, Mail, Monitor, Gamepad2 } from 'lucide-react';
import { FaGithub, FaDiscord, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { useNotification } from '../context/NotificationContext';
import MinecraftHUD from './MinecraftHUD';

const navItems = [
  { id: 'home', icon: Home, label: 'Home', activeColor: 'text-[#ef4444]', type: 'section' },
  { id: 'resume', icon: FileText, label: 'Resume', activeColor: 'text-[#eab308]', type: 'action' },
  { id: 'github', icon: FaGithub, label: 'GitHub', activeColor: 'text-[#000000]', type: 'link', url: 'https://github.com/WinningCloud' },
  { id: 'discord', icon: FaDiscord, label: 'Discord', activeColor: 'text-[#5865F2]', type: 'action' },
  { id: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', activeColor: 'text-[#0A66C2]', type: 'link', url: 'https://www.linkedin.com/in/farhan6389/' },
  { id: 'instagram', icon: FaInstagram, label: 'Instagram', activeColor: 'text-[#E1306C]', type: 'link', url: 'https://www.instagram.com/farhann_6389/' },
  { id: 'contact', icon: Mail, label: 'Email', activeColor: 'text-[#f97316]', type: 'link', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=farhan84897@gmail.com' },
  { id: 'projects', icon: Monitor, label: 'Projects', activeColor: 'text-[#a855f7]', type: 'section' },
  { id: 'game', icon: Gamepad2, label: 'Itch.io', activeColor: 'text-[#ec4899]', type: 'link', url: 'https://farhann-6389.itch.io/' }
];

const BottomNav = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredNode, setHoveredNode] = useState(null);
  const { triggerNotification } = useNotification();

  const handleClick = (item) => {
    setActiveSection(item.id);
    if (item.type === 'section') {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.type === 'link' && item.url && item.url !== '#') {
      window.open(item.url, '_blank');
    } else if (item.id === 'resume') {
      triggerNotification({
        heading: "Inventory Empty",
        headingColor: "#FF5555",
        subtext: "Resume is yet to be uploaded.",
        icon: <div className="w-8 h-8 bg-[#8B8B8B] border-2 border-[#373737] flex items-center justify-center"><FileText size={16} className="text-[#373737]" /></div>
      });
    } else if (item.id === 'discord') {
      navigator.clipboard.writeText('winningcloud');
      triggerNotification({
        heading: "Copied to Clipboard!",
        headingColor: "#55FF55",
        subtext: "Discord username: winningcloud",
        icon: <div className="w-8 h-8 bg-[#8B8B8B] border-2 border-[#373737] flex items-center justify-center"><FaDiscord size={16} className="text-[#5865F2]" /></div>
      });
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center w-max">
      <MinecraftHUD />
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="bg-[#C6C6C6] border-[2px] border-black p-[2px] shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex gap-[2px] bg-opacity-90"
      >
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.95 }}
              className={`relative w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center cursor-pointer group bg-[#8B8B8B] hover:bg-[#9E9E9E] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#FFFFFF]`}
              onMouseEnter={() => setHoveredNode(item.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => handleClick(item)}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSlot"
                  className="absolute -inset-[4px] border-[2px] border-white z-20 pointer-events-none shadow-[0_0_0_2px_#1E1E1E,inset_0_0_0_2px_#1E1E1E]"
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
                    className="absolute -top-12 px-2 py-1 bg-[#100010] text-white border-[2px] border-[#2900A6] border-t-[#3f1485] border-l-[#3f1485] rounded-[2px] shadow-[inset_2px_2px_0_rgba(255,255,255,0.2),0_4px_10px_rgba(0,0,0,0.5)] whitespace-nowrap z-50 font-pixel tracking-wider text-[10px]"
                  >
                    {item.label}
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                className={`relative z-10 transition-all duration-200 ${item.activeColor} drop-shadow-[2px_2px_0_#373737] group-hover:drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]`}
              >
                <Icon size={24} />
              </div>

              <div className="absolute bottom-1 right-1 font-pixel text-[10px] text-white drop-shadow-[2px_2px_0_#000000] pointer-events-none z-10">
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
