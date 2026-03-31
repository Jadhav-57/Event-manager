import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => (
  <div className="min-h-screen bg-gray-100">
    <Navbar />
    <div className="container mx-auto text-center py-20">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Event Access</h1>
      <p className="text-lg text-gray-600 mb-6">A platform designed for accessible events for everyone.</p>
      <div className="space-x-4">
        <Link to="/login">
          <button className="bg-blue-600 text-white px-6 py-3  hover:bg-blue-700 transition">Login</button>
        </Link>
        <Link to="/register">
          <button className="bg-purple-600 text-white px-6 py-3  hover:bg-purple-700 transition">Register</button>
        </Link>
      </div>
    </div>
  </div>
);

export default Home;