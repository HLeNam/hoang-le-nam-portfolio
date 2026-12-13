const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
function validateRelease(root = path.resolve(__dirname, '..')) {
  const release = JSON.parse(fs.readFileSync(path.join(root, 'data/release.json'), 'utf8'));
  if (release.version !== 1 || !Object.keys(release.routes).length) throw new Error('Invalid release manifest');
  const allowed = new Set(Object.keys(release.files));
  let bytes = 0;
  for (const [file, expected] of Object.entries(release.files)) {
    if (!/^(public\/|data\/(pages|flight)\/)/.test(file) || file.split('/').includes('..')) {
      throw new Error('Invalid manifest path');
    }
    const full = path.join(root, file);
    if (fs.lstatSync(full).isSymbolicLink()) throw new Error(`Symlink in release: ${file}`);
    const data = fs.readFileSync(full);
    if (data.length !== expected.bytes || createHash('sha256').update(data).digest('hex') !== expected.sha256) {
      throw new Error(`Integrity checksum failed: ${file}`);
    }
    // Files served by the Node function must fit Vercel's 4.5 MB response limit.
    if (data.length >= 4_500_000) throw new Error(`File exceeds function response limit: ${file}`);
    bytes += data.length;
  }
  function walk(dir) {
    for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const name = `${dir}/${entry.name}`;
      if (entry.isSymbolicLink()) throw new Error(`Symlink in release: ${name}`);
      if (entry.isDirectory()) walk(name);
      else if (name !== 'data/release.json' && !allowed.has(name)) throw new Error(`Unexpected unlisted file: ${name}`);
    }
  }
  walk('data');
  walk('public');
  for (const [route, files] of Object.entries(release.routes)) {
    if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(route)) throw new Error('Invalid page route');
    for (const type of ['html', 'flight']) {
      const file = files[type];
      if (!allowed.has(file) || !file.startsWith(type === 'html' ? 'data/pages/' : 'data/flight/')) {
        throw new Error(`Missing ${type} for ${route}`);
      }
      const content = fs.readFileSync(path.join(root, file), 'utf8');
      const references = new Set(content.match(/\/(?:_next\/static|styles|images|documents|assets)\/[A-Za-z0-9_./%?=&;-]+/g) || []);
      for (const chunk of content.match(/static\/chunks\/[A-Za-z0-9_./-]+\.js/g) || []) references.add('/_next/' + chunk);
      for (const resource of references) {
        const publicFile = 'public' + decodeURIComponent(resource.split('?')[0]);
        if (!allowed.has(publicFile)) throw new Error(`Missing referenced asset ${resource} in ${route}`);
      }
    }
    if (fs.existsSync(path.join(root, 'public', route.slice(1), 'index.html'))) {
      throw new Error(`Static HTML would shadow Flight routing: ${route}`);
    }
  }
  return { routes: Object.keys(release.routes).length, files: allowed.size, bytes };
}

module.exports = { validateRelease };
if (require.main === module) {
  try {
    const result = validateRelease();
    console.log(`Release verified: ${result.routes} routes, ${result.files} files, ${result.bytes.toLocaleString('en-US')} bytes`);
  } catch (error) {
    console.error(`Build failed: ${error.message}`);
    process.exitCode = 1;
  }
}
