import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function ManageWork() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ company: '', title: '', date: '', duration: '', link: '', note: '' });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchWork(); }, []);

  const fetchWork = async () => {
    const res = await axios.get(`${API_URL}/work`);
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

    try {
      if (editingId) {
        await axios.put(`${API_URL}/work/${editingId}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await axios.post(`${API_URL}/work`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      }

      setForm({ company: '', title: '', date: '', duration: '', link: '', note: '' });
      setImageFile(null);
      setEditingId(null);
      fetchWork();
    } catch (err) {
      console.error('Submit error:', err.response?.data || err.message);
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/work/${id}`);
    fetchWork();
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-8 bg-[#1a1a1a] p-4 rounded">
        <input placeholder="Company Name" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="p-2 bg-black text-white rounded" required />
        <input placeholder="Job Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="p-2 bg-black text-white rounded" required />
        <input placeholder="Date (e.g. Jan 2024 - Present)" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="p-2 bg-black text-white rounded" required />
        <input placeholder="Duration (e.g. 1 yr)" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="p-2 bg-black text-white rounded" />
        <input placeholder="Link" value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} className="p-2 bg-black text-white rounded" />
        <textarea placeholder="Note (e.g. Worked on full-stack development...)" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} className="p-2 bg-black text-white rounded min-h-[80px]" />
        <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="p-2 bg-black text-white rounded" />
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-600 px-4 py-2 rounded text-white font-bold">{editingId ? 'Update' : 'Add'} Work</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ company: '', title: '', date: '', duration: '', link: '', note: '' }); setImageFile(null); }} className="bg-gray-600 px-4 py-2 rounded">Cancel</button>}
        </div>
      </form>

      <div className="flex flex-col gap-4">
        {data.map(item => (
          <div key={item._id} className="bg-[#1a1a1a] p-4 rounded flex justify-between items-center">
            <div className="flex items-center gap-4">
              {item.image && <img src={item.image} alt={item.company} className="w-12 h-12 object-cover rounded-full" />}
              <div>
                <h3 className="font-bold">{item.company}</h3>
                <p className="text-sm text-gray-400">{item.title} ({item.date})</p>
                {item.note && <p className="text-sm text-gray-300 mt-1 line-clamp-1">{item.note}</p>}
              </div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setForm({ company: item.company, title: item.title, date: item.date, duration: item.duration || '', link: item.link || '', note: item.note || '' }); setEditingId(item._id); setImageFile(null); }} className="bg-yellow-600 px-3 py-1 rounded">Edit</button>
              <button type="button" onClick={() => handleDelete(item._id)} className="bg-red-600 px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
