/* =================== Constants =================== */
const GRID_STYLES = [
  { value: 'masonry',    label: 'Masonry',     desc: 'Pinterest columns' },
  { value: 'bricks',    label: 'Bricks',      desc: 'Alternating rows' },
  { value: 'uniform',   label: 'Uniform',     desc: 'Equal 4-col grid' },
  { value: 'panorama',  label: 'Panorama',    desc: 'Full-width breaks' },
  { value: 'featured',  label: 'Featured',    desc: 'Hero + supporting' },
  { value: 'chaos',     label: 'Chaos',       desc: 'Wild random sizes' },
  { value: 'diagonal',  label: 'Diagonal',    desc: 'Staircase cascade' },
  { value: 'asymmetric',label: 'Asymmetric',  desc: '70/30 alternating' },
  { value: 'spotlight', label: 'Spotlight',   desc: 'Full-width every 5th' },
  { value: 'scattered', label: 'Scattered',   desc: 'Collage overlap' }
];

const GRID_ICONS = {
  masonry: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="12" height="20" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="1" y="23" width="12" height="12" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="16" y="1" width="12" height="13" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="16" y="16" width="12" height="19" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="31" y="1" width="12" height="17" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="31" y="20" width="12" height="15" rx="1.5" fill="currentColor" opacity=".5"/>
  </svg>`,
  bricks: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="12" height="10" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="16" y="1" width="12" height="10" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="31" y="1" width="12" height="10" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="1" y="14" width="20" height="10" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="23" y="14" width="20" height="10" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="1" y="27" width="12" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="16" y="27" width="12" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="31" y="27" width="12" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
  </svg>`,
  uniform: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="12" y="1" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="23" y="1" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="34" y="1" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="1" y="13" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="12" y="13" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="23" y="13" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="34" y="13" width="9" height="9" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="1" y="25" width="9" height="10" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="12" y="25" width="9" height="10" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="23" y="25" width="9" height="10" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="34" y="25" width="9" height="10" rx="1.5" fill="currentColor" opacity=".6"/>
  </svg>`,
  panorama: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="12" height="14" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="16" y="1" width="12" height="14" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="31" y="1" width="12" height="14" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="1" y="18" width="42" height="17" rx="1.5" fill="currentColor" opacity=".8"/>
  </svg>`,
  featured: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="22" height="22" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="26" y="1" width="8" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="36" y="1" width="7" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="26" y="13" width="8" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="36" y="13" width="7" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="1" y="25" width="13" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="16" y="25" width="13" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="31" y="25" width="12" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
  </svg>`,
  chaos: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="18" height="14" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="21" y="1" width="9" height="6" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="32" y="1" width="11" height="6" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="21" y="9" width="9" height="18" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="32" y="9" width="11" height="8" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="1" y="17" width="18" height="8" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="32" y="19" width="11" height="16" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="1" y="27" width="18" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
  </svg>`,
  diagonal: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="8" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="11" y="1" width="8" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="21" y="1" width="8" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="5" y="12" width="8" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="15" y="12" width="8" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="25" y="12" width="8" height="8" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="9" y="23" width="8" height="12" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="19" y="23" width="8" height="12" rx="1.5" fill="currentColor" opacity=".6"/>
    <rect x="29" y="23" width="8" height="12" rx="1.5" fill="currentColor" opacity=".6"/>
  </svg>`,
  asymmetric: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="29" height="15" rx="1.5" fill="currentColor" opacity=".7"/>
    <rect x="32" y="1" width="11" height="15" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="1" y="18" width="11" height="17" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="14" y="18" width="29" height="17" rx="1.5" fill="currentColor" opacity=".7"/>
  </svg>`,
  spotlight: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="12" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="16" y="1" width="12" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="31" y="1" width="12" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="1" y="13" width="12" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="16" y="13" width="12" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="31" y="13" width="12" height="10" rx="1.5" fill="currentColor" opacity=".5"/>
    <rect x="1" y="25" width="42" height="10" rx="1.5" fill="currentColor" opacity=".8"/>
  </svg>`,
  scattered: `<svg viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="14" height="11" rx="1.5" fill="currentColor" opacity=".55" transform="rotate(-4 3 4)"/>
    <rect x="16" y="1" width="14" height="11" rx="1.5" fill="currentColor" opacity=".65" transform="rotate(3 16 1)"/>
    <rect x="28" y="4" width="14" height="11" rx="1.5" fill="currentColor" opacity=".5" transform="rotate(-2 28 4)"/>
    <rect x="8" y="19" width="14" height="12" rx="1.5" fill="currentColor" opacity=".65" transform="rotate(3 8 19)"/>
    <rect x="22" y="17" width="14" height="12" rx="1.5" fill="currentColor" opacity=".55" transform="rotate(-3 22 17)"/>
  </svg>`
};

const FONTS = ['Roboto', 'Figtree', 'Inter', 'Playfair Display'];
const FONT_SAMPLE = 'Art speaks where words are unable to explain.';

const RADIUS_OPTIONS = [
  { value: 'none',   label: 'None',   radius: '0px' },
  { value: 'small',  label: 'Small',  radius: '6px' },
  { value: 'medium', label: 'Medium', radius: '14px' },
  { value: 'large',  label: 'Large',  radius: '28px' }
];

const BG_COLORS = { white: '#ffffff', black: '#000000', 'light-grey': '#f2f2f2' };

let state = { projects: [], settings: {} };
let currentProjectId = null;
let dragSrcThumb = null;
let minimapVisible = true;
let previewDebounceTimer = null;

/* =================== Init =================== */
async function init() {
  const sessionRes = await fetch('/api/session');
  const session = await sessionRes.json();
  if (!session.loggedIn) { window.location.href = '/login.html'; return; }
  await loadData();
  setupNav();
  setupAddProject();
  setupLogout();
  setupMinimap();
}

async function loadData() {
  const res = await fetch('/api/admin/data');
  if (res.status === 401) { window.location.href = '/login.html'; return; }
  state = await res.json();
  if (!state.about) state.about = { bioText: '', profilePicUrl: '' };
  renderProjectsList();
  renderSettingsPanel();
  renderMinimap();
  renderAboutTab();
}

/* =================== Nav =================== */
function setupNav() {
  document.querySelectorAll('.nav-link[data-tab]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const tab = link.dataset.tab;
      document.querySelectorAll('.nav-link[data-tab]').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.remove('active');
        p.classList.add('hidden');
      });
      const panel = document.getElementById('tab-' + tab);
      panel.classList.remove('hidden');
      panel.classList.add('active');
      if (tab === 'landing') {
        renderLandingTab();
        document.getElementById('minimap-card').classList.remove('hidden');
      } else {
        document.getElementById('minimap-card').classList.add('hidden');
      }
    });
  });
}

function setupLogout() {
  document.getElementById('logout-btn').addEventListener('click', async (e) => {
    e.preventDefault();
    await fetch('/api/logout', { method: 'POST' });
    window.location.href = '/login.html';
  });
}

function setupAddProject() {
  document.getElementById('add-project-btn').addEventListener('click', async () => {
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'New Project', background: 'white', gridStyle: 'masonry' })
    });
    const proj = await res.json();
    state.projects.push(proj);
    renderProjectsList();
    openEditor(proj.id);
    showToast('Project created');
  });
}

/* =================== Projects List =================== */
function renderProjectsList() {
  const list = document.getElementById('projects-list');
  list.innerHTML = '';
  if (!state.projects.length) {
    list.innerHTML = '<p style="color:#aaa;font-size:0.9rem;padding:8px 0">No projects yet. Click "+ Add New Project" to get started.</p>';
    return;
  }
  state.projects.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'project-card' + (proj.id === currentProjectId ? ' active-card' : '');
    card.dataset.id = proj.id;
    const bgClass = proj.background === 'black' ? 'bg-black'
      : proj.background === 'light-grey' ? 'bg-light-grey' : 'bg-white';
    card.innerHTML = `
      <div class="project-card-color ${bgClass}"></div>
      <div class="project-card-info">
        <div class="project-card-title">${escHtml(proj.title || 'Untitled')}</div>
        <div class="project-card-meta">
          <span class="grid-badge">${proj.gridStyle || 'masonry'}</span>
          <span>${(proj.images || []).length} images</span>
        </div>
      </div>
      <div class="project-card-actions" onclick="event.stopPropagation()">
        <button class="arrow-btn" title="Move up" data-dir="up">↑</button>
        <button class="arrow-btn" title="Move down" data-dir="down">↓</button>
      </div>`;
    card.addEventListener('click', () => openEditor(proj.id));
    card.querySelectorAll('.arrow-btn').forEach(btn => {
      btn.addEventListener('click', e => { e.stopPropagation(); moveProject(proj.id, btn.dataset.dir); });
    });
    list.appendChild(card);
  });
}

async function moveProject(id, dir) {
  const idx = state.projects.findIndex(p => p.id === id);
  if (idx === -1) return;
  const newIdx = dir === 'up' ? idx - 1 : idx + 1;
  if (newIdx < 0 || newIdx >= state.projects.length) return;
  const arr = [...state.projects];
  [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
  state.projects = arr;
  renderProjectsList();
  renderMinimap();
  await fetch('/api/admin/projects/reorder', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order: state.projects.map(p => p.id) })
  });
  showToast('Order saved');
}

/* =================== Project Editor =================== */
function openEditor(id) {
  currentProjectId = id;
  const proj = state.projects.find(p => p.id === id);
  if (!proj) return;

  const editor = document.getElementById('project-editor');
  editor.classList.remove('hidden');

  editor.innerHTML = `
    <!-- Live Preview -->
    <div class="preview-section">
      <div class="preview-label">Live Preview</div>
      <div class="preview-frame-wrap">
        <iframe id="proj-preview-iframe" class="proj-preview-iframe" scrolling="no" frameborder="0"></iframe>
      </div>
    </div>

    <!-- Editor fields -->
    <div class="editor-header">
      <h3 id="editor-title-label">Edit: ${escHtml(proj.title || 'Untitled')}</h3>
      <button class="btn-danger btn-sm" id="delete-project-btn">Delete Project</button>
    </div>

    <div class="editor-grid">
      <div class="form-group">
        <label class="form-label" for="proj-title">Title</label>
        <input class="form-input" type="text" id="proj-title" value="${escHtml(proj.title || '')}" placeholder="Project title" />
      </div>
      <div class="form-group">
        <label class="form-label">Background Color</label>
        <div class="bg-picker">
          <label class="bg-option ${proj.background === 'white' || !proj.background ? 'selected' : ''}">
            <input type="radio" name="proj-bg" value="white" ${proj.background === 'white' || !proj.background ? 'checked' : ''} hidden/>
            <span class="bg-swatch" style="background:#fff;border:1px solid #ddd;"></span>
            <span>White</span>
          </label>
          <label class="bg-option ${proj.background === 'black' ? 'selected' : ''}">
            <input type="radio" name="proj-bg" value="black" ${proj.background === 'black' ? 'checked' : ''} hidden/>
            <span class="bg-swatch" style="background:#111;"></span>
            <span>Black</span>
          </label>
          <label class="bg-option ${proj.background === 'light-grey' ? 'selected' : ''}">
            <input type="radio" name="proj-bg" value="light-grey" ${proj.background === 'light-grey' ? 'checked' : ''} hidden/>
            <span class="bg-swatch" style="background:#f2f2f2;border:1px solid #ddd;"></span>
            <span>Light Grey</span>
          </label>
        </div>
      </div>
      <div class="form-group full">
        <label class="form-label" for="proj-extra">Extra Text (shown on hover)</label>
        <textarea class="form-input" id="proj-extra" placeholder="Short description...">${escHtml(proj.extraText || '')}</textarea>
      </div>
      <div class="form-group full">
        <label class="form-label">Grid Style</label>
        <div class="grid-picker" id="grid-picker"></div>
      </div>
    </div>

    <div style="margin-bottom:16px;display:flex;gap:10px;">
      <button class="btn-primary" id="save-proj-btn">Save Changes</button>
    </div>

    <hr style="border:none;border-top:1px solid #ececec;margin-bottom:24px;" />
    <h4 style="font-size:1rem;font-weight:600;margin-bottom:16px;">Images <span class="image-count-badge" id="img-count-badge">${(proj.images || []).length} images</span></h4>
    <label class="upload-zone" id="upload-zone" for="image-file-input">
      <div>Drop images here or <strong>click to browse</strong></div>
      <div style="font-size:0.8rem;margin-top:6px;color:#aaa">JPG, PNG, WebP, GIF — multiple files supported</div>
      <input type="file" id="image-file-input" accept=".jpg,.jpeg,.png,.webp,.gif" multiple style="display:none;" />
    </label>
    <div class="image-thumbnails" id="image-thumbnails"></div>
  `;

  renderGridPicker(proj);
  updatePreviewIframe(proj);
  renderThumbnails(proj);
  setupEditorEvents(proj);
  editor.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Live update preview on input changes
  const schedulePreview = () => {
    clearTimeout(previewDebounceTimer);
    previewDebounceTimer = setTimeout(() => updatePreviewIframe(getEditorState(proj)), 400);
  };
  document.getElementById('proj-title').addEventListener('input', schedulePreview);
  document.getElementById('proj-extra').addEventListener('input', schedulePreview);
  document.querySelectorAll('input[name="proj-bg"]').forEach(r => r.addEventListener('change', () => {
    document.querySelectorAll('.bg-option').forEach(o => o.classList.remove('selected'));
    r.closest('.bg-option').classList.add('selected');
    schedulePreview();
  }));
}

function getEditorState(proj) {
  const title = document.getElementById('proj-title')?.value ?? proj.title;
  const extraText = document.getElementById('proj-extra')?.value ?? proj.extraText;
  const background = document.querySelector('input[name="proj-bg"]:checked')?.value ?? proj.background;
  const gridStyle = document.querySelector('.grid-picker-btn.selected')?.dataset.value ?? proj.gridStyle;
  return { ...proj, title, extraText, background, gridStyle };
}

/* =================== Grid Picker =================== */
function renderGridPicker(proj) {
  const container = document.getElementById('grid-picker');
  if (!container) return;
  container.innerHTML = '';
  GRID_STYLES.forEach(g => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'grid-picker-btn' + (proj.gridStyle === g.value ? ' selected' : '');
    btn.dataset.value = g.value;
    btn.innerHTML = `
      <span class="grid-icon">${GRID_ICONS[g.value] || ''}</span>
      <span class="grid-btn-label">${g.label}</span>
      <span class="grid-btn-desc">${g.desc}</span>
    `;
    btn.addEventListener('click', () => {
      container.querySelectorAll('.grid-picker-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      clearTimeout(previewDebounceTimer);
      previewDebounceTimer = setTimeout(() => updatePreviewIframe(getEditorState(proj)), 200);
    });
    container.appendChild(btn);
  });
}

/* =================== Live Preview =================== */
function buildPreviewHtml(proj) {
  const bgAttr = proj.background || 'white';
  const imagesHtml = (proj.images || []).slice(0, 20).map(img =>
    `<img src="/uploads/${img.filename}" alt="" style="object-fit:cover;width:100%;display:block;" loading="lazy" />`
  ).join('');

  const noImages = (proj.images || []).length === 0
    ? `<div style="text-align:center;padding:40px 0;color:rgba(128,128,128,0.5);font-size:0.75rem;font-family:sans-serif;">No images yet</div>` : '';

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="/css/main.css">
<link rel="stylesheet" href="/css/grids.css">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: ${BG_COLORS[bgAttr] || '#fff'}; overflow: hidden; }
  .project-section { padding: 28px 0 36px; }
  .project-title { opacity: 1 !important; transform: none !important; }
  .project-glass-card { opacity: 1 !important; }
  .image-grid img { pointer-events: none; }
</style>
</head>
<body>
<section class="project-section" data-bg="${bgAttr}">
  <div class="project-header" style="min-height:auto;padding:0 20px 20px;">
    <h2 class="project-title visible">${escHtml(proj.title || 'Untitled')}</h2>
    ${proj.extraText ? `<div class="project-glass-card visible">${escHtml(proj.extraText)}</div>` : ''}
  </div>
  <div class="image-grid grid-${proj.gridStyle || 'masonry'}">
    ${imagesHtml}
    ${noImages}
  </div>
</section>
</body>
</html>`;
}

function updatePreviewIframe(proj) {
  const iframe = document.getElementById('proj-preview-iframe');
  if (!iframe) return;
  iframe.srcdoc = buildPreviewHtml(proj);
}

/* =================== Thumbnails =================== */
function renderThumbnails(proj) {
  const container = document.getElementById('image-thumbnails');
  const badge = document.getElementById('img-count-badge');
  if (!container) return;
  container.innerHTML = '';
  if (badge) badge.textContent = `${(proj.images || []).length} images`;

  (proj.images || []).forEach(img => {
    const wrap = document.createElement('div');
    wrap.className = 'thumb-wrap';
    wrap.draggable = true;
    wrap.dataset.id = img.id;

    const imgEl = document.createElement('img');
    imgEl.src = `/uploads/${img.filename}`;
    imgEl.alt = img.originalName || '';

    const del = document.createElement('button');
    del.className = 'thumb-delete';
    del.textContent = '✕';
    del.title = 'Remove image';
    del.addEventListener('click', () => deleteImage(proj.id, img.id));

    wrap.appendChild(imgEl);
    wrap.appendChild(del);

    wrap.addEventListener('dragstart', e => {
      dragSrcThumb = wrap;
      wrap.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    wrap.addEventListener('dragend', () => {
      wrap.classList.remove('dragging');
      document.querySelectorAll('.thumb-wrap').forEach(t => t.classList.remove('drag-over'));
    });
    wrap.addEventListener('dragover', e => {
      e.preventDefault();
      document.querySelectorAll('.thumb-wrap').forEach(t => t.classList.remove('drag-over'));
      wrap.classList.add('drag-over');
    });
    wrap.addEventListener('drop', async e => {
      e.preventDefault();
      if (!dragSrcThumb || dragSrcThumb === wrap) return;
      const allThumbs = [...container.querySelectorAll('.thumb-wrap')];
      const srcIdx = allThumbs.indexOf(dragSrcThumb);
      const dstIdx = allThumbs.indexOf(wrap);
      if (srcIdx < dstIdx) container.insertBefore(dragSrcThumb, wrap.nextSibling);
      else container.insertBefore(dragSrcThumb, wrap);
      const newOrder = [...container.querySelectorAll('.thumb-wrap')].map(t => t.dataset.id);
      proj.images = newOrder.map(id => proj.images.find(i => i.id === id)).filter(Boolean);
      updatePreviewIframe(getEditorState(proj));
      await fetch(`/api/admin/projects/${proj.id}/order`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: newOrder })
      });
      showToast('Order saved');
    });
    container.appendChild(wrap);
  });
}

/* =================== Editor Events =================== */
function setupEditorEvents(proj) {
  document.getElementById('save-proj-btn').addEventListener('click', async () => {
    const payload = getEditorState(proj);
    const res = await fetch(`/api/admin/projects/${proj.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: payload.title,
        extraText: payload.extraText,
        gridStyle: payload.gridStyle,
        background: payload.background
      })
    });
    const updated = await res.json();
    Object.assign(proj, updated);
    const idx = state.projects.findIndex(p => p.id === proj.id);
    if (idx !== -1) state.projects[idx] = proj;
    document.getElementById('editor-title-label').textContent = `Edit: ${escHtml(proj.title || 'Untitled')}`;
    renderProjectsList();
    renderMinimap();
    showToast('Saved ✓');
  });

  document.getElementById('delete-project-btn').addEventListener('click', () => {
    confirmDlg(`Delete "${proj.title}"? This will remove all its images.`, async () => {
      await fetch(`/api/admin/projects/${proj.id}`, { method: 'DELETE' });
      state.projects = state.projects.filter(p => p.id !== proj.id);
      currentProjectId = null;
      renderProjectsList();
      renderMinimap();
      document.getElementById('project-editor').classList.add('hidden');
      showToast('Project deleted');
    });
  });

  const uploadZone = document.getElementById('upload-zone');
  const fileInput = document.getElementById('image-file-input');
  uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('dragover'); });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
  uploadZone.addEventListener('drop', async e => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    await uploadFiles(proj, e.dataTransfer.files);
  });
  fileInput.addEventListener('change', async () => {
    if (fileInput.files.length) await uploadFiles(proj, fileInput.files);
    fileInput.value = '';
  });
}

async function uploadFiles(proj, files) {
  if (!files || !files.length) return;
  const formData = new FormData();
  Array.from(files).forEach(f => formData.append('images', f));
  const res = await fetch(`/api/admin/projects/${proj.id}/images`, { method: 'POST', body: formData });
  const result = await res.json();
  if (result.images) result.images.forEach(img => proj.images.push(img));
  renderThumbnails(proj);
  renderProjectsList();
  updatePreviewIframe(getEditorState(proj));
  showToast(`${result.images.length} image(s) uploaded`);
}

async function deleteImage(projId, imgId) {
  const proj = state.projects.find(p => p.id === projId);
  if (!proj) return;
  await fetch(`/api/admin/projects/${projId}/images/${imgId}`, { method: 'DELETE' });
  proj.images = proj.images.filter(i => i.id !== imgId);
  renderThumbnails(proj);
  renderProjectsList();
  updatePreviewIframe(getEditorState(proj));
  showToast('Image removed');
}

/* =================== Landing Page Tab =================== */
function renderLandingTab() {
  const container = document.getElementById('landing-previews');
  container.innerHTML = '';

  if (!state.projects.length) {
    container.innerHTML = '<p style="color:#aaa;font-size:0.9rem;">No projects yet. Add some in the Projects tab.</p>';
    return;
  }

  state.projects.forEach((proj, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'landing-section-preview';
    wrap.dataset.id = proj.id;

    const bgColor = BG_COLORS[proj.background] || '#fff';
    const textColor = proj.background === 'black' ? '#fff' : '#111';

    wrap.innerHTML = `
      <div class="lp-preview-header" style="background:${bgColor};">
        <div class="lp-preview-meta">
          <span class="lp-section-num">${idx + 1}</span>
          <span class="lp-section-title" style="color:${textColor}">${escHtml(proj.title || 'Untitled')}</span>
          <span class="lp-section-info">${(proj.images || []).length} images · ${proj.gridStyle}</span>
        </div>
        <div class="lp-preview-controls">
          <button class="arrow-btn lp-btn" data-dir="up" title="Move up">↑</button>
          <button class="arrow-btn lp-btn" data-dir="down" title="Move down">↓</button>
          <button class="btn-secondary btn-sm" style="margin-left:4px;" data-edit="${proj.id}">Edit</button>
        </div>
      </div>
      <div class="lp-iframe-wrap">
        <iframe class="lp-iframe" srcdoc="${escAttr(buildPreviewHtml(proj))}" scrolling="no" frameborder="0"></iframe>
        <div class="lp-iframe-overlay"></div>
      </div>
    `;

    wrap.querySelectorAll('.lp-btn').forEach(btn => {
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        await moveProject(proj.id, btn.dataset.dir);
        renderLandingTab();
      });
    });

    wrap.querySelector('[data-edit]').addEventListener('click', e => {
      e.stopPropagation();
      // Switch to projects tab and open editor
      document.querySelectorAll('.nav-link[data-tab]').forEach(l => l.classList.remove('active'));
      document.querySelector('.nav-link[data-tab="projects"]').classList.add('active');
      document.querySelectorAll('.tab-panel').forEach(p => { p.classList.remove('active'); p.classList.add('hidden'); });
      document.getElementById('tab-projects').classList.remove('hidden');
      document.getElementById('tab-projects').classList.add('active');
      document.getElementById('minimap-card').classList.add('hidden');
      openEditor(proj.id);
    });

    container.appendChild(wrap);
  });
}

/* =================== Mini-map =================== */
function setupMinimap() {
  const card = document.getElementById('minimap-card');
  const handle = document.getElementById('minimap-drag-handle');
  const toggleBtn = document.getElementById('toggle-minimap-btn');

  // Dragging the card around
  let isDragging = false, startX, startY, origLeft, origTop;
  card.style.right = '24px';
  card.style.top = '120px';

  handle.addEventListener('mousedown', e => {
    if (e.target.closest('button')) return;
    isDragging = true;
    const rect = card.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;
    card.style.right = 'auto';
    card.style.left = origLeft + 'px';
    card.style.top = origTop + 'px';
    card.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    card.style.left = Math.max(0, origLeft + dx) + 'px';
    card.style.top = Math.max(0, origTop + dy) + 'px';
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    card.style.cursor = '';
  });

  // Toggle
  toggleBtn.addEventListener('click', () => {
    const sections = document.getElementById('minimap-sections');
    const hidden = sections.style.display === 'none';
    sections.style.display = hidden ? '' : 'none';
    toggleBtn.textContent = hidden ? 'Hide Map' : 'Show Map';
  });
}

function renderMinimap() {
  const container = document.getElementById('minimap-sections');
  if (!container) return;
  container.innerHTML = '';

  if (!state.projects.length) {
    container.innerHTML = '<div class="minimap-empty">No sections yet</div>';
    return;
  }

  let dragSrc = null;

  state.projects.forEach((proj, idx) => {
    const bgColor = BG_COLORS[proj.background] || '#fff';
    const textColor = proj.background === 'black' ? '#fff' : '#222';
    const borderColor = proj.background === 'black' ? '#333' : '#e0e0e0';

    const row = document.createElement('div');
    row.className = 'minimap-row';
    row.draggable = true;
    row.dataset.id = proj.id;
    row.style.cssText = `background:${bgColor};border:1px solid ${borderColor};`;

    const thumb = proj.images && proj.images[0]
      ? `<img src="/uploads/${proj.images[0].filename}" class="minimap-thumb" alt="" />`
      : `<div class="minimap-thumb-empty" style="background:${proj.background === 'black' ? '#333' : '#eee'}"></div>`;

    row.innerHTML = `
      <span class="minimap-handle" title="Drag to reorder">⠿</span>
      ${thumb}
      <div class="minimap-row-info" style="color:${textColor}">
        <span class="minimap-row-num">${idx + 1}</span>
        <span class="minimap-row-title">${escHtml(proj.title || 'Untitled')}</span>
        <span class="minimap-row-grid" style="opacity:0.5;font-size:0.65rem;">${proj.gridStyle}</span>
      </div>
    `;

    row.addEventListener('dragstart', e => {
      dragSrc = row;
      row.classList.add('minimap-dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    row.addEventListener('dragend', () => {
      row.classList.remove('minimap-dragging');
      container.querySelectorAll('.minimap-row').forEach(r => r.classList.remove('minimap-drag-over'));
    });
    row.addEventListener('dragover', e => {
      e.preventDefault();
      container.querySelectorAll('.minimap-row').forEach(r => r.classList.remove('minimap-drag-over'));
      if (dragSrc !== row) row.classList.add('minimap-drag-over');
    });
    row.addEventListener('drop', async e => {
      e.preventDefault();
      if (!dragSrc || dragSrc === row) return;
      const allRows = [...container.querySelectorAll('.minimap-row')];
      const srcIdx = allRows.indexOf(dragSrc);
      const dstIdx = allRows.indexOf(row);
      if (srcIdx < dstIdx) container.insertBefore(dragSrc, row.nextSibling);
      else container.insertBefore(dragSrc, row);
      const newOrder = [...container.querySelectorAll('.minimap-row')].map(r => r.dataset.id);
      const map = {};
      state.projects.forEach(p => map[p.id] = p);
      state.projects = newOrder.map(id => map[id]).filter(Boolean);
      renderProjectsList();
      renderMinimap();
      await fetch('/api/admin/projects/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: newOrder })
      });
      // refresh landing tab if visible
      const landingTab = document.getElementById('tab-landing');
      if (landingTab.classList.contains('active')) renderLandingTab();
      showToast('Order saved');
    });

    container.appendChild(row);
  });
}

/* =================== About Tab =================== */
let aboutTabReady = false;

function renderAboutTab() {
  const about = state.about || {};

  // Populate profile picture preview
  const img = document.getElementById('about-pic-img');
  const initials = document.getElementById('about-pic-initials');
  if (img && initials) {
    if (about.profilePicUrl) {
      img.src = about.profilePicUrl;
      img.classList.remove('hidden');
      initials.classList.add('hidden');
    } else {
      img.classList.add('hidden');
      initials.classList.remove('hidden');
    }
  }

  // Populate bio textarea
  const bioInput = document.getElementById('about-bio-input');
  if (bioInput) bioInput.value = about.bioText || '';

  // Populate live preview
  updateAboutPreview(about.bioText || '', about.profilePicUrl || '');

  // Set up events only once
  if (!aboutTabReady) {
    aboutTabReady = true;
    setupAboutEvents();
  }
}

function updateAboutPreview(bioText, profilePicUrl) {
  const previewBio = document.getElementById('aap-bio-text');
  const previewImg = document.getElementById('aap-avatar-img');
  const previewInitials = document.getElementById('aap-initials');
  if (previewBio) previewBio.textContent = bioText;
  if (previewImg && previewInitials) {
    if (profilePicUrl) {
      previewImg.src = profilePicUrl;
      previewImg.classList.remove('hidden');
      previewInitials.classList.add('hidden');
    } else {
      previewImg.classList.add('hidden');
      previewInitials.classList.remove('hidden');
    }
  }
}

function setupAboutEvents() {
  // Live preview update on bio text change
  const bioInput = document.getElementById('about-bio-input');
  if (bioInput) {
    bioInput.addEventListener('input', () => {
      updateAboutPreview(bioInput.value, state.about.profilePicUrl || '');
    });
  }

  // Profile pic upload
  const picInput = document.getElementById('about-pic-input');
  if (picInput) {
    picInput.addEventListener('change', async () => {
      const file = picInput.files[0];
      if (!file) return;
      const formData = new FormData();
      formData.append('profilePic', file);
      // Also include current bio so it isn't cleared
      const bioVal = document.getElementById('about-bio-input')?.value || state.about.bioText || '';
      formData.append('bioText', bioVal);
      const res = await fetch('/api/admin/about', { method: 'POST', body: formData });
      const result = await res.json();
      if (result.about) {
        state.about = result.about;
        renderAboutTab();
      }
      picInput.value = '';
      showToast('Profile picture uploaded');
    });
  }

  // Remove profile pic
  const removeBtn = document.getElementById('about-pic-remove');
  if (removeBtn) {
    removeBtn.addEventListener('click', async () => {
      const bioVal = document.getElementById('about-bio-input')?.value || state.about.bioText || '';
      const res = await fetch('/api/admin/about', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ removeProfilePic: 'true', bioText: bioVal })
      });
      const result = await res.json();
      if (result.about) {
        state.about = result.about;
        renderAboutTab();
      }
      showToast('Profile picture removed');
    });
  }

  // Save bio text
  const saveBtn = document.getElementById('about-save-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
      const bioText = document.getElementById('about-bio-input')?.value || '';
      const res = await fetch('/api/admin/about', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bioText })
      });
      const result = await res.json();
      if (result.about) state.about = result.about;
      showToast('Saved ✓');
    });
  }
}

/* =================== Settings Panel =================== */
function renderSettingsPanel() {
  renderFontCards();
  renderRadiusSwatches();
  renderLogoSection();
}

function renderFontCards() {
  const container = document.getElementById('font-cards');
  container.innerHTML = '';
  FONTS.forEach(font => {
    const card = document.createElement('div');
    card.className = 'font-card' + (state.settings.font === font ? ' selected' : '');
    card.innerHTML = `
      <div class="font-card-name">${font}</div>
      <div class="font-card-sample" style="font-family:'${font}',serif">${FONT_SAMPLE}</div>`;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g,'+')}:wght@400;700&display=swap`;
    document.head.appendChild(link);
    card.addEventListener('click', async () => {
      container.querySelectorAll('.font-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.settings.font = font;
      await saveSettings({ font });
      showToast('Font saved');
    });
    container.appendChild(card);
  });
}

function renderRadiusSwatches() {
  const container = document.getElementById('radius-swatches');
  container.innerHTML = '';
  RADIUS_OPTIONS.forEach(opt => {
    const swatch = document.createElement('div');
    swatch.className = 'radius-swatch' + (state.settings.cornerRadius === opt.value ? ' selected' : '');
    swatch.innerHTML = `<div class="radius-box" style="border-radius:${opt.radius}"></div><span>${opt.label}</span>`;
    swatch.addEventListener('click', async () => {
      container.querySelectorAll('.radius-swatch').forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');
      state.settings.cornerRadius = opt.value;
      await saveSettings({ cornerRadius: opt.value });
      showToast('Corner radius saved');
    });
    container.appendChild(swatch);
  });
}

function renderLogoSection() {
  const preview = document.getElementById('logo-preview');
  const previewWrap = document.getElementById('logo-preview-wrap');
  const logoUrl = state.settings.logoUrl || '/recreation-logo.png';
  preview.src = logoUrl;
  previewWrap.classList.remove('hidden');

  document.getElementById('logo-file-input').addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('logo', file);
    const res = await fetch('/api/admin/settings', { method: 'POST', body: formData });
    const result = await res.json();
    if (result.settings?.logoUrl) {
      state.settings.logoUrl = result.settings.logoUrl;
      preview.src = result.settings.logoUrl;
    }
    showToast('Logo uploaded');
  });

  document.getElementById('remove-logo-btn').addEventListener('click', async () => {
    state.settings.logoUrl = '';
    await saveSettings({ logoUrl: '' });
    preview.src = '/recreation-logo.png';
    showToast('Logo reset to default');
  });
}

async function saveSettings(patch) {
  await fetch('/api/admin/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch)
  });
}

/* =================== Utilities =================== */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg || 'Saved ✓';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function confirmDlg(msg, onConfirm) {
  const overlay = document.getElementById('confirm-modal');
  document.getElementById('confirm-msg').textContent = msg;
  overlay.classList.remove('hidden');
  const okBtn = document.getElementById('confirm-ok');
  const cancelBtn = document.getElementById('confirm-cancel');
  const cleanup = () => overlay.classList.add('hidden');
  const handleOk = () => { cleanup(); okBtn.removeEventListener('click', handleOk); cancelBtn.removeEventListener('click', handleCancel); onConfirm(); };
  const handleCancel = () => { cleanup(); okBtn.removeEventListener('click', handleOk); cancelBtn.removeEventListener('click', handleCancel); };
  okBtn.addEventListener('click', handleOk);
  cancelBtn.addEventListener('click', handleCancel);
}

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function escAttr(str) {
  return String(str).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

init();
