const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const rooms = new Map();
const send = (res, status, value, type = 'application/json; charset=utf-8') => {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(type.startsWith('application/json') ? JSON.stringify(value) : value);
};
const makeCode = () => Math.random().toString(36).slice(2, 8).toUpperCase();
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'POST' && url.pathname === '/api/rooms') {
    let code; do { code = makeCode(); } while (rooms.has(code));
    const room = { code, host: '', phase: 'lobby', members: [], created: Date.now(), retained: {}, ready: {}, auction: null };
    rooms.set(code, { room, revision: 1 });
    return send(res, 201, { ok: true, code, room, revision: 1 });
  }
  const match = url.pathname.match(/^\/api\/rooms\/([A-Za-z0-9]{6})$/);
  if (match) {
    const code = match[1].toUpperCase();
    let entry = rooms.get(code);
    if (req.method === 'GET') {
      if (!entry) return send(res, 404, { ok: false, error: 'Room not found. Check the code and ask the host to keep their room open.' });
      return send(res, 200, { ok: true, code, room: entry.room, revision: entry.revision });
    }
    if (req.method === 'PUT') {
      if (!entry) return send(res, 404, { ok: false, error: 'Room no longer exists.' });
      let body = '';
      req.on('data', chunk => { body += chunk; if (body.length > 1000000) req.destroy(); });
      req.on('end', () => {
        try {
          const room = JSON.parse(body);
          if (room.code !== code || !Array.isArray(room.members)) return send(res, 400, { ok: false, error: 'Invalid room update.' });
          entry.room = room; entry.revision++;
          return send(res, 200, { ok: true, revision: entry.revision });
        } catch { return send(res, 400, { ok: false, error: 'Invalid room data.' }); }
      });
      return;
    }
  }
  if (req.method !== 'GET') return send(res, 405, 'Method not allowed', 'text/plain; charset=utf-8');
  const requested = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
  const file = path.resolve(root, requested);
  if (!file.startsWith(path.resolve(root) + path.sep)) return send(res, 403, 'Forbidden', 'text/plain; charset=utf-8');
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
    const ext = path.extname(file);
    const type = ext === '.html' ? 'text/html; charset=utf-8' : ext === '.js' ? 'text/javascript; charset=utf-8' : ext === '.css' ? 'text/css; charset=utf-8' : 'application/octet-stream';
    return send(res, 200, data, type);
  });
});
const port = Number(process.env.PORT || 3000);
server.listen(port, '0.0.0.0', () => console.log('Gully Auction listening on ' + port));
