import fs from 'node:fs';
import assert from 'node:assert/strict';

const read = (path) => fs.readFileSync(path, 'utf8');
const home = read('index.html');
const css = read('assets/xlfr4n.css');
const js = read('assets/xlfr4n.js');
const writeups = read('writeups/index.html');
const article = read('writeups/osint-provenance/index.html');
const terminal = read('terminal/index.html');
const status = read('status/index.html');

for (const token of ['id="proyectos"', 'id="osint"', 'id="metodo"', 'data-filter="all"', 'id="project-grid"', 'data-rotator', 'Bildu8', '5 proyectos', 'data-tag=\"python\"', './writeups/']) {
  assert.ok(home.includes(token), `home page missing ${token}`);
}
for (const token of ['.menu-toggle', '.filter-chip', '.project-card[hidden]', '.osint-feature', '@media(prefers-reduced-motion:reduce)']) {
  assert.ok(css.includes(token), `stylesheet missing ${token}`);
}
for (const token of ['IntersectionObserver', 'aria-expanded', 'applyFilter', 'mode === \'tag\'', 'prefers-reduced-motion']) {
  assert.ok(js.includes(token), `site script missing ${token}`);
}
assert.ok(writeups.includes('NOTE_001'), 'writeups index must include its first real note');
assert.ok(article.includes('provenance.source_url') && article.includes('observed_at'), 'OSINT note must document provenance fields');
assert.ok(article.includes('No es automáticamente'), 'OSINT note must preserve the evidence/interpretation boundary');
assert.ok(terminal.includes("bildu8:['"), 'terminal must expose the Bildu8 easter egg');
assert.ok(terminal.includes("writeups:['"), 'terminal must link the writeups section');
assert.ok(status.includes('xLFr4n-OSINT') && status.includes('FMCP Labs'), 'project register must keep principal projects');
assert.ok(!home.includes('Nivel 24') && !home.includes('Apprentice'), 'do not publish unverified HTB stats');
console.log('xLFr4n site smoke: PASS');
