
import http from 'node:http';

const PORT = 3000;

// Create the HTTP server
const server = http.createServer((req, res) => {

  const { method, url } = req;

  // Set response content type
  res.setHeader('Content-Type', 'application/json');

  // Welcome route
  if (method === 'GET' && url === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Welcome to TaskFlow API!',
      status: 'running'
    }));
  }

  // Health route
  else if (method === 'GET' && url === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'ok'
    }));
  }

  // Handle unsupported routes
  else {
    res.writeHead(404);
    res.end(JSON.stringify({
      message: 'Route not found'
    }));
  }

});

// Start listening
server.listen(PORT, () => {
  console.log(`TaskFlow API running at http://localhost:${PORT}`);
});
