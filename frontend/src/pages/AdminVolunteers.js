import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { volunteersAPI } from '../utils/api';
import Navbar from '../components/Navbar';

const AdminVolunteers = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', availability: [] });
  const [editingId, setEditingId] = useState(null);
  const [selectedEventId, setSelectedEventId] = useState('');  // For assign dropdown
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('token')) navigate('/login');
    fetchVolunteers();
  }, [navigate]);

  const fetchVolunteers = async () => {
    try {
      const res = await volunteersAPI.getAll();
      setVolunteers(res.data);
    } catch (err) {
      alert('Failed to fetch volunteers');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await volunteersAPI.update(editingId, formData);  // Assume update route exists; add if needed
      } else {
        await volunteersAPI.create(formData);
      }
      fetchVolunteers();
      setFormData({ name: '', email: '', phone: '', availability: [] });
      setEditingId(null);
    } catch (err) {
      alert('Operation failed');
    }
  };

  const handleEdit = (volunteer) => {
    setFormData({ name: volunteer.name, email: volunteer.email, phone: volunteer.phone, availability: volunteer.availability });
    setEditingId(volunteer._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete volunteer?')) {
      try {
        await volunteersAPI.delete(id);  // Assume delete route; add if needed
        fetchVolunteers();
      } catch (err) {
        alert('Delete failed');
      }
    }
  };

  const handleAssign = async (volunteerId) => {
    if (!selectedEventId) {
      alert('Select an event first');
      return;
    }
    try {
      await volunteersAPI.assignEvent(volunteerId, selectedEventId);
      fetchVolunteers();
      alert('Volunteer assigned to event!');
    } catch (err) {
      alert('Assign failed');
    }
  };

  const handleChange = (e) => {
    if (e.target.name === 'availability') {
      // Handle date inputs or array; simplify for now
      setFormData({ ...formData, [e.target.name]: [e.target.value] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar role="admin" />
      <div className="container mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Admin Volunteers Management</h2>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Volunteer name"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Volunteer email"
          />
          <input
            name="phone"
            type="tel"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Volunteer phone"
          />
          <input
            type="date"
            name="availability"
            placeholder="Availability Date"
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Availability date"
          />
          <div className="flex space-x-4">
            <button type="submit" className="w-1/2 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition">
              {editingId ? 'Update' : 'Add'} Volunteer
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setFormData({ name: '', email: '', phone: '', availability: [] }); }}
                className="w-1/2 bg-gray-500 text-white p-3 rounded-lg hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Volunteers List</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Availability</th>
                  <th className="p-3">Assigned Events</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {volunteers.map((volunteer) => (
                  <tr key={volunteer._id} className="border-b">
                    <td className="p-3">{volunteer.name}</td>
                    <td className="p-3">{volunteer.email}</td>
                    <td className="p-3">{volunteer.phone}</td>
                    <td className="p-3">{volunteer.availability?.map(d => new Date(d).toLocaleDateString()).join(', ')}</td>
                    <td className="p-3">{volunteer.assignedEvents?.length || 0}</td>
                    <td className="p-3 space-x-2">
                      <button onClick={() => handleEdit(volunteer)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Edit</button>
                      <button onClick={() => handleDelete(volunteer._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                      <div className="mt-2">
                        <select 
                          value={selectedEventId} 
                          onChange={(e) => setSelectedEventId(e.target.value)} 
                          aria-label="Select event to assign"
                        >
                          <option value="">Select Event</option>
                          {/* Assume events list; fetch if needed */}
                          <option value="event1">Event 1</option>
                          <option value="event2">Event 2</option>
                        </select>
                        <button 
                          onClick={() => handleAssign(volunteer._id)} 
                          className="ml-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                          aria-label="Assign volunteer to event"
                        >
                          Assign
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminVolunteers;