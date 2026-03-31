import React, { useState } from 'react';
import { emergenciesAPI } from '../utils/api';

const Emergency = () => {
  const [message, setMessage] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await emergenciesAPI.create({ message, location });
      alert('Help alert sent! 🚨');
    } catch (err) {
      alert('Failed to send alert');
    }
  };

  return (
    <>
    <form onSubmit={handleSubmit} className="event-card">
      <h2>Emergency Help</h2>
      <input placeholder="Message (e.g., Need assistance)" value={message} onChange={(e) => setMessage(e.target.value)} required aria-label="Emergency message" />
      <input placeholder="Location (optional)" value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Location" />
      <button type="submit" style={{ background: 'red' }}>Send Alert</button>
    </form>
    </>
  );
};

export default Emergency;