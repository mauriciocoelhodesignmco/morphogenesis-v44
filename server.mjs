import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;
const HOST = '0.0.0.0';

const SECURITY_HEADERS = Object.freeze({
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
});

const EXACT_ALLOWLIST = new Set([
  '/index.html',
  '/film_1080p.mp4',
  '/film_720p.mp4',
]);

const PREFIX_ALLOWLIST = ['/assets/', '/posters/', '/specimens/', '/creatures/'];

const MIME_TYPES = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.mp4', 'video/mp4'],
  ['.webp', 'image/webp'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.v45c', 'application/octet-stream'],
  ['.v45a', 'application/octet-stream'],
]);

function getCacheControl(pathname, ext) {
  if (pathname === '/index.html') return 'no-cache';
  if (pathname.startsWith('/assets/')) return 'public, max-age=31536000, immutable';
  if (ext === '.mp4' || ext === '.webp' || ext === '.png' || ext === '.svg' || ext === '.v45c' || ext === '.v45a') {
    return 'public, max-age=86400';
  }
  if (ext === '.json') return 'public, max-age=3600';
  return 'public, max-age=300';
}

function sendText(res, status, message, method = 'GET') {
  const body = Buffer.from(message, 'utf8');
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
  });
  res.end(method === 'HEAD' ? undefined : body);
}

function resolvePublicPath(rawPathname) {
  if (rawPathname.includes('\0') || rawPathname.includes('\\')) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    return null;
  }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;

  const target = decoded === '/' ? '/index.html' : path.posix.normalize(decoded);
  if (!target.startsWith('/') || target.includes('..')) return null;

  const allowed =
    EXACT_ALLOWLIST.has(target) ||
    PREFIX_ALLOWLIST.some((prefix) => target.startsWith(prefix) && target.length > prefix.length);
  if (!allowed) return null;

  const fullPath = path.resolve(ROOT_DIR, '.' + target);
  if (!fullPath.startsWith(ROOT_DIR + path.sep)) return null;

  return { pathname: target, fullPath };
}

function parseRangeHeader(headerValue, totalSize) {
  if (!headerValue || totalSize <= 0) return null;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(headerValue.trim());
  if (!match) return { invalid: true };

  const [, startStr, endStr] = match;
  if (startStr === '' && endStr === '') return { invalid: true };

  let start;
  let end;
  if (startStr === '') {
    const suffix = Number(endStr);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return { invalid: true };
    start = Math.max(0, totalSize - suffix);
    end = totalSize - 1;
  } else {
    start = Number(startStr);
    end = endStr === '' ? totalSize - 1 : Number(endStr);
    if (
      !Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end) ||
      start < 0 ||
      end < start ||
      start >= totalSize
    ) {
      return { invalid: true };
    }
    end = Math.min(end, totalSize - 1);
  }

  return { invalid: false, start, end };
}

const server = http.createServer(async (req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendText(res, 405, 'Method Not Allowed', method);
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(req.url || '/', 'http://localhost');
  } catch {
    sendText(res, 400, 'Bad Request', method);
    return;
  }

  if (parsedUrl.pathname === '/healthz') {
    sendText(res, 200, 'ok', method);
    return;
  }

  const resolved = resolvePublicPath(parsedUrl.pathname);
  if (!resolved) {
    sendText(res, 404, 'Not Found', method);
    return;
  }

  let stat;
  try {
    stat = await fs.promises.stat(resolved.fullPath);
  } catch {
    sendText(res, 404, 'Not Found', method);
    return;
  }

  if (!stat.isFile()) {
    sendText(res, 404, 'Not Found', method);
    return;
  }

  const ext = path.extname(resolved.fullPath).toLowerCase();
  const contentType = MIME_TYPES.get(ext) || 'application/octet-stream';
  const cacheControl = getCacheControl(resolved.pathname, ext);
  const totalSize = stat.size;
  const baseHeaders = {
    ...SECURITY_HEADERS,
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheControl,
  };

  const rangeHeader = req.headers.range;
  if (rangeHeader) {
    const parsedRange = parseRangeHeader(rangeHeader, totalSize);
    if (!parsedRange || parsedRange.invalid) {
      res.writeHead(416, {
        ...baseHeaders,
        'Content-Range': `bytes */${totalSize}`,
      });
      res.end();
      return;
    }

    const { start, end } = parsedRange;
    const chunkLength = end - start + 1;
    res.writeHead(206, {
      ...baseHeaders,
      'Content-Range': `bytes ${start}-${end}/${totalSize}`,
      'Content-Length': chunkLength,
    });

    if (method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(resolved.fullPath, { start, end });
    req.on('close', () => stream.destroy());
    stream.on('error', () => {
      if (!res.headersSent) sendText(res, 500, 'Internal Server Error', method);
      else res.destroy();
    });
    stream.pipe(res);
    return;
  }

  res.writeHead(200, {
    ...baseHeaders,
    'Content-Length': totalSize,
  });

  if (method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(resolved.fullPath);
  req.on('close', () => stream.destroy());
  stream.on('error', () => {
    if (!res.headersSent) sendText(res, 500, 'Internal Server Error', method);
    else res.destroy();
  });
  stream.pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`Morphogenesis V44 server listening on http://${HOST}:${PORT}`);
});
