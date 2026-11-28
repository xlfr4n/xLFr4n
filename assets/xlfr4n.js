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
    const closeMenu = (restoreFocus = false) => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir navegación');
      navigation.classList.remove('is-open');
      doc.body.classList.remove('menu-open');
      if (restoreFocus) menuButton.focus();
    };
    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(opening));
      menuButton.setAttribute('aria-label', opening ? 'Cerrar navegación' : 'Abrir navegación');
      navigation.classList.toggle('is-open', opening);
      doc.body.classList.toggle('menu-open', opening && window.matchMedia('(max-width: 720px)').matches);
      if (opening && window.matchMedia('(max-width: 720px)').matches) {
        const firstLink = navigation.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    doc.addEventListener('keydown', (event) => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true); });
    doc.addEventListener('click', (event) => {
      if (menuButton.getAttribute('aria-expanded') === 'true' && !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720 && menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
    }, { passive: true });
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

  // Project filtering works for category chips and technology chips.
  const projectGrid = doc.querySelector('#project-grid');
  const count = doc.querySelector('#project-count');
  const empty = doc.querySelector('#empty-projects');
  const tagFilters = [...doc.querySelectorAll('.tag-list [data-tag]')];
  const projectSearch = doc.querySelector("#project-search");
  let activeFilter = "all", activeMode = "category";
  const cards = projectGrid ? [...projectGrid.querySelectorAll('.project-card')] : [];
  const filterButtons = [...doc.querySelectorAll('.filter-chip[data-filter]')];
  if (projectGrid && cards.length) {
    const applyFilter = (filter, mode = 'category', updateHash = true) => {
      activeFilter = filter; activeMode = mode;
      const query = (projectSearch?.value || '').trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const category = card.dataset.category || '';
        const tags = (card.dataset.tags || '').toLowerCase().split(/\s+/);
        const filterMatch = mode === 'tag' ? tags.includes(filter.toLowerCase()) : filter === 'all' || category === filter;
        const searchMatch = !query || card.textContent.toLowerCase().includes(query) || tags.some((tag) => tag.includes(query));
        const match = filterMatch && searchMatch;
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
      if (updateHash) history.replaceState(null, '', '#filter=' + encodeURIComponent(mode + ':' + filter));
    };
    filterButtons.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all')));
    projectSearch?.addEventListener('input', () => applyFilter(activeFilter, activeMode));
    const savedFilter = new URLSearchParams(location.hash.slice(1)).get('filter');
    if (savedFilter) { const [mode, filter] = savedFilter.split(':'); if (['category','tag'].includes(mode) && filter) applyFilter(filter, mode, false); }
    tagFilters.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.tag || '', 'tag')));
  }

  // Add a small, friendly acknowledgement to the Bildu8 easter egg from the terminal.
  const terminalOutput = doc.querySelector('#out');
  if (terminalOutput && !terminalOutput.dataset.bilduHint) {
    terminalOutput.dataset.bilduHint = 'ready';
  }

  const themeKey = 'xlfr4n-theme';
  const header = doc.querySelector('.site-header, .nav');
  let themeButton = doc.querySelector('.theme-toggle');
  const applyTheme = (theme) => {
    const next = theme === 'light' ? 'light' : 'dark';
    doc.documentElement.dataset.theme = next;
    try { localStorage.setItem(themeKey, next); } catch { /* Storage may be disabled. */ }
    if (themeButton) {
      themeButton.setAttribute('aria-label', next === 'light' ? 'Activar modo oscuro' : 'Activar modo claro');
      themeButton.setAttribute('aria-pressed', String(next === 'light'));
      const glyph = themeButton.querySelector('[aria-hidden="true"]');
      if (glyph) glyph.textContent = next === 'light' ? '☾' : '☼';
    }
  };
  if (header && !themeButton) {
    themeButton = doc.createElement('button');
    themeButton.className = 'theme-toggle';
    themeButton.type = 'button';
    themeButton.innerHTML = '<span aria-hidden="true">☼</span><span class="sr-only">Cambiar tema</span>';
    header.append(themeButton);
  }
  if (themeButton) {
    applyTheme(doc.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    themeButton.addEventListener('click', () => applyTheme(doc.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
  }

[...doc.querySelectorAll('[data-copy-email]')];
  let toast=doc.querySelector('#copy-toast');
  if(copyButtons.length&&!toast){
    toast=doc.createElement('div');toast.id='copy-toast';toast.className='copy-toast';
    toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');toast.setAttribute('aria-atomic','true');
    doc.body.append(toast);
  }
  let toastTimer=0;
  const showToast=(message)=>{
    if(!toast)return;toast.textContent=message;toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);toastTimer=window.setTimeout(()=>toast.classList.remove('is-visible'),2600);
  };
  const fallbackCopy=(value)=>{
    const field=doc.createElement('textarea');field.value=value;field.setAttribute('readonly','');
    field.style.position='fixed';field.style.opacity='0';doc.body.append(field);field.select();
    const copied=doc.execCommand&&doc.execCommand('copy');field.remove();return Boolean(copied);
  };
  copyButtons.forEach((button)=>button.addEventListener('click',async()=>{
    const email=button.dataset.email||'';if(!email)return;
    try{
      if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(email);
      else if(!fallbackCopy(email))throw new Error('Clipboard unavailable');
      showToast('¡Correo copiado!');
    }catch{
      if(fallbackCopy(email))showToast('¡Correo copiado!');
      else showToast('No se pudo copiar el correo.');
    }
  }));


  // Client-side writeup search and category filters.
  const writeupCards = [...doc.querySelectorAll('[data-writeup]')];
  const writeupSearch = doc.querySelector('#writeup-search');
  const writeupFilters = [...doc.querySelectorAll('[data-writeup-filter]')];
  let writeupCategory = 'all';
  const filterWriteups = () => {
    const query = (writeupSearch?.value || '').trim().toLowerCase();
    let visible = 0;
    writeupCards.forEach((card) => {
      const categoryMatch = writeupCategory === 'all' || card.dataset.category === writeupCategory;
      const searchMatch = !query || (card.dataset.search + ' ' + card.textContent).toLowerCase().includes(query);
      card.hidden = !(categoryMatch && searchMatch);
      if (!card.hidden) visible += 1;
    });
    writeupFilters.forEach((button) => {
      const active = button.dataset.writeupFilter === writeupCategory;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const countNode = doc.querySelector('#writeup-count');
    if (countNode) countNode.textContent = String(visible) + (visible === 1 ? ' publicación' : ' publicaciones');
  };
  writeupFilters.forEach((button) => button.addEventListener('click', () => { writeupCategory = button.dataset.writeupFilter || 'all'; filterWriteups(); }));
  writeupSearch?.addEventListener('input', filterWriteups);

  const articleBody=doc.querySelector('.article-body');
  if(articleBody){
    const words=articleBody.textContent.trim().split(/\s+/).filter(Boolean).length;
    const minutes=Math.max(1,Math.ceil(words/220));
    doc.querySelectorAll('[data-reading-time]').forEach((node)=>{node.textContent=minutes+' min de lectura';});
  }


  // Lightweight global command palette. Content is derived from existing local links.
  const siteHeader = doc.querySelector('.site-header');
  if (siteHeader) {
    const openPaletteButton = doc.createElement('button');
    openPaletteButton.type = 'button';
    openPaletteButton.className = 'command-open';
    openPaletteButton.textContent = '⌘K';
    openPaletteButton.setAttribute('aria-label', 'Abrir búsqueda global');
    siteHeader.insertBefore(openPaletteButton, siteHeader.querySelector('.header-cta'));
    const dialog = doc.createElement('dialog');
    dialog.className = 'command-dialog';
    dialog.setAttribute('aria-labelledby', 'command-title');
    const panel = doc.createElement('div');
    panel.className = 'command-panel';
    const title = doc.createElement('h2');
    title.id = 'command-title';
    title.textContent = 'Buscar en xLFr4n';
    const input = doc.createElement('input');
    input.type = 'search';
    input.className = 'command-input';
    input.placeholder = 'Proyectos, writeups o secciones…';
    input.setAttribute('aria-label', 'Buscar en el sitio');
    const results = doc.createElement('div');
    results.className = 'command-results';
    results.setAttribute('role', 'listbox');
    const close = doc.createElement('button');
    close.type = 'button';
    close.className = 'command-close';
    close.textContent = 'Cerrar · Esc';
    panel.append(title, input, results, close);
    dialog.append(panel);
    doc.body.append(dialog);
    const entries = [];
    doc.querySelectorAll('.project-card, .research-card, .primary-nav a, .footer-links a').forEach((node) => {
      const link = node.matches('a') ? node : node.querySelector('a');
      const label = node.matches('a') ? node.textContent.trim() : (node.querySelector('h3')?.textContent || node.querySelector('h2')?.textContent || '').trim();
      if (!link || !label || !link.getAttribute('href')) return;
      entries.push({ label, href: link.getAttribute('href'), keywords: node.textContent.toLowerCase() });
    });
    const renderResults = () => {
      const query = input.value.trim().toLowerCase();
      results.replaceChildren();
      entries.filter((entry) => !query || (entry.label + ' ' + entry.keywords).toLowerCase().includes(query)).slice(0, 12).forEach((entry) => {
        const link = doc.createElement('a');
        link.className = 'command-result';
        link.href = entry.href;
        link.setAttribute('role', 'option');
        link.textContent = entry.label;
        results.append(link);
      });
      if (!results.childElementCount) {
        const empty = doc.createElement('p');
        empty.className = 'command-empty';
        empty.textContent = 'No se encontraron resultados.';
        results.append(empty);
      }
    };
    const openPalette = () => {
      if (!dialog.open) dialog.showModal();
      renderResults();
      input.focus();
    };
    openPaletteButton.addEventListener('click', openPalette);
    close.addEventListener('click', () => dialog.close());
    input.addEventListener('input', renderResults);
    results.addEventListener('click', (event) => {
      if (event.target.closest('a')) dialog.close();
    });
    doc.addEventListener('keydown', (event) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(doc.activeElement?.tagName || '');
      if ((event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !typing)) {
        event.preventDefault();
        openPalette();
      }
      if (event.key === 'Tab' && dialog.open) {
        const focusable = [...dialog.querySelectorAll('input,button,a[href]')].filter((el) => !el.disabled);
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && doc.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && doc.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  }

  // Search and hash-persisted category/tag filters for project cards.
  const projectSearch = doc.querySelector('#project-search');

})();
