const axios = require('axios');

(async () => {
  try {
    const loginRes = await axios.post('http://127.0.0.1:5001/api/auth/login', {
      email: 'superadmin@gmail.com',
      password: 'superadmin123'
    });

    const token = loginRes.data.token;
    const res = await axios.post('http://127.0.0.1:5001/api/admin/cases', {
      caseNumber: 'TEST-001',
      title: 'Sample Case',
      caseType: 'Civil',
      filingDate: '2026-08-04',
      status: 'Pending',
      plaintiffName: 'John',
      defendantName: 'Doe',
      parties: { petitioner: 'John', respondent: 'Doe' },
      description: 'Test'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('STATUS', res.status);
    console.log(res.data);
  } catch (err) {
    console.log('STATUS', err.response?.status);
    console.log(err.response?.data);
  }
})();
