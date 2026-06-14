import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const Education = () => {
  const [educationData, setEducationData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/education');
        setEducationData(res.data);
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
      <h2 className="text-2xl font-bold text-text-primary">Education</h2>
      {educationData.map((edu, index) => (
        <div key={index} className="flex justify-between items-start">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-bg-card flex items-center justify-center border border-border flex-shrink-0 text-text-primary font-bold overflow-hidden">
              {edu.image ? (
                <img src={edu.image} alt={edu.institution} className="w-full h-full object-cover" />
              ) : (
                <span>{edu.institution ? edu.institution.charAt(0) : 'U'}</span>
              )}
            </div>
            <div className="flex flex-col">
              <h3 className="font-pixelSoft font-bold text-xl tracking-wide text-text-primary">{edu.institution}</h3>
              <span className="font-bold text-[14px] text-text-muted mt-0.5">{edu.degree}</span>
              {edu.score && (
                <span className="text-[13px] text-text-secondary mt-1 flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${edu.colorScheme || 'bg-accent-blue'}`}></span>
                  {edu.score}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="font-pixel tracking-wide text-[12px] text-text-secondary uppercase">{edu.startDate} - {edu.endDate}</span>
            <span className="font-pixel tracking-wide text-[10px] text-text-muted mt-1 uppercase">{edu.duration}</span>
          </div>
        </div>
      ))}
    </motion.div>
  );
};

export default Education;