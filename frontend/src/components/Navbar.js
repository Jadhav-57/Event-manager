import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ role }) => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 shadow-lg w-full">
      <div className="container mx-auto flex justify-between items-center">
         <Link to="/" className="text-white text-xl font-bold">Event Access</Link> 
        {role && (
          <div className="space-x-4">
            <Link to="/profile" className="text-white hover:text-gray-200 transition">Profile</Link>
            {role === 'user' && (
              <Link to="/user-dashboard" className="text-white hover:text-gray-200 transition">Dashboard</Link>
            )}
            {role === 'admin' && (
              <>
                <Link to="/admin-dashboard" className="text-white hover:text-gray-200 transition">Dashboard</Link>
                <Link to="/admin-volunteers" className="text-white hover:text-gray-200 transition">Volunteers</Link>
                <Link to="/admin-emergencies" className="text-white hover:text-gray-200 transition">Emergencies</Link>
                <Link to="/check-in" className="text-white hover:text-gray-200 transition">Check-In</Link>
              </>
            )}
            <button onClick={logout} className="text-white hover:text-gray-200 font-semibold transition">Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;