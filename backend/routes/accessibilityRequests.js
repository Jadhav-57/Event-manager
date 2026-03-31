const express = require('express');
const router = express.Router();
const AccessibilityRequest = require('../models/AccessibilityRequest');
const { protect, admin } = require('../middleware/auth');

// User: Create request with booking
router.post('/', protect, async (req, res) => {
  const { bookingId, needs } = req.body;
  try {
    const request = await AccessibilityRequest.create({ booking: bookingId, needs });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Approve request
router.put('/:id/approve', protect, admin, async (req, res) => {
  try {
    const request = await AccessibilityRequest.findByIdAndUpdate(req.params.id, { approved: true }, { new: true }).populate('booking');
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;