const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  capacity: { type: Number, required: true, default: 50 },
  price: { type: Number, required: true },  // In INR
  image: { type: String, default: 'default-event.jpg' }  // Optional image URL
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);