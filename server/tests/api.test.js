import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { getDb, closeDb } from '../db.js';
import { hashPassword } from '../auth.js';
import { calculateEstimate } from '../pricing.js';

// Use an isolated in-memory database for tests
process.env.DATABASE_PATH = ':memory:';
process.env.NODE_ENV = 'test';

const { createApp } = await import('../index.js');

function requestJson(baseUrl, path, { method = 'GET', body, cookie } = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const payload = body ? JSON.stringify(body) : undefined;
    const req = http.request(
      url,
      {
        method,
        headers: {
          ...(payload ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) } : {}),
          ...(cookie ? { Cookie: cookie } : {}),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({
              status: res.statusCode,
              headers: res.headers,
              body: data ? JSON.parse(data) : null,
            });
          } catch {
            resolve({ status: res.statusCode, headers: res.headers, body: data });
          }
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test('Server-side pricing calculation is authoritative', () => {
  const est = calculateEstimate({
    selectedPackage: 'standard',
    pricingType: 'founding',
    customModulesCount: 2,
  });
  assert.equal(est.packagePrice, 19999);
  assert.equal(est.savings, 10000);
  assert.equal(est.modulesCost, 25998);
  assert.equal(est.estimatedTotal, 45997);

  const reg = calculateEstimate({
    selectedPackage: 'premium',
    pricingType: 'regular',
    customModulesCount: 1,
  });
  assert.equal(reg.packagePrice, 59999);
  assert.equal(reg.savings, 0);
  assert.equal(reg.estimatedTotal, 72998);
});

test('Full API workflow: enquiry -> auth block -> admin login -> update -> persist -> logout', async () => {
  const db = getDb();
  const adminEmail = 'test-admin@orinstudio.in';
  const adminPass = 'TestSecurePass#123';
  db.prepare('INSERT INTO admin_users (email, password_hash) VALUES (?, ?)').run(
    adminEmail,
    hashPassword(adminPass)
  );

  const app = createApp();
  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Health check
    const health = await requestJson(baseUrl, '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.body.status, 'ok');

    // 2. Reject invalid enquiry
    const bad = await requestJson(baseUrl, '/api/enquiries', {
      method: 'POST',
      body: { customerName: 'A' },
    });
    assert.equal(bad.status, 400);

    // 3. Submit valid enquiry (server computes price)
    const created = await requestJson(baseUrl, '/api/enquiries', {
      method: 'POST',
      body: {
        customerName: 'Ananya Nair',
        businessName: 'Malabar Bakehouse',
        whatsappNumber: '+91 98765 43210',
        email: 'ananya@example.com',
        interestedService: 'Web Applications',
        selectedPackage: 'standard',
        pricingType: 'founding',
        customModulesCount: 1,
        customModulesNotes: 'Order tracking portal',
        requirements: 'Need an online cake pre-order system with WhatsApp confirmations.',
      },
    });
    assert.equal(created.status, 201);
    assert.equal(created.body.enquiry.estimatedPrice, 19999 + 12999);
    assert.equal(created.body.enquiry.savings, 10000);
    assert.equal(created.body.enquiry.status, 'New');

    // 4. Unauthorised admin access blocked
    const unauth = await requestJson(baseUrl, '/api/admin/enquiries');
    assert.equal(unauth.status, 401);

    // 5. Admin login
    const login = await requestJson(baseUrl, '/api/admin/login', {
      method: 'POST',
      body: { email: adminEmail, password: adminPass },
    });
    assert.equal(login.status, 200);
    const setCookie = login.headers['set-cookie'];
    assert.ok(setCookie && setCookie.length > 0);
    const cookie = setCookie[0].split(';')[0];

    // 6. List enquiries
    const list = await requestJson(baseUrl, '/api/admin/enquiries', { cookie });
    assert.equal(list.status, 200);
    assert.equal(list.body.enquiries.length, 1);
    const enquiryId = list.body.enquiries[0].id;
    assert.equal(list.body.enquiries[0].customer_name, 'Ananya Nair');

    // 7. Update status and notes
    const patched = await requestJson(baseUrl, `/api/admin/enquiries/${enquiryId}`, {
      method: 'PATCH',
      cookie,
      body: { status: 'Contacted', internalNotes: 'Called on WhatsApp, sending proposal.' },
    });
    assert.equal(patched.status, 200);
    assert.equal(patched.body.enquiry.status, 'Contacted');
    assert.equal(patched.body.enquiry.internal_notes, 'Called on WhatsApp, sending proposal.');

    // 8. Logout invalidates session
    const logout = await requestJson(baseUrl, '/api/admin/logout', { method: 'POST', cookie });
    assert.equal(logout.status, 200);

    const afterLogout = await requestJson(baseUrl, '/api/admin/enquiries', { cookie });
    assert.equal(afterLogout.status, 401);
  } finally {
    server.close();
    closeDb();
  }
});
