const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

// Register admin
const registerAdmin = async (req, res) => {
  const { name, email, password, role } = req.body;
  // Normalize email to lowercase for consistent lookup
  const normalizedEmail = email.trim().toLowerCase();
  try {
    
    const adminExists = await Admin.findOne({ email });
    if (adminExists)
      return res.status(400).json({ message: 'Admin already exists' });

    const admin = await Admin.create({ name, email: normalizedEmail, password, role });
    res.status(201).json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      token: generateToken(admin._id),
    });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ message: 'Server error while registering admin' });
  }
};

// Login admin - Only superadmin and clerk roles can login
const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = email.trim().toLowerCase();
  if (!email || !password)
    return res.status(400).json({ message: 'Email and password are required' });
  


  try {
    const admin = await Admin.findOne({ email: normalizedEmail });
  if (!admin) {
    console.warn(`Login attempt with unknown email: ${normalizedEmail}`);
    return res.status(401).json({ message: 'Invalid credentials' });
  }

    // Verify the user has an admin role
    const validRoles = ['superadmin', 'clerk'];
    if (!validRoles.includes(admin.role)) {
      console.warn(`Login attempt by non-admin user: ${email} with role: ${admin.role}`);
      return res.status(403).json({ message: 'Only admin users can access this portal' });
    }

    const isMatch = await admin.comparePassword(password);
  console.log(`Login attempt for ${normalizedEmail}: password match = ${isMatch}`);
  if (!isMatch) {
    console.warn(`Password mismatch for ${normalizedEmail}`);
    return res.status(401).json({ message: 'Invalid credentials' });
  }

    const token = generateToken(admin._id);
    res.status(200).json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      token,
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

module.exports = { registerAdmin, loginAdmin };
