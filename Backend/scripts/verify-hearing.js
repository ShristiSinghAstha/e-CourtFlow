const mongoose = require('mongoose');
const Hearing = require('../models/Hearing');

(async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/e-CourtFlow');
    const payload = {
      caseId: new mongoose.Types.ObjectId(),
      judgeId: new mongoose.Types.ObjectId(),
      hearingDate: new Date(),
      date: new Date(),
      hearingTime: '10:00',
      courtroom: 'Room 101',
      status: 'Scheduled',
      purpose: 'Test hearing'
    };
    const hearing = new Hearing(payload);
    await hearing.validate();
    console.log('Validation passed');
  } catch (err) {
    console.error(err.message);
  } finally {
    mongoose.disconnect();
  }
})();
