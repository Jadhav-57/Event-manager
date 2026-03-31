import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../utils/api';
import Navbar from '../components/Navbar';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [isLoading, setIsLoading] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await authAPI.login({ identifier, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      if (res.data.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/user-dashboard');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 items-center justify-center relative overflow-hidden ${highContrast ? 'high-contrast' : ''} ${largeText ? 'large-text' : ''}`}>
      {/* Background Image - Semi-transparent overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5" 
        style={{ 
          backgroundImage: 'url(${loginLogo})'
        }}
      ></div>
      <Navbar />
      <div className="w-full max-w-2xl relative z-10 mx-auto">  {/* Increased width for inline layout */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 transform transition-all duration-300 hover:shadow-3xl relative">
          {/* Accessibility Toggle - Top-right with more space */}
          <div className="absolute top-4 right-4 flex gap-6">  {/* Increased gap from 0.5rem to 1.5rem (gap-6) */}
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
          {/* Branding Header - Top and Center */}
          <div className="text-center mb-8">
            <div className="inline-block px-6 py-3 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full shadow-lg">
              Smart Event Access for Disabled People ♿
            </div>
            <img 
              src='./Login_Logo.png'
              alt="Smart Event Access Logo" 
              className="w-24 h-24 mx-auto rounded-full shadow-lg object-cover"
            />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to access events</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center space-x-4">  {/* Inline label-input for space saving */}
              <label className="text-sm font-medium text-gray-700 w-32">Email or Phone:</label>
              <input 
                type="text" 
                placeholder="Enter email or phone number" 
                value={identifier} 
                onChange={(e) => setIdentifier(e.target.value)} 
                required 
                className="flex-1 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                aria-label="Email or Phone"
                disabled={isLoading}
              />
            </div>
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700 w-32">Password:</label>
              <input 
                type="password" 
                placeholder="Enter your password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className="flex-1 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                aria-label="Password"
                disabled={isLoading}
              />
            </div>
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700 w-32">Login As:</label>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value)} 
                className="flex-1 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                aria-label="Role selection"
                disabled={isLoading}
              >
                <option value="admin">Admin</option>
                <option value="user">User (Disabled Person)</option>
              </select>
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 transform ${
                isLoading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg'
              }`}
              aria-label="Sign in"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing In...
                </span>
              ) : 'Sign In'}
            </button>
          </form>
          <div className="text-center mt-6">
            <Link 
              to="/register" 
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
              aria-label="Go to registration page"
            >
              Don't have an account? Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;