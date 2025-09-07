import http from 'http';
import dotenv from 'dotenv';
import { handleAuthRoutes, handleTodoRoutes } from './routes/authRoutes.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Allowed origins (local + deployed frontend)
const allowedOrigins = [
  'http://localhost:3000',
  'https://todo-list-frontend-guhm.vercel.app' // replace with your Vercel frontend URL
];

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;

  // Add dynamic CORS headers
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  res.setHeader('Content-Type', 'application/json');

  // Auth routes
  if (req.url.startsWith('/register') || req.url.startsWith('/login') || req.url.startsWith('/logout')) {
    return handleAuthRoutes(req, res);
  }

  // Todos routes
  if (req.url.startsWith('/todos')) {
    return handleTodoRoutes(req, res);
  }

  // 404 for unknown routes
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
