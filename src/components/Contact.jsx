import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-6 text-center py-12"
    >
      <span className="border border-white/20 bg-white/5 text-white text-[12px] px-3 py-1 rounded-full">
        Contact
      </span>
      <h2 className="font-pixelSoft tracking-wide text-[52px] md:text-[72px] font-bold text-text-primary leading-tight">
        Get in Touch
      </h2>
      <p className="text-[18px] text-text-secondary max-w-2xl leading-relaxed">
        Want to chat? You can contact me over <a href="https://www.linkedin.com/in/farhan6389/" target="_blank" rel="noreferrer" className="font-pixel text-xs tracking-wider uppercase text-[#0A66C2] hover:underline">LinkedIn</a> or <a href="https://www.instagram.com/farhann_6389/" target="_blank" rel="noreferrer" className="font-pixel text-xs tracking-wider uppercase text-[#E1306C] hover:underline">Instagram</a>. I'll respond whenever I can.
      </p>
    </motion.div>
  );
};

export default Contact;