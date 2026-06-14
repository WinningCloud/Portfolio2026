import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import axios from 'axios';

const Projects = () => {
  const [projectsList, setProjectsList] = useState([]);
  const [visibleCount, setVisibleCount] = useState(2);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/projects');
        setProjectsList(res.data);
      } catch (err) {
        console.error('Error fetching projects:', err);
      }
    };
    fetchProjects();
  }, []);

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 2);
  };

  const displayedProjects = projectsList.slice(0, visibleCount);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-5xl mx-auto">
      <div className="flex flex-col items-center gap-3 text-center mt-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
          My Projects
        </h2>
        <p className="text-[16px] text-gray-400 max-w-xl leading-relaxed">
          Here are some of the things I've built.
        </p>
      </div>

      <div className="w-full relative">
        <AnimatePresence>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
          >
            {displayedProjects.map((p, i) => (
              <motion.div
                key={p._id || p.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="bg-[#1c1c1c] rounded-2xl overflow-hidden flex flex-col border border-white/5 shadow-lg"
              >
                {/* Top Banner Image */}
                <div className="w-full h-[180px] relative">
                  <img
                    src={p.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop'}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c] to-transparent opacity-40"></div>
                </div>

                {/* Content Container */}
                <div className="p-6 flex flex-col relative flex-1">


                  {/* Title */}
                  <div className="flex items-baseline gap-2 mt-1">
                    <h3 className="font-pixelSoft text-2xl md:text-3xl font-bold text-white tracking-wide">{p.name}</h3>
                  </div>

                  {/* Tags / Badges row */}
                  <div className="flex flex-wrap gap-3 font-pixel tracking-wider text-[10px] uppercase text-gray-300 items-center mt-3">
                    {p.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="flex items-center gap-1.5 border border-white/10 bg-black/50 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Role (Subtitle) */}
                  <h4 className="font-pixel text-accent-blue tracking-wide text-xs md:text-sm mt-5 uppercase">{p.role}</h4>

                  {/* Description */}
                  <p className="text-gray-400 text-[14px] leading-relaxed mt-2 whitespace-pre-line flex-1">
                    {p.description}
                  </p>

                  {/* Footer Buttons */}
                  <div className="flex items-center gap-4 mt-6">
                    {p.source && (
                      <a
                        href={p.source}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-pixel font-bold text-xs md:text-sm uppercase text-center py-3 border-2 border-black shadow-[4px_4px_0_#000] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0_#000] transition-all hover:text-yellow-500 hover:bg-[#baff29] hover:text-black"
                      >
                        Source Code
                      </a>
                    )}
                    {p.website && (
                      <a
                        href={p.website}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-pixel font-bold text-xs md:text-sm uppercase text-center py-3 border-2 border-black shadow-[4px_4px_0_#000] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0_#000] transition-all hover:text-yellow-500 hover:bg-[#baff29] hover:text-black"
                      >
                        Website
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {visibleCount < projectsList.length && (
        <button
          onClick={handleViewMore}
          className="mt-4 flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors group"
        >
          <span className="font-pixel text-xs tracking-wider uppercase">View More</span>
          <ChevronDown size={24} className="group-hover:translate-y-1 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default Projects;