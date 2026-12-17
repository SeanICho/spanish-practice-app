// Data integrity checks for lessons, study notes and the audio catalog. No browser or server needed.
// Run: node scripts/test-data.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
global.window = {};
for (const f of ['lessons.js', 'notes.js', 'audio/catalog.js']) require(path.join(root, f));
const lessons = window.LESSONS, notes = window.LINE_NOTES, catalog = window.LESSON_AUDIO;

const results = [];
function check(name, fn) {
  try { fn(); results.push(['PASS', name]); }
  catch (e) { results.push(['FAIL', name, e.message]); }
}

const pairList = (v, where) => {
  assert(Array.isArray(v), `${where} must be an array`);
  for (const r of v) assert(Array.isArray(r) && r.length === 2 && r.every(x => typeof x === 'string' && x.trim()), `${where} has a malformed pair: ${JSON.stringify(r)}`);
};

check('lessons: unique ids and required fields', () => {
  assert(Array.isArray(lessons) && lessons.length > 0);
  const ids = lessons.map(l => l.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate lesson id');
  const req = ['id', 'title', 'scene', 'emoji', 'desc', 'goal', 'lines', 'tip', 'region', 'question', 'choices', 'answer', 'write', 'sample', 'speak', 'hint'];
  for (const l of lessons) for (const k of req) assert(l[k] !== undefined && l[k] !== '', `${l.id} missing ${k}`);
});

check('lessons: lines are [speaker, spanish, korean]', () => {
  for (const l of lessons) {
    assert(l.lines.length >= 2, `${l.id} has too few lines`);
    for (const [i, line] of l.lines.entries()) {
      assert(line.length === 3 && line.every(x => typeof x === 'string' && x.trim()), `${l.id}:${i} malformed`);
      assert(!/[가-힣]/.test(line[1]), `${l.id}:${i} Spanish text contains Korean`);
    }
  }
});

check('lessons: quiz answer index is valid', () => {
  for (const l of lessons) {
    assert(Array.isArray(l.choices) && l.choices.length >= 2, `${l.id} choices`);
    assert(Number.isInteger(l.answer) && l.answer >= 0 && l.answer < l.choices.length, `${l.id} answer out of range`);
    assert.equal(new Set(l.choices).size, l.choices.length, `${l.id} duplicate choices`);
  }
});

check('lessons: Spanish punctuation is balanced (¿…? ¡…!)', () => {
  const texts = lessons.flatMap(l => [...l.lines.map(x => [`${l.id}`, x[1]]), [`${l.id} sample`, l.sample]]);
  for (const [where, t] of texts) {
    assert.equal((t.match(/¿/g) || []).length, (t.match(/\?/g) || []).length, `${where}: ¿/? mismatch in "${t}"`);
    assert.equal((t.match(/¡/g) || []).length, (t.match(/!/g) || []).length, `${where}: ¡/! mismatch in "${t}"`);
  }
});

check('lessons: sources are https links', () => {
  for (const l of lessons) for (const s of l.sources || []) assert(/^https:\/\//.test(s.url) && s.title, `${l.id} bad source`);
});

check('notes: every dialogue line has exactly one note', () => {
  const keys = lessons.flatMap(l => l.lines.map((_, i) => `${l.id}:${i}`));
  const missing = keys.filter(k => !notes[k]);
  const extra = Object.keys(notes).filter(k => !keys.includes(k));
  assert.deepEqual(missing, [], `missing notes: ${missing.join(', ')}`);
  assert.deepEqual(extra, [], `notes for unknown lines: ${extra.join(', ')}`);
});

check('notes: schema (point, forms, similar, opposite, nuance, examples)', () => {
  const allowed = new Set(['point', 'forms', 'similar', 'opposite', 'nuance', 'examples']);
  for (const [k, n] of Object.entries(notes)) {
    for (const f of Object.keys(n)) assert(allowed.has(f), `${k}: unknown field ${f}`);
    assert(typeof n.point === 'string' && n.point.length > 10, `${k}: point missing`);
    if (n.forms) { assert(n.forms.title, `${k}: forms.title`); pairList(n.forms.rows, `${k}.forms.rows`); }
    for (const f of ['similar', 'opposite', 'examples']) if (n[f]) pairList(n[f], `${k}.${f}`);
    if (n.nuance) assert(typeof n.nuance === 'string', `${k}: nuance`);
    assert(n.similar || n.opposite || n.forms, `${k}: needs at least one of forms/similar/opposite`);
    assert(n.examples || n.forms, `${k}: needs examples or forms`);
  }
});

check('notes: Spanish side of pairs is Spanish, Korean side is Korean', () => {
  for (const [k, n] of Object.entries(notes)) {
    const rows = [...(n.forms?.rows || []), ...(n.similar || []), ...(n.opposite || []), ...(n.examples || [])];
    for (const [es, ko] of rows) {
      // Spanish column may quote a Korean gloss in quotes (e.g. “우산”), so only flag Korean outside quotes.
      assert(!/[가-힣]/.test(es.replace(/“[^”]*”/g, '')), `${k}: Korean in Spanish column "${es}"`);
      assert(/[가-힣]|^[\d\s/]+(\([^)]*\))?$/.test(ko), `${k}: Korean column has no Korean "${ko}"`);
    }
  }
});

check('audio catalog: every line, sample and the quote has all voices', () => {
  const voices = Object.keys(catalog.voices);
  assert(voices.length >= 1);
  const texts = [...new Set([...lessons.flatMap(l => [...l.lines.map(x => x[1]), l.sample]), 'Poco a poco, se llega lejos.'])];
  const missing = [];
  for (const t of texts) {
    const e = catalog.entries[t];
    if (!e) { missing.push(`no entry: ${t}`); continue; }
    for (const v of voices) if (!e.files?.[v]) missing.push(`${v}: ${t}`);
  }
  assert.deepEqual(missing, []);
});

check('audio catalog: every referenced mp3 exists and is non-empty', () => {
  const bad = [];
  for (const e of Object.values(catalog.entries)) for (const f of Object.values(e.files)) {
    const p = path.join(root, f);
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) bad.push(f);
  }
  assert.deepEqual(bad, []);
});

check('deploy: Dockerfile, compose.yaml and .dockerignore include every file index.html loads', () => {
  const compose = fs.readFileSync(path.join(root, 'compose.yaml'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const docker = fs.readFileSync(path.join(root, 'Dockerfile'), 'utf8');
  const ignore = fs.readFileSync(path.join(root, '.dockerignore'), 'utf8').split('\n').map(x => x.trim());
  const srcs = [...html.matchAll(/<script[^>]+src="([^"?]+)/g), ...html.matchAll(/<link[^>]+href="([^"?]+\.css)/g)].map(m => m[1]);
  for (const s of srcs) {
    assert(fs.existsSync(path.join(root, s)), `index.html references missing ${s}`);
    const top = s.split('/')[0];
    assert(docker.includes(` ${s}`) || docker.includes(`COPY ${top}/`), `Dockerfile does not copy ${s}`);
    assert(compose.includes(`./${s}:`) || compose.includes(`./${top}:`), `compose.yaml does not mount ${s}`);
    assert(ignore.includes(`!${s}`) || ignore.includes(`!${top}/`), `.dockerignore does not allow ${s}`);
  }
});

for (const [s, name, msg] of results) console.log(`${s === 'PASS' ? '✓' : '✗'} ${name}${msg ? `\n    ${msg}` : ''}`);
const failed = results.filter(r => r[0] === 'FAIL').length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
