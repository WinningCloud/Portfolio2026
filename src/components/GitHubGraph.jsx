import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const GitHubGraph = () => {
  const [gridData, setGridData] = useState({ grid: [], months: [], total: 0 });
  const [loading, setLoading] = useState(true);

  const levels = ['bg-[#1a1a1a]', 'bg-[#0e1a2e]', 'bg-[#1d3461]', 'bg-[#2563eb]', 'bg-[#3b82f6]', 'bg-[#93c5fd]'];

  useEffect(() => {
    fetch('https://github-contributions-api.jogruber.de/v4/WinningCloud')
      .then(res => res.json())
      .then(data => {
        const dateMap = {};
        if (data && data.contributions) {
          data.contributions.forEach(c => {
            dateMap[c.date] = c.count;
          });
        }

        const grid = [];
        let total = 0;
        
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(endDate.getDate() - 363); // 364 days total (52 weeks)

        let col = [];
        let current = new Date(startDate);
        
        for (let i = 0; i < 364; i++) {
          // Adjust for timezone differences by taking the local date parts properly, or use a basic string hack
          const dateStr = current.getFullYear() + '-' + String(current.getMonth() + 1).padStart(2, '0') + '-' + String(current.getDate()).padStart(2, '0');
          const count = dateMap[dateStr] || 0;
          total += count;

          let level = 0;
          if (count > 0) {
            if (count >= 16) level = 5;
            else if (count >= 11) level = 4;
            else if (count >= 7) level = 3;
            else if (count >= 4) level = 2;
            else level = 1;
          }
          
          col.push(levels[level]);
          if (col.length === 7) {
            grid.push(col);
            col = [];
          }
          current.setDate(current.getDate() + 1);
        }

        // Just build months statically depending on current month
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentMonthIndex = new Date().getMonth();
        const months = [];
        for (let i = 11; i >= 0; i--) {
          months.push(monthNames[(currentMonthIndex - i + 12) % 12]);
        }

        setGridData({ grid, months, total });
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch Github data:", err);
        setLoading(false);
      });
  }, []);

  const { grid, months, total } = gridData;
  const activeLevels = levels.slice(1);

  if (loading) {
    return (
      <div className="w-full mt-12 h-[120px] flex items-center justify-center text-text-muted">
        Loading GitHub data...
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="w-full mt-12 overflow-x-auto overflow-y-hidden pb-4 scrollbar-hide"
    >
      <div className="min-w-max flex flex-col gap-2">
        <div className="flex text-xs text-text-muted mb-1 ml-6 justify-between pr-4">
          {months.map((m, i) => (
            <span key={i} className="flex-1 text-left">{m}</span>
          ))}
        </div>
        <div className="flex gap-[3px]">
           {grid.map((col, colIdx) => (
             <div key={colIdx} className="flex flex-col gap-[3px]">
               {col.map((cellClass, rowIdx) => (
                 <div
                   key={rowIdx}
                   className={`w-[10px] h-[10px] rounded-sm ${cellClass} transition-colors duration-300 hover:opacity-80`}
                 />
               ))}
             </div>
           ))}
        </div>
        <div className="flex justify-between items-center mt-2 text-xs text-text-muted">
          <span>{total} contributions in the last year</span>
          <div className="flex items-center gap-1">
            <span>Less</span>
            <div className="flex gap-[3px] mx-1">
              <div className="w-[10px] h-[10px] rounded-sm bg-[#1a1a1a]" />
              {activeLevels.map((cls, i) => (
                <div key={i} className={`w-[10px] h-[10px] rounded-sm ${cls}`} />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GitHubGraph;
