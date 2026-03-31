import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { emergenciesAPI, volunteersAPI } from '../utils/api';
import Navbar from '../components/Navbar';

const AdminEmergencies = () => {
  const [emergencies, setEmergencies] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('');  // For assign dropdown
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('token')) navigate('/login');
    fetchEmergencies();
    fetchVolunteers();
  }, [navigate]);

  const fetchEmergencies = async () => {
    try {
      setIsLoading(true);
      const res = await emergenciesAPI.getPending();
      setEmergencies(res.data);
    } catch (err) {
      alert('Failed to fetch emergencies');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchVolunteers = async () => {
    try {
      const res = await volunteersAPI.getAll();
      setVolunteers(res.data);
    } catch (err) {
      console.error('Failed to fetch volunteers for assignment');
    }
  };

  const handleAssign = async (emergencyId) => {
    if (!selectedVolunteerId) {
      alert('Select a volunteer first');
      return;
    }
    try {
      await emergenciesAPI.assign(emergencyId, selectedVolunteerId);
      fetchEmergencies();
      alert('Volunteer assigned!');
      setSelectedVolunteerId('');  // Reset dropdown
    } catch (err) {
      alert('Assignment failed');
    }
  };

  const handleResolve = async (emergencyId) => {
    if (window.confirm('Mark as resolved?')) {
      try {
        await emergenciesAPI.resolve(emergencyId);
        fetchEmergencies();
        alert('Emergency resolved!');
      } catch (err) {
        alert('Resolve failed');
      }
    }
  };

  if (isLoading) return <div className="min-h-screen bg-gray-100 flex items-center justify-center"><p>Loading emergencies...</p></div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar role="admin" />
      <div className="container mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Admin Emergencies</h2>
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-semibold mb-4">Pending Emergencies ({emergencies.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">User</th>
                  <th className="p-3">Message</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {emergencies.map((emergency) => (
                  <tr key={emergency._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{emergency.user?.name || 'Unknown'}</td>
                    <td className="p-3">{emergency.message}</td>
                    <td className="p-3">{emergency.location || 'Not specified'}</td>
                    <td className="p-3">{new Date(emergency.createdAt).toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        emergency.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                        emergency.status === 'assigned' ? 'bg-blue-200 text-blue-800' : 'bg-green-200 text-green-800'
                      }`}>
                        {emergency.status}
                      </span>
                    </td>
                    <td className="p-3 space-x-2">
                      <select 
                        value={selectedVolunteerId} 
                        onChange={(e) => setSelectedVolunteerId(e.target.value)}
                        className="text-sm border rounded px-2 py-1"
                        aria-label="Select volunteer to assign"
                      >
                        <option value="">Assign Volunteer</option>
                        {volunteers.map(v => (
                          <option key={v._id} value={v._id}>{v.name}</option>
                        ))}
                      </select>
                      <button 
                        onClick={() => handleAssign(emergency._id)} 
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                        aria-label="Assign volunteer to this emergency"
                      >
                        Assign
                      </button>
                      <button 
                        onClick={() => handleResolve(emergency._id)} 
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm"
                        aria-label="Resolve this emergency"
                      >
                        Resolve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {emergencies.length === 0 && (
            <p className="text-center text-gray-500 mt-8">No pending emergencies. All good! 🎉</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminEmergencies;