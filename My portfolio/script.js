/**
 * ================================================================
 *  script.js — PORTFOLIO JAVASCRIPT
 *  Martha Benyamin | AI & Data Science Portfolio
 * ================================================================
 *  This file reads from `PORTFOLIO` (defined in data.js) and:
 *    1. Renders all dynamic content into the HTML shell
 *    2. Runs the neural network canvas animation
 *    3. Handles typing effect, scroll reveals, skill bar animations
 *    4. Manages dark/light theme toggle
 *    5. Handles navigation (active states, hamburger menu)
 *    6. Animates language ring charts
 *    7. Handles the contact form (mailto fallback)
 *    8. Controls back-to-top button visibility
 *
 *  To update content: edit data.js only.
 *  To change behaviour: edit this file.
 * ================================================================
 */

/* ================================================================
   UTILITY HELPERS
   ================================================================ */

/** Shorthand querySelector */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
/** Shorthand querySelectorAll */
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/** Create an element with optional class and inner HTML */
function el(tag, cls, html = '') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}


/* ================================================================
   1. NAVIGATION — render links & controls
   ================================================================ */

function initNav() {
  const { personal, navLinks } = PORTFOLIO;

  // Logo initials
  $('#nav-logo').textContent = personal.initials;

  // Desktop links
  const navEl   = $('#nav-links');
  const mobileEl = $('#nav-mobile');

  navLinks.forEach(({ label, href }) => {
    const li = el('li');
    const a  = el('a'); a.href = href; a.textContent = label;
    li.appendChild(a);
    navEl.appendChild(li);

    // Duplicate for mobile drawer
    const ma = el('a'); ma.href = href; ma.textContent = label;
    ma.addEventListener('click', closeMobileMenu);
    mobileEl.appendChild(ma);
  });

  // Hamburger toggle
  const hamburger = $('#hamburger');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileEl.classList.toggle('open');
  });

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileEl.classList.remove('open');
  }

  // Active link on scroll
  const sections = $$('section[id]');
  function updateActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = $(`a[href="#${id}"]`, navEl);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // Navbar background on scroll
  window.addEventListener('scroll', () => {
    $('#navbar').classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}


/* ================================================================
   2. THEME TOGGLE — dark ↔ light
   ================================================================ */

function initTheme() {
  const btn  = $('#theme-toggle');
  const icon = $('#theme-icon');
  const root = document.documentElement;

  // Restore saved preference
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(saved);

  btn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('portfolio-theme', theme);
  }
}


/* ================================================================
   3. HERO SECTION — render content
   ================================================================ */

function renderHero() {
  const { personal, hero } = PORTFOLIO;

  $('#hero-greeting').textContent = hero.greeting;

  // Name with gradient on last name
  const parts = personal.name.split(' ');
  const first = parts.slice(0, -1).join(' ');
  const last  = parts[parts.length - 1];
  $('#hero-name').innerHTML = `${first} <span class="name-gradient">${last}</span>`;

  $('#hero-bio').textContent = hero.bio;

  // CTA buttons
  hero.ctas.forEach(({ label, href, icon, style, target }) => {
    const a = el('a', `btn btn-${style}`);
    a.href = href;
    a.innerHTML = `<i class="${icon}"></i> ${label}`;
    if (target) a.target = target;
    if (target === '_blank') a.rel = 'noopener noreferrer';
    $('#hero-ctas').appendChild(a);
  });
}


/* ================================================================
   4. TYPING EFFECT — cycles through hero.typingStrings
   ================================================================ */

function initTyping() {
  const strings = PORTFOLIO.hero.typingStrings;
  const target  = $('#typing-target');
  let   si = 0; // string index
  let   ci = 0; // char index
  let   deleting = false;
  const SPEED_TYPE = 70;
  const SPEED_DEL  = 35;
  const PAUSE_END  = 1800;
  const PAUSE_START = 400;

  function tick() {
    const current = strings[si];
    if (deleting) {
      target.textContent = current.slice(0, ci--);
      if (ci < 0) {
        deleting = false;
        si = (si + 1) % strings.length;
        setTimeout(tick, PAUSE_START);
        return;
      }
      setTimeout(tick, SPEED_DEL);
    } else {
      target.textContent = current.slice(0, ci++);
      if (ci > current.length) {
        deleting = true;
        setTimeout(tick, PAUSE_END);
        return;
      }
      setTimeout(tick, SPEED_TYPE);
    }
  }
  tick();
}


/* ================================================================
   5. NEURAL NETWORK CANVAS — animated background in hero
   ================================================================ */

function initNeuralCanvas() {
  const canvas = $('#neural-canvas');
  const ctx    = canvas.getContext('2d');

  let nodes  = [];
  let width, height;
  const NODE_COUNT = 55;
  const MAX_DIST   = 160;

  function resize() {
    width  = canvas.width  = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    buildNodes();
  }

  function buildNodes() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x:  Math.random() * width,
      y:  Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r:  Math.random() * 2 + 1,
    }));
  }

  function getColor() {
    // Adapt to current theme
    return document.documentElement.getAttribute('data-theme') === 'light'
      ? '37,99,235' : '6,182,212';
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const col = getColor();

    // Update positions & bounce
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > width)  n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    });

    // Draw edges
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          const alpha = (1 - d / MAX_DIST) * 0.5;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(${col},${alpha})`;
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},0.8)`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}


/* ================================================================
   6. ABOUT SECTION — render content
   ================================================================ */

function renderAbout() {
  const { personal, about, education } = PORTFOLIO;

  // Avatar initials
  if (personal.photo) {
  $('#avatar-initials').innerHTML = 
    `<img src="${personal.photo}" alt="${personal.name}" 
     style="width:100%;height:75%;border-radius:50%;object-fit:cover;"/>`;
} else {
  $('#avatar-initials').textContent = personal.initials;
}

  // Stats pills
  const statsEl = $('#about-stats');
  about.stats.forEach(({ value, label }) => {
    const pill = el('div', 'stat-pill',
      `<span class="stat-val">${value}</span><span class="stat-label">${label}</span>`);
    statsEl.appendChild(pill);
  });

  // About body
  $('#about-body').textContent = about.body;

  // Education card
  $('#edu-card').innerHTML = `
    <div class="edu-icon"><i class="${education.icon}"></i></div>
    <div class="edu-details">
      <h3>${education.institution}</h3>
      <p style="font-size:0.88rem;margin:0;">${education.degree}</p>
      <div class="edu-meta">
        <span class="edu-tag">${education.major}</span>
        <span class="edu-tag">${education.status}</span>
        <span class="edu-tag">GPA ${education.gpa}</span>
      </div>
    </div>
  `;
}


/* ================================================================
   7. SKILLS SECTION — render groups
   ================================================================ */

function renderSkills() {
  const grid = $('#skills-grid');
  PORTFOLIO.skills.forEach(group => {
    const card = el('div', 'skill-group-card reveal');
    const isSoft = group.group === 'Soft Skills';

    let itemsHTML = '';
    if (group.type === 'bars') {
      itemsHTML = group.items.map(item => `
        <div class="skill-bar-item">
          <div class="skill-bar-label">
            <span>${item.name}</span><span>${item.level}%</span>
          </div>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" data-level="${item.level}"></div>
          </div>
        </div>
      `).join('');
    } else {
      const tagClass = isSoft ? 'skill-tag soft' : 'skill-tag';
      itemsHTML = `<div class="skill-tags">${
        group.items.map(i => `<span class="${tagClass}">${i.name}</span>`).join('')
      }</div>`;
    }

    card.innerHTML = `
      <div class="skill-group-header">
        <div class="skill-group-icon"><i class="${group.icon}"></i></div>
        <h3>${group.group}</h3>
      </div>
      ${itemsHTML}
    `;

    grid.appendChild(card);
  });
}

/**
 * Animate skill bars when they enter the viewport.
 * Called from the scroll reveal observer.
 */
function animateSkillBars(container) {
  $$('.skill-bar-fill', container).forEach(bar => {
    bar.style.width = bar.dataset.level + '%';
  });
}


/* ================================================================
   8. PROJECTS SECTION — render cards
   ================================================================ */

function renderProjects() {
  const grid = $('#projects-grid');
  PORTFOLIO.projects.forEach(p => {
    const card = el('div', 'project-card reveal');
    const techHTML = p.tech.map(t => `<span class="tech-badge">${t}</span>`).join('');
    card.innerHTML = `
      <div class="project-icon-wrap ${p.accent}"><i class="${p.icon}"></i></div>
      <h3>${p.title}</h3>
      <div class="project-tech">${techHTML}</div>
      <p>${p.description}</p>
      <a href="${p.link}" class="project-link" target="_blank" rel="noopener noreferrer">
        View Project <i class="fas fa-arrow-right"></i>
      </a>
    `;
    grid.appendChild(card);
  });
}


/* ================================================================
   9. CERTIFICATIONS SECTION — render timeline
   ================================================================ */

function renderCertifications() {
  const { certifications } = PORTFOLIO;
  const timeline = $('#cert-timeline');

  certifications.groups.forEach(group => {
    const groupEl = el('div', 'cert-group reveal');
    const cardsHTML = group.items.map(item => `
      <div class="cert-card">
        <div>
          <div class="cert-card-title">${item.title}</div>
          ${item.org ? `<div class="cert-card-org">${item.org}</div>` : ''}
        </div>
        <span class="cert-year">${item.year}</span>
      </div>
    `).join('');

    groupEl.innerHTML = `
      <div class="cert-group-title">
        <i class="${group.icon}"></i>${group.group}
      </div>
      <div class="cert-cards">${cardsHTML}</div>
    `;
    timeline.appendChild(groupEl);
  });

  // View all link
  $('#cert-cta').innerHTML = `
    <a href="${certifications.driveLink}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
      <i class="fas fa-external-link-alt"></i> View All Certificates
    </a>
  `;
}


/* ================================================================
   10. LANGUAGES SECTION — render ring charts
   ================================================================ */

function renderLanguages() {
  const grid = $('#languages-grid');
  PORTFOLIO.languages.forEach(lang => {
    const card = el('div', 'lang-card reveal');
    const R    = 40; // circle radius
    const C    = 2 * Math.PI * R; // circumference

    card.innerHTML = `
      <div class="lang-flag">${lang.flag}</div>
      <div class="lang-ring">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle class="lang-ring-track" cx="50" cy="50" r="${R}" />
          <circle class="lang-ring-fill"
            cx="50" cy="50" r="${R}"
            stroke="url(#lang-grad-${lang.name})"
            stroke-dasharray="${C}"
            stroke-dashoffset="${C}"
            data-level="${lang.level}"
            data-circ="${C}"
          />
          <defs>
            <linearGradient id="lang-grad-${lang.name}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#06B6D4"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="lang-ring-text">
          ${lang.level}%<span>proficiency</span>
        </div>
      </div>
      <h3>${lang.name}</h3>
      <p>${lang.label}</p>
    `;
    grid.appendChild(card);
  });
}

/** Animate a language ring into its target value */
function animateLangRing(card) {
  const fill = $('.lang-ring-fill', card);
  if (!fill || fill.dataset.animated) return;
  fill.dataset.animated = '1';
  const level = parseFloat(fill.dataset.level);
  const circ  = parseFloat(fill.dataset.circ);
  fill.style.strokeDashoffset = circ - (circ * level / 100);
}


/* ================================================================
   11. CONTACT SECTION — render cards & form
   ================================================================ */

function renderContact() {
  const { contact, personal } = PORTFOLIO;

  $('#contact-subtitle').textContent = contact.subtitle;

  // Info cards
  const infoEl = $('#contact-info');
  contact.cards.forEach(card => {
    const wrap = card.href ? el('a', 'contact-card reveal') : el('div', 'contact-card reveal');
    if (card.href) { wrap.href = card.href; if (card.target) wrap.target = card.target; }
    wrap.innerHTML = `
      <div class="contact-card-icon"><i class="${card.icon}"></i></div>
      <div>
        <span class="contact-card-label">${card.label}</span>
        <div class="contact-card-value">${card.value}</div>
      </div>
    `;
    infoEl.appendChild(wrap);
  });

  // Form submit — opens mailto (works without a server)
  $('#form-send').addEventListener('click', () => {
    const name    = $('#cf-name').value.trim();
    const email   = $('#cf-email').value.trim();
    const message = $('#cf-message').value.trim();
    const note    = $('#form-note');

    // Basic validation
    if (!name || !email || !message) {
      note.textContent = '⚠️ Please fill in all fields.';
      note.style.color = '#F87171';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = '⚠️ Please enter a valid email address.';
      note.style.color = '#F87171';
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;

    note.textContent = '✅ Opening your email client…';
    note.style.color = '';
  });
}


/* ================================================================
   12. FOOTER — render content
   ================================================================ */

function renderFooter() {
  const { footer } = PORTFOLIO;

  $('#footer-copy').innerHTML = `© ${new Date().getFullYear()} ${footer.copy}`;

  const linksEl = $('#footer-links');
  footer.links.forEach(({ label, href, icon, target }) => {
    const a = el('a');
    a.href  = href;
    a.title = label;
    a.innerHTML = `<i class="${icon}"></i>`;
    if (target) { a.target = target; a.rel = 'noopener noreferrer'; }
    linksEl.appendChild(a);
  });
}


/* ================================================================
   13. SCROLL REVEAL — IntersectionObserver
   ================================================================ */

function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        // Trigger skill bar animations when the skills section becomes visible
        if (entry.target.closest('#skills')) {
          animateSkillBars(entry.target);
        }

        // Trigger language ring animations
        if (entry.target.classList.contains('lang-card')) {
          animateLangRing(entry.target);
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  // Observe every .reveal element (added after content is rendered)
  $$('.reveal').forEach(el => observer.observe(el));
}


/* ================================================================
   14. BACK TO TOP BUTTON
   ================================================================ */

function initBackToTop() {
  const btn = $('#back-to-top');
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
}


/* ================================================================
   INITIALISATION — run everything in order
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Render all content from data.js
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderCertifications();
  renderLanguages();
  renderContact();
  renderFooter();

  // 2. Set up behaviours
  initNav();
  initTheme();
  initTyping();
  initNeuralCanvas();
  initBackToTop();

  // 3. Scroll reveals — must run after content is in the DOM
  initScrollReveal();

});
