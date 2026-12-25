
import http from 'node:http';

const PORT = 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  res.setHeader('Content-Type', 'application/json');

  if (method === 'GET' && url === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Welcome to TaskFlow API!',
      status: 'running'
    }));
  } else if (method === 'GET' && url === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'ok'
    }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({
      message: 'Route not found'
    }));
  }
});

server.listen(PORT, () => {
  console.log(`TaskFlow API running at http://localhost:${PORT}`);
});

