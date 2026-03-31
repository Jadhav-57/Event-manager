import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingsAPI } from '../utils/api';  // Assume API for checking in (add route if needed)
import Navbar from '../components/Navbar';

const CheckIn = () => {
  const [qrInput, setQrInput] = useState('');  // QR ID input (simulate scan)
  const [checkInStatus, setCheckInStatus] = useState(null);  // Success/error message
  const [isLoading, setIsLoading] = useState(false);
  const [recentCheckIns, setRecentCheckIns] = useState([]);  // List recent check-ins
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('token')) navigate('/login');
    // Fetch recent check-ins if backend route exists
    // fetchRecentCheckIns();
  }, [navigate]);

  const handleCheckIn = async () => {
    if (!qrInput) {
      alert('Enter QR code ID');
      return;
    }
    setIsLoading(true);
    setCheckInStatus(null);
    try {
      // Simulate API call to validate QR (add backend route: GET /api/bookings/:qrId/validate)
      const res = await bookingsAPI.validateQR(qrInput);  // Assume API returns booking or error
      setCheckInStatus('success');
      setRecentCheckIns(prev => [{ id: qrInput, time: new Date().toLocaleString(), status: 'Checked In' }, ...prev.slice(0, 4)]);
      setQrInput('');  // Clear input
      alert(`Checked in successfully! Welcome, ${res.data.user.name}`);
    } catch (err) {
      setCheckInStatus('error');
      alert('Invalid QR code: ' + (err.response?.data?.message || 'Try again'));
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRecentCheckIns = async () => {
    try {
      // Assume API: GET /api/checkins/recent
      const res = await bookingsAPI.getRecentCheckIns();
      setRecentCheckIns(res.data.slice(0, 5));
    } catch (err) {
      console.error('Failed to fetch recent check-ins');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar role="admin" />
      <div className="container mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">QR Check-In</h2>
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
          <h3 className="text-xl font-semibold mb-4">Scan QR Code</h3>
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Enter QR Code ID (simulate scan)" 
              value={qrInput} 
              onChange={(e) => setQrInput(e.target.value)} 
              className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="QR code input"
              disabled={isLoading}
            />
            <button 
              onClick={handleCheckIn} 
              disabled={isLoading || !qrInput}
              className={`w-full py-3 rounded-xl font-semibold text-white transition-all ${
                isLoading || !qrInput 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700 hover:scale-105 shadow-lg'
              }`}
              aria-label="Check in attendee"
            >
              {isLoading ? 'Checking...' : 'Check In'}
            </button>
          </div>
          {checkInStatus === 'success' && (
            <div className="mt-4 p-4 bg-green-100 border border-green-400 rounded-xl text-green-800 text-center">
              ✓ Checked in successfully!
            </div>
          )}
          {checkInStatus === 'error' && (
            <div className="mt-4 p-4 bg-red-100 border border-red-400 rounded-xl text-red-800 text-center">
              ✗ Invalid QR code. Try again.
            </div>
          )}
        </div>

        {/* Recent Check-Ins Table */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">
          <h3 className="text-xl font-semibold mb-4">Recent Check-Ins</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">QR ID</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentCheckIns.map((checkIn, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3">{checkIn.id}</td>
                    <td className="p-3">{checkIn.time}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 bg-green-200 text-green-800 rounded-full text-xs">Checked In</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {recentCheckIns.length === 0 && (
            <p className="text-center text-gray-500 mt-4">No recent check-ins.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckIn;