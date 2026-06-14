import React, { useState, useEffect, useRef } from 'react';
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

const ManageLifeInSquares = () => {
  const [squares, setSquares] = useState({});
  const [loadingObj, setLoadingObj] = useState({});
  const fileInputRef = useRef(null);
  const [activePosition, setActivePosition] = useState(null);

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

  const handleBoxClick = (position) => {
    setActivePosition(position);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file || !activePosition) return;

    setLoadingObj(prev => ({ ...prev, [activePosition]: true }));

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.put(`${API_URL}/lifeSquares/${activePosition}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSquares(prev => ({ ...prev, [res.data.position]: res.data.imageUrl }));
    } catch (err) {
      console.error('Error uploading image', err);
      alert('Failed to upload image.');
    } finally {
      setLoadingObj(prev => ({ ...prev, [activePosition]: false }));
      setActivePosition(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const renderSquare = (pos, className) => {
    const isUploading = loadingObj[pos];
    const imgSrc = squares[pos] || defaultImages[pos];

    return (
      <div 
        key={pos}
        onClick={() => handleBoxClick(pos)}
        className={`overflow-hidden rounded-lg group relative cursor-pointer border-2 ${squares[pos] ? 'border-transparent' : 'border-dashed border-gray-600'} hover:border-white transition-all ${className}`}
      >
        <img 
          src={imgSrc} 
          alt={`Life ${pos}`} 
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${isUploading ? 'opacity-50 blur-sm' : ''}`} 
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity text-white">
          <span className="font-bold text-lg">{isUploading ? 'Uploading...' : 'Click to Upload'}</span>
          <span className="text-sm">Position {pos}</span>
        </div>
      </div>
    );
  };

  return (
    <div>
      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />
      
      <p className="text-gray-400 mb-6">Click on any square to replace its image.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Row 1 */}
        {renderSquare(1, "col-span-2 row-span-2 h-[286px]")}
        {renderSquare(2, "h-[135px]")}
        {renderSquare(3, "h-[135px]")}
        {renderSquare(4, "h-[135px]")}
        {renderSquare(5, "h-[135px]")}

        {/* Row 2 */}
        {renderSquare(6, "md:col-span-1 col-span-2 h-[225px]")}
        {renderSquare(7, "md:col-span-1 col-span-2 h-[225px]")}
        {renderSquare(8, "md:col-span-2 col-span-2 h-[225px]")}
      </div>
    </div>
  );
};

export default ManageLifeInSquares;
