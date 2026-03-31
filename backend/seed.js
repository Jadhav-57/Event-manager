const mongoose = require('mongoose');
const Event = require('./models/Event');
const connectDB = require('./config/database');

connectDB();

const seedEvents = async () => {
  await Event.deleteMany();
  await Event.insertMany([
    { title: 'Accessibility Workshop', description: 'For disabled community', date: new Date('2025-10-15'), location: 'Online', capacity: 20, price: 500 },
    { title: 'Inclusive Concert', description: 'Music for all', date: new Date('2025-11-20'), location: 'Mumbai Hall', capacity: 100, price: 1000 }
  ]);
  console.log('Events seeded');
  process.exit();
};

seedEvents();