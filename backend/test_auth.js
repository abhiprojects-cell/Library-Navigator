const BASE_URL = 'http://localhost:5000/api/auth';

const runTest = async () => {
  try {
    console.log('--- Testing Registration ---');
    const email = `test_${Date.now()}@example.com`;
    const registerRes = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Agent',
        email: email,
        password: 'Password123',
        mobile: '1234567890',
        collegeId: 'CEA-TEST-001'
      })
    });
    
    const regData = await registerRes.json();
    console.log('Register Status:', registerRes.status);
    console.log('Register Result:', regData);

    if (registerRes.status === 200) {
      console.log('--- Testing Verification (with invalid OTP) ---');
      const verifyRes = await fetch(`${BASE_URL}/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          otp: '123456'
        })
      });
      const verData = await verifyRes.json();
      console.log('Verify Status:', verifyRes.status);
      console.log('Verify Result:', verData);
    }

    console.log('--- Test Run Complete ---');
  } catch (err) {
    console.error('Test Script Error:', err.message);
  }
};

runTest();
