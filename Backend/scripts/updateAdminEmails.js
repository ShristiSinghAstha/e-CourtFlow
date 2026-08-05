require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🔗 Connected to MongoDB');

    const salt = await bcrypt.genSalt(10);
    const superPassword = await bcrypt.hash('superadmin123', salt);
    const clerkPassword = await bcrypt.hash('clerk123', salt);

    await Admin.findOneAndUpdate(
      { email: 'superadmin@gmail.com' },
      { name: 'Super Admin', email: 'superadmin@gmail.com', password: superPassword, role: 'superadmin' },
      { upsert: true, new: true }
    );

    await Admin.findOneAndUpdate(
      { email: 'clerk@gmail.com' },
      { name: 'Clerk Admin', email: 'clerk@gmail.com', password: clerkPassword, role: 'clerk' },
      { upsert: true, new: true }
    );

    console.log('✅ Admin emails updated to @gmail.com!');
    process.exit(0);
  } catch (err) {
    console.error('Error updating admins:', err);
    process.exit(1);
  }
})();
