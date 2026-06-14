import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import axios from 'axios';

const WorkExperience = () => {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/work');
        setExperiences(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-8"
    >
      <h2 className="text-2xl font-bold text-text-primary">Work Experience</h2>
      <div className="flex flex-col gap-8">
        {experiences.map((exp, index) => (
          <div key={index} className="flex justify-between items-start">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-bg-card flex items-center justify-center border border-border flex-shrink-0 overflow-hidden">
                {exp.image ? (
                  <img src={exp.image} alt={exp.company} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-accent-blue font-bold">{exp.company.charAt(0)}</div>
                )}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 group cursor-pointer" onClick={() => exp.link && window.open(exp.link, '_blank')}>
                  <h3 className="font-pixelSoft font-bold text-xl tracking-wide text-text-primary group-hover:underline">{exp.company}</h3>
                  {exp.link && <ExternalLink size={14} className="text-text-muted group-hover:text-text-primary transition-colors" />}
                </div>
                <span className="font-bold text-[14px] text-text-muted mt-0.5">{exp.title}</span>
                {exp.note && <p className="text-[14px] text-text-secondary mt-2 max-w-[500px] leading-relaxed whitespace-pre-line">{exp.note}</p>}
              </div>
            </div>
            <div className="flex flex-col items-end flex-shrink-0 ml-4">
              <span className="font-pixel tracking-wide text-[12px] text-text-secondary uppercase">{exp.date}</span>
              <span className="font-pixel tracking-wide text-[10px] text-text-muted mt-1 uppercase">{exp.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default WorkExperience;
