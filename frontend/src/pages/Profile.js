import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersAPI } from '../utils/api';
import Navbar from '../components/Navbar';

const Profile = () => {
  const [user, setUser] = useState({ name: '', email: '', phone: '', disabilityPrefs: [], emergencyContact: '' });
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('token')) navigate('/login');
    fetchProfile();
  }, [navigate]);

  const fetchProfile = async () => {
    try {
      const res = await usersAPI.getProfile();
      setUser(res.data);
    } catch (err) {
      alert('Failed to fetch profile');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await usersAPI.updateProfile(user);
      setUser(res.data);
      setEditing(false);
      alert('Profile updated');
    } catch (err) {
      alert('Update failed');
    }
  };

  const handleChange = (e) => {
    if (e.target.name === 'disabilityPrefs') {
      setUser({ ...user, disabilityPrefs: Array.from(e.target.selectedOptions, option => option.value) });
    } else {
      setUser({ ...user, [e.target.name]: e.target.value });
    }
  };

  return (
    <div>
      <Navbar role={localStorage.getItem('role')} />
      <h2>Profile</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={user.name} onChange={handleChange} disabled={!editing} required aria-label="Name" />
        <input name="email" placeholder="Email" value={user.email} onChange={handleChange} disabled={!editing} required aria-label="Email" />
        <input name="phone" type="tel" placeholder="Phone" value={user.phone} onChange={handleChange} disabled={!editing} aria-label="Phone" />
        <select 
          multiple 
          name="disabilityPrefs" 
          value={user.disabilityPrefs} 
          onChange={handleChange} 
          disabled={!editing} 
          aria-label="Disability Preferences"
        >
          <option value="wheelchair">Wheelchair Access</option>
          <option value="interpreter">Sign-Language Interpreter</option>
          <option value="toilets">Accessible Toilets</option>
          <option value="seating">Reserved Seating</option>
        </select>
        <input 
          name="emergencyContact" 
          placeholder="Emergency Contact (phone/email)" 
          value={user.emergencyContact} 
          onChange={handleChange} 
          disabled={!editing} 
          aria-label="Emergency Contact"
        />
        {editing ? (
          <>
            <button type="submit">Save</button>
            <button type="button" onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <button type="button" onClick={() => setEditing(true)}>Edit</button>
        )}
      </form>
    </div>
  );
};

export default Profile;