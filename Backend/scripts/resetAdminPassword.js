// resetAdminPassword.js
// Usage: node scripts/resetAdminPassword.js <email> <newPlainPassword>
// Example: node scripts/resetAdminPassword.js superadmin@gmail.com superadmin123

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

const [,, email, newPassword] = process.argv;
if (!email || !newPassword) {
  console.error('❌ Missing arguments. Provide email and new password.');
  process.exit(1);
}

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🔗 Connected to MongoDB');
    const admin = await Admin.findOne({ email });
    if (!admin) {
      console.error(`❌ No admin found with email ${email}`);
      process.exit(1);
    }
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(newPassword, salt);
    // Update password directly without triggering pre‑save hook
    await Admin.updateOne({ _id: admin._id }, { $set: { password: hashed } });
    console.log(`✅ Password for ${email} has been updated and hashed.`);
    process.exit(0);
  } catch (err) {
    console.error('🚨 Error updating password:', err);
    process.exit(1);
  }
})();
