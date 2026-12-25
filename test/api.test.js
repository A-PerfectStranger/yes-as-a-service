const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp, reasons } = require('../index');

async function startServer(app) {
  return new Promise((resolve) => {
    const server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

async function stopServer(server) {
  return new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
}

describe('reasons.json dataset', () => {
  it('contains a healthy collection of non-empty unique acceptance reasons', () => {
    assert.ok(Array.isArray(reasons), 'reasons must be an array');
    assert.ok(reasons.length >= 200, `expected at least 200 reasons, got ${reasons.length}`);

    const seen = new Set();
    for (const reason of reasons) {
      assert.equal(typeof reason, 'string');
      assert.ok(reason.trim().length > 0, 'reason must not be empty');
      assert.equal(reason, reason.trim(), 'reason must not have leading/trailing whitespace');
      assert.ok(!seen.has(reason), `duplicate reason found: "${reason}"`);
      seen.add(reason);
    }
  });
});

describe('Yes-as-a-Service API', () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createApp();
    ({ server, baseUrl } = await startServer(app));
  });

  after(async () => {
    await stopServer(server);
  });

  it('GET /yes returns 200 with a valid JSON reason from reasons.json', async () => {
    const res = await fetch(`${baseUrl}/yes`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /application\/json/);
    assert.equal(res.headers.get('access-control-allow-origin'), '*');

    const body = await res.json();
    assert.equal(typeof body.reason, 'string');
    assert.ok(reasons.includes(body.reason), 'returned reason should exist in reasons.json');
  });

  it('GET /yes returns varied reasons across repeated requests', async () => {
    const returned = new Set();
    for (let i = 0; i < 15; i++) {
      const res = await fetch(`${baseUrl}/yes`);
      assert.equal(res.status, 200);
      const body = await res.json();
      returned.add(body.reason);
    }
    assert.ok(returned.size > 1, 'expected multiple distinct reasons across 15 requests');
  });

  it('GET /health returns 200 with service status and reason count', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), '*');

    const body = await res.json();
    assert.deepEqual(body, {
      status: 'ok',
      service: 'yes-as-a-service',
      reasons: reasons.length
    });
  });

  it('returns 404 for unknown routes', async () => {
    const res = await fetch(`${baseUrl}/no`);
    assert.equal(res.status, 404);
  });
});

describe('Rate limiting', () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createApp({ rateLimitMax: 3, rateLimitWindowMs: 60 * 1000 });
    ({ server, baseUrl } = await startServer(app));
  });

  after(async () => {
    await stopServer(server);
  });

  it('blocks requests exceeding the per-IP limit with 429 and JSON error', async () => {
    const headers = { 'cf-connecting-ip': '203.0.113.10' };

    for (let i = 0; i < 3; i++) {
      const res = await fetch(`${baseUrl}/yes`, { headers });
      assert.equal(res.status, 200);
    }

    const blocked = await fetch(`${baseUrl}/yes`, { headers });
    assert.equal(blocked.status, 429);
    const body = await blocked.json();
    assert.equal(typeof body.error, 'string');
    assert.match(body.error, /Too many requests/i);

    // Different IP should still be allowed
    const otherIp = await fetch(`${baseUrl}/yes`, {
      headers: { 'cf-connecting-ip': '203.0.113.11' }
    });
    assert.equal(otherIp.status, 200);

    // /health remains exempt even for the rate-limited IP
    const health = await fetch(`${baseUrl}/health`, { headers });
    assert.equal(health.status, 200);
  });
});
