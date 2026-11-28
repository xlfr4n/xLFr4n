import fs from 'node:fs';
import assert from 'node:assert/strict';

const read = (path) => fs.readFileSync(path, 'utf8');
const home = read('index.html');
const css = read('assets/xlfr4n.css');
const js = read('assets/xlfr4n.js');
const writeups = read('writeups/index.html');
const article = read('writeups/osint-provenance/index.html');
const reportTemplate = read('writeups/template/index.html');
const terminal = read('terminal/index.html');
const terminalJs = read('terminal/terminal.js');
const status = read('status/index.html');
const play = read('play/index.html');
const projectsPage = read('proyectos/index.html');
const evidencePage = read('evidencia/index.html');
const timelinePage = read('timeline/index.html');
const errorPage = read('404.html');
const platforms = read('data/security-platforms.json');
const projectsData = read('data/projects.json');
const githubSync = read('assets/github-public.js');

for (const token of ['id="proyectos"', 'data-filter="all"', 'id="project-grid"', 'data-tag=\"python\"', './writeups/']) {
  assert.ok(home.includes(token), `home page missing ${token}`);
}
for (const token of ['.menu-toggle', '.filter-chip', '.project-card[hidden]', '.osint-feature', '.site-header .primary-nav.is-open', 'body.menu-open', '100dvh', '@media(prefers-reduced-motion:reduce)']) {
  assert.ok(css.includes(token), `stylesheet missing ${token}`);
}
for (const token of ['IntersectionObserver', 'aria-expanded', 'applyFilter', 'mode === \'tag\'', 'menu-open', 'closeMenu(true)', 'prefers-reduced-motion']) {
  assert.ok(js.includes(token), `site script missing ${token}`);
}
assert.ok(writeups.includes('NOTE_001'), 'writeups index must include its first real note');
assert.ok(article.includes('provenance.source_url') && article.includes('observed_at'), 'OSINT note must document provenance fields');
assert.ok(article.includes('No es automáticamente'), 'OSINT note must preserve the evidence/interpretation boundary');
assert.ok(terminalJs.includes("bildu8:['"), 'terminal must expose the Bildu8 easter egg');
assert.ok(terminalJs.includes("writeups:['"), 'terminal must link the writeups section');
assert.ok(read('proyectos/index.html').includes('xLFr4n-OSINT') && read('proyectos/index.html').includes('FMCP Labs'), 'project register must keep principal projects');
assert.ok(home.includes('profile.hackthebox.com/profile/01a0a640-d278-7014-8810-1c5c3f860d44') && !home.includes('APPRENTICE'), 'HTB must link to the public profile without unverified rank data');
assert.ok(!home.includes('data-network') && !home.includes('data-typewriter') && home.includes('id="inicio"') && home.includes('hero-profile'), 'hero must remain static and include the profile panel');
assert.ok(home.includes('id="stack"') && home.includes('id="writeups"') && home.includes('data-copy-email'), 'stack, writeups and contact CTA must be present');
assert.ok(css.includes('.hero-network') && css.includes('.htb-badge') && css.includes('.stack-grid'), 'new design components must be styled');
assert.ok(js.includes('xlfr4n-theme') && js.includes('navigator.clipboard'), 'theme persistence and clipboard behavior must exist');
console.log('xLFr4n site smoke: PASS');

assert.ok(!home.includes('fonts.googleapis.com') && !css.includes('fonts.googleapis.com'), 'site must not load Google Fonts');
assert.ok(home.includes('data-tag="python"'), 'Python must use the technology tag filter');

assert.ok(read('evidencia/index.html').includes('Registro de'), 'evidence register route must exist');
assert.ok(read('feed.xml').includes('<feed'), 'Atom feed must exist');
assert.ok(read('data/htb.json').includes('profile.hackthebox.com'), 'HTB profile must be stored as structured data');

assert.ok(home.includes('id="project-search"'), 'project search control must exist');
assert.ok(writeups.includes('id="writeup-search"') && writeups.includes('data-writeup-filter'), 'writeup search and filters must exist');
assert.ok(js.includes('command-dialog') && js.includes('Ctrl') === false && js.includes('openPalette'), 'global command palette must be implemented');
assert.ok(js.includes('history.replaceState') && js.includes('filter='), 'project filters must persist in the URL hash');

assert.ok(home.includes('application/ld+json') && home.includes('ProfilePage'), 'home must expose truthful Person/ProfilePage structured data');
assert.ok(article.includes('datePublished') && article.includes('dateModified'), 'writeup must expose Article publication metadata');
assert.ok(play.includes('rel="canonical"'), 'MICRODOOM must have a canonical URL');

assert.ok(read('terminal/terminal.js').includes("loadJson('../data/projects.json')") && read('terminal/terminal.js').includes("loadJson('../data/evidence.json')"), 'terminal must consume shared project and evidence data');

assert.equal((home.match(/<section\b/g) || []).length, 5, 'home must contain exactly five primary sections');
assert.ok(home.includes('./evidencia/#stack-burp') && home.includes('./evidencia/#stack-nmap') && home.includes('./evidencia/#stack-wireshark') && home.includes('./evidencia/#stack-python'), 'stack entries must link to their evidence records');
assert.ok(projectsPage.includes('xLFr4n-OSINT') && projectsPage.includes('REPO PRIVADO') && !projectsPage.includes('Bildu8'), 'project register must group projects and distinguish private repos');
assert.ok(evidencePage.includes('id="stack-burp"') && evidencePage.includes('id="stack-nmap"') && evidencePage.includes('id="stack-wireshark"') && evidencePage.includes('id="stack-python"'), 'stack evidence anchors must exist');
assert.ok(platforms.includes('"hackerone"') && platforms.includes('"bugcrowd"') && !platforms.includes('hackerone.com/') && !platforms.includes('bugcrowd.com/'), 'Bug Bounty profiles must be prepared without invented URLs');
assert.ok(projectsPage.includes('id="github-public-load"') && githubSync.includes('api.github.com/users/xlfr4n/repos'), 'public GitHub API integration must be opt-in');
assert.ok(timelinePage.includes('timeline-item') && read('data/timeline.json').includes('2026-10-02'), 'timeline must use dated repository sources');
assert.ok(writeups.includes('application/atom+xml') && writeups.includes('../feed.xml'), 'writeups page must advertise the Atom feed');
assert.ok(!home.includes('Bildu8') && !projectsPage.includes('Bildu8') && !evidencePage.includes('Bildu8') && !errorPage.includes('Bildu8'), 'Bildu8 must be visible only as a terminal easter egg');
assert.ok(status.includes('../proyectos/') && status.includes('noindex'), 'legacy project route must redirect to /proyectos/');
assert.ok(projectsData.includes('"status": "private"') || projectsData.includes('"status":"private"'), 'private Kali repository must be marked private in shared data');
for (const [path,html] of [['index.html',home],['proyectos/index.html',projectsPage],['evidencia/index.html',evidencePage],['timeline/index.html',timelinePage],['writeups/index.html',writeups],['writeups/osint-provenance/index.html',article],['terminal/index.html',terminal],['play/index.html',play],['404.html',errorPage]]) assert.ok(html.includes('Content-Security-Policy'), 'CSP must exist on '+path);

assert.ok(reportTemplate.includes('Scope') && reportTemplate.includes('Evidencia saneada') && reportTemplate.includes('Limitaciones') && reportTemplate.includes('Mitigación'), 'professional report template must cover scope, evidence, limitations and remediation');
assert.ok(writeups.includes('./template/'), 'writeups index must link to the report template');

assert.ok(home.includes('href="./timeline/"') && home.includes('href="./evidencia/"'), "home navigation must expose timeline and evidence routes");

assert.ok(play.includes('href="../proyectos/"') && !play.includes('href="../status/"'), 'MICRODOOM project link must point directly to the projects register');
