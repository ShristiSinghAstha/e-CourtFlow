const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  try {
    const admin = await Admin.findOne({ email: 'superadmin@gmail.com' });
    console.log('admin found', !!admin);
    if (admin) {
      const isMatch = await admin.comparePassword('superadmin123');
      console.log('password match', isMatch);
    }
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
  }
})();
