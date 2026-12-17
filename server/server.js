// Máy chủ Node.js, không cần thư viện ngoài. Chạy: node server.js
const http = require('http'), fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, 'data.json');
let notes = [];
try { notes = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) {}
const save = () => fs.writeFileSync(FILE, JSON.stringify(notes));
const text = (v, n) => String(v || '').slice(0, n);

http.createServer((req, res) => {
  const send = (code, body, type = 'application/json') => {
    res.writeHead(code, {
      'Content-Type': type + '; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,DELETE',
      'Cache-Control': 'no-store'
    });
    res.end(body);
  };
  const url = req.url.split('?')[0];
  if (req.method === 'OPTIONS') return send(204);
  if (url === '/api/notes' && req.method === 'GET') return send(200, JSON.stringify(notes));
  if (url === '/api/notes' && req.method === 'POST') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 10000) req.destroy(); });
    req.on('end', () => {
      try {
        const d = JSON.parse(body);
        const star = Math.round(Number(d.star));
        if (!text(d.area, 100).trim() || !(star >= 1 && star <= 5)) return send(400, '{}');
        notes.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          area: text(d.area, 100), net: text(d.net, 20), star, spd: text(d.spd, 10),
          memo: text(d.memo, 500), date: text(d.date, 20) });
        notes = notes.slice(0, 500);
        save(); send(201, '{}');
      } catch (e) { send(400, '{}'); }
    });
    return;
  }
  if (url.startsWith('/api/notes/') && req.method === 'DELETE') {
    notes = notes.filter(n => n.id !== url.split('/').pop());
    save(); return send(200, '{}');
  }
  if (url === '/' || url === '/index.html')
    return send(200, fs.readFileSync(path.join(__dirname, 'public/index.html')), 'text/html');
  send(404, '{}');
}).listen(process.env.PORT || 3000, () => console.log('Server đang chạy'));
