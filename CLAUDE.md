# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

- **Start server**: `npm start` or `node server.js`
- **Development**: `npm run dev` (same as start)
- **Install dependencies**: `npm install`

## Architecture

Node.js HTTP server with static file serving and MongoDB integration for data persistence.

**Key Components:**
- `server.js`: Main HTTP server using Node.js core `http` module with MongoDB integration
- `public/`: Static file directory (auto-created if missing)
- `public/index.html`: Default homepage served at `/`
- `public/mongodb_test/`: MongoDB test interface with form and data display

**Dependencies:**
- `mongodb`: Official MongoDB driver for Node.js

**Server Configuration:**
- Port: `PORT` environment variable (default: 3000)
- Static directory: `PUBLIC_DIR` environment variable (default: `./public`)
- MongoDB URI: `MONGODB_URI` environment variable (default: mongodb://localhost:27017)
- Database name: `DB_NAME` environment variable (default: test_db)

**Request Handling:**
- Static files: Serves files from `public/` directory with proper MIME types
- Directory requests: Automatically serves `index.html` from requested directory
- API endpoints: `/api/data` for MongoDB operations (GET/POST)
- MongoDB gracefully degrades if connection fails

**API Endpoints:**
- `POST /api/data`: Save data to MongoDB (requires title and content)
- `GET /api/data`: Retrieve latest 10 records from MongoDB

**MongoDB Integration:**
- Collection: `test_data` in specified database
- Auto-connects on server startup
- Graceful error handling if MongoDB unavailable
- Data schema: `{ title, content, createdAt }`