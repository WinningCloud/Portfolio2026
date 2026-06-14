import React from 'react';
import { motion } from 'framer-motion';

const BuyMeCoffee = () => {
  return (
    <motion.a
      href="#"
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-shadow duration-300 group"
    >
      <span className="text-2xl group-hover:animate-bounce">☕</span>
    </motion.a>
  );
};

export default BuyMeCoffee;