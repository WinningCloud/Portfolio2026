import React from 'react';
import { motion } from 'framer-motion';
import GitHubGraph from './GitHubGraph';

const Hero = () => {
  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col-reverse md:flex-row md:items-start justify-between gap-8 md:gap-12">
        <div className="w-full md:w-[70%]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* <span className="font-pixel tracking-widest uppercase text-[10px] md:text-xs text-text-muted block mb-3">Player 1 Ready //</span> */}
            <h1 className="text-5xl md:text-[72px] font-bold font-pixelSoft text-text-primary leading-tight flex items-center gap-4">
              Hi, I'm Farhan👋
            </h1>
            <h2 className="font-pixelSoft text-xl md:text-[26px] text-accent-blue mt-5 tracking-wide">Fullstack Web Developer</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-[18px] text-text-secondary mt-6 leading-relaxed"
          >
            Front-end obsessed Fullstack Dev crafting sleek UIs by day, mastering Software Architecture by night. Let's connect on <a href="https://www.linkedin.com/in/farhan6389/" target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline">LinkedIn</a>.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex-shrink-0"
        >
          <div className="w-[120px] h-[120px] rounded-full overflow-hidden border border-white/20 bg-bg-card flex items-center justify-center">
            <img src="/pfp.jpg" alt="Farhan Md" style={{ objectPosition: 'top', height: '100%', width: '100%', objectFit: 'cover', paddingTop: '6px', scale: 1.115, paddingRight: '6px' }} />
          </div>
        </motion.div>
      </div>

      <GitHubGraph />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-12"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-4">About</h2>
        <p className="text-[15px] text-text-secondary leading-relaxed">
          I'm a <strong className="font-bold text-white">Fullstack Web Developer</strong> with <strong className="font-bold text-white">3+ years of experience</strong> focused on the <strong className="font-bold text-white">Front-End</strong>. I specialize in building high-performance, accessible interfaces using <strong className="font-bold text-white">React</strong>, <strong className="font-bold text-white">Next.js</strong>, <strong className="font-bold text-white">Astro</strong>, and <strong className="font-bold text-white">TypeScript</strong>. Currently, I am deep-diving into <strong className="font-bold text-white">Backend Engineering</strong> and <strong className="font-bold text-white">Software Design</strong> to bridge the gap between sleek UI and robust <strong className="font-bold text-white">Node.js/PostgreSQL</strong> systems, while exploring <strong className="font-bold text-white">motion design</strong> to push the modern web forward.
        </p>
      </motion.div>
    </div>
  );
};

export default Hero;