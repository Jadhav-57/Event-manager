import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventsAPI, bookingsAPI, accessibilityAPI } from '../utils/api';
import Navbar from '../components/Navbar';
import QRCode from 'qrcode.react';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [needs, setNeeds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setIsLoading(true);
      const res = await eventsAPI.getAll();
      const foundEvent = res.data.find(e => e._id === id);
      setEvent(foundEvent);
      console.log(res)
    } catch (err) {
      alert('Failed to fetch event');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookWithNeeds = async () => {
    try {
      const bookingRes = await bookingsAPI.create({ eventId: id });
      if (needs.length > 0) {
        await accessibilityAPI.create({ bookingId: bookingRes.data._id, needs });
      }
      // Trigger payment confirmation for QR
      await bookingsAPI.confirmPayment(bookingRes.data._id);
      alert('Booked and paid! QR below:');
      // Navigate back or show QR
      navigate('/user-dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  if (isLoading) return <p>Loading event details...</p>;
  if (!event) return <p>Event not found</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="user" />
      <div className="container mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{event.title}</h1>
          {event.image && (
            <img 
              src='/suraj.jpg' 
              alt={`${event.title} image`} 
              className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
            />
          )}
          <p className="text-lg text-gray-600 mb-6">{event.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Details</h3>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Price:</strong> ₹{event.price}</p>
              <p><strong>Spots Available:</strong> {event.capacity}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Accessibility Features</h3>
              <ul className="space-y-1 text-gray-700">
                <li>Ramps: {event.accessibility?.ramps ? 'Yes ✓' : 'No ✗'}</li>  {/* Fixed: Optional chaining */}
                <li>Sign-Language Interpreter: {event.accessibility?.interpreter ? 'Yes ✓' : 'No ✗'}</li>
                <li>Accessible Toilets: {event.accessibility?.accessibleToilets ? 'Yes ✓' : 'No ✗'}</li>
                <li>Reserved Seating: {event.accessibility?.reservedSeating ? 'Yes ✓' : 'No ✗'}</li>
              </ul>
            </div>
          </div>
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-2">Request Accessibility Services</h3>
            <select 
              multiple 
              value={needs} 
              onChange={(e) => setNeeds(Array.from(e.target.selectedOptions, option => option.value))}
              className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Select accessibility needs"
            >
              <option value="wheelchair">Wheelchair Assistance</option>
              <option value="interpreter">Sign-Language Interpreter</option>
              <option value="volunteer">Volunteer Guide</option>
              <option value="transport">Transport Help</option>
            </select>
          </div>
          <button 
            onClick={handleBookWithNeeds} 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg"
            aria-label={`Book ${event.title} with selected needs`}
          >
            Book Event (₹{event.price})
          </button>
          <button 
            onClick={() => navigate('/user-dashboard')} 
            className="w-full mt-4 bg-gray-500 text-white py-4 rounded-xl font-semibold hover:bg-gray-600 transition-all duration-200"
            aria-label="Back to dashboard"
          >
            Back to Events
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;