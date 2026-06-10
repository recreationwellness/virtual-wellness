# Digital Art Portfolio Website — Vibe Coding Prompt

## Project Overview

Build a full-stack static-style web application for a digital artist's portfolio. The site has two parts:
1. **Public landing page** — showcases 7 groups of artworks in beautiful, customizable grids
2. **Artist panel** — a password-protected admin interface for managing content

Deploy target: **Replit** for development → **GitHub** for version control → **Render** for production hosting.

---

## Tech Stack

- **Frontend:** Vanilla HTML, CSS, JavaScript (no frameworks — keep it deployable as a static site on Render)
- **Backend:** Node.js + Express (lightweight server for auth + file uploads + JSON-based data persistence)
- **Storage:** Local filesystem for images + a `data.json` file for all site content (no database needed)
- **Auth:** Simple hardcoded username/password checked server-side, using a session cookie (use `express-session`)
- **File uploads:** `multer` for handling image uploads
- **Fonts:** Google Fonts (Roboto, Figtree, Inter, Playfair Display)

---

## File & Folder Structure

```
/
├── public/
│   ├── index.html         ← landing page
│   ├── admin.html         ← artist panel
│   ├── login.html         ← login page
│   ├── css/
│   │   ├── main.css
│   │   ├── grids.css      ← all 10 grid layout styles
│   │   └── admin.css
│   ├── js/
│   │   ├── main.js        ← landing page logic
│   │   └── admin.js       ← artist panel logic
│   └── uploads/           ← uploaded images stored here
├── server.js              ← Express server
├── data.json              ← all site content (projects, settings)
├── package.json
└── .gitignore
```

---

## Data Structure (`data.json`)

```json
{
  "settings": {
    "font": "Roboto",
    "cornerRadius": "none",
    "logoUrl": ""
  },
  "projects": [
    {
      "id": "proj_1",
      "title": "Project Title",
      "extraText": "Short description shown on hover glassmorphism card",
      "background": "white",
      "gridStyle": "masonry",
      "images": [
        { "id": "img_1", "filename": "image.jpg", "width": 1200, "height": 800 }
      ]
    }
  ]
}
```

---

## Landing Page (`index.html`)

### Header
- Fixed at top, exactly **44px tall**
- White background, 1px bottom border in light grey
- Artist **logo centered** horizontally (img tag, loaded from `settings.logoUrl`; if no logo, show artist name as text)
- No navigation links

### Project Sections
- Each project gets its **own full-width section** that stretches edge-to-edge
- Sections are stacked vertically, one after another
- Section background color is set per project: `white` (#FFFFFF), `black` (#000000), or `light grey` (#F2F2F2)
- Section title: large, bold text — **hidden by default**, **fades in on hover** when cursor is over any image in that section
  - Position: centered horizontally, sits just above the image grid, below the section top edge
  - Font size: clamp(2.5rem, 6vw, 5rem)
  - Text color adapts to background: black on white/grey, white on black
- **Glassmorphism card**: appears below the title when hovering an image
  - Contains the `extraText` for the project
  - Style: `background: rgba(255,255,255,0.15)`, `backdrop-filter: blur(12px)`, `border: 1px solid rgba(255,255,255,0.3)`, rounded corners, padding 20px 28px
  - On dark background: use white-tinted glass. On light background: use dark-tinted glass (`rgba(0,0,0,0.08)`)
  - Smooth fade-in with CSS transition
  - Sits between the title and the image grid

### Image Grid
- Each image in the grid **scales up 2% on hover** (`transform: scale(1.02)`) with `transition: transform 0.3s ease`
- Equal padding/gap between all images (CSS gap, default `8px`, consistent on all sides)
- Corner radius applied globally based on artist setting (see Corner Radius Settings)
- Images never overflow their grid cell; use `object-fit: cover`

---

## 10 Grid Layout Styles

Each style is a CSS class applied to the project's grid container. The artist selects one per project. Implement all 10.

### 1. `grid-masonry`
**Pinterest-style masonry** — CSS columns layout, 3–4 columns, images stack naturally by height. Use `column-count: 3` and `break-inside: avoid`. Images vary in height, same width per column.

### 2. `grid-bricks`
**Brick pattern** — Alternating rows: row 1 has 3 equal images, row 2 has 2 wider images (50/50), row 3 has 3 equal images again. Repeats. Use CSS Grid with `grid-template-columns` switching per row using `:nth-child` tricks or explicit row definitions.

### 3. `grid-uniform`
**Clean uniform grid** — Perfect CSS Grid, 4 equal columns, all images same aspect ratio (cropped to 1:1 square). Very structured, gallery-like.

### 4. `grid-panorama`
**Panorama mix** — Every 4th image spans the full width of the grid (12 columns), the 3 images before it are equal thirds. Creates dramatic full-bleed panorama breaks.

### 5. `grid-featured`
**Featured hero** — First image is large (spans 2 columns and 2 rows), next 4 images are small filling the rest of the first block, then repeats pattern. Creates a "hero + supporting cast" rhythm.

### 6. `grid-chaos`
**Chaos grid** — "Crazy sizes" mode. A repeating 12-column CSS Grid pattern where images get wildly different `grid-column` spans (1–6) and `grid-row` spans (1–3), assigned by index using `:nth-child`. No image is the same size. Visually energetic and unpredictable. Use this pattern for 8 images then repeat:
- img 1: col span 4, row span 2
- img 2: col span 2, row span 1
- img 3: col span 6, row span 1
- img 4: col span 2, row span 2
- img 5: col span 4, row span 1
- img 6: col span 3, row span 2
- img 7: col span 5, row span 1
- img 8: col span 4, row span 2

### 7. `grid-diagonal`
**Diagonal cascade** — Images arranged in 4 columns, but each row is indented by 1 column more than the last (using `margin-left` on the row), creating a staircase/diagonal visual flow. After 4 steps, resets. Images are all uniform medium size.

### 8. `grid-asymmetric`
**Asymmetric duo** — Alternating pairs: one large image (70% width) + one small image (30% width), then next pair reverses to 30% + 70%. Every pair is a row. Elegant, editorial feel.

### 9. `grid-spotlight`
**Spotlight** — 3-column grid, but every 5th image gets `grid-column: 1 / -1` (full width) and double height, acting as a "spotlight" moment. The 4 regular images around it are small and equal.

### 10. `grid-scattered`
**Scattered** — Most "crazy" option. Uses absolute positioning within a defined container height. Images are placed at pseudo-random positions using `:nth-child` offsets (`top`, `left` as percentages). Images overlap slightly. Creates a scattered, collage-like feel. Container uses `position: relative` with a fixed height based on image count. Images have slight random rotations (`rotate: -2deg`, `rotate: 1deg`, etc.) assigned via `:nth-child`. Use `z-index` on hover to bring hovered image to front.

---

## Corner Radius Settings (Global, affects all images)

Four options, applied as a class on `<body>` or a root CSS variable `--img-radius`:

- **None** → `--img-radius: 0px`
- **Small** → `--img-radius: 6px`
- **Medium** → `--img-radius: 14px`
- **Large** → `--img-radius: 28px`

Apply `border-radius: var(--img-radius)` to all grid images.

---

## Font Settings (Global)

Four options for `--font-family`, applied via a `<link>` tag dynamically injected and a CSS variable:

- **Roboto** (default) → `'Roboto', sans-serif`
- **Figtree** → `'Figtree', sans-serif`
- **Inter** → `'Inter', sans-serif`
- **Playfair Display** → `'Playfair Display', serif` ← elegant serif, great for art portfolios

All text on the landing page and admin panel uses `font-family: var(--font-family)`.

---

## Login Page (`login.html`)

- Minimal centered card design, white background
- Fields: `username`, `password`
- On submit: POST to `/api/login`
- On success: redirect to `/admin.html`
- On failure: show inline error message "Incorrect credentials"
- Hardcoded credentials in `server.js` (use environment variables `ADMIN_USER` and `ADMIN_PASS`, with fallback defaults `admin` / `portfolio2024`)

---

## Artist Panel (`admin.html`)

Protected route — server checks session on page load. If not logged in, redirect to `/login.html`.

### Layout
- Left sidebar (260px wide): navigation between sections
- Main content area: fills remaining width
- Sidebar links: **Projects**, **Global Settings**, **Logout**

---

### Projects Tab

Shows a list of all existing projects as cards. Each card shows: project title, grid style badge, background color dot, image count.

**"Add New Project" button** at top — creates a new empty project.

**Per-project editor** (click a project card to open):

#### Project Settings Panel
- **Title field** — text input, this is the large hover title shown on landing page
- **Extra text** — textarea, shown in glassmorphism card on hover
- **Background color** — radio buttons: ○ White ○ Black ○ Light Grey
- **Grid style** — dropdown or visual selector showing all 10 grid names with a small icon/description for each
- **Delete project** button (with confirmation)
- **Reorder projects** — up/down arrow buttons to change display order on landing page

#### Image Upload Area
- Large **drag-and-drop zone**: "Drop images here or click to browse"
- Accepts: JPG, PNG, WebP, GIF
- **Multiple file upload** supported (upload many at once)
- After upload, shows a thumbnail grid of all images in this project
- Each image has an ✕ button to delete it
- Images can be **reordered** by drag-and-drop within the thumbnail grid (update order in `data.json`)
- Show image count badge: "32 images"

---

### Global Settings Tab

#### Font Selection
Four large clickable cards, one per font:
- Shows the font name rendered in that font at 24px
- Sample text: "Art speaks where words are unable to explain."
- Selected card has a colored border/highlight
- Clicking saves immediately via API

#### Corner Radius
Four options shown as visual swatches — small squares with the corresponding border-radius applied:
- None (sharp corners)
- Small (6px)
- Medium (14px)
- Large (28px)
- Clicking saves immediately

#### Logo Upload
- Upload area for artist logo (PNG/SVG recommended)
- Shows current logo preview
- Logo is displayed centered in the 44px header on landing page

#### Save Settings button — saves font, radius, logo to `data.json`

---

## Server (`server.js`)

### Routes

```
POST /api/login                    → validate credentials, set session
POST /api/logout                   → destroy session
GET  /api/data                     → return full data.json (public, used by landing page JS)
GET  /api/admin/data               → return full data.json (protected)
POST /api/admin/settings           → update global settings (protected)
POST /api/admin/projects           → create new project (protected)
PUT  /api/admin/projects/:id       → update project settings (protected)
DELETE /api/admin/projects/:id     → delete project + its images (protected)
POST /api/admin/projects/:id/images → upload images via multer (protected)
DELETE /api/admin/projects/:id/images/:imgId → delete single image (protected)
PUT  /api/admin/projects/:id/order → reorder images in project (protected)
PUT  /api/admin/projects/reorder   → reorder projects (protected)
```

### Important server details
- Use `express-session` with a secret from env var `SESSION_SECRET`
- Use `multer` with `diskStorage`, saving to `public/uploads/`
- When saving images, store original filename + dimensions in `data.json` using the `image-size` npm package to read dimensions after upload
- Serve `public/` as static files
- On startup, if `data.json` doesn't exist, create it with empty defaults

---

## Landing Page JavaScript (`main.js`)

On page load:
1. Fetch `/api/data`
2. Read `settings` → inject correct Google Font `<link>` tag into `<head>`, set `--font-family`, `--img-radius` CSS variables on `:root`
3. Read `projects` array → for each project, generate a full section and append to `<main>`

### Generating a section:
```
<section class="project-section" data-bg="white">
  <div class="project-header">
    <h2 class="project-title">Title Here</h2>
    <div class="project-glass-card">Extra text here...</div>
  </div>
  <div class="image-grid grid-masonry">
    <img src="/uploads/filename.jpg" ...>
    ...
  </div>
</section>
```

- Add hover listeners to each `<img>`: on `mouseenter` → add `.visible` class to the section's `.project-title` and `.project-glass-card` → on `mouseleave` → remove `.visible`
- `.visible` uses CSS transition `opacity 0.4s ease, transform 0.4s ease` (title slides down slightly as it appears)

---

## Styling Notes (`main.css`)

```css
:root {
  --img-radius: 0px;
  --font-family: 'Roboto', sans-serif;
  --gap: 8px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body { font-family: var(--font-family); }

header {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-bottom: 1px solid #e5e5e5;
  z-index: 1000;
}

header img.logo { max-height: 28px; }

main { padding-top: 44px; }

.project-section {
  width: 100%;
  padding: 60px 0 80px;
}

.project-section[data-bg="white"]      { background: #ffffff; }
.project-section[data-bg="black"]      { background: #000000; }
.project-section[data-bg="light-grey"] { background: #f2f2f2; }

.project-header {
  text-align: center;
  padding: 0 40px 32px;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.project-title {
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  opacity: 0;
  transform: translateY(-10px);
  transition: opacity 0.4s ease, transform 0.4s ease;
  pointer-events: none;
}

.project-title.visible {
  opacity: 1;
  transform: translateY(0);
}

.project-section[data-bg="black"] .project-title { color: white; }
.project-section[data-bg="white"] .project-title,
.project-section[data-bg="light-grey"] .project-title { color: #111; }

.project-glass-card {
  opacity: 0;
  transition: opacity 0.4s ease 0.1s;
  padding: 18px 28px;
  border-radius: 16px;
  font-size: 1rem;
  line-height: 1.6;
  max-width: 560px;
  pointer-events: none;
}

.project-glass-card.visible { opacity: 1; }

.project-section[data-bg="black"] .project-glass-card {
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.25);
  color: rgba(255,255,255,0.9);
}

.project-section[data-bg="white"] .project-glass-card,
.project-section[data-bg="light-grey"] .project-glass-card {
  background: rgba(0,0,0,0.06);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(0,0,0,0.1);
  color: #444;
}

.image-grid {
  width: 100%;
  padding: 0 var(--gap);
}

.image-grid img {
  border-radius: var(--img-radius);
  object-fit: cover;
  width: 100%;
  display: block;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.image-grid img:hover {
  transform: scale(1.02);
  z-index: 2;
  position: relative;
}
```

---

## `grids.css` — All 10 Grid Implementations

Implement each grid as described in the Grid Layout Styles section. Use only CSS (no JS for layout). Each is a class on `.image-grid`. All use `--gap` CSS variable for spacing.

```css
/* 1. Masonry */
.grid-masonry { column-count: 3; column-gap: var(--gap); }
.grid-masonry img { margin-bottom: var(--gap); break-inside: avoid; }

/* 2. Bricks — implement with CSS Grid */
.grid-bricks { display: grid; gap: var(--gap); grid-template-columns: repeat(6, 1fr); }
.grid-bricks img:nth-child(3n+1),
.grid-bricks img:nth-child(3n+2),
.grid-bricks img:nth-child(3n+3) { grid-column: span 2; }
.grid-bricks img:nth-child(6n+4),
.grid-bricks img:nth-child(6n+5) { grid-column: span 3; }

/* 3. Uniform */
.grid-uniform { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--gap); }
.grid-uniform img { aspect-ratio: 1; }

/* 4. Panorama */
.grid-panorama { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--gap); }
.grid-panorama img:nth-child(4n) { grid-column: 1 / -1; aspect-ratio: 21/9; }

/* 5. Featured */
.grid-featured { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--gap); }
.grid-featured img:nth-child(5n+1) { grid-column: span 2; grid-row: span 2; }

/* 6. Chaos */
.grid-chaos { display: grid; grid-template-columns: repeat(12, 1fr); gap: var(--gap); }
.grid-chaos img:nth-child(8n+1) { grid-column: span 4; grid-row: span 2; }
.grid-chaos img:nth-child(8n+2) { grid-column: span 2; grid-row: span 1; }
.grid-chaos img:nth-child(8n+3) { grid-column: span 6; grid-row: span 1; }
.grid-chaos img:nth-child(8n+4) { grid-column: span 2; grid-row: span 2; }
.grid-chaos img:nth-child(8n+5) { grid-column: span 4; grid-row: span 1; }
.grid-chaos img:nth-child(8n+6) { grid-column: span 3; grid-row: span 2; }
.grid-chaos img:nth-child(8n+7) { grid-column: span 5; grid-row: span 1; }
.grid-chaos img:nth-child(8n+8) { grid-column: span 4; grid-row: span 2; }
.grid-chaos img { min-height: 160px; }

/* 7. Diagonal */
.grid-diagonal { display: flex; flex-direction: column; gap: var(--gap); }
/* implement rows with nth-child based padding-left offsets */

/* 8. Asymmetric */
.grid-asymmetric { display: grid; grid-template-columns: 7fr 3fr; gap: var(--gap); }
.grid-asymmetric img:nth-child(4n+1) { grid-column: 1; }
.grid-asymmetric img:nth-child(4n+2) { grid-column: 2; }
.grid-asymmetric img:nth-child(4n+3) { grid-column: 1; order: 1; }
.grid-asymmetric img:nth-child(4n+4) { grid-column: 2; order: 0; }
/* Note: reverse pattern every other pair using JS to toggle class */

/* 9. Spotlight */
.grid-spotlight { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--gap); }
.grid-spotlight img:nth-child(5n) { grid-column: 1 / -1; aspect-ratio: 16/6; }

/* 10. Scattered */
.grid-scattered { position: relative; min-height: 800px; }
.grid-scattered img { position: absolute; width: 28%; }
/* Use nth-child for top/left/rotate values — implement ~20 unique positions */
.grid-scattered img:nth-child(1)  { top: 2%;  left: 2%;   rotate: -1deg; }
.grid-scattered img:nth-child(2)  { top: 5%;  left: 30%;  rotate:  2deg; }
.grid-scattered img:nth-child(3)  { top: 3%;  left: 60%;  rotate: -2deg; }
.grid-scattered img:nth-child(4)  { top: 30%; left: 10%;  rotate:  1deg; }
.grid-scattered img:nth-child(5)  { top: 28%; left: 38%;  rotate: -1.5deg; }
.grid-scattered img:nth-child(6)  { top: 32%; left: 65%;  rotate:  2deg; }
.grid-scattered img:nth-child(7)  { top: 58%; left: 4%;   rotate: -2deg; }
.grid-scattered img:nth-child(8)  { top: 55%; left: 33%;  rotate:  1deg; }
.grid-scattered img:nth-child(9)  { top: 60%; left: 62%;  rotate: -1deg; }
/* Continue for more images, repeat with offsets */
.grid-scattered img:hover { z-index: 10; }
```

---

## Render Deployment Notes

Include a `render.yaml` in the project root:

```yaml
services:
  - type: web
    name: art-portfolio
    env: node
    buildCommand: npm install
    startCommand: node server.js
    envVars:
      - key: NODE_ENV
        value: production
      - key: ADMIN_USER
        generateValue: false
      - key: ADMIN_PASS
        generateValue: false
      - key: SESSION_SECRET
        generateValue: true
```

Include a `.gitignore`:
```
node_modules/
public/uploads/*
!public/uploads/.gitkeep
```

Create `public/uploads/.gitkeep` so the uploads folder exists in Git.

In `package.json`, set `"start": "node server.js"`.

---

## UX & Design Details

### Landing Page Feel
- No scrollbar styling, no custom cursor — keep it clean and focused on the art
- Smooth scroll behavior: `scroll-behavior: smooth` on `html`
- No loading spinners — images load naturally; use `loading="lazy"` on all `<img>` tags
- Sections have generous vertical padding so each project breathes
- Default color scheme: white background, black text, `#888` for extra text / glass card copy

### Admin Panel Feel
- Clean white UI, sidebar in `#f8f8f8`, active nav item highlighted in `#111` with white text
- All inputs have `border: 1px solid #ddd`, `border-radius: 8px`, `padding: 10px 14px`
- Drag-and-drop upload zone: dashed border `#ccc`, turns solid `#333` on dragover
- Image thumbnails in admin: 120×120px, object-fit cover, with ✕ button top-right
- All save/update actions show a brief toast notification: "Saved ✓" fading out after 2 seconds
- Responsive down to 768px (sidebar collapses to a top tab bar on mobile)

---

## Summary of Features

| Feature | Details |
|---|---|
| Auth | Session-based, env var credentials |
| Projects | Up to unlimited, ordered, each full-width section |
| Images per project | Unlimited, drag-to-reorder |
| Grid styles | 10 options per project |
| Background | White / Black / Light Grey per project |
| Title reveal | Hover any image → title + glass card fade in |
| Image hover | 2% scale-up, smooth transition |
| Corner radius | 4 global options (none / small / medium / large) |
| Font | 4 Google Fonts (Roboto default) |
| Logo | Centered in 44px fixed header |
| Sections | Artist can add/remove/reorder projects |
| Persistence | JSON file + local uploads |
| Deploy | Render via render.yaml |

---

*Build this complete, working, and deployable. Every feature listed above must be functional. The landing page should feel like a premium art gallery website — minimal chrome, maximum focus on the images.*
