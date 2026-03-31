const express = require('express');
const router = express.Router();
const Volunteer = require('../models/Volunteer');
const { protect, admin } = require('../middleware/auth');

// Admin: Create volunteer
router.post('/', protect, admin, async (req, res) => {
  try {
    const volunteer = await Volunteer.create(req.body);
    res.status(201).json(volunteer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all volunteers
router.get('/', protect, admin, async (req, res) => {
  try {
    const volunteers = await Volunteer.find().populate('assignedEvents');
    res.json(volunteers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Assign volunteer to event
router.put('/:id/assign-event/:eventId', protect, admin, async (req, res) => {
  try {
    const volunteer = await Volunteer.findByIdAndUpdate(
      req.params.id,
      { $push: { assignedEvents: req.params.eventId } },
      { new: true }
    ).populate('assignedEvents');
    res.json(volunteer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;