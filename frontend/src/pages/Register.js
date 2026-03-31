import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../utils/api';
import Navbar from '../components/Navbar';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', identifier: '', phone: '', password: '', role: 'user' });
  const [isLoading, setIsLoading] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await authAPI.register(formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      if (res.data.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/user-dashboard');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Register failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50  items-center justify-center  relative overflow-hidden`}>
      {/* Background Image - Semi-transparent overlay */}
     {/* <div 
        className="absolute inset-0 bg-cover bg-center opacity-5" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1517457373958-b7bdd4587208?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')" 
        }}
      ></div>*/}
      <Navbar />
      <div className="w-full max-w-2xl relative z-10 mx-auto">  {/* Wider card for better spacing */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 transform transition-all duration-300 hover:shadow-3xl relative">
          {/* Accessibility Toggle - Top-right with more space */}
          <div className="absolute top-4 right-4 flex gap-6">  {/* Gap-6 for spacing */}
            {/* <button 
              onClick={() => setHighContrast(!highContrast)} 
              className={`toggle-btn ${highContrast ? 'active' : ''}`}
              aria-label="Toggle high contrast"
            >
              High Contrast
            </button>
            <button 
              onClick={() => setLargeText(!largeText)} 
              className={`toggle-btn ${largeText ? 'active' : ''}`}
              aria-label="Toggle large text"
            >
              Large Text
            </button> */}
          </div>
          {/* Branding Header - Top and Center with full name */}
          <div className="text-center mb-8">
            <div className="inline-block px-6 py-3 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full shadow-lg">
              Smart Event Access for Disabled People ♿
            </div>
            <img 
              src='./Login_Logo.PNG'
              alt="Smart Event Access Logo" 
              className="w-24 h-24 mx-auto rounded-full shadow-lg object-cover"
            />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
            <p className="text-gray-600">Join our inclusive community ♿</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Field with Icon */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">👤</span>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Enter your full name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  className="w-full pl-10 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  aria-label="Full name"
                  disabled={isLoading}
                />
              </div>
            </div>
            {/* Email or Phone Field with Icon */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">Email or Phone</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">📧</span>
                <input 
                  type="text" 
                  name="identifier"
                  placeholder="Enter email or phone number" 
                  value={formData.identifier} 
                  onChange={handleChange} 
                  required 
                  className="w-full pl-10 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  aria-label="Email or Phone"
                  disabled={isLoading}
                />
              </div>
            </div>
            {/* Phone Field with Icon */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone (Optional)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">📞</span>
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Enter phone number" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  className="w-full pl-10 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  aria-label="Phone number"
                  disabled={isLoading}
                />
              </div>
            </div>
            {/* Password Field with Icon */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔒</span>
                <input 
                  type="password" 
                  name="password"
                  placeholder="Create a password" 
                  value={formData.password} 
                  onChange={handleChange} 
                  required 
                  className="w-full pl-10 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  aria-label="Password"
                  disabled={isLoading}
                />
              </div>
            </div>
            {/* Role Select with Icon */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">Register As</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">👥</span>
                <select 
                  name="role"
                  value={formData.role} 
                  onChange={handleChange} 
                  className="w-full pl-10 pr-10 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white appearance-none"
                  aria-label="Role selection"
                  disabled={isLoading}
                >
                  <option value="admin">Admin</option>
                  <option value="user">User (Disabled Person) ♿</option>
                </select>
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">▼</span>
              </div>
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 transform ${
                isLoading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg'
              }`}
              aria-label="Create account"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Account...
                </span>
              ) : 'Create Account'}
            </button>
          </form>
          <div className="text-center mt-6">
            <Link 
              to="/login" 
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
              aria-label="Go to login page"
            >
              Already have an account? Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;