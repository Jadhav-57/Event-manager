const express = require('express');
const router = express.Router();
const Emergency = require('../models/Emergency');
const { protect, admin } = require('../middleware/auth');

// User: Create emergency alert
router.post('/', protect, async (req, res) => {
  const { message, location } = req.body;
  try {
    const emergency = await Emergency.create({ user: req.user._id, message, location });
    res.status(201).json(emergency);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Get pending emergencies
router.get('/', protect, admin, async (req, res) => {
  try {
    const emergencies = await Emergency.find({ status: 'pending' }).populate('user event assignedVolunteer');
    res.json(emergencies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Assign volunteer
router.put('/:id/assign/:volunteerId', protect, admin, async (req, res) => {
  try {
    const emergency = await Emergency.findByIdAndUpdate(
      req.params.id,
      { status: 'assigned', assignedVolunteer: req.params.volunteerId },
      { new: true }
    ).populate('assignedVolunteer');
    res.json(emergency);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Resolve emergency
router.put('/:id/resolve', protect, admin, async (req, res) => {
  try {
    const emergency = await Emergency.findByIdAndUpdate(req.params.id, { status: 'resolved' }, { new: true });
    res.json(emergency);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;