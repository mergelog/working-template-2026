const http = require('node:http');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const html = readFileSync(path.join(__dirname, 'index.html'));
const server = http.createServer((_request, response) => {
  response.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  response.end(html);
});

server.on('error', (error) => {
  console.error('サーバーを起動できませんでした:', error.message);
  process.exit(1);
});

server.listen(8080, '127.0.0.1', () => {
  console.log('http://localhost:8080 → http://192.168.0.4:4200/');
});
