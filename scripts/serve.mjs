// Serves the built site from out/ the way a static host does. Usage: npm run preview [port]
import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {extname, join, normalize, sep} from 'node:path';
import {gzipSync} from 'node:zlib';

const root = join(import.meta.dirname, '..', 'out');
const port = Number(process.argv[2] ?? 4321);
const read = async (file) => (await readFile(join(root, file), 'utf8')).split(/\r?\n/);
const redirects = (await read('_redirects')).filter((line) => line.startsWith('/')).map((line) => {
  const [source, destination, status] = line.split(/\s+/);
  return {source, destination, status: Number(status)};
});
// The same security headers as the real host (the first block, for every page), so a blocked request shows up here first.
const headers = await read('_headers');
const siteHeaders = Object.fromEntries(headers.slice(1, headers.indexOf('')).map((line) => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]));
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  const {pathname} = new URL(request.url, 'http://localhost');
  const redirect = redirects.find(({source}) => source === pathname);
  if (redirect) return response.writeHead(redirect.status, {location: redirect.destination}).end();
  const path = decodeURIComponent(pathname);
  let file = normalize(join(root, path));
  if (file !== root && !file.startsWith(root + sep)) return response.writeHead(403).end();
  if (await stat(file).then((s) => s.isDirectory(), () => false)) file = join(file, 'index.html');
  try {
    const body = await readFile(file);
    const type = types[extname(file)] ?? 'application/octet-stream';
    // Compress text, as every real host does, so speed scores are realistic.
    const isZipped = /text|json|xml/.test(type) && /gzip/.test(request.headers['accept-encoding'] ?? '');
    response.writeHead(200, {...siteHeaders, 'content-type': type, ...(isZipped && {'content-encoding': 'gzip'})}).end(isZipped ? gzipSync(body) : body);
  } catch {
    const body = await readFile(join(root, '404.html')).catch(() => 'Not found');
    response.writeHead(404, {...siteHeaders, 'content-type': types['.html']}).end(body);
  }
}).listen(port, '127.0.0.1', () => console.log(`GameVault preview: http://127.0.0.1:${port}`));
