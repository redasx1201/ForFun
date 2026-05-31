/*
  Logo SVG — viewBox "0 0 260 80":
  All A-mark y-coords shifted down +6 for top breathing room.
  A mark occupies x:0-120, y:6-74. Text starts x:126.
*/

/* Light background version */
const LOGO_SVG = `
<svg class="logo-svg" viewBox="0 0 260 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- A left leg -->
  <path d="M2 70 L21 70 L55 14 L45 14 Z" fill="#1aabe2"/>
  <!-- A right leg -->
  <path d="M93 70 L112 70 L78 14 L68 14 Z" fill="#1aabe2"/>
  <!-- Speed lines -->
  <path d="M0 40 C9 38 20 37 31 36.5 L31 33 C20 32.5 9 33.5 0 35.5 Z" fill="#1aabe2"/>
  <path d="M0 47 C10 45 22 43.5 33 43 L33 39.5 C22 39.5 10 41 0 43 Z" fill="#1aabe2"/>
  <path d="M3 54 C13 52 25 50.5 37 50 L37 46.5 C25 46.5 13 48 3 50 Z" fill="#1aabe2"/>
  <!-- Arrow bar -->
  <path d="M26 32 L102 32 L111 39 L102 46 L26 46 Z" fill="#1aabe2"/>
  <!-- Arrowhead -->
  <polygon points="100,24 120,39 100,54" fill="#1aabe2"/>
  <!-- Wordmark -->
  <text x="130" y="51" font-family="'Syne','Inter',system-ui,sans-serif" font-weight="800" font-size="13" letter-spacing="2.4" fill="#0d1f2d">ADCENTIVES WEST</text>
</svg>`;

/* Dark footer version */
const LOGO_SVG_WHITE = `
<svg class="logo-svg-white" viewBox="0 0 260 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M2 70 L21 70 L55 14 L45 14 Z" fill="#1aabe2"/>
  <path d="M93 70 L112 70 L78 14 L68 14 Z" fill="#1aabe2"/>
  <path d="M0 40 C9 38 20 37 31 36.5 L31 33 C20 32.5 9 33.5 0 35.5 Z" fill="#1aabe2"/>
  <path d="M0 47 C10 45 22 43.5 33 43 L33 39.5 C22 39.5 10 41 0 43 Z" fill="#1aabe2"/>
  <path d="M3 54 C13 52 25 50.5 37 50 L37 46.5 C25 46.5 13 48 3 50 Z" fill="#1aabe2"/>
  <path d="M26 32 L102 32 L111 39 L102 46 L26 46 Z" fill="#1aabe2"/>
  <polygon points="100,24 120,39 100,54" fill="#1aabe2"/>
  <text x="130" y="51" font-family="'Syne','Inter',system-ui,sans-serif" font-weight="800" font-size="13" letter-spacing="2.4" fill="rgba(255,255,255,.82)">ADCENTIVES WEST</text>
</svg>`;

function buildNav(activePage) {
  const pages = [
    { id: 'work',     label: 'Work',     href: 'work.html' },
    { id: 'services', label: 'Services', href: 'services.html' },
    { id: 'team',     label: 'Team',     href: 'team.html' },
    { id: 'contact',  label: 'Contact',  href: 'contact.html' },
  ];

  const links = pages.map(p =>
    `<li><a href="${p.href}" class="nav-link${activePage === p.id ? ' active' : ''}">${p.label}</a></li>`
  ).join('');

  return `
<header class="nav-wrap" id="nav">
  <nav class="nav-inner">
    <a href="index.html" class="logo" aria-label="Adcentives West">${LOGO_SVG}</a>
    <ul class="nav-links" id="navLinks">
      ${links}
      <li><a href="https://shop.adcentiveswest.com" class="nav-link nav-cta" target="_blank" rel="noopener">Shop Promo</a></li>
    </ul>
    <button class="hamburger" id="hamburger" aria-label="Toggle menu">
      <span></span><span></span><span></span>
    </button>
  </nav>
</header>`;
}

function buildFooter() {
  return `
<footer class="footer">
  <div class="container">
    <div class="footer-inner">
      <a href="index.html" class="logo" aria-label="Adcentives West">${LOGO_SVG_WHITE}</a>
      <nav class="footer-nav">
        <a href="work.html">Work</a>
        <a href="services.html">Services</a>
        <a href="team.html">Team</a>
        <a href="contact.html">Contact</a>
      </nav>
    </div>
    <p class="footer-copy">© 2024 Adcentives West · 40 W Gregson Ave, Salt Lake City, UT 84115 · 801.487.4123</p>
  </div>
</footer>`;
}

/* ── Shared JS behaviours ───────────────────────────────────── */
function initNav() {
  const nav       = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    })
  );
}

function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = parseInt(el.dataset.target, 10), dur = 1600, start = performance.now();
      const tick = now => {
        const t = Math.min((now - start) / dur, 1);
        el.textContent = Math.round((1 - Math.pow(1 - t, 3)) * target);
        if (t < 1) requestAnimationFrame(tick); else el.textContent = target;
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(el => obs.observe(el));
}

/* Write nav+footer into page and boot */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  const navEl = document.getElementById('nav-placeholder');
  if (navEl) navEl.outerHTML = buildNav(page);

  const footEl = document.getElementById('footer-placeholder');
  if (footEl) footEl.outerHTML = buildFooter();

  initNav();
  initReveal();
  initCounters();
});
