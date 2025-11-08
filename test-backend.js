// Simple script to test if backend is working
const BACKEND_URL = 'https://event-advent-hub-backend.vercel.app';

const tests = [
  { name: 'Root Endpoint', url: '/' },
  { name: 'Health Check', url: '/api/health' },
  { name: 'Events List', url: '/api/events' },
];

console.log('🧪 Testing EventAdventHub Backend...\n');

async function testEndpoint(test) {
  try {
    const response = await fetch(BACKEND_URL + test.url);
    const data = await response.json();
    
    if (response.ok && data.success) {
      console.log(`✅ ${test.name}: PASSED`);
      console.log(`   Status: ${response.status}`);
      console.log(`   Response:`, JSON.stringify(data).substring(0, 100) + '...\n');
      return true;
    } else {
      console.log(`❌ ${test.name}: FAILED`);
      console.log(`   Status: ${response.status}`);
      console.log(`   Error:`, data.error || data.message || 'Unknown error\n');
      return false;
    }
  } catch (error) {
    console.log(`❌ ${test.name}: ERROR`);
    console.log(`   ${error.message}\n`);
    return false;
  }
}

async function runTests() {
  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    const result = await testEndpoint(test);
    if (result) passed++;
    else failed++;
  }

  console.log('━'.repeat(50));
  console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed`);
  
  if (failed === 0) {
    console.log('🎉 All tests passed! Backend is working correctly.\n');
  } else {
    console.log('⚠️  Some tests failed. Check the errors above.\n');
    console.log('Common fixes:');
    console.log('1. Add environment variables in Vercel dashboard');
    console.log('2. Redeploy after adding env vars');
    console.log('3. Check MongoDB Atlas network access (allow 0.0.0.0/0)');
    console.log('4. Review Vercel function logs for details\n');
  }
}

runTests();
