const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const multer = require('multer');  // Add this import for file upload
const upload = multer({ dest: 'uploads/' });  // Add this config
const { protect, admin } = require('../middleware/auth');

// Get all events (public for users)
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Create event (updated for accessibility and image upload)
router.post('/', protect, admin, upload.single('image'), async (req, res) => {
  const { title, description, date, location, capacity, price, accessibility } = req.body;
  try {
    const image = req.file ? req.file.path : 'default-event.jpg';
    const event = await Event.create({ 
      title, 
      description, 
      date, 
      location, 
      capacity, 
      price, 
      image, 
      accessibility: JSON.parse(accessibility || '{}')  // Parse accessibility object
    });
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Update event (updated for accessibility and image upload)
router.put('/:id', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { title, description, date, location, capacity, price, accessibility } = req.body;
    const updateData = { 
      title, 
      description, 
      date, 
      location, 
      capacity, 
      price,
      accessibility: JSON.parse(accessibility || '{}')
    };
    if (req.file) {
      updateData.image = req.file.path;
    }
    const event = await Event.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Delete event
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;