const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);

  if (parsed.pathname === '/redirect') {
    const dest = parsed.query.dest;

    if (!dest) {
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      return res.end('Missing "dest" query parameter');
    }

    try {
      const redirectUrl = new URL(dest);
      res.writeHead(302, { Location: redirectUrl.toString() });
      res.end();
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      res.end('Invalid URL');
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(3000, () => {
  console.log('Local redirect server running at http://localhost:3000');
});
