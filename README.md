# Simple HTML Server

A lightweight Node.js HTTP server for serving static files with MongoDB integration for data persistence testing.

## Features

- 🌐 **Static File Serving**: Serves HTML, CSS, JavaScript, images, and other static files
- 📁 **Directory Index**: Automatically serves `index.html` from directories
- 🗄️ **MongoDB Integration**: REST API for data storage and retrieval
- ⚙️ **Environment Configuration**: Configurable via environment variables
- 🔄 **Graceful Degradation**: Works without MongoDB for static file serving only

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   # or
   node server.js
   ```

3. **Access the Server**
   - Homepage: `http://localhost:3000`
   - MongoDB Test: `http://localhost:3000/mongodb_test/`

## MongoDB Setup

The server works without MongoDB for static file serving, but to use the database features:

1. **Install MongoDB** (if not already installed)
2. **Start MongoDB** on the default port (27017)
3. **Restart the server** - it will automatically connect to MongoDB

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 3000 | Server port |
| `PUBLIC_DIR` | `./public` | Static files directory |
| `MONGODB_URI` | `mongodb://localhost:27017` | MongoDB connection string |
| `DB_NAME` | `test_db` | MongoDB database name |

## API Endpoints

### Save Data
```http
POST /api/data
Content-Type: application/json

{
  "title": "Test Title",
  "content": "Test Content"
}
```

### Get Data
```http
GET /api/data
```
Returns the latest 10 records in JSON format.

## Project Structure

```
simple_html_server/
├── server.js              # Main server file
├── package.json            # Dependencies and scripts
├── public/                 # Static files directory
│   ├── index.html         # Homepage
│   └── mongodb_test/      # MongoDB test interface
│       └── index.html     # Test form and data display
├── CLAUDE.md              # Development guidance
└── README.md              # This file
```

## Development

The server automatically handles:
- ✅ MIME type detection for common file types
- ✅ Directory indexing (serves `index.html`)
- ✅ Error handling (404, 500)
- ✅ MongoDB connection management
- ✅ Request body parsing for API endpoints
- ✅ CORS handling for API requests

## MongoDB Test Interface

Visit `/mongodb_test/` to access a web interface for:
- 📝 **Data Entry**: Form to input title and content
- 💾 **Data Storage**: Save data to MongoDB with timestamp
- 📊 **Data Display**: View latest 10 records
- 🔄 **Real-time Updates**: Automatic refresh after saving

## License

MIT License