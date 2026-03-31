import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import Profile from './pages/Profile';
import './App.css';  // Optional: create empty App.css
import EventDetails from './pages/EventDetails';
import Emergency from './pages/Emergency';
import AdminVolunteers from './pages/AdminVolunteers';
import AdminEmergencies from './pages/AdminEmergencies';
import CheckIn from './pages/CheckIn';
import AccessibilityToggle from './components/AccessibilityToggle';  // Add this import

function App() {
  return (
    <Router>
      <div className="container">
        {/* <AccessibilityToggle /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/admin-volunteers" element={<AdminVolunteers />} />
          <Route path="/admin-emergencies" element={<AdminEmergencies />} />
          <Route path="/check-in" element={<CheckIn />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;