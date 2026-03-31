// ... existing register/login ...

// Update register to handle phone
router.post('/register', async (req, res) => {
  const { name, email, phone, password, role } = req.body;  // Add phone
  try {
    const userExists = await User.findOne({ $or: [{ email }, { phone }] });
    if (userExists) return res.status(400).json({ message: 'User exists' });

    const user = await User.create({ name, email, phone, password, role });
    // ... rest unchanged ...
  } catch (err) { /* unchanged */ }
});

// Update login to handle email or phone
router.post('/login', async (req, res) => {
  const { identifier, password } = req.body;  // identifier = email or phone
  try {
    const user = await User.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
    if (user && (await user.matchPassword(password))) {
      // ... rest unchanged ...
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (err) { /* unchanged */ }
});