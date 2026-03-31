import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventsAPI } from '../utils/api';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({ 
    title: '', 
    description: '', 
    date: '', 
    location: '', 
    capacity: '', 
    price: '', 
    accessibility: { ramps: false, interpreter: false, accessibleToilets: false, reservedSeating: false } 
  });
  const [imageFile, setImageFile] = useState(null);  // New: For file upload
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('token')) navigate('/login');
    fetchEvents();
  }, [navigate]);

  const fetchEvents = async () => {
    try {
      const res = await eventsAPI.getAll();
      setEvents(res.data);
    } catch (err) {
      alert('Failed to fetch events');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = new FormData();  // New: Use FormData for file upload
      submitData.append('title', formData.title);
      submitData.append('description', formData.description);
      submitData.append('date', formData.date);
      submitData.append('location', formData.location);
      submitData.append('capacity', formData.capacity);
      submitData.append('price', formData.price);
      submitData.append('accessibility', JSON.stringify(formData.accessibility));  // Stringify object
      if (imageFile) submitData.append('image', imageFile);

      if (editingId) {
        await eventsAPI.update(editingId, submitData);  // PUT with FormData
      } else {
        await eventsAPI.create(submitData);  // POST with FormData
      }
      fetchEvents();
      setFormData({ 
        title: '', description: '', date: '', location: '', capacity: '', price: '', 
        accessibility: { ramps: false, interpreter: false, accessibleToilets: false, reservedSeating: false } 
      });
      setImageFile(null);
      setEditingId(null);
    } catch (err) {
      alert('Operation failed: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (event) => {
    setFormData({ 
      title: event.title, 
      description: event.description, 
      date: event.date, 
      location: event.location, 
      capacity: event.capacity, 
      price: event.price, 
      accessibility: event.accessibility || { ramps: false, interpreter: false, accessibleToilets: false, reservedSeating: false } 
    });
    setEditingId(event._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete event?')) {
      try {
        await eventsAPI.delete(id);
        fetchEvents();
      } catch (err) {
        alert('Delete failed');
      }
    }
  };

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setImageFile(e.target.files[0]);  // New: Handle file
    } else if (e.target.name.startsWith('accessibility.')) {
      const key = e.target.name.split('.')[1];  // New: Handle checkboxes
      setFormData({ 
        ...formData, 
        accessibility: { ...formData.accessibility, [key]: e.target.checked } 
      });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar role="admin" />
      <div className="container mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard - Manage Events</h2>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
          <input
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Event title"
          />
          <input
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Event description"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Event date"
          />
          <input
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Event location"
          />
          <input
            type="number"
            name="capacity"
            placeholder="Capacity"
            value={formData.capacity}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Event capacity"
          />
          <input
            type="number"
            name="price"
            placeholder="Price (INR)"
            value={formData.price}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            aria-label="Event price"
          />
          {/* New: Image Upload */}
          <input
            type="file"
            name="image"
            onChange={handleChange}
            accept="image/*"
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Event image"
          />
          {/* New: Accessibility Checkboxes */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="accessibility.ramps"
                checked={formData.accessibility.ramps}
                onChange={handleChange}
                className="mr-2"
                aria-label="Ramps accessibility"
              />
              Ramps
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="accessibility.interpreter"
                checked={formData.accessibility.interpreter}
                onChange={handleChange}
                className="mr-2"
                aria-label="Interpreter accessibility"
              />
              Interpreter
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="accessibility.accessibleToilets"
                checked={formData.accessibility.accessibleToilets}
                onChange={handleChange}
                className="mr-2"
                aria-label="Accessible toilets"
              />
              Accessible Toilets
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="accessibility.reservedSeating"
                checked={formData.accessibility.reservedSeating}
                onChange={handleChange}
                className="mr-2"
                aria-label="Reserved seating"
              />
              Reserved Seating
            </label>
          </div>
          <div className="flex space-x-4">
            <button type="submit" className="w-1/2 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition">
              {editingId ? 'Update' : 'Add'} Event
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setFormData({ title: '', description: '', date: '', location: '', capacity: '', price: '', accessibility: { ramps: false, interpreter: false, accessibleToilets: false, reservedSeating: false } }); setImageFile(null); }}
                className="w-1/2 bg-gray-500 text-white p-3 rounded-lg hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Event List</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">Title</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Price (₹)</th>
                  <th className="p-3">Accessibility</th>  {/* New column */}
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event._id} className="border-b">
                    <td className="p-3">{event.title}</td>
                    <td className="p-3">{new Date(event.date).toLocaleDateString()}</td>
                    <td className="p-3">{event.price}</td>
                    <td className="p-3">
                      {event.accessibility?.ramps && 'Ramps, '}
                      {event.accessibility?.interpreter && 'Interpreter, '}
                      {event.accessibility?.accessibleToilets && 'Toilets, '}
                      {event.accessibility?.reservedSeating && 'Seating'}
                    </td>
                    <td className="p-3 space-x-2">
                      <button onClick={() => handleEdit(event)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Edit</button>
                      <button onClick={() => handleDelete(event._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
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

export default AdminDashboard;