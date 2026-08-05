// inspectAdmin.js
// Usage: node scripts/inspectAdmin.js <email>
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const [,, email] = process.argv;
if (!email) {
  console.error('Provide email argument');
  process.exit(1);
}

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const admin = await Admin.findOne({ email });
    if (!admin) {
      console.log('Admin not found');
    } else {
      console.log('Admin document:');
      console.log(JSON.stringify(admin, null, 2));
    }
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
})();
