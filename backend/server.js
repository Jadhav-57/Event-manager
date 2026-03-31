const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });  // Simple file storage

// In events routes, use upload.single('image') for POST/PUT

// Load env vars
dotenv.config();

// Connect DB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/users', require('./routes/users'));
app.use('/api/volunteers', require('./routes/volunteers'));
app.use('/api/emergencies', require('./routes/emergencies'));
app.use('/api/accessibility-requests', require('./routes/accessibilityRequests'));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

