import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', role: '', description: '', tags: '', website: '', source: '' });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const res = await axios.get(`${API_URL}/projects`);
    setProjects(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in form) {
      if (key === 'tags') {
        formData.append(key, form.tags.split(',').map(t => t.trim()).join(','));
      } else {
        formData.append(key, form[key]);
      }
    }
    
    // In FormData, arrays are tricky.
    formData.delete('tags');
    const tagsArray = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    tagsArray.forEach(tag => formData.append('tags', tag));

    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/projects/${editingId}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await axios.post(`${API_URL}/projects`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      setForm({ name: '', role: '', description: '', tags: '', website: '', source: '' });
      setImageFile(null);
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      console.error('Submit error:', err.response?.data || err.message);
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (p) => {
    setForm({ ...p, tags: p.tags ? p.tags.join(', ') : '' });
    setEditingId(p._id);
    setImageFile(null);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/projects/${id}`);
    fetchProjects();
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-8 bg-[#1a1a1a] p-4 rounded">
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="p-2 bg-black text-white rounded" required />
        <input placeholder="Role" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="p-2 bg-black text-white rounded" required />
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="p-2 bg-black text-white rounded" required />
        <input placeholder="Tags (comma separated)" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="p-2 bg-black text-white rounded" />
        <input placeholder="Website URL" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} className="p-2 bg-black text-white rounded" />
        <input placeholder="Source Code URL" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })} className="p-2 bg-black text-white rounded" />
        <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="p-2 bg-black text-white rounded" />
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-600 px-4 py-2 rounded text-white font-bold">{editingId ? 'Update' : 'Add'} Project</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', role: '', description: '', tags: '', website: '', source: '' }); setImageFile(null); }} className="bg-gray-600 px-4 py-2 rounded">Cancel</button>}
        </div>
      </form>

      <div className="flex flex-col gap-4">
        {projects.map(p => (
          <div key={p._id} className="bg-[#1a1a1a] p-4 rounded flex justify-between items-center">
            <div className="flex gap-4 items-center">
              {p.image && <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded" />}
              <div>
                <h3 className="font-bold text-xl">{p.name}</h3>
                <p className="text-sm text-gray-400">{p.description}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(p)} className="bg-yellow-600 px-3 py-1 rounded">Edit</button>
              <button onClick={() => handleDelete(p._id)} className="bg-red-600 px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
