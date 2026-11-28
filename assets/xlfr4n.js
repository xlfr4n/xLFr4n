(() => {
  'use strict';

  const doc = document;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.documentElement.classList.add('js');

  // Keep the footer year current without requiring a build step.
  const year = String(new Date().getFullYear());
  doc.querySelectorAll('[data-year]').forEach((node) => { node.textContent = year; });

  // Mark the current section/page where a conventional nav is present.
  const currentPath = window.location.pathname.replace(/\/+$/, '/') || '/';
  doc.querySelectorAll('.navlinks a, .primary-nav a').forEach((link) => {
    try {
      const target = new URL(link.href, window.location.href);
      if (target.origin === window.location.origin && target.pathname.replace(/\/+$/, '/') === currentPath) {
        link.setAttribute('aria-current', 'page');
      }
    } catch { /* Ignore malformed or non-navigation links. */ }
  });

  // Mobile navigation: closes after selection, Escape or an outside click.
  const menuButton = doc.querySelector('.menu-toggle');
  const navigation = doc.querySelector('#primary-nav');
  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir navegación');
      navigation.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(opening));
      menuButton.setAttribute('aria-label', opening ? 'Cerrar navegación' : 'Abrir navegación');
      navigation.classList.toggle('is-open', opening);
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    doc.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
    doc.addEventListener('click', (event) => {
      if (menuButton.getAttribute('aria-expanded') === 'true' && !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // Reveal motion is progressive enhancement; content remains visible without JS/Observer.
  const revealItems = [...doc.querySelectorAll('.reveal')];
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Rotate a short list of disciplines without moving or hiding the main message.
  const rotator = doc.querySelector('[data-rotator]');
  if (rotator && !reducedMotion) {
    const phrases = ['OSINT con trazabilidad', 'Linux y sistemas', 'desarrollo con criterio', 'seguridad en laboratorios autorizados'];
    let index = 0;
    window.setInterval(() => {
      index = (index + 1) % phrases.length;
      rotator.style.opacity = '0';
      window.setTimeout(() => {
        rotator.textContent = phrases[index];
        rotator.style.opacity = '1';
      }, 240);
    }, 3600);
  }

  // Project filtering works for both category chips and technology chips.
  const projectGrid = doc.querySelector('#project-grid');
  const count = doc.querySelector('#project-count');
  const empty = doc.querySelector('#empty-projects');
  const tagFilters = [...doc.querySelectorAll('.tag-list [data-tag]')];
  const cards = projectGrid ? [...projectGrid.querySelectorAll('.project-card')] : [];
  const filterButtons = [...doc.querySelectorAll('.filter-chip[data-filter]')];
  if (projectGrid && cards.length) {
    const applyFilter = (filter, mode = 'category') => {
      let visible = 0;
      cards.forEach((card) => {
        const category = card.dataset.category || '';
        const tags = (card.dataset.tags || '').toLowerCase().split(/\s+/);
        const match = mode === 'tag'
          ? tags.includes(filter.toLowerCase())
          : filter === 'all' || category === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterButtons.forEach((button) => {
        const active = mode === 'category' && button.dataset.filter === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      tagFilters.forEach((button) => {
        const active = mode === 'tag' && button.dataset.tag === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (count) count.textContent = `${visible} ${visible === 1 ? 'proyecto' : 'proyectos'}`;
      if (empty) empty.hidden = visible !== 0;
    };
    filterButtons.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all')));
    tagFilters.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.tag || '', 'tag')));
  }

  // Add a small, friendly acknowledgement to the Bildu8 easter egg from the terminal.
  const terminalOutput = doc.querySelector('#out');
  if (terminalOutput && !terminalOutput.dataset.bilduHint) {
    terminalOutput.dataset.bilduHint = 'ready';
  }
})();
