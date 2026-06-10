const GRID_STYLES = [
  { value: 'masonry',    label: 'Masonry',    desc: 'Pinterest-style columns' },
  { value: 'bricks',    label: 'Bricks',     desc: 'Alternating row widths' },
  { value: 'uniform',   label: 'Uniform',    desc: 'Equal 4-column grid' },
  { value: 'panorama',  label: 'Panorama',   desc: 'Full-width every 4th' },
  { value: 'featured',  label: 'Featured',   desc: 'Hero + supporting cast' },
  { value: 'chaos',     label: 'Chaos',      desc: 'Wild random sizes' },
  { value: 'diagonal',  label: 'Diagonal',   desc: 'Staircase cascade' },
  { value: 'asymmetric',label: 'Asymmetric', desc: '70/30 alternating pairs' },
  { value: 'spotlight', label: 'Spotlight',  desc: 'Full-width every 5th' },
  { value: 'scattered', label: 'Scattered',  desc: 'Collage-style overlap' }
];

const FONTS = ['Roboto', 'Figtree', 'Inter', 'Playfair Display'];
const FONT_SAMPLE = 'Art speaks where words are unable to explain.';

const RADIUS_OPTIONS = [
  { value: 'none',   label: 'None',   radius: '0px' },
  { value: 'small',  label: 'Small',  radius: '6px' },
  { value: 'medium', label: 'Medium', radius: '14px' },
  { value: 'large',  label: 'Large',  radius: '28px' }
];

let state = { projects: [], settings: {} };
let currentProjectId = null;
let dragSrcThumb = null;

async function init() {
  const sessionRes = await fetch('/api/session');
  const session = await sessionRes.json();
  if (!session.loggedIn) {
    window.location.href = '/login.html';
    return;
  }
  await loadData();
  setupNav();
  setupAddProject();
  setupLogout();
  setupSettings();
}

async function loadData() {
  const res = await fetch('/api/admin/data');
  if (res.status === 401) { window.location.href = '/login.html'; return; }
  state = await res.json();
  renderProjectsList();
  renderSettingsPanel();
}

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
    list.innerHTML = '<p style="color:#aaa;font-size:0.9rem;">No projects yet. Click "Add New Project" to get started.</p>';
    return;
  }

  state.projects.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.id = proj.id;

    const bgClass = proj.background === 'black' ? 'bg-black'
      : proj.background === 'light-grey' ? 'bg-light-grey' : 'bg-white';

    card.innerHTML = `
      <div class="project-card-color ${bgClass}"></div>
      <div class="project-card-info">
        <div class="project-card-title">${escHtml(proj.title || 'Untitled')}</div>
        <div class="project-card-meta">
          <span class="grid-badge">${proj.gridStyle || 'masonry'}</span>
          <span>${proj.images ? proj.images.length : 0} images</span>
        </div>
      </div>
      <div class="project-card-actions" onclick="event.stopPropagation()">
        <button class="arrow-btn" title="Move up" data-dir="up" data-id="${proj.id}">↑</button>
        <button class="arrow-btn" title="Move down" data-dir="down" data-id="${proj.id}">↓</button>
      </div>
    `;

    card.addEventListener('click', () => openEditor(proj.id));
    card.querySelectorAll('.arrow-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        moveProject(proj.id, btn.dataset.dir);
      });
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
    <div class="editor-header">
      <h3>Edit: ${escHtml(proj.title || 'Untitled')}</h3>
      <button class="btn-danger btn-sm" id="delete-project-btn">Delete Project</button>
    </div>
    <div class="editor-grid">
      <div class="form-group">
        <label class="form-label" for="proj-title">Title</label>
        <input class="form-input" type="text" id="proj-title" value="${escHtml(proj.title || '')}" placeholder="Project title" />
      </div>
      <div class="form-group">
        <label class="form-label" for="proj-grid">Grid Style</label>
        <select class="form-input" id="proj-grid">
          ${GRID_STYLES.map(g => `<option value="${g.value}" ${proj.gridStyle === g.value ? 'selected' : ''}>${g.label} — ${g.desc}</option>`).join('')}
        </select>
      </div>
      <div class="form-group full">
        <label class="form-label" for="proj-extra">Extra Text (shown on hover)</label>
        <textarea class="form-input" id="proj-extra" placeholder="Short description...">${escHtml(proj.extraText || '')}</textarea>
      </div>
      <div class="form-group full">
        <label class="form-label">Background Color</label>
        <div class="radio-group">
          <label class="radio-label"><input type="radio" name="proj-bg" value="white" ${proj.background === 'white' || !proj.background ? 'checked' : ''} /> White</label>
          <label class="radio-label"><input type="radio" name="proj-bg" value="black" ${proj.background === 'black' ? 'checked' : ''} /> Black</label>
          <label class="radio-label"><input type="radio" name="proj-bg" value="light-grey" ${proj.background === 'light-grey' ? 'checked' : ''} /> Light Grey</label>
        </div>
      </div>
    </div>
    <div style="margin-bottom:16px;display:flex;gap:10px;">
      <button class="btn-primary" id="save-proj-btn">Save Changes</button>
    </div>
    <hr style="border:none;border-top:1px solid #ececec;margin-bottom:24px;" />
    <h4 style="font-size:1rem;font-weight:600;margin-bottom:16px;">Images <span class="image-count-badge" id="img-count-badge">${proj.images ? proj.images.length : 0} images</span></h4>
    <label class="upload-zone" id="upload-zone" for="image-file-input">
      <div>Drop images here or <strong>click to browse</strong></div>
      <div style="font-size:0.8rem;margin-top:6px;color:#aaa">JPG, PNG, WebP, GIF — multiple files supported</div>
      <input type="file" id="image-file-input" accept=".jpg,.jpeg,.png,.webp,.gif" multiple style="display:none;" />
    </label>
    <div class="image-thumbnails" id="image-thumbnails"></div>
  `;

  editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  renderThumbnails(proj);
  setupEditorEvents(proj);
}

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

    wrap.addEventListener('dragstart', (e) => {
      dragSrcThumb = wrap;
      wrap.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    wrap.addEventListener('dragend', () => {
      wrap.classList.remove('dragging');
      document.querySelectorAll('.thumb-wrap').forEach(t => t.classList.remove('drag-over'));
    });
    wrap.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      document.querySelectorAll('.thumb-wrap').forEach(t => t.classList.remove('drag-over'));
      wrap.classList.add('drag-over');
    });
    wrap.addEventListener('drop', async (e) => {
      e.preventDefault();
      if (!dragSrcThumb || dragSrcThumb === wrap) return;
      const allThumbs = [...container.querySelectorAll('.thumb-wrap')];
      const srcIdx = allThumbs.indexOf(dragSrcThumb);
      const dstIdx = allThumbs.indexOf(wrap);
      if (srcIdx < dstIdx) container.insertBefore(dragSrcThumb, wrap.nextSibling);
      else container.insertBefore(dragSrcThumb, wrap);
      const newOrder = [...container.querySelectorAll('.thumb-wrap')].map(t => t.dataset.id);
      proj.images = newOrder.map(id => proj.images.find(i => i.id === id)).filter(Boolean);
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

function setupEditorEvents(proj) {
  document.getElementById('save-proj-btn').addEventListener('click', async () => {
    const title = document.getElementById('proj-title').value;
    const extraText = document.getElementById('proj-extra').value;
    const gridStyle = document.getElementById('proj-grid').value;
    const background = document.querySelector('input[name="proj-bg"]:checked')?.value || 'white';
    const res = await fetch(`/api/admin/projects/${proj.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, extraText, gridStyle, background })
    });
    const updated = await res.json();
    Object.assign(proj, updated);
    const idx = state.projects.findIndex(p => p.id === proj.id);
    if (idx !== -1) state.projects[idx] = proj;
    renderProjectsList();
    document.querySelector('.editor-header h3').textContent = `Edit: ${escHtml(proj.title || 'Untitled')}`;
    showToast('Saved ✓');
  });

  document.getElementById('delete-project-btn').addEventListener('click', () => {
    confirm(`Delete "${proj.title}"? This will remove all its images.`, async () => {
      await fetch(`/api/admin/projects/${proj.id}`, { method: 'DELETE' });
      state.projects = state.projects.filter(p => p.id !== proj.id);
      renderProjectsList();
      document.getElementById('project-editor').classList.add('hidden');
      currentProjectId = null;
      showToast('Project deleted');
    });
  });

  const uploadZone = document.getElementById('upload-zone');
  const fileInput = document.getElementById('image-file-input');

  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
  });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
  uploadZone.addEventListener('drop', async (e) => {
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
  const res = await fetch(`/api/admin/projects/${proj.id}/images`, {
    method: 'POST',
    body: formData
  });
  const result = await res.json();
  if (result.images) {
    result.images.forEach(img => proj.images.push(img));
  }
  renderThumbnails(proj);
  renderProjectsList();
  showToast(`${result.images.length} image(s) uploaded`);
}

async function deleteImage(projId, imgId) {
  const proj = state.projects.find(p => p.id === projId);
  if (!proj) return;
  await fetch(`/api/admin/projects/${projId}/images/${imgId}`, { method: 'DELETE' });
  proj.images = proj.images.filter(i => i.id !== imgId);
  renderThumbnails(proj);
  renderProjectsList();
  showToast('Image removed');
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
      <div class="font-card-sample" style="font-family:'${font}',serif">${FONT_SAMPLE}</div>
    `;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    const encoded = font.replace(/ /g, '+');
    link.href = `https://fonts.googleapis.com/css2?family=${encoded}:wght@400;700&display=swap`;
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
    swatch.innerHTML = `
      <div class="radius-box" style="border-radius:${opt.radius}"></div>
      <span>${opt.label}</span>
    `;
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
  if (state.settings.logoUrl) {
    preview.src = state.settings.logoUrl;
    previewWrap.classList.remove('hidden');
  } else {
    previewWrap.classList.add('hidden');
  }

  document.getElementById('logo-file-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('logo', file);
    const res = await fetch('/api/admin/settings', { method: 'POST', body: formData });
    const result = await res.json();
    if (result.settings && result.settings.logoUrl) {
      state.settings.logoUrl = result.settings.logoUrl;
      preview.src = result.settings.logoUrl;
      previewWrap.classList.remove('hidden');
    }
    showToast('Logo uploaded');
  });

  document.getElementById('remove-logo-btn').addEventListener('click', async () => {
    state.settings.logoUrl = '';
    await saveSettings({ logoUrl: '' });
    previewWrap.classList.add('hidden');
    showToast('Logo removed');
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
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

function confirm(msg, onConfirm) {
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

init();
