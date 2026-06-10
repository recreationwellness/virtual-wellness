const FONTS = {
  'Roboto': 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap',
  'Figtree': 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;700&display=swap',
  'Inter': 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap',
  'Playfair Display': 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap'
};

const RADIUS_MAP = {
  'none': '0px', 'small': '6px', 'medium': '14px', 'large': '28px'
};

async function init() {
  let data;
  try {
    const res = await fetch('/api/data');
    data = await res.json();
  } catch (e) {
    console.error('Failed to load data', e);
    return;
  }

  applySettings(data.settings || {});
  renderProjects(data.projects || []);
  initAboutModal(data.about || {});
}

/* ---- Settings ---- */
function applySettings(settings) {
  const font = settings.font || 'Roboto';
  const radius = RADIUS_MAP[settings.cornerRadius] || '0px';

  const fontUrl = FONTS[font];
  if (fontUrl) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = fontUrl;
    document.head.appendChild(link);
  }

  document.documentElement.style.setProperty('--font-family', `'${font}', sans-serif`);
  document.documentElement.style.setProperty('--img-radius', radius);

  const logoEl = document.getElementById('site-logo');
  const logoUrl = settings.logoUrl || '/recreation-logo.png';
  logoEl.src = logoUrl;
  logoEl.style.display = 'block';
}

/* ---- Projects ---- */
function renderProjects(projects) {
  const main = document.getElementById('main-content');
  main.innerHTML = '';

  if (!projects.length) {
    main.innerHTML = '<div class="no-projects"><h2>No projects yet</h2><p>Add projects from the artist panel.</p></div>';
    return;
  }

  projects.forEach(project => {
    const section = buildSection(project);
    main.appendChild(section);
  });
}

function buildSection(project) {
  const bg = project.background || 'white';
  const section = document.createElement('section');
  section.className = 'project-section';
  section.setAttribute('data-bg', bg);

  const header = document.createElement('div');
  header.className = 'project-header';

  const title = document.createElement('h2');
  title.className = 'project-title';
  title.textContent = project.title || '';

  const glass = document.createElement('div');
  glass.className = 'project-glass-card';
  glass.textContent = project.extraText || '';

  header.appendChild(title);
  if (project.extraText) header.appendChild(glass);
  section.appendChild(header);

  const grid = buildGrid(project);
  section.appendChild(grid);

  return section;
}

function buildGrid(project) {
  const style = project.gridStyle || 'masonry';
  const images = project.images || [];

  if (style === 'diagonal') return buildDiagonalGrid(images);
  if (style === 'asymmetric') return buildAsymmetricGrid(images);

  const grid = document.createElement('div');
  grid.className = `image-grid grid-${style}`;

  images.forEach(img => {
    const el = document.createElement('img');
    el.src = `/uploads/${img.filename}`;
    el.alt = img.originalName || '';
    el.loading = 'lazy';
    if (img.width && img.height) { el.width = img.width; el.height = img.height; }
    addHoverListeners(el);
    grid.appendChild(el);
  });

  return grid;
}

function buildDiagonalGrid(images) {
  const wrapper = document.createElement('div');
  wrapper.className = 'image-grid grid-diagonal';
  for (let i = 0; i < images.length; i += 4) {
    const row = document.createElement('div');
    row.className = 'diagonal-row';
    images.slice(i, i + 4).forEach(img => {
      const el = document.createElement('img');
      el.src = `/uploads/${img.filename}`; el.alt = img.originalName || '';
      el.loading = 'lazy'; addHoverListeners(el); row.appendChild(el);
    });
    wrapper.appendChild(row);
  }
  return wrapper;
}

function buildAsymmetricGrid(images) {
  const wrapper = document.createElement('div');
  wrapper.className = 'image-grid grid-asymmetric';
  for (let i = 0; i < images.length; i += 2) {
    const pair = document.createElement('div');
    pair.className = 'asym-pair ' + (Math.floor(i / 2) % 2 === 0 ? 'normal' : 'reversed');
    images.slice(i, i + 2).forEach(img => {
      const el = document.createElement('img');
      el.src = `/uploads/${img.filename}`; el.alt = img.originalName || '';
      el.loading = 'lazy'; addHoverListeners(el); pair.appendChild(el);
    });
    wrapper.appendChild(pair);
  }
  return wrapper;
}

function addHoverListeners(imgEl) {
  imgEl.addEventListener('mouseenter', () => {
    const s = imgEl.closest('.project-section');
    if (!s) return;
    s.querySelector('.project-title')?.classList.add('visible');
    s.querySelector('.project-glass-card')?.classList.add('visible');
  });
  imgEl.addEventListener('mouseleave', () => {
    const s = imgEl.closest('.project-section');
    if (!s) return;
    s.querySelector('.project-title')?.classList.remove('visible');
    s.querySelector('.project-glass-card')?.classList.remove('visible');
  });
}

/* ---- About Modal ---- */
function initAboutModal(about) {
  const overlay  = document.getElementById('about-modal');
  const card     = document.getElementById('about-card');
  const bioEl    = document.getElementById('about-bio-text');
  const imgEl    = document.getElementById('about-profile-img');
  const initials = document.getElementById('about-avatar-initials');
  const trigger  = document.getElementById('about-trigger');
  const closeBtn = document.getElementById('about-close');

  // populate content
  bioEl.textContent = about.bioText || '';

  if (about.profilePicUrl) {
    imgEl.src = about.profilePicUrl;
    imgEl.classList.add('visible');
    initials.classList.add('hidden');
  } else {
    imgEl.classList.remove('visible');
    initials.classList.remove('hidden');
  }

  function openModal() {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    trigger.focus();
  }

  trigger.addEventListener('click', e => {
    e.preventDefault();
    openModal();
  });

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (!card.contains(e.target)) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });
}

init();
