const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const QRCode = require('qrcode');  // Add this import for QR generation
const { protect } = require('../middleware/auth');

// Create booking (user only)
router.post('/', protect, async (req, res) => {
  const { eventId } = req.body;
  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.capacity <= 0) return res.status(400).json({ message: 'No spots available' });

    const booking = await Booking.create({ user: req.user._id, event: eventId });
    event.capacity -= 1;
    await event.save();

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dummy payment confirmation
router.post('/:id/confirm-payment', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking || booking.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    booking.status = 'confirmed';
    booking.paymentConfirmed = true;
    await booking.save();

    // Generate QR code with booking ID
    const qrDataURL = await QRCode.toDataURL(booking._id.toString());
    booking.qrCode = qrDataURL;
    await booking.save();

    res.json({ message: 'Payment confirmed! Booking successful. QR generated.', qrCode: qrDataURL });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user bookings
router.get('/my-bookings', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('event');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Validate QR for check-in (admin or public, add admin middleware if needed)
router.get('/:id/validate', async (req, res) => {  // Removed protect for public scan; add if admin-only
  try {
    const booking = await Booking.findById(req.params.id).populate('user event');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel booking (user only)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking || booking.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Already cancelled' });
    }
    booking.status = 'cancelled';
    // Refund capacity
    const event = await Event.findById(booking.event);
    event.capacity += 1;
    await event.save();
    await booking.save();
    res.json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;