const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const handler = require('../api/portfolio.js');
const root = path.resolve(__dirname, '..');
const release = require('../data/release.json');
const routes = ['/', '/projects', '/experience', '/projects/operis', '/projects/pca-erp',
  '/projects/tps-management-solution', '/projects/gmail-kanban-manager', '/projects/crypto-market',
  '/projects/cosmetic-web-store', '/projects/ai-short-video', '/projects/hotel-booking'];

// Only the HTTP transport is replaced: the real adapter reads real exported files.
async function request(url, { method = 'GET', headers = {}, query } = {}) {
  const response = {
    statusCode: 200, headers: {}, body: Buffer.alloc(0),
    setHeader(name, value) { this.headers[name.toLowerCase()] = String(value); },
    end(body) { this.body = Buffer.from(body || ''); },
  };
  await handler({ url, method, headers, ...(query ? { query } : {}) }, response);
  return response;
}

for (const route of routes) {
  test(`direct load and refresh return complete HTML: ${route}`, async () => {
    const response = await request(route);
    assert.equal(response.statusCode, 200);
    assert.match(response.headers['content-type'], /^text\/html/);
    assert.deepEqual(response.body, fs.readFileSync(path.join(root, release.routes[route].html)));
    assert.equal(response.headers['cache-control'], 'no-store');
    assert.equal(response.headers['x-content-type-options'], 'nosniff');
  });
  test(`client navigation receives Flight rather than HTML: ${route}`, async () => {
    const expected = fs.readFileSync(path.join(root, release.routes[route].flight));
    for (const response of [await request(route, { headers: { rsc: '1' } }), await request(route + '?_rsc=')]) {
      assert.equal(response.statusCode, 200);
      assert.equal(response.headers['content-type'], 'text/x-component; charset=utf-8');
      assert.deepEqual(response.body, expected);
      assert.equal(response.headers['cache-control'], 'no-store');
      assert.match(response.headers.vary, /RSC/);
    }
  });
}

test('Vercel rewritten route is recovered with its original RSC query', async () => {
  for (const options of [
    {}, { query: { __route: '/projects/operis', _rsc: 'test' } },
  ]) {
    const response = await request('/api/portfolio?__route=%2Fprojects%2Foperis&_rsc=test', options);
    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.body, fs.readFileSync(path.join(root, 'data/flight/projects/operis/index.txt')));
  }
});

test('HEAD preserves metadata and never sends a body', async () => {
  for (const url of ['/', '/projects/operis', '/documents/Hoang-Le-Nam-CV.pdf', '/unknown']) {
    const get = await request(url);
    const head = await request(url, { method: 'HEAD' });
    assert.equal(head.statusCode, get.statusCode);
    assert.equal(head.headers['content-length'], String(get.body.length));
    assert.equal(head.body.length, 0);
  }
});

test('PDF, shader, icons, styles, fonts and JavaScript remain accessible', async () => {
  for (const file of Object.keys(release.files).filter(file => file.startsWith('public/'))) {
    const response = await request('/' + file.slice('public/'.length));
    assert.equal(response.statusCode, 200, file);
    assert.deepEqual(response.body, fs.readFileSync(path.join(root, file)), file);
    if (file.endsWith('.js')) assert.match(response.headers['content-type'], /^application\/javascript/);
    if (file.endsWith('.css')) assert.match(response.headers['content-type'], /^text\/css/);
    if (file.endsWith('.pdf')) assert.equal(response.headers['content-type'], 'application/pdf');
    if (file.endsWith('.svg')) assert.equal(response.headers['content-type'], 'image/svg+xml');
  }
});

test('Next image URL returns the original local image bytes', async () => {
  const response = await request('/_next/image?url=%2Fimages%2Fprojects%2Fhotel-booking.png&w=1200&q=75');
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers['content-type'], 'image/png');
  assert.deepEqual(response.body, fs.readFileSync(path.join(root, 'public/images/projects/hotel-booking.png')));
});

test('trailing slash works and ordinary query parameters do not switch HTML to Flight', async () => {
  const response = await request('/projects/operis/?from=home');
  assert.equal(response.statusCode, 200);
  assert.match(response.headers['content-type'], /^text\/html/);
});

test('unknown routes and private package files cannot become a homepage fallback', async () => {
  for (const url of ['/missing', '/projects/not-a-project', '/data/release.json', '/lib/respond.cjs',
    '/tools/export.py', '/manifest.json', '/images/nope.svg', '/api/portfolio']) {
    const response = await request(url);
    assert.equal(response.statusCode, 404, url);
  }
});

test('invalid paths, duplicate rewrite parameters and remote image URLs are rejected', async () => {
  for (const url of ['/../package.json', '/%2e%2e/package.json', '/images/%2e%2e/anything',
    '//evil.test/a', 'https://evil.test/a', '/bad%ZZ', '/bad%00', '/bad%5cfile',
    '/_next/image?url=https%3A%2F%2Fevil.test%2Fa.png', '/_next/image?url=%2F%2Fevil.test%2Fa.png',
    '/_next/image?url=%2Fimages%2F..%2Fdata%2Frelease.json', '/_next/image?url=%2Fdocuments%2FHoang-Le-Nam-CV.pdf',
    '/_next/image', '/api/portfolio?__route=/&__route=/projects']) {
    const response = await request(url);
    assert.equal(response.statusCode, 400, url);
    assert.ok(!response.body.toString().includes(root));
  }
  assert.equal((await request('/api/portfolio', { query: { __route: ['/', '/projects'] } })).statusCode, 400);
});

test('POST is rejected and the absent favicon is an empty response', async () => {
  const post = await request('/', { method: 'POST' });
  assert.equal(post.statusCode, 405);
  assert.equal(post.headers.allow, 'GET, HEAD');
  const favicon = await request('/favicon.ico');
  assert.equal(favicon.statusCode, 204);
  assert.equal(favicon.body.length, 0);
});
