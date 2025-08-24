# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

- **Start server**: `npm start` or `node server.js`
- **Development**: `npm run dev` (same as start)

## Architecture

This is a minimal Node.js static file server built with core modules only (no external dependencies).

**Key Components:**
- `server.js`: Main HTTP server using Node.js core `http` module
- `public/`: Static file directory (auto-created if missing)
- `public/index.html`: Default homepage served at `/`

**Server Configuration:**
- Port: `PORT` environment variable (default: 3000)
- Static directory: `PUBLIC_DIR` environment variable (default: `./public`)
- MIME types: Hardcoded mapping in `mimeTypes` object for common file extensions

**Request Handling:**
- Root path (`/`) serves `index.html`
- All other paths map directly to files in the public directory
- Missing files return 404, server errors return 500
- Content-Type headers set based on file extension