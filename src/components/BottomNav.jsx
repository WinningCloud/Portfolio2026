import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, FileText, Mail, Monitor, Gamepad2 } from 'lucide-react';
import { FaGithub, FaWhatsapp, FaLinkedin } from 'react-icons/fa';
import { SiUpwork } from 'react-icons/si';

const navItems = [
  { id: 'home', icon: Home, label: 'Home', defaultColor: 'text-gray-400', activeColor: 'text-accent-blue', type: 'section' },
  { id: 'resume', icon: FileText, label: 'Resume', defaultColor: 'text-gray-400', activeColor: 'text-accent-blue', type: 'link' },
  { id: 'github', icon: FaGithub, label: 'GitHub', defaultColor: 'text-gray-400', activeColor: 'text-white', type: 'link' },
  { id: 'whatsapp', icon: FaWhatsapp, label: 'WhatsApp', defaultColor: 'text-gray-400', activeColor: 'text-[#25D366]', type: 'link' },
  { id: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', defaultColor: 'text-gray-400', activeColor: 'text-[#0A66C2]', type: 'link' },
  { id: 'upwork', icon: SiUpwork, label: 'Upwork', defaultColor: 'text-gray-400', activeColor: 'text-[#6fda44]', type: 'link' },
  { id: 'contact', icon: Mail, label: 'Email', defaultColor: 'text-gray-400', activeColor: 'text-white', type: 'section' },
  { id: 'projects', icon: Monitor, label: 'Portfolio', defaultColor: 'text-gray-400', activeColor: 'text-white', type: 'section' },
  { id: 'game', icon: Gamepad2, label: 'Fun', defaultColor: 'text-gray-400', activeColor: 'text-accent-blue', type: 'link' }
];

const BottomNav = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'education', 'skills', 'projects', 'contact'];
      let currentSection = sections[0];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSection = section;
          }
        }
      }

      // Map equivalent sections
      if (['about', 'experience', 'education', 'skills'].includes(currentSection)) {
        currentSection = 'home';
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (item) => {
    if (item.type === 'section') {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        whileHover={{ scale: 1.08 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-[#1a1a1a]/80 backdrop-blur-md border border-[#2a2a2a] rounded-full px-7 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex items-center gap-7"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <div
              key={item.id}
              className="relative flex items-center justify-center cursor-pointer group"
              onMouseEnter={() => setHoveredNode(item.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => handleClick(item)}
            >
              <AnimatePresence>
                {hoveredNode === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="absolute -top-12 px-3 py-1.5 bg-[#222] text-sm text-white rounded-md border border-[#333] whitespace-nowrap shadow-xl"
                  >
                    {item.label}
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.div
                whileHover={{ scale: 1.35, y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`transition-colors duration-200 ${isActive ? item.activeColor : `hover:${item.activeColor} ${item.defaultColor}`}`}
              >
                <Icon size={26} />
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default BottomNav;