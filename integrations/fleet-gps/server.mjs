import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const appRoot = new URL('../../assets/apparel/crew/', import.meta.url);
const appPath = '/fleet-gps/app/';
const fileTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.webmanifest', 'application/manifest+json'],
  ['.png', 'image/png']
]);
const cookieName = 'JSESSIONID';
const sessionPath = '/api/session';
const daily = 24 * 3600_000;
const appFiles = /^\/fleet-gps\/app\/(?:index\.html|fleet(?:-map)?\.js|manifest\.webmanifest|app-(?:192|512)\.png)$/;

export function fleetServer({traccar, publicOrigin, tileTemplate = ''}) {
  const origin = new URL(publicOrigin);
  const upstream = new URL(traccar);
  const localhost = new Set(['localhost', '127.0.0.1', '[::1]']);
  const secure = origin.protocol === 'https:';
  if (origin.href !== origin.origin + '/' || upstream.href !== upstream.origin + '/'
      || (!secure && !(origin.protocol === 'http:' && localhost.has(origin.hostname)))
      || !['http:', 'https:'].includes(upstream.protocol)) {
    throw new Error('Set an HTTPS FLEET_ORIGIN and a root TRACCAR_URL. HTTP app access is limited to loopback.');
  }
  if (tileTemplate && !/^\/map-tiles\/\{z\}\/\{x\}\/\{y\}\.png$/.test(tileTemplate)) {
    throw new Error('Use a same-origin tile template under /map-tiles/.');
  }
  const cookieAttributes = '; Path=/api/; HttpOnly; SameSite=Strict' + (secure ? '; Secure' : '');

  return createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'; style-src 'self' 'unsafe-inline'");
    res.setHeader('Permissions-Policy', 'geolocation=(), camera=(), microphone=()');

    try {
      const url = new URL(req.url, origin);
      if (url.origin !== origin.origin) return send(res, 400);
      if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405);
      if (url.pathname === '/' || url.pathname === appPath.slice(0, -1)) {
        res.setHeader('Location', appPath);
        return send(res, 302);
      }
      if (url.pathname === appPath + 'fleet-config.js') {
        res.setHeader('Content-Type', fileTypes.get('.js'));
        return send(res, 200, req.method === 'HEAD' ? undefined
          : 'export const liveEnabled = true;\nexport const tileTemplate = ' + JSON.stringify(tileTemplate) + ';\n');
      }
      const path = url.pathname === appPath ? appPath + 'index.html' : url.pathname;
      if (!appFiles.test(path) && path !== '/fleet-gps/fleet.css' && path !== '/brand/nosmo-emblem.svg') {
        return send(res, 404);
      }
      const bytes = await readFile(new URL(path.slice(1), appRoot));
      res.setHeader('Content-Type', fileTypes.get(path.slice(path.lastIndexOf('.'))));
      return send(res, 200, req.method === 'HEAD' ? undefined : bytes);
    } catch (error) {
      return send(res, error.status ?? (error.code === 'ENOENT' ? 404 : 502));
    }
  });

  async function handleApi(req, res, url) {
    const path = url.pathname;
    const session = path === sessionPath;
    const login = session && req.method === 'POST';
    const logout = session && req.method === 'DELETE';
    const list = path === '/api/devices' || path === '/api/positions';
    const report = path === '/api/reports/route';
    if (!session && !list && !report) return send(res, 404);
    if (!login && !logout && req.method !== 'GET') return send(res, 405);
    if ((login || logout) && req.headers.origin !== origin.origin) return send(res, 403);
    if (report ? !validRouteQuery(url.searchParams) : url.search) return send(res, 400);

    const requestHeaders = {Accept: 'application/json'};
    const sessionCookie = getCookie(req.headers.cookie);
    if (sessionCookie && !login) requestHeaders.Cookie = sessionCookie;
    if (!login && !sessionCookie) return send(res, 401);
    let body;
    if (login) {
      if (req.headers['content-type']?.split(';')[0] !== 'application/x-www-form-urlencoded') {
        return send(res, 415);
      }
      requestHeaders['Content-Type'] = 'application/x-www-form-urlencoded';
      const form = new URLSearchParams(await readBody(req));
      const email = form.get('email');
      const password = form.get('password');
      if (!email || email.length > 254 || !password || password.length > 512) return send(res, 400);
      body = new URLSearchParams({email, password});
    }
    const response = await fetch(new URL(path + url.search, upstream), {
      method: req.method, headers: requestHeaders, body, redirect: 'manual',
      signal: AbortSignal.timeout(15_000)
    });
    if (logout && (response.ok || [401, 404].includes(response.status))) {
      res.setHeader('Set-Cookie', cookieName + '=; Max-Age=0' + cookieAttributes);
      return send(res, 204);
    }
    if (!response.ok) {
      await response.body?.cancel();
      return send(res, [400, 401, 403, 404, 429].includes(response.status) ? response.status : 502);
    }
    const data = await response.json();
    if (session) {
      if (data.administrator || data.userLimit !== 0 || data.readonly !== true) {
        return send(res, 403);
      }
      if (login) {
        const issued = response.headers.getSetCookie().map(value => getCookie(value)).find(Boolean);
        if (!issued) return send(res, 502);
        res.setHeader('Set-Cookie', issued + cookieAttributes);
      }
      return json(res, {signedIn: true});
    }
    if (!Array.isArray(data)) return send(res, 502);
    if (path === '/api/devices') {
      return json(res, data.map(({id, name, status}) => ({id, name, status})));
    }
    return json(res, data.map(({deviceId, valid, latitude, longitude, fixTime}) => ({
      deviceId, valid, latitude, longitude, fixTime
    })));
  }
}

function getCookie(header = '') {
  return header.split(';').map(part => part.trim())
    .find(part => /^JSESSIONID=[A-Za-z0-9._~-]+$/.test(part));
}

function validRouteQuery(query) {
  const device = query.get('deviceId');
  const from = Date.parse(query.get('from'));
  const to = Date.parse(query.get('to'));
  return [...query].length === 3 && /^\d{1,15}$/.test(device ?? '')
    && Number.isFinite(from) && Number.isFinite(to) && to > from && to - from <= 7 * daily;
}

async function readBody(req) {
  const chunks = [];
  let length = 0;
  for await (const chunk of req.iterator({destroyOnReturn: false})) {
    length += chunk.length;
    if (length > 4096) {
      req.resume();
      throw Object.assign(new Error('Body too large'), {status: 413});
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function send(res, status, body) {
  res.writeHead(status);
  return res.end(body);
}

function json(res, data) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  return send(res, 200, JSON.stringify(data));
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const server = fleetServer({
    publicOrigin: process.env.FLEET_ORIGIN,
    traccar: process.env.TRACCAR_URL,
    tileTemplate: process.env.FLEET_TILE_TEMPLATE
  });
  server.listen(Number(process.env.FLEET_PORT || 8082), '127.0.0.1');
}
