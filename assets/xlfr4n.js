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

  const typewriter = doc.querySelector('[data-typewriter]');
  if (typewriter && !reducedMotion) {
    const phrase = typewriter.textContent.trim();
    typewriter.setAttribute('aria-label', phrase);
    typewriter.textContent = '';
    let pos = 0;
    const typeNext = () => {
      pos += 1;
      typewriter.textContent = phrase.slice(0, pos);
      if (pos < phrase.length) window.setTimeout(typeNext, 68);
    };
    window.setTimeout(typeNext, 280);
  }

  const networkCanvas = doc.querySelector('[data-network]');
  if (networkCanvas && !reducedMotion) {
    const ctx = networkCanvas.getContext('2d', { alpha: true });
    if (ctx) {
      let width=0,height=0,particles=[],frame=0,inView=true;
      const resize=()=>{
        const rect=networkCanvas.getBoundingClientRect();
        width=Math.max(1,rect.width);height=Math.max(1,rect.height);
        const ratio=Math.min(window.devicePixelRatio||1,1.5);
        networkCanvas.width=Math.round(width*ratio);networkCanvas.height=Math.round(height*ratio);
        ctx.setTransform(ratio,0,0,ratio,0,0);
        const total=Math.min(56,Math.max(20,Math.round(width*height/22000)));
        particles=Array.from({length:total},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22}));
      };
      const draw=()=>{
        frame=0;if(!inView||doc.hidden)return;
        ctx.clearRect(0,0,width,height);
        particles.forEach((p,i)=>{
          p.x+=p.vx;p.y+=p.vy;
          if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;
          for(let j=i+1;j<particles.length;j+=1){
            const q=particles[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy);
            if(d<138){ctx.strokeStyle='rgba(34,211,238,'+((1-d/138)*.19)+')';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
          }
          ctx.fillStyle='rgba(147,224,255,.72)';ctx.beginPath();ctx.arc(p.x,p.y,1.25,0,Math.PI*2);ctx.fill();
        });
        frame=window.requestAnimationFrame(draw);
      };
      const start=()=>{if(!frame&&inView&&!doc.hidden)frame=window.requestAnimationFrame(draw);};
      const stop=()=>{if(frame)window.cancelAnimationFrame(frame);frame=0;};
      resize();
      if('IntersectionObserver' in window){
        const observerCanvas=new IntersectionObserver((entries)=>{inView=entries.some((entry)=>entry.isIntersecting);if(inView)start();else stop();},{threshold:.01});
        observerCanvas.observe(networkCanvas);
      }
      window.addEventListener('resize',()=>{resize();start();},{passive:true});
      doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop();else start();});
      start();
    }
  }

  const copyButtons=[...doc.querySelectorAll('[data-copy-email]')];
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

  const articleBody=doc.querySelector('.article-body');
  if(articleBody){
    const words=articleBody.textContent.trim().split(/\s+/).filter(Boolean).length;
    const minutes=Math.max(1,Math.ceil(words/220));
    doc.querySelectorAll('[data-reading-time]').forEach((node)=>{node.textContent=minutes+' min de lectura';});
  }

})();
