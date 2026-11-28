
(() => {
  const out=document.querySelector('#out'),input=document.querySelector('#cmd'),form=document.querySelector('#termform'),state=document.querySelector('#state');
  const commands={
    help:['comandos disponibles:','  about       identidad y objetivo','  whoami      quién es xLFr4n','  neofetch    resumen del laboratorio','  labs        mapa de laboratorios','  projects    lista de repositorios','  stack       tecnologías exploradas','  status      abrir el registro de proyectos','  writeups    abrir las notas técnicas','  evidence    listar fuentes verificables','  timeline    abrir cronología de proyectos','  platforms   estado de HackerOne y Bugcrowd','  htb         abrir perfil HTB','  contact     mostrar canales públicos','  play        abrir MICRODOOM','  github      abrir perfil de GitHub','  open NAME   abrir un repositorio conocido','  pwd / ls    ruta y contenido virtual','  date        fecha del navegador','  clear       limpiar terminal','  secret      desbloquear una capa oculta','  x           continuar la ruta oculta'],
    about:['xLFr4n // personal technical laboratory','','Entender → Construir → Comprobar → Automatizar → Documentar.','Pruebas antes que suposiciones. Reproducibilidad antes que magia.'],
    whoami:['xLFr4n','software · Linux · seguridad · análisis técnico · automatización'],
    neofetch:['       ⚡ xLFr4n','       --------------------------------','       SISTEMA   GitHub Pages','       TERMINAL  xLFr4n-web','       MÉTODO    CONSTRUIR / COMPROBAR','       ENFOQUE   sistemas · análisis · desarrollo web','                 OSINT · automatización · experimentos'],
    labs:['SISTEMAS       xLFr4n-Kali-BSPWM','OSINT          xLFr4n-OSINT','DATOS          xLFr4n-Habbo-Furni-Radar','PRODUCTO       FMCP Labs','EXPERIMENTO    MICRODOOM','QA NO OFICIAL  Bildu8'],
    projects:['Cargando proyectos públicos desde data/projects.json…'],
    evidence:['Cargando evidencias públicas desde data/evidence.json…'],
    htb:['Perfil público HTB enlazado; nivel y rango pendientes de verificación.'],
    timeline:['TIMELINE → ../timeline/'],
    platforms:['HackerOne: perfil pendiente de configurar.','Bugcrowd: perfil pendiente de configurar.'],
    contact:['Canales públicos: GitHub y correo.'],
    stack:['Linux · Bash · Python · JavaScript · TypeScript','HTML · CSS · Git · GitHub · Next.js','Las tecnologías listadas son herramientas utilizadas o exploradas, no certificaciones.'],
    status:['PROJECT REGISTER → ../proyectos/'],
    writeups:['FIELD NOTES → ../writeups/','Una nota publicada: procedencia y evidencia en xLFr4n-OSINT.'],
    play:['MICRODOOM → ../play/'],
    pwd:['/home/xLFr4n/lab'],
    ls:['README.md  BRAND.md  index.html','proyectos/  evidencia/  writeups/  terminal/  play/  data/'],
    date:[new Date().toString()],
    secret:['[ CAPA OCULTA ]','','El comité de calidad ha sido convocado.','Prueba: bildu8'],
    bildu8:['BILDU8 // COMITÉ DE CALIDAD NO OFICIAL','','Pregunta de auditoría: «¿Esto impresiona?»','Dictamen: necesito más pruebas.','Nota: la aprobación no sustituye a los tests.']
  };
  const loadJson=(path)=>fetch(path).then((response)=>{if(!response.ok)throw new Error('HTTP '+response.status);return response.json();}).catch(()=>[]);
  loadJson('../data/projects.json').then((items)=>{if(items.length)commands.projects=items.map((item)=>item.name+' — '+item.status);});
  loadJson('../data/evidence.json').then((items)=>{if(items.length)commands.evidence=items.map((item)=>item.claim+' — '+item.url);});
  loadJson('../data/htb.json').then((item)=>{if(item.profile_url)commands.htb=['Perfil público: '+item.profile_url,'Nivel y rango: pendientes de verificación.'];});
  loadJson('../data/security-platforms.json').then((item)=>{commands.platforms=['HackerOne: '+(item.hackerone?.profile_url||'perfil pendiente'),'Bugcrowd: '+(item.bugcrowd?.profile_url||'perfil pendiente')];});
  loadJson('../data/timeline.json').then((items)=>{if(items.length)commands.timeline=items.slice(0,5).map((item)=>item.date+' — '+item.label).concat(['Abrir cronología → ../timeline/']);});
  loadJson('../data/contact.json').then((item)=>{commands.contact=['Email: '+(item.email||'no publicado'),'GitHub: '+(item.github||'no publicado'),'HTB: '+(item.hackthebox||'no publicado')];});
  const links={evidence:'../evidencia/',timeline:'../timeline/',projects:'../proyectos/',htb:'https://profile.hackthebox.com/profile/01a0a640-d278-7014-8810-1c5c3f860d44',osint:'https://github.com/xlfr4n/xLFr4n-OSINT',kali:'https://github.com/xlfr4n/xLFr4n-Kali-BSPWM',radar:'https://github.com/xlfr4n/xLFr4n-Habbo-Furni-Radar'};
  const history=[];let historyIndex=0;
  function print(value,kind='line-out'){const line=document.createElement('div');line.className=kind;line.textContent=value;out.appendChild(line);out.scrollTop=out.scrollHeight;}
  function run(raw){const value=raw.trim();if(!value)return;print('$ '+value,'line-cmd');history.push(value);historyIndex=history.length;const command=value.toLowerCase();
    if(command==='clear'){out.replaceChildren();state.textContent='LISTO';return;}
    if(command==='x'){print('⚡ XLFR4N // THERE IS ALWAYS ANOTHER LAYER.');print('Bildu8 ha solicitado una segunda revisión.');print('');return;}
    if(command.startsWith('echo ')){print(value.slice(5));print('');return;}
    if(command.startsWith('open ')){const name=command.slice(5).trim();const url=links[name];if(url){window.open(url,'_blank','noopener,noreferrer');print('abriendo → '+url);}else print('repositorio no reconocido — prueba: projects');print('');return;}
    if(commands[command]){commands[command].forEach((line)=>print(line));if(command==='status')window.location.href='../proyectos/';if(command==='timeline')window.location.href='../timeline/';if(command==='evidence')window.location.href='../evidencia/';if(command==='htb')window.open('https://profile.hackthebox.com/profile/01a0a640-d278-7014-8810-1c5c3f860d44','_blank','noopener,noreferrer');if(command==='writeups')window.location.href='../writeups/';if(command==='play')window.location.href='../play/';if(command==='github')window.open('https://github.com/xlfr4n','_blank','noopener,noreferrer');print('');state.textContent='LISTO';return;}
    print('comando no encontrado — escribe help');print('');state.textContent='DESCONOCIDO';window.setTimeout(()=>{state.textContent='LISTO';},800);
  }
  form.addEventListener('submit',(event)=>{event.preventDefault();run(input.value);input.value='';});
  document.querySelectorAll('[data-cmd]').forEach((button)=>button.addEventListener('click',()=>{input.value=button.dataset.cmd;input.focus();form.requestSubmit();}));
  input.addEventListener('keydown',(event)=>{
    if(event.key==='ArrowUp'){event.preventDefault();historyIndex=Math.max(0,historyIndex-1);input.value=history[historyIndex]||'';}
    if(event.key==='ArrowDown'){event.preventDefault();historyIndex=Math.min(history.length,historyIndex+1);input.value=history[historyIndex]||'';}
    if(event.key==='Tab'){event.preventDefault();const match=Object.keys(commands).concat(['clear','echo','open']).find((name)=>name.startsWith(input.value.toLowerCase())&&name!==input.value.toLowerCase());if(match)input.value=match;}
  });
  print('xLFr4n terminal del laboratorio personal');print('escribe help para explorar · no se ejecutan comandos del sistema','line-muted');print('');
})();
