import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';

const DevsiteButton = () => {
  return (
    <motion.a
      href="/devsite"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.6)] transition-shadow duration-300 group"
      title="Go to Devsite"
    >
      <Code2 className="text-white group-hover:animate-pulse" size={24} />
    </motion.a>
  );
};

export default DevsiteButton;
