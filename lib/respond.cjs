const fs = require('node:fs/promises');
const path = require('node:path');
const release = require('../data/release.json');
// Vercel preserves the project root as cwd when tracing function files.
const root = process.cwd();

const types = {
  '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.avif': 'image/avif', '.pdf': 'application/pdf',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.vert': 'text/plain; charset=utf-8', '.frag': 'text/plain; charset=utf-8',
};

function localPath(value) {
  if (typeof value !== 'string') throw new URIError('Invalid path');
  const decoded = decodeURIComponent(value);
  if (!decoded.startsWith('/') || decoded.startsWith('//') || /[\x00-\x1f\x7f\\?#]/.test(decoded) ||
      decoded.split('/').some(part => part === '.' || part === '..')) {
    throw new URIError('Invalid path');
  }
  return decoded;
}

function resolveRequest(request) {
  const target = request.url || '/';
  const separator = target.indexOf('?');
  const pathname = separator < 0 ? target : target.slice(0, separator);
  let route = localPath(pathname);
  const query = new URLSearchParams(separator < 0 ? '' : target.slice(separator + 1));
  if (query.getAll('__route').length > 1) throw new URIError('Duplicate route');
  // Vercel exposes rewrite parameters on req.query; local preview uses the URL.
  if (request.query && Object.hasOwn(request.query, '__route')) {
    route = localPath(request.query.__route);
  } else if (query.has('__route')) {
    route = localPath(query.get('__route'));
  }
  if (route === '/_next/image') {
    const image = localPath(query.get('url') ?? request.query?.url);
    if (!image.startsWith('/images/') || !/\.(png|jpe?g|webp|gif|svg|avif|ico)$/i.test(image)) {
      throw new URIError('Invalid image path');
    }
    return { file: 'public' + image };
  }
  const canonical = route === '/' ? '/' : route.replace(/\/+$/, '');
  const page = release.routes[canonical];
  if (page && Object.hasOwn(release.routes, canonical)) {
    const flight = request.headers?.rsc === '1' || query.has('_rsc') ||
      Boolean(request.query && Object.hasOwn(request.query, '_rsc'));
    return { file: flight ? page.flight : page.html,
      mime: flight ? 'text/x-component; charset=utf-8' : types['.html'], page: true };
  }
  return { file: 'public' + route, favicon: route === '/favicon.ico' };
}

module.exports = async function respond(request, response) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Cache-Control', 'no-store');
  function send(status, body, mime = 'text/plain; charset=utf-8') {
    const buffer = Buffer.isBuffer(body) ? body : Buffer.from(body);
    response.statusCode = status;
    response.setHeader('Content-Type', mime);
    response.setHeader('Content-Length', buffer.length);
    response.end(request.method === 'HEAD' ? undefined : buffer);
  }
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.setHeader('Allow', 'GET, HEAD');
    return send(405, 'Method not allowed');
  }
  let resource;
  try {
    resource = resolveRequest(request);
  } catch (error) {
    if (error instanceof URIError) return send(400, 'Invalid local resource path');
    return send(500, 'Unable to resolve resource');
  }
  if (resource.page) {
    response.setHeader('Vary', 'RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch');
  }
  // Only exported manifest entries can be read; package files are never public.
  if (!Object.hasOwn(release.files, resource.file)) {
    if (resource.favicon) {
      response.statusCode = 204;
      return response.end();
    }
    return send(404, 'Page or resource not found');
  }
  try {
    const body = await fs.readFile(path.join(root, resource.file));
    return send(200, body, resource.mime || types[path.extname(resource.file)] || 'application/octet-stream');
  } catch {
    return send(500, 'Published resource unavailable');
  }
};
