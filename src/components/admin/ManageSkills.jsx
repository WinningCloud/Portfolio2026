import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function ManageSkills() {
  const [groups, setGroups] = useState([]);
  const [skills, setSkills] = useState([]);

  // Group Form
  const [groupForm, setGroupForm] = useState({ name: '', order: 0 });
  const [editingGroupId, setEditingGroupId] = useState(null);

  // Skill Form
  const [skillForm, setSkillForm] = useState({ group: '', name: '', iconName: '', color: '#ffffff' });
  const [editingSkillId, setEditingSkillId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [groupsRes, skillsRes] = await Promise.all([
      axios.get(`${API_URL}/skillGroups`),
      axios.get(`${API_URL}/skills`)
    ]);
    setGroups(groupsRes.data);
    setSkills(skillsRes.data);
    if (groupsRes.data.length > 0 && !skillForm.group) {
      setSkillForm(prev => ({ ...prev, group: groupsRes.data[0]._id }));
    }
  };

  // --- Group Handlers ---
  const handleGroupSubmit = async (e) => {
    e.preventDefault();
    if (editingGroupId) await axios.put(`${API_URL}/skillGroups/${editingGroupId}`, groupForm);
    else await axios.post(`${API_URL}/skillGroups`, groupForm);
    setGroupForm({ name: '', order: 0 });
    setEditingGroupId(null);
    fetchData();
  };

  const handleGroupDelete = async (id) => {
    if (!window.confirm('Delete group? Skills in this group will be broken.')) return;
    await axios.delete(`${API_URL}/skillGroups/${id}`);
    fetchData();
  };

  // --- Skill Handlers ---
  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    if (editingSkillId) await axios.put(`${API_URL}/skills/${editingSkillId}`, skillForm);
    else await axios.post(`${API_URL}/skills`, skillForm);
    setSkillForm({ group: groups.length > 0 ? groups[0]._id : '', name: '', iconName: '', color: '#ffffff' });
    setEditingSkillId(null);
    fetchData();
  };

  const handleSkillDelete = async (id) => {
    await axios.delete(`${API_URL}/skills/${id}`);
    fetchData();
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Skill Groups Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Manage Skill Groups</h2>
        <form onSubmit={handleGroupSubmit} className="flex flex-col gap-4 mb-4 bg-[#1a1a1a] p-4 rounded border border-[#333]">
          <div className="flex gap-4">
            <input placeholder="Group Name (e.g. Frontend)" value={groupForm.name} onChange={e => setGroupForm({ ...groupForm, name: e.target.value })} className="p-2 bg-black text-white rounded flex-1" required />
            <input type="number" placeholder="Order" value={groupForm.order} onChange={e => setGroupForm({ ...groupForm, order: e.target.value })} className="p-2 bg-black text-white rounded w-24" />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-600 px-4 py-2 rounded text-white font-bold">{editingGroupId ? 'Update' : 'Add'} Group</button>
            {editingGroupId && <button type="button" onClick={() => { setEditingGroupId(null); setGroupForm({ name: '', order: 0 }) }} className="bg-gray-600 px-4 py-2 rounded">Cancel</button>}
          </div>
        </form>

        <div className="flex flex-col gap-2">
          {groups.map(g => (
            <div key={g._id} className="bg-[#1a1a1a] p-3 rounded flex justify-between items-center border border-[#333]">
              <div>
                <span className="font-bold text-lg">{g.name}</span>
                <span className="text-sm text-gray-500 ml-4">Order: {g.order}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setGroupForm({ name: g.name, order: g.order }); setEditingGroupId(g._id); }} className="bg-yellow-600 px-3 py-1 rounded text-sm">Edit</button>
                <button onClick={() => handleGroupDelete(g._id)} className="bg-red-600 px-3 py-1 rounded text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-[#333]" />

      {/* Skills Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Manage Skills</h2>
        <form onSubmit={handleSkillSubmit} className="flex flex-col gap-4 mb-4 bg-[#1a1a1a] p-4 rounded border border-[#333]">
          <select value={skillForm.group} onChange={e => setSkillForm({ ...skillForm, group: e.target.value })} className="p-2 bg-black text-white rounded" required>
            {groups.length === 0 && <option value="">No groups available</option>}
            {groups.map(g => <option key={g._id} value={g._id}>{g.name}</option>)}
          </select>
          <input placeholder="Skill Name" value={skillForm.name} onChange={e => setSkillForm({ ...skillForm, name: e.target.value })} className="p-2 bg-black text-white rounded" required />
          <input placeholder="Icon Name (e.g. SiReact)" value={skillForm.iconName} onChange={e => setSkillForm({ ...skillForm, iconName: e.target.value })} className="p-2 bg-black text-white rounded" />
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-400">Color:</label>
            <input type="color" value={skillForm.color} onChange={e => setSkillForm({ ...skillForm, color: e.target.value })} className="p-1 bg-black rounded w-16 h-10" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={groups.length === 0} className="bg-blue-600 px-4 py-2 rounded text-white font-bold disabled:opacity-50">{editingSkillId ? 'Update' : 'Add'} Skill</button>
            {editingSkillId && <button type="button" onClick={() => { setEditingSkillId(null); setSkillForm({ group: groups.length > 0 ? groups[0]._id : '', name: '', iconName: '', color: '#ffffff' }) }} className="bg-gray-600 px-4 py-2 rounded">Cancel</button>}
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map(item => (
            <div key={item._id} className="bg-[#1a1a1a] p-4 rounded flex justify-between items-center border-l-4" style={{ borderColor: item.color || '#333' }}>
              <div>
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-gray-400">Group: {item.group?.name || 'Unknown'} | Icon: {item.iconName}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setSkillForm({ group: item.group?._id || '', name: item.name, iconName: item.iconName || '', color: item.color || '#ffffff' }); setEditingSkillId(item._id); }} className="bg-yellow-600 px-3 py-1 rounded text-sm">Edit</button>
                <button onClick={() => handleSkillDelete(item._id)} className="bg-red-600 px-3 py-1 rounded text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
