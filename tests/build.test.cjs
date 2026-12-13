const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { validateRelease } = require('../scripts/check.cjs');

// Catches a stale release manifest, a missing asset, or an accidental public addition.
test('build validates a standalone release and refuses corrupted or extra public files', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-build-'));
  try {
    for (const name of ['scripts', 'data', 'public']) {
      fs.cpSync(path.join(__dirname, '..', name), path.join(tmp, name), { recursive: true });
    }
    assert.equal(validateRelease(tmp).routes, 11);
    const icon = path.join(tmp, 'public/images/skills/zod.svg');
    const original = fs.readFileSync(icon);
    fs.writeFileSync(icon, 'corrupted asset');
    assert.throws(() => validateRelease(tmp), /checksum|integrity/i);
    fs.writeFileSync(icon, original);
    fs.writeFileSync(path.join(tmp, 'public/private-capture.json'), '{"private":true}');
    assert.throws(() => validateRelease(tmp), /unexpected|unlisted/i);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
