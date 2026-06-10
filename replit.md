# Virtual Wellness — Digital Art Portfolio

## Overview
A full-stack digital art portfolio website with:
- **Public landing page**: showcases project sections with image grids, hover effects, and glassmorphism cards
- **Artist admin panel**: password-protected interface for managing projects, images, and global settings

## Tech Stack
- **Backend**: Node.js + Express (server.js)
- **Frontend**: Vanilla HTML, CSS, JavaScript (no frameworks)
- **Storage**: Local filesystem for images + `data.json` for content
- **Auth**: Session-based (`express-session`) with env var credentials
- **File uploads**: `multer`

## Running
```
npm install
npm start
```
Server starts on port 5000 (0.0.0.0).

## Routes
- `/` — Public portfolio landing page
- `/login.html` — Admin login
- `/admin.html` — Artist panel (requires login)
- `/api/...` — REST API endpoints

## Default Credentials
- Username: `admin` (override with `ADMIN_USER` env var)
- Password: `portfolio2024` (override with `ADMIN_PASS` env var)

## User Preferences
- Keep the frontend vanilla (no frameworks)
- Port 5000 for the server
