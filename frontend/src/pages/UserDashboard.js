import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventsAPI, bookingsAPI } from '../utils/api';
import Navbar from '../components/Navbar';
import { QRCodeCanvas as QRCode } from 'qrcode.react';
import "./UserDashboard.css";

const UserDashboard = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({
    ramps: false,
    interpreter: false,
    accessibleToilets: false,
    reservedSeating: false
  });
  const [showQR, setShowQR] = useState(null);
  const [isLoadingBookings, setIsLoadingBookings] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('token')) navigate('/login');
    fetchEvents();
    fetchBookings();
  }, [navigate]);

  useEffect(() => {
    let filtered = events.filter(event => {
      if (search && !event.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (filter.ramps && !event.accessibility?.ramps) return false;
      if (filter.interpreter && !event.accessibility?.interpreter) return false;
      if (filter.accessibleToilets && !event.accessibility?.accessibleToilets) return false;
      if (filter.reservedSeating && !event.accessibility?.reservedSeating) return false;
      return true;
    });
    setFilteredEvents(filtered);
  }, [events, search, filter]);

  const fetchEvents = async () => {
    try {
      const res = await eventsAPI.getAll();
      setEvents(res.data);
      setFilteredEvents(res.data);
    } catch (err) {
      alert('Failed to fetch events');
    }
  };

  const fetchBookings = async () => {
    try {
      setIsLoadingBookings(true);
      const res = await bookingsAPI.getMy();
      setBookings(res.data);
      console.log('Bookings fetched:', res.data);
      const latestBooking = res.data.find(b => b.qrCode && b.status === 'confirmed');
      if (latestBooking && !showQR) {
        setShowQR(latestBooking);
      }
    } catch (err) {
      console.error('Bookings error:', err);
      alert('Failed to fetch bookings');
    } finally {
      setIsLoadingBookings(false);
    }
  };

  const handleBook = async (eventId) => {
    try {
      const res = await bookingsAPI.create({ eventId });
      const newBooking = res.data;
      setSelectedEvent({
        ...newBooking.event,
        bookingId: newBooking._id,
        price: newBooking.event.price,  // Ensure price is set
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  const handlePayment = async () => {
    if (!selectedEvent?.bookingId) return;
    try {
      await bookingsAPI.confirmPayment(selectedEvent.bookingId);
      alert(`Payment Confirmed! ₹${selectedEvent.price} charged (demo).`);
      setSelectedEvent(null);
      await fetchBookings();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Payment failed');
    }
  };

  const updateFilter = (key, value) => {
    setFilter({ ...filter, [key]: value });
  };

  const toggleQR = (booking) => {
    setShowQR(showQR ? null : booking);
  };

  return (
    <div className="user-dashboard-container">
      <Navbar role="user" />
      <div className='flex justify-center'>
        <h2>User Dashboard - Events for You</h2>
      </div>
      
      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <input 
          type="text" 
          placeholder="Search events..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          aria-label="Search events"
        />
        <div className="filter-options">
          <label>
            <input 
              type="checkbox" 
              checked={filter.ramps} 
              onChange={(e) => updateFilter('ramps', e.target.checked)} 
              aria-label="Filter by ramps"
            />
            Ramps
          </label>
          <label>
            <input 
              type="checkbox" 
              checked={filter.interpreter} 
              onChange={(e) => updateFilter('interpreter', e.target.checked)} 
              aria-label="Filter by interpreter"
            />
            Interpreter
          </label>
          <label>
            <input 
              type="checkbox" 
              checked={filter.accessibleToilets} 
              onChange={(e) => updateFilter('accessibleToilets', e.target.checked)} 
              aria-label="Filter by accessible toilets"
            />
            Accessible Toilets
          </label>
          <label>
            <input 
              type="checkbox" 
              checked={filter.reservedSeating} 
              onChange={(e) => updateFilter('reservedSeating', e.target.checked)} 
              aria-label="Filter by reserved seating"
            />
            Reserved Seating
          </label>
        </div>
      </div>

      <h3>Available Events</h3>
      <div className="event-cards-grid">
        {filteredEvents.map((event) => (
          <div className="event-card" key={event._id} role="article" aria-label={`Event: ${event.title}`}>
            <h3>{event.title}</h3>
            <p>Date: {new Date(event.date).toLocaleDateString()}</p>
            <p>Location: {event.location}</p>
            <p>Price: ₹{event.price}</p>
            <p>Spots: {event.capacity}</p>
            <div>
              <p>Accessibility: </p>
              <ul>
                <li>Ramps: {event.accessibility?.ramps ? '✓' : '✗'}</li>
                <li>Interpreter: {event.accessibility?.interpreter ? '✓' : '✗'}</li>
                <li>Accessible Toilets: {event.accessibility?.accessibleToilets ? '✓' : '✗'}</li>
                <li>Reserved Seating: {event.accessibility?.reservedSeating ? '✓' : '✗'}</li>
              </ul>
            </div>
            <button onClick={() => navigate(`/event/${event._id}`)} aria-label={`View details for ${event.title}`}>Details</button>
            <button onClick={() => handleBook(event._id)} aria-label={`Book ${event.title}`}>Book</button>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <div className="payment-section" role="dialog" aria-label="Booking confirmation">
          <h3>Confirm Booking: {selectedEvent.title}</h3>
          <p>Price: ₹{selectedEvent.price}</p>
          <p>Date: {new Date(selectedEvent.date).toLocaleDateString()}</p>
          <p>Booking ID: {selectedEvent.bookingId}</p>
          <button onClick={handlePayment} aria-label="Confirm payment for booking">Pay Now (Demo)</button>
          <button onClick={() => setSelectedEvent(null)} style={{ marginLeft: '10px' }} aria-label="Cancel booking confirmation">Cancel</button>
        </div>
      )}

      <h3>My Bookings</h3>
      {isLoadingBookings ? (
        <p>Loading bookings...</p>
      ) : (
        <ul className="bookings-list" role="list">
          {bookings.map((booking) => (
            <li key={booking._id} role="listitem" className="border-b py-4 flex justify-between items-center">
              <div>
                <strong>{booking.event?.title}</strong> - {new Date(booking.event?.date).toLocaleDateString()}
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                  booking.status === 'confirmed' ? 'bg-green-200 text-green-800' :
                  booking.status === 'pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-red-200 text-red-800'
                }`}>
                  {booking.status}
                </span>
                <p className="text-sm text-gray-500">ID: {booking._id}</p>
              </div>
              <div className="flex items-center gap-2">
                {booking.qrCode ? (
                  <button 
                    onClick={() => toggleQR(booking)} 
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                    aria-label="View QR code for this booking"
                  >
                    Show QR
                  </button>
                ) : (
                  <span className="text-gray-500 text-sm">Pending Payment</span>
                )}
              </div>
            </li>
          ))}
          {bookings.length === 0 && <p>No bookings yet. Book an event above!</p>}
        </ul>
      )}
      {/* Check-In Instructions */}
      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <h4 className="font-semibold mb-2">How to Check-In</h4>
        <p className="text-sm text-gray-600">After payment, show your QR code at the event entry. Admins will scan it to confirm attendance.</p>
      </div>
      <button className="profile-button" onClick={() => navigate('/profile')} aria-label="Navigate to profile page">View Profile</button>
      
      {/* Emergency Button */}
      <button 
        className="emergency-button"
        onClick={() => navigate('/emergency')} 
        aria-label="Emergency help button"
      >
        🚨
      </button>

      {/* QR Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" role="dialog" aria-label="QR Code Modal">
          <div className="bg-white p-6 rounded-xl max-w-sm w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Your QR Ticket</h3>
            <div className="flex justify-center mb-4 p-4 bg-gray-100 rounded">
              <QRCode value={showQR.qrCode} size={200} />
            </div>
            <p className="text-center text-gray-600 mb-4">Show this at entry for {showQR.event?.title}</p>
            <p className="text-center text-sm text-gray-500 mb-4">Booking ID: {showQR._id}</p>
            <button 
              onClick={() => setShowQR(null)} 
              className="w-full bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
              aria-label="Close QR modal"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;