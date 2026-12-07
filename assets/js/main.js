import { PROFILE, APPS, WEBSITES, REELS, REELS_ALL, ARTICLE_CATEGORIES } from './data.js';

/**
 * Resolve path relative to current page root depth via <body data-root="." | "..">
 */
export function resolvePath(subpath) {
  const root = document.body.dataset.root || '.';
  if (/^https?:|^mailto:|^#/.test(subpath)) return subpath;
  const clean = subpath.replace(/^\/+/, '');
  return root === '.' ? `./${clean}` : `${root}/${clean}`;
}

const ICONS = {
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>`,
  download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  github: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`
};

export { ICONS };

/* ---------- Theme Persistence ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('deon_theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.innerHTML = theme === 'light' ? ICONS.moon : ICONS.sun;
    btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  }
}

function initTheme() {
  const saved = localStorage.getItem('deon_theme') || 'dark';
  applyTheme(saved);
}

/* ---------- Navbar & Footer Injection ---------- */
function renderChrome() {
  const activeNav = document.body.dataset.nav || 'home';
  const navItems = [
    { id: 'home', label: 'Home', href: resolvePath('index.html') },
    { id: 'apps', label: 'Android Apps', href: resolvePath('apps/index.html') },
    { id: 'websites', label: 'Web Projects', href: resolvePath('websites/index.html') },
    { id: 'articles', label: 'Articles', href: resolvePath('articles/index.html') },
    { id: 'about', label: 'About', href: `${resolvePath('index.html')}#about` }
  ];
  const contactHref = `${resolvePath('index.html')}#contact`;

  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="container nav-inner">
        <a href="${resolvePath('index.html')}" class="brand" aria-label="Deepak Deon Home">
          <span>DEON<span class="brand__dot">.</span></span>
          <span class="brand__badge">Kochi, IN</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          ${navItems.map(item => `
            <a class="nav-link ${activeNav === item.id ? 'is-active' : ''}" href="${item.href}">${item.label}</a>
          `).join('')}
        </nav>
        <div class="nav-actions">
          <button type="button" class="icon-btn" id="open-search" aria-label="Search apps, websites, reels and articles">
            ${ICONS.search}
            <span class="search-trigger-label">Search</span>
            <span class="kbd search-trigger-label">⌘K</span>
          </button>
          <a class="btn btn--primary btn--sm nav-contact" href="${contactHref}">Contact</a>
          <button type="button" class="icon-btn icon-btn--square" id="theme-toggle" aria-label="Toggle theme"></button>
          <button type="button" class="icon-btn icon-btn--square mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle menu" aria-expanded="false">
            ${ICONS.menu}
          </button>
        </div>
      </div>
      <div class="mobile-drawer" id="mobile-drawer">
        ${navItems.map(item => `
          <a class="nav-link ${activeNav === item.id ? 'is-active' : ''}" href="${item.href}">${item.label}</a>
        `).join('')}
        <a class="btn btn--primary btn--sm nav-contact" href="${contactHref}">Contact</a>
      </div>
    `;

    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    const menuBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    menuBtn?.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    }));
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.className = 'site-footer';
    footerMount.innerHTML = `
      <div class="container">
        <div class="footer-wordmark">DEON<span>.</span></div>
        <div class="footer-inner">
          <div>
            <strong>Deepak Deon</strong> · Built in ${PROFILE.location}
          </div>
          <div class="footer-links">
            <a href="${resolvePath('index.html')}">Home</a>
            <a href="${resolvePath('apps/index.html')}">Android Apps</a>
            <a href="${resolvePath('websites/index.html')}">Web Projects</a>
            <a href="${resolvePath('articles/index.html')}">Articles</a>
            <a href="${resolvePath('new/index.html')}">What's New</a>
            <a href="https://github.com/d30n" target="_blank" rel="noopener">GitHub</a>
            <a href="https://instagram.com/deepak.deon" target="_blank" rel="noopener">Instagram</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Deepak Deon · Kochi, Kerala, India</span>
          <button type="button" class="to-top" id="back-to-top">Back to top ↑</button>
        </div>
      </div>
    `;
    document.getElementById('back-to-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ---------- Safe Scroll Reveal ---------- */
export function initReveal() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;

  const revealInView = () => {
    const vh = window.innerHeight || 800;
    els.forEach(el => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      // Reveal anything already in view OR scrolled past above the viewport
      if (rect.top <= vh * 1.08) {
        el.classList.add('is-visible');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px 80px 0px' });
    els.forEach(el => io.observe(el));
  }

  revealInView();
  window.addEventListener('scroll', revealInView, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealInView, 80));
}

/* ---------- Shared Builders: premium project & website cards ---------- */
export function renderAppCard(app, idx = 0) {
  const tags = [...(app.tech || []), ...app.highlights.slice(0, 2)];
  return `
    <article class="project-card stagger-item" style="--i:${idx}" data-category="${app.category}">
      <div class="project-card__head">
        <div class="project-card__icon">${app.icon ? `<img src="${resolvePath(app.icon)}" alt="${app.name} icon" loading="lazy">` : app.initials}</div>
        <div>
          <h3 class="project-card__name">${app.name}<span class="project-card__ver">${app.version}</span></h3>
          <div class="project-card__cat">${app.category}</div>
        </div>
      </div>
      <p class="project-card__desc">${app.description}</p>
      <div class="project-card__tags">
        ${tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="project-card__actions">
        <a class="btn btn--primary btn--sm" href="${app.apk}" target="_blank" rel="noopener">
          Download APK ${ICONS.download}
        </a>
        ${app.github ? `
          <a class="btn btn--secondary btn--sm" href="${app.github}" target="_blank" rel="noopener">
            ${ICONS.github} GitHub
          </a>
        ` : `<span class="tag">Private repo</span>`}
      </div>
    </article>
  `;
}

export function renderWebCard(site, idx = 0) {
  return `
    <article class="site-card stagger-item" style="--i:${idx}" data-category="${site.category}">
      <div class="site-card__bar">
        <span class="browser-dot browser-dot--r"></span>
        <span class="browser-dot browser-dot--y"></span>
        <span class="browser-dot browser-dot--g"></span>
        <span class="site-card__url">${site.displayUrl}</span>
      </div>
      <a class="site-card__media" href="${site.url}" target="_blank" rel="noopener" aria-label="${site.name} — visit website">
        ${site.preview ? `<img src="${resolvePath(site.preview)}" alt="${site.name} preview" loading="lazy">` : ''}
      </a>
      <div class="site-card__body">
        <span class="site-card__type">${site.type}</span>
        <h3 class="site-card__title">${site.name}</h3>
        <p class="site-card__desc">${site.description}</p>
        <div class="site-card__tags">
          ${site.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="site-card__cta">
          <a class="btn btn--primary btn--sm" href="${site.url}" target="_blank" rel="noopener">
            Visit Website ${ICONS.arrowUpRight}
          </a>
        </div>
      </div>
    </article>
  `;
}

/* ---------- Global Command Search Modal (⌘K) ---------- */
function initGlobalSearch() {
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.id = 'search-modal';
  modal.innerHTML = `
    <div class="modal-panel" role="dialog" aria-modal="true" aria-label="Search site">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
        <span class="eyebrow" style="margin:0">// quick jump · apps, websites, reels & articles</span>
        <button type="button" class="btn btn--secondary btn--sm" id="close-search">Esc</button>
      </div>
      <div class="inline-search" style="max-width:none;">
        <span class="inline-search__icon">${ICONS.search}</span>
        <input type="search" id="global-search-input" placeholder="Search Tap Expense, Palaikari, Suno AI, Telegram..." autocomplete="off">
      </div>
      <div class="search-results" id="global-search-results"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const allReels = [...REELS, ...REELS_ALL.filter(r => !REELS.some(x => x.url === r.url))];
  const index = [
    ...APPS.map(a => ({ type: 'App', badge: 'accent', title: `${a.name} (${a.version})`, sub: a.short, href: resolvePath('apps/index.html') })),
    ...WEBSITES.map(w => ({ type: 'Website', badge: 'violet', title: w.name, sub: w.short, href: w.url, external: true })),
    ...allReels.map(r => ({ type: 'Reel', badge: 'pink', title: r.title, sub: r.likes ? `${r.likes} likes · ${r.tag}` : 'Instagram Reel', href: r.url, external: true })),
    ...ARTICLE_CATEGORIES.flatMap(cat => cat.articles.map(art => ({
      type: cat.name,
      badge: cat.accent,
      title: art.title,
      sub: art.excerpt,
      href: art.liveUrl,
      external: true
    })))
  ];

  const input = document.getElementById('global-search-input');
  const resultsEl = document.getElementById('global-search-results');

  function renderResults(q) {
    const query = q.trim().toLowerCase();
    const matches = query
      ? index.filter(item => `${item.title} ${item.sub} ${item.type}`.toLowerCase().includes(query)).slice(0, 10)
      : index.slice(0, 7);

    resultsEl.innerHTML = matches.length
      ? matches.map(m => `
          <a class="search-item" href="${m.href}" ${m.external ? 'target="_blank" rel="noopener"' : ''}>
            <div style="min-width:0">
              <div style="font-weight:600; font-size:0.94rem;">${m.title}</div>
              <div style="font-size:0.8rem; color:var(--ink-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${m.sub}</div>
            </div>
            <span class="badge badge--${m.badge}">${m.type}</span>
          </a>
        `).join('')
      : `<div style="padding:20px; text-align:center; color:var(--ink-muted);">No matches found for "${q}".</div>`;
  }

  const openModal = () => {
    modal.classList.add('is-open');
    renderResults(input.value);
    setTimeout(() => input.focus(), 40);
  };
  const closeModal = () => modal.classList.remove('is-open');

  document.getElementById('open-search')?.addEventListener('click', openModal);
  document.getElementById('close-search')?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  input.addEventListener('input', () => renderResults(input.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      modal.classList.contains('is-open') ? closeModal() : openModal();
    } else if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* ---------- Buy me a coffee / Support my work ---------- */
function initCoffeeModal() {
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.id = 'coffee-modal';
  modal.innerHTML = `
    <div class="modal-panel coffee-panel" role="dialog" aria-modal="true" aria-label="Support my work">
      <button type="button" class="coffee-close" id="close-coffee" aria-label="Close">&times;</button>
      <h2>Enjoying my work?</h2>
      <p>Everything here is free. Your tips keep it going.</p>
      <div class="coffee-upi-row">
        <span class="coffee-upi-id">deepakdeon@ptyes</span>
        <button type="button" class="btn btn--secondary btn--sm" id="copy-upi">Copy</button>
      </div>
      <a class="coffee-upi" href="upi://pay?pa=deepakdeon@ptyes&amp;pn=DeonWrites&amp;cu=INR&amp;tn=DeonWrites%20Support">Pay by UPI</a>
      <a class="coffee-buy" href="https://buymeacoffee.com/deepakdeon" target="_blank" rel="noopener">☕ Buy me a coffee</a>
    </div>
  `;
  document.body.appendChild(modal);

  const openModal = (e) => { if (e) e.preventDefault(); modal.classList.add('is-open'); };
  const closeModal = () => modal.classList.remove('is-open');

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-coffee-open]');
    if (trigger) openModal(e);
  });
  document.getElementById('close-coffee').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  const copyBtn = document.getElementById('copy-upi');
  copyBtn.addEventListener('click', async () => {
    const upiId = 'deepakdeon@ptyes';
    try {
      await navigator.clipboard.writeText(upiId);
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = upiId;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copyBtn.textContent = 'Copied ✓';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
  });
}

/* ---------- Stat count-up ---------- */
function initCountUp() {
  const els = Array.from(document.querySelectorAll('[data-count]'));
  if (!els.length) return;
  const animate = (el) => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const dur = 1100;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(animate);
  }
}

/* ---------- Scroll choreography: progress bar, nav state, hero parallax ---------- */
function initScrollFx() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.id = 'scroll-progress';
  document.body.appendChild(progress);
  const header = document.querySelector('.site-header');
  const heroTitle = document.querySelector('.hero-title');
  const hero = document.querySelector('.hero');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = max > 0 ? `${(y / max) * 100}%` : '0%';
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (heroTitle && hero && y < hero.offsetHeight) {
        heroTitle.style.transform = `translateY(${y * 0.12}px)`;
      }
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Boot ---------- */
initTheme();
document.addEventListener('DOMContentLoaded', () => {
  renderChrome();
  applyTheme(localStorage.getItem('deon_theme') || 'dark');
  initGlobalSearch();
  initCoffeeModal();
  initReveal();
  initCountUp();
  initScrollFx();
});
