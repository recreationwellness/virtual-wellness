const express = require('express');
const session = require('express-session');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sizeOf = require('image-size');

const app = express();
const PORT = process.env.PORT || 5000;

const DATA_FILE = path.join(__dirname, 'data.json');
const UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'portfolio2024';
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev-secret-change-in-prod';

const DEFAULT_BIO = 'RECREATION / VIRTUAL WELLNESS is an evolving postinternet art ecosystem by Andrea Vojkovská (aka VJ Aka47), exploring digital spirituality, emotional infrastructures, wellness aesthetics, ecology, motherhood and collective consciousness through graphic cycles, audiovisual performance, installation and expanded media.';

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    const defaults = {
      settings: { font: 'Roboto', cornerRadius: 'none', logoUrl: '' },
      about: { bioText: DEFAULT_BIO, profilePicUrl: '' },
      projects: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (!data.about) {
    data.about = { bioText: DEFAULT_BIO, profilePicUrl: '' };
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  }
  return data;
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

loadData();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif|svg/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    cb(null, ext || mime);
  }
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }
}));

app.use(express.static(path.join(__dirname, 'public')));

function requireAuth(req, res, next) {
  if (req.session && req.session.loggedIn) return next();
  res.status(401).json({ error: 'Unauthorized' });
}

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    req.session.loggedIn = true;
    res.json({ ok: true });
  } else {
    res.status(401).json({ error: 'Incorrect credentials' });
  }
});

app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ ok: true });
});

app.get('/api/session', (req, res) => {
  res.json({ loggedIn: !!(req.session && req.session.loggedIn) });
});

app.get('/api/data', (req, res) => {
  res.json(loadData());
});

app.get('/api/admin/data', requireAuth, (req, res) => {
  res.json(loadData());
});

/* ---- About ---- */
app.post('/api/admin/about', requireAuth, upload.single('profilePic'), (req, res) => {
  const data = loadData();
  if (!data.about) data.about = { bioText: DEFAULT_BIO, profilePicUrl: '' };
  if (req.body.bioText !== undefined) data.about.bioText = req.body.bioText;
  if (req.file) data.about.profilePicUrl = '/uploads/' + req.file.filename;
  if (req.body.removeProfilePic === 'true') data.about.profilePicUrl = '';
  saveData(data);
  res.json({ ok: true, about: data.about });
});

/* ---- Settings ---- */
app.post('/api/admin/settings', requireAuth, upload.single('logo'), (req, res) => {
  const data = loadData();
  const { font, cornerRadius, logoUrl } = req.body;
  if (font) data.settings.font = font;
  if (cornerRadius) data.settings.cornerRadius = cornerRadius;
  if (logoUrl !== undefined) data.settings.logoUrl = logoUrl;
  if (req.file) data.settings.logoUrl = '/uploads/' + req.file.filename;
  saveData(data);
  res.json({ ok: true, settings: data.settings });
});

/* ---- Projects ---- */
app.post('/api/admin/projects', requireAuth, (req, res) => {
  const data = loadData();
  const newProject = {
    id: 'proj_' + Date.now(),
    title: req.body.title || 'New Project',
    extraText: req.body.extraText || '',
    background: req.body.background || 'white',
    gridStyle: req.body.gridStyle || 'masonry',
    images: []
  };
  data.projects.push(newProject);
  saveData(data);
  res.json(newProject);
});

app.put('/api/admin/projects/reorder', requireAuth, (req, res) => {
  const data = loadData();
  const { order } = req.body;
  if (!Array.isArray(order)) return res.status(400).json({ error: 'Invalid order' });
  const map = {};
  data.projects.forEach(p => map[p.id] = p);
  data.projects = order.map(id => map[id]).filter(Boolean);
  saveData(data);
  res.json({ ok: true });
});

app.put('/api/admin/projects/:id', requireAuth, (req, res) => {
  const data = loadData();
  const proj = data.projects.find(p => p.id === req.params.id);
  if (!proj) return res.status(404).json({ error: 'Not found' });
  const { title, extraText, background, gridStyle } = req.body;
  if (title !== undefined) proj.title = title;
  if (extraText !== undefined) proj.extraText = extraText;
  if (background !== undefined) proj.background = background;
  if (gridStyle !== undefined) proj.gridStyle = gridStyle;
  saveData(data);
  res.json(proj);
});

app.delete('/api/admin/projects/:id', requireAuth, (req, res) => {
  const data = loadData();
  const idx = data.projects.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const proj = data.projects[idx];
  proj.images.forEach(img => {
    const fp = path.join(UPLOADS_DIR, img.filename);
    if (fs.existsSync(fp)) fs.unlinkSync(fp);
  });
  data.projects.splice(idx, 1);
  saveData(data);
  res.json({ ok: true });
});

app.post('/api/admin/projects/:id/images', requireAuth, upload.array('images', 50), (req, res) => {
  const data = loadData();
  const proj = data.projects.find(p => p.id === req.params.id);
  if (!proj) return res.status(404).json({ error: 'Not found' });
  const added = [];
  (req.files || []).forEach(file => {
    let width = 0, height = 0;
    try { const dims = sizeOf(file.path); width = dims.width || 0; height = dims.height || 0; } catch (e) {}
    const imgEntry = {
      id: 'img_' + Date.now() + '_' + Math.random().toString(36).slice(2),
      filename: file.filename,
      originalName: file.originalname,
      width,
      height
    };
    proj.images.push(imgEntry);
    added.push(imgEntry);
  });
  saveData(data);
  res.json({ ok: true, images: added });
});

app.delete('/api/admin/projects/:id/images/:imgId', requireAuth, (req, res) => {
  const data = loadData();
  const proj = data.projects.find(p => p.id === req.params.id);
  if (!proj) return res.status(404).json({ error: 'Not found' });
  const idx = proj.images.findIndex(i => i.id === req.params.imgId);
  if (idx === -1) return res.status(404).json({ error: 'Image not found' });
  const img = proj.images[idx];
  const fp = path.join(UPLOADS_DIR, img.filename);
  if (fs.existsSync(fp)) fs.unlinkSync(fp);
  proj.images.splice(idx, 1);
  saveData(data);
  res.json({ ok: true });
});

app.put('/api/admin/projects/:id/order', requireAuth, (req, res) => {
  const data = loadData();
  const proj = data.projects.find(p => p.id === req.params.id);
  if (!proj) return res.status(404).json({ error: 'Not found' });
  const { order } = req.body;
  if (!Array.isArray(order)) return res.status(400).json({ error: 'Invalid order' });
  const map = {};
  proj.images.forEach(i => map[i.id] = i);
  proj.images = order.map(id => map[id]).filter(Boolean);
  saveData(data);
  res.json({ ok: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
