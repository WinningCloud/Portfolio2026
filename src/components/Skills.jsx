import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as SiIcons from 'react-icons/si';
import axios from 'axios';

const SkillChip = ({ skill, index }) => {
  const IconComponent = skill.iconName ? SiIcons[skill.iconName] : null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="flex items-center gap-2 bg-[#1e1e1e] rounded-lg px-3 py-1.5 border border-border"
    >
      {IconComponent && <span className="text-[16px]"><IconComponent color={skill.color || '#ffffff'} /></span>}
      <span className="font-pixelSoft text-[15px] text-white tracking-wide">{skill.name}</span>
    </motion.div>
  );
};

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [groupsRes, skillsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/skillGroups'),
          axios.get('http://localhost:5000/api/skills')
        ]);
        setGroups(groupsRes.data);
        setSkills(skillsRes.data);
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
      <h2 className="text-2xl font-bold text-text-primary">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((group) => {
          const catSkills = skills.filter(s => s.group && (s.group._id === group._id || s.group === group._id));

          if (catSkills.length === 0) return null;

          return (
            <div key={group._id} className="bg-[#161616] rounded-xl p-5 border border-border flex flex-col gap-4">
              <h3 className="font-pixel text-text-muted tracking-widest uppercase text-sm">{group.name}</h3>
              <div className="flex flex-wrap gap-2">
                {catSkills.map((s, i) => <SkillChip key={s._id} skill={s} index={i} />)}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Skills;