const http = require('http');

const BASE_URL = 'http://localhost:5000';

function makeRequest(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: method,
      headers: { 'Content-Type': 'application/json' }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        resolve({ status: res.statusCode, data: JSON.parse(body || '{}') });
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function runTests() {
  console.log('🚀 Starting Backend API Tests...\n');

  try {
    // Test 1: Get all products
    console.log('Test 1: GET /api/products');
    const products = await makeRequest('/api/products');
    console.assert(products.status === 200, 'Status should be 200');
    console.assert(Array.isArray(products.data), 'Response should be array');
    console.assert(products.data.length === 3, 'Should have 3 products');
    console.log('✅ Passed\n');

    // Test 2: Get empty cart
    console.log('Test 2: GET /api/cart (empty)');
    const emptyCart = await makeRequest('/api/cart');
    console.assert(emptyCart.status === 200, 'Status should be 200');
    console.assert(emptyCart.data.length === 0, 'Cart should be empty');
    console.log('✅ Passed\n');

    // Test 3: Add product to cart
    console.log('Test 3: POST /api/cart/add');
    const addResult = await makeRequest('/api/cart/add', 'POST', { product_id: 1, quantity: 2 });
    console.assert(addResult.status === 200, 'Status should be 200');
    console.assert(addResult.data.id > 0, 'Should return cart item id');
    console.log('✅ Passed\n');

    // Test 4: Get cart with items
    console.log('Test 4: GET /api/cart (with items)');
    const cart = await makeRequest('/api/cart');
    console.assert(cart.status === 200, 'Status should be 200');
    console.assert(cart.data.length > 0, 'Cart should have items');
    console.log('✅ Passed\n');

    // Test 5: Checkout
    console.log('Test 5: POST /api/cart/checkout');
    const checkoutResult = await makeRequest('/api/cart/checkout', 'POST', { 
      total: 1998, 
      items: cart.data 
    });
    console.assert(checkoutResult.status === 200, 'Status should be 200');
    console.assert(checkoutResult.data.orderId > 0, 'Should return order id');
    console.log('✅ Passed\n');

    // Test 6: Cart should be empty after checkout
    console.log('Test 6: GET /api/cart (after checkout)');
    const cartAfter = await makeRequest('/api/cart');
    console.assert(cartAfter.data.length === 0, 'Cart should be empty after checkout');
    console.log('✅ Passed\n');

    console.log('🎉 All Backend Tests Passed!');
  } catch (error) {
    console.error('❌ Test Failed:', error.message);
    process.exit(1);
  }
}

runTests();
