// updateAdmin.js
// Usage: node scripts/updateAdmin.js <email> <newName>
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const [,, email, newName] = process.argv;
if (!email || !newName) {
  console.error('Provide email and new name');
  process.exit(1);
}

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const result = await Admin.updateOne({ email }, { $set: { name: newName } });
    if (result.matchedCount === 0) {
      console.error('No admin found to update');
    } else {
      console.log(`✅ Updated name for ${email} to "${newName}"`);
    }
    process.exit(0);
  } catch (err) {
    console.error('Error updating admin:', err);
    process.exit(1);
  }
})();
