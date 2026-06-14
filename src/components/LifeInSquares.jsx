import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const defaultImages = {
  1: 'https://picsum.photos/seed/1/450/280',
  2: 'https://picsum.photos/seed/2/225/135',
  3: 'https://picsum.photos/seed/3/225/135',
  4: 'https://picsum.photos/seed/4/225/135',
  5: 'https://picsum.photos/seed/5/225/135',
  6: 'https://picsum.photos/seed/6/225/225',
  7: 'https://picsum.photos/seed/7/225/225',
  8: 'https://picsum.photos/seed/8/450/225',
};

const LifeInSquares = () => {
  const [squares, setSquares] = useState({});

  useEffect(() => {
    fetchSquares();
  }, []);

  const fetchSquares = async () => {
    try {
      const res = await axios.get(`${API_URL}/lifeSquares`);
      const squareData = {};
      res.data.forEach(item => {
        squareData[item.position] = item.imageUrl;
      });
      setSquares(squareData);
    } catch (err) {
      console.error('Error fetching life squares', err);
    }
  };

  const getImgSrc = (pos) => squares[pos] || defaultImages[pos];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full flex flex-col gap-6"
    >
      <h2 className="text-2xl font-bold text-text-primary">Life in Squares</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Row 1 */}
        <div className="col-span-2 row-span-2 overflow-hidden rounded-lg group h-[286px]">
          <img src={getImgSrc(1)} alt="Life 1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="overflow-hidden rounded-lg group h-[135px]">
          <img src={getImgSrc(2)} alt="Life 2" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="overflow-hidden rounded-lg group h-[135px]">
          <img src={getImgSrc(3)} alt="Life 3" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="overflow-hidden rounded-lg group h-[135px]">
          <img src={getImgSrc(4)} alt="Life 4" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="overflow-hidden rounded-lg group h-[135px]">
          <img src={getImgSrc(5)} alt="Life 5" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>

        {/* Row 2 */}
        <div className="overflow-hidden rounded-lg group h-[225px] md:col-span-1 col-span-2">
          <img src={getImgSrc(6)} alt="Life 6" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="overflow-hidden rounded-lg group h-[225px] md:col-span-1 col-span-2">
          <img src={getImgSrc(7)} alt="Life 7" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="overflow-hidden rounded-lg group h-[225px] md:col-span-2 col-span-2">
          <img src={getImgSrc(8)} alt="Life 8" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
      </div>
    </motion.div>
  );
};

export default LifeInSquares;