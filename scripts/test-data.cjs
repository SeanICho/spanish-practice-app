// Data integrity checks for lessons, study notes and the audio catalog. No browser or server needed.
// Run: node scripts/test-data.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
global.window = {};
for (const f of ['lessons.js', 'notes.js', 'bible.js', 'audio/catalog.js']) require(path.join(root, f));
const lessons = window.LESSONS, notes = window.LINE_NOTES, catalog = window.LESSON_AUDIO, bible = window.BIBLE;
const bibleLessons = bible.units.flatMap(u => u.lessons || []), bibleReady = bibleLessons.filter(l => l.ready);

const results = [];
function check(name, fn) {
  try { fn(); results.push(['PASS', name]); }
  catch (e) { results.push(['FAIL', name, e.message]); }
}

// English text: has Latin letters and no Hangul (the UI and study text are in English).
const isEn = s => typeof s === 'string' && /[A-Za-z]/.test(s) && !/[가-힣]/.test(s);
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

check('lessons: lines are [speaker, spanish, english]', () => {
  for (const l of lessons) {
    assert(l.lines.length >= 2, `${l.id} has too few lines`);
    for (const [i, line] of l.lines.entries()) {
      assert(line.length === 3 && line.every(x => typeof x === 'string' && x.trim()), `${l.id}:${i} malformed`);
      assert(!/[가-힣]/.test(line[1]), `${l.id}:${i} Spanish text contains Korean`);
      assert(isEn(line[0]) && isEn(line[2]), `${l.id}:${i} speaker and translation must be English`);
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

check('notes: Spanish side of pairs has no Hangul, English side is English', () => {
  for (const [k, n] of Object.entries(notes)) {
    const rows = [...(n.forms?.rows || []), ...(n.similar || []), ...(n.opposite || []), ...(n.examples || [])];
    for (const [es, en] of rows) {
      assert(!/[가-힣]/.test(es), `${k}: Korean in Spanish column "${es}"`);
      assert(isEn(en) || /^[\d\s/]+(\([^)]*\))?$/.test(en), `${k}: English column is not English "${en}"`);
    }
    for (const t of [n.point, n.nuance, n.forms?.title].filter(Boolean)) assert(isEn(t), `${k}: note text is not English "${t}"`);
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

// ── 성경 읽기 (bible.js) ──
// Tyndale의 NTV 무단 인용 허용 범위: 앱 전체 500절 이하, 성경 한 권 전체 인용 금지, 원문 그대로 + 출처 표시.
const NTV_LIMIT = 500;
// 계획에 포함된 책의 전체 절 수(개신교 표준 절 구분). 새 책을 추가하면 여기에도 추가하세요.
const BOOK_VERSES = {
  Salmos: 2461, Proverbios: 915, 'Eclesiastés': 222, 'Génesis': 1533, 'Josué': 658, Rut: 85, 'Isaías': 1292, 'Jeremías': 1364,
  Mateo: 1071, Marcos: 678, Lucas: 1151, Juan: 879, Hechos: 1007, Romanos: 433, '1 Corintios': 437, Efesios: 155,
  Filipenses: 104, Colosenses: 95, Santiago: 108, '1 Juan': 105
};

check('bible: credit line matches the NTV notice', () => {
  assert.equal(bible.credit, 'La Santa Biblia, Nueva Traducción Viviente, © Tyndale House Foundation, 2010. Todos los derechos reservados.');
});

check('bible: unique \\w ids and required fields on ready lessons', () => {
  const ids = bibleLessons.map(l => l.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate bible lesson id');
  assert(!ids.some(id => lessons.some(l => l.id === id)), 'bible id collides with a lesson id');
  for (const l of bibleLessons) {
    assert(/^\w+$/.test(l.id) && l.num && l.title && l.refs && /^https:\/\//.test(l.link), `${l.id}: id/num/title/refs/link`);
    if (!l.ready) { assert(!l.verses, `${l.id}: not ready but has verses`); continue; }
    for (const k of ['goal', 'verses', 'words', 'grammar', 'talk', 'write']) assert(l[k], `${l.id} missing ${k}`);
    assert(l.verses.length >= 1 && l.verses.length <= 5, `${l.id}: keep 1–5 verses per sub-lesson`);
    // grammar: 본문의 중요한 문법을 모두 담는 포인트 배열. 확인 질문은 포인트마다 선택이지만 최소 하나는 있어야 함
    assert(Array.isArray(l.grammar) && l.grammar.length >= 1, `${l.id}: grammar must be a non-empty array of points`);
    assert(l.grammar.some(g => g.quiz), `${l.id}: at least one grammar point needs a quiz`);
    l.grammar.forEach((g, gi) => {
      const at = `${l.id}.grammar[${gi}]`;
      assert(g.title && g.point && (g.note === undefined || g.note), `${at}: grammar text`);
      pairList(g.rows, `${at}.rows`); pairList(g.examples, `${at}.examples`);
      if (g.quiz) assert(g.quiz.q && Number.isInteger(g.quiz.answer) && g.quiz.answer >= 0 && g.quiz.answer < g.quiz.choices.length && g.quiz.choices.length <= 3 && new Set(g.quiz.choices).size === g.quiz.choices.length, `${at}: quiz`);
      for (const [x] of [...g.rows, ...g.examples]) for (const [a, b] of [['¿', '?'], ['¡', '!']]) assert.equal(x.split(a).length, x.split(b).length, `${at}: ${a}${b} mismatch in "${x}"`);
    });
    assert.equal(new Set(l.grammar.map(g => g.title)).size, l.grammar.length, `${l.id}: duplicate grammar title`);
    pairList(l.words, `${l.id}.words`);
    assert.deepEqual(l.talk.map(t => t.kind), ['Everyday', 'Everyday', 'Faith', 'Faith'], `${l.id}: talk needs 2 Everyday + 2 Faith`);
    for (const t of l.talk) {
      assert(isEn(t.situation) && t.es && isEn(t.en) && isEn(t.explain) && t.explain.length > 30, `${l.id}: talk "${t.es}" needs an English situation, meaning and explanation`);
      pairList(t.parts, `${l.id} parts`); pairList(t.more, `${l.id} more`); pairList([t.reply], `${l.id} reply`);
      assert(t.more.length >= 2, `${l.id}: "${t.es}" needs at least 2 alternative expressions`);
      for (const x of [t.es, ...t.more.map(m => m[0]), t.reply[0]]) for (const [a, b] of [['¿', '?'], ['¡', '!']]) assert.equal(x.split(a).length, x.split(b).length, `${l.id}: ${a}${b} mismatch in "${x}"`);
      for (const [es] of t.parts) assert(t.es.includes(es), `${l.id}: part "${es}" not in "${t.es}"`);
    }
    assert(l.write.prompt && l.write.frame && l.write.sample && isEn(l.write.sampleEn) && isEn(l.write.prompt), `${l.id}: write`);
    for (const t of [l.title, l.goal, ...l.grammar.flatMap(g => [g.title, g.point, g.quiz?.q].filter(Boolean)), ...l.words.map(w => w[1])]) assert(isEn(t), `${l.id}: text is not English "${t}"`);
  }
});

check(`bible: NTV verses are unique, well formed and ≤ ${NTV_LIMIT} in total`, () => {
  const verses = bibleReady.flatMap(l => l.verses);
  const refs = verses.map(v => v.ref);
  assert.equal(new Set(refs).size, refs.length, `duplicate verse: ${refs.filter((r, i) => refs.indexOf(r) !== i).join(', ')}`);
  assert(refs.length <= NTV_LIMIT, `${refs.length} NTV verses exceeds ${NTV_LIMIT}`);
  const planned = bible.units.reduce((n, u) => n + u.planned, 0);
  assert(planned <= NTV_LIMIT, `planned ${planned} verses exceeds ${NTV_LIMIT}`);
  for (const v of verses) {
    assert(/^[A-ZÁÉÍÓÚ0-9][\wÁÉÍÓÚáéíóúñ ]* \d+:\d+$/.test(v.ref), `bad ref "${v.ref}"`);
    assert(v.es.trim() === v.es && !/[\[\]#]|[가-힣]/.test(v.es), `${v.ref}: footnote marker or Korean in Spanish text`);
    assert(isEn(v.en), `${v.ref}: English translation missing`);
    for (const [a, b] of [['¿', '?'], ['¡', '!']]) assert.equal(v.es.split(a).length, v.es.split(b).length, `${v.ref}: ${a}${b} mismatch`);
  }
});

check('bible: every word of every verse has a gloss; verbs have lemma, form and 5 present forms', () => {
  const words = t => t.toLowerCase().match(/[a-záéíóúñü]+/g) || [];
  for (const [lemma, entry] of Object.entries(bible.verbs)) {
    assert(Array.isArray(entry) && isEn(entry[0]) && entry[1].length === 5 && entry[1].every(f => f.trim()), `verbs.${lemma} malformed`);
  }
  for (const v of bibleReady.flatMap(l => l.verses)) {
    assert(Array.isArray(v.gloss) && v.gloss.length, `${v.ref}: gloss missing`);
    const covered = new Set();
    for (const g of v.gloss) {
      assert((g.length === 2 || g.length === 4) && g.every(x => typeof x === 'string' && x.trim()), `${v.ref}: malformed gloss ${JSON.stringify(g)}`);
      const [es, en, lemma, form] = g;
      assert(v.es.toLowerCase().includes(es.toLowerCase()), `${v.ref}: "${es}" not in verse`);
      assert(isEn(en), `${v.ref}: "${es}" meaning is not English`);
      if (lemma) assert(bible.verbs[lemma] && isEn(form), `${v.ref}: verb "${es}" needs a known lemma and an English form label`);
      words(es).forEach(w => covered.add(w));
    }
    const missing = words(v.es).filter(w => !covered.has(w));
    assert.deepEqual(missing, [], `${v.ref}: words without a gloss`);
  }
});

check('bible: every verse has a simple-Spanish explanation with English and key words', () => {
  for (const v of bibleReady.flatMap(l => l.verses)) {
    const x = v.explain;
    assert(x && typeof x.es === 'string' && x.es.trim() === x.es && x.es.length >= 20, `${v.ref}: explain.es missing`);
    assert(!/[가-힣<>&]/.test(x.es) && x.es !== v.es, `${v.ref}: explain.es must be the app's own Spanish, not the verse`);
    for (const [a, b] of [['¿', '?'], ['¡', '!']]) assert.equal(x.es.split(a).length, x.es.split(b).length, `${v.ref}: ${a}${b} mismatch in explanation`);
    assert(isEn(x.en), `${v.ref}: explain.en must be English`);
    pairList(x.words, `${v.ref} explain.words`);
    assert(x.words.length >= 2, `${v.ref}: explain needs at least 2 key words`);
    for (const [es, en] of x.words) {
      assert(x.es.toLowerCase().includes(es.toLowerCase()), `${v.ref}: key word "${es}" not in explanation`);
      assert(isEn(en), `${v.ref}: key word "${es}" meaning is not English`);
    }
  }
});

check('bible: no complete book is quoted', () => {
  const byBook = {};
  for (const v of bibleReady.flatMap(l => l.verses)) { const book = v.ref.replace(/ \d+:\d+$/, ''); byBook[book] = (byBook[book] || 0) + 1; }
  for (const [book, n] of Object.entries(byBook)) {
    assert(BOOK_VERSES[book], `add ${book} to BOOK_VERSES`);
    assert(n < BOOK_VERSES[book], `${book}: whole book quoted`);
  }
});

check('bible: every verse, explanation, gloss word, word, talk line and sample has audio', () => {
  const voices = Object.keys(catalog.voices), missing = [];
  const texts = bibleReady.flatMap(l => [...l.verses.map(v => v.es), ...l.verses.filter(v => v.explain).map(v => v.explain.es), ...l.verses.flatMap(v => (v.gloss || []).map(g => g[0])), ...l.words.map(w => w[0]), ...l.talk.flatMap(t => [t.es, ...t.more.map(m => m[0]), t.reply[0]]), l.write.sample]);
  for (const t of texts) for (const v of voices) if (!catalog.entries[t]?.files?.[v]) missing.push(`${v}: ${t}`);
  assert.deepEqual(missing, []);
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
