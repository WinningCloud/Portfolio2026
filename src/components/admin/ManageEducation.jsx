// Force reload
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function ManageEducation() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ institution: '', degree: '', score: '', startDate: '', endDate: '', duration: '', colorScheme: 'bg-accent-blue' });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchEducation(); }, []);

  const fetchEducation = async () => {
    const res = await axios.get(`${API_URL}/education`);
    setData(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in form) {
      formData.append(key, form[key]);
    }
    if (imageFile) {
      formData.append('image', imageFile);
    }

    if (editingId) {
      await axios.put(`${API_URL}/education/${editingId}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    } else {
      await axios.post(`${API_URL}/education`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    
    setForm({ institution: '', degree: '', score: '', startDate: '', endDate: '', duration: '', colorScheme: 'bg-accent-blue' });
    setImageFile(null);
    setEditingId(null);
    fetchEducation();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/education/${id}`);
    fetchEducation();
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-8 bg-[#1a1a1a] p-4 rounded">
        <input placeholder="Institution" value={form.institution} onChange={e => setForm({...form, institution: e.target.value})} className="p-2 bg-black rounded text-white" required />
        <input placeholder="Degree" value={form.degree} onChange={e => setForm({...form, degree: e.target.value})} className="p-2 bg-black rounded text-white" required />
        <input placeholder="Score" value={form.score} onChange={e => setForm({...form, score: e.target.value})} className="p-2 bg-black rounded text-white" />
        <input placeholder="Start Date (e.g. 2022)" value={form.startDate} onChange={e => setForm({...form, startDate: e.target.value})} className="p-2 bg-black rounded text-white" required />
        <input placeholder="End Date (e.g. 2024 or Present)" value={form.endDate} onChange={e => setForm({...form, endDate: e.target.value})} className="p-2 bg-black rounded text-white" required />
        <input placeholder="Duration (e.g. 2 yrs)" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} className="p-2 bg-black rounded text-white" />
        <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="p-2 bg-black rounded text-white" />
        <input placeholder="Color Scheme (e.g. bg-accent-blue)" value={form.colorScheme} onChange={e => setForm({...form, colorScheme: e.target.value})} className="p-2 bg-black rounded text-white" />
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-600 px-4 py-2 rounded text-white font-bold">{editingId ? 'Update' : 'Add'} Education</button>
          {editingId && <button type="button" onClick={() => {setEditingId(null); setForm({ institution: '', degree: '', score: '', startDate: '', endDate: '', duration: '', colorScheme: 'bg-accent-blue' }); setImageFile(null);}} className="bg-gray-600 px-4 py-2 rounded">Cancel</button>}
        </div>
      </form>

      <div className="flex flex-col gap-4">
        {data.map(item => (
          <div key={item._id} className="bg-[#1a1a1a] p-4 rounded flex justify-between items-center">
            <div className="flex items-center gap-4">
              {item.image && <img src={item.image} alt={item.institution} className="w-12 h-12 object-cover rounded-full" />}
              <div>
                <h3 className="font-bold">{item.institution}</h3>
                <p className="text-sm text-gray-400">{item.degree} ({item.startDate} - {item.endDate})</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setForm({ institution: item.institution, degree: item.degree, score: item.score || '', startDate: item.startDate, endDate: item.endDate, duration: item.duration || '', colorScheme: item.colorScheme || 'bg-accent-blue' }); setEditingId(item._id); setImageFile(null); }} className="bg-yellow-600 px-3 py-1 rounded">Edit</button>
              <button type="button" onClick={() => handleDelete(item._id)} className="bg-red-600 px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
