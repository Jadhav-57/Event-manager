const mongoose = require('mongoose');

const emergencySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  message: { type: String, required: true },  // e.g., "Need help at entrance"
  location: { type: String },  // Optional shared location
  status: { type: String, enum: ['pending', 'assigned', 'resolved'], default: 'pending' },
  assignedVolunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'Volunteer' }
}, { timestamps: true });

module.exports = mongoose.model('Emergency', emergencySchema);