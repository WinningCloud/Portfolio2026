// Force reload
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ManageProjects from '../components/admin/ManageProjects';
import ManageEducation from '../components/admin/ManageEducation';
import ManageSkills from '../components/admin/ManageSkills';
import ManageWork from '../components/admin/ManageWork';
import ManageLifeInSquares from '../components/admin/ManageLifeInSquares';

const API_URL = 'http://localhost:5000/api';

function DevSite() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('projects');

  useEffect(() => {
    const token = localStorage.getItem('devToken');
    if (token) setIsAuthenticated(true);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { password });
      if (res.data.success) {
        localStorage.setItem('devToken', res.data.token);
        setIsAuthenticated(true);
      }
    } catch (err) {
      alert('Invalid password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('devToken');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white">
        <form onSubmit={handleLogin} className="flex flex-col gap-4 bg-[#111] p-8 rounded-xl border border-white/10">
          <h1 className="text-2xl font-bold mb-4">DevSite Admin</h1>
          <input 
            type="password" 
            placeholder="Enter password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 rounded bg-black border border-white/20 text-white"
          />
          <button type="submit" className="bg-white text-black font-bold py-2 px-4 rounded hover:bg-gray-200">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">DevSite Admin Dashboard</h1>
          <button onClick={handleLogout} className="bg-red-500/20 text-red-400 border border-red-500/50 px-4 py-2 rounded">
            Logout
          </button>
        </div>

        <div className="flex gap-4 mb-8">
          {['projects', 'education', 'skills', 'work', 'life squares'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded capitalize ${activeTab === tab ? 'bg-white text-black font-bold' : 'bg-[#111] text-gray-400 border border-white/10'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-[#111] p-6 rounded-xl border border-white/10">
          <h2 className="text-xl font-bold mb-4 capitalize">Manage {activeTab}</h2>
          {activeTab === 'projects' && <ManageProjects />}
          {activeTab === 'education' && <ManageEducation />}
          {activeTab === 'skills' && <ManageSkills />}
          {activeTab === 'work' && <ManageWork />}
          {activeTab === 'life squares' && <ManageLifeInSquares />}
        </div>
      </div>
    </div>
  );
}

export default DevSite;
