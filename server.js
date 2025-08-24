const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const { MongoClient } = require('mongodb');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = process.env.PUBLIC_DIR || './public';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'test_db';

const mimeTypes = {
  '.html': 'text/html',
  '.htm': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain'
};

let mongoClient;
let db;

async function connectToMongoDB() {
  try {
    mongoClient = new MongoClient(MONGODB_URI);
    await mongoClient.connect();
    db = mongoClient.db(DB_NAME);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    console.log('MongoDB機能は利用できません。サーバーは静的ファイル配信のみ動作します。');
  }
}

function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(error);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  if (pathname.startsWith('/api/')) {
    res.setHeader('Content-Type', 'application/json');
    
    if (pathname === '/api/data' && req.method === 'POST') {
      try {
        const data = await parseRequestBody(req);
        
        if (!data.title || !data.content) {
          res.writeHead(400);
          res.end(JSON.stringify({ error: 'Title and content are required' }));
          return;
        }
        
        if (!db) {
          res.writeHead(500);
          res.end(JSON.stringify({ error: 'Database not connected' }));
          return;
        }
        
        const collection = db.collection('test_data');
        const result = await collection.insertOne({
          title: data.title,
          content: data.content,
          createdAt: new Date()
        });
        
        res.writeHead(200);
        res.end(JSON.stringify({ 
          success: true, 
          id: result.insertedId,
          message: 'Data saved successfully' 
        }));
        
      } catch (error) {
        console.error('Error saving data:', error);
        res.writeHead(500);
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
    } else if (pathname === '/api/data' && req.method === 'GET') {
      try {
        if (!db) {
          res.writeHead(500);
          res.end(JSON.stringify({ error: 'Database not connected' }));
          return;
        }
        
        const collection = db.collection('test_data');
        const data = await collection.find().sort({ createdAt: -1 }).limit(10).toArray();
        
        res.writeHead(200);
        res.end(JSON.stringify(data));
        
      } catch (error) {
        console.error('Error fetching data:', error);
        res.writeHead(500);
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'API endpoint not found' }));
    }
  } else {
    let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url);
    
    // Handle directory requests by checking for index.html
    fs.stat(filePath, (err, stats) => {
      if (err) {
        if (err.code === 'ENOENT') {
          res.writeHead(404);
          res.end('File not found');
        } else {
          res.writeHead(500);
          res.end(`Server error: ${err.code}`);
        }
        return;
      }
      
      if (stats.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      
      const extname = path.extname(filePath).toLowerCase();
      const contentType = mimeTypes[extname] || 'application/octet-stream';

      fs.readFile(filePath, (err, content) => {
        if (err) {
          if (err.code === 'ENOENT') {
            res.writeHead(404);
            res.end('File not found');
          } else {
            res.writeHead(500);
            res.end(`Server error: ${err.code}`);
          }
        } else {
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content);
        }
      });
    });
  }
});

if (!fs.existsSync(PUBLIC_DIR)) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  console.log(`Created directory: ${PUBLIC_DIR}`);
}

async function startServer() {
  await connectToMongoDB();
  
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Serving files from: ${path.resolve(PUBLIC_DIR)}`);
    console.log(`MongoDB Test Page: http://localhost:${PORT}/mongodb_test/`);
  });
}

process.on('SIGINT', async () => {
  console.log('\nShutting down server...');
  if (mongoClient) {
    await mongoClient.close();
    console.log('MongoDB connection closed');
  }
  process.exit(0);
});

startServer().catch(console.error);