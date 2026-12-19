// End-to-end browser test of the lesson flow. Serves the repo files through Playwright
// request interception, so no Docker or local server is needed.
// Run: PLAYWRIGHT_MODULE=/path/to/node_modules/playwright CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node scripts/test-app.cjs
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const ORIGIN = 'https://app.test';
const types = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg'};

const results = [];
async function step(name, fn) {
  try { await fn(); results.push(['PASS', name]); }
  catch (e) { results.push(['FAIL', name, e.message.split('\n')[0]]); }
}

function luminance(rgb) {
  const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * r + .7152 * g + .0722 * b;
}
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

(async () => {
  const browser = await chromium.launch({...(process.env.CHROME_PATH ? {executablePath: process.env.CHROME_PATH} : {}), headless: true});
  const context = await browser.newContext({viewport: {width: 1366, height: 900}});
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== ORIGIN) return route.abort(); // no external network (fonts etc.)
    let file = decodeURIComponent(url.pathname);
    if (file === '/') file = '/index.html';
    const p = path.join(root, file);
    if (!p.startsWith(root) || !fs.existsSync(p)) return route.fulfill({status: 404, body: 'not found'});
    route.fulfill({status: 200, contentType: types[path.extname(p)] || 'application/octet-stream', body: fs.readFileSync(p)});
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/net::ERR_FAILED|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('dialog', d => { errors.push(`unexpected dialog: ${d.message()}`); d.dismiss(); });

  const toastText = () => page.locator('#toast').textContent();
  const openLesson = id => page.evaluate(id => openLesson(id), id);

  await page.goto(`${ORIGIN}/`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('.lesson-card').waitFor();

  await step('loads with lessons, notes and audio catalog', async () => {
    assert(await page.evaluate(() => Array.isArray(window.LESSONS) && !!window.LINE_NOTES && !!window.LESSON_AUDIO));
    assert.equal(await page.locator('.dialogue-line').count(), 3);
  });

  await step('dark mode is the default (dark background, light text, readable contrast)', async () => {
    const s = await page.evaluate(() => { const b = getComputedStyle(document.body); return {bg: b.backgroundColor, fg: b.color, scheme: getComputedStyle(document.documentElement).colorScheme}; });
    assert(luminance(s.bg) < .05, `body background too light: ${s.bg}`);
    assert(contrast(s.bg, s.fg) >= 7, `body text contrast ${contrast(s.bg, s.fg).toFixed(2)}`);
    assert.match(s.scheme, /dark/);
    const card = await page.locator('.lesson-card').evaluate(e => getComputedStyle(e).backgroundColor);
    assert(luminance(card) < .05, `lesson card too light: ${card}`);
  });

  await step('each line has a closed "Grammar & usage notes" panel that opens with content', async () => {
    const notes = page.locator('.dialogue-line .line-notes');
    assert.equal(await notes.count(), 3);
    assert.equal(await notes.first().evaluate(d => d.open), false);
    await notes.first().locator('summary').click();
    assert.equal(await notes.first().evaluate(d => d.open), true);
    assert(await notes.first().locator('.note-point').isVisible());
    assert((await notes.first().locator('.note-block').count()) >= 2);
  });

  await step('notes text is readable on dark background', async () => {
    const pairs = await page.locator('.line-notes').first().evaluate(d => {
      const bg = el => { while (el) { const c = getComputedStyle(el).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
      return [...d.querySelectorAll('.note-point, .note-pairs li span, .note-pairs li em, .note-block h4')].map(e => [getComputedStyle(e).color, bg(e), e.className || e.tagName]);
    });
    for (const [fg, bg, what] of pairs) assert(contrast(fg, bg) >= 4.5, `${what}: contrast ${contrast(fg, bg).toFixed(2)} (${fg} on ${bg})`);
  });

  await step('translation toggle shows and hides English', async () => {
    const tr = page.locator('.dialogue-line .translation').first();
    const before = await tr.isVisible();
    await page.locator('#translation').click();
    assert.equal(await tr.isVisible(), !before);
    await page.locator('#translation').click();
    assert.equal(await tr.isVisible(), before);
  });

  await step('read step: cannot continue before quiz; wrong then right answer', async () => {
    await page.locator('[data-next="read"]').click();
    assert.match(await toastText(), /Answer the check question/);
    const answer = await page.evaluate(() => current().answer);
    const wrong = answer === 0 ? 1 : 0;
    await page.locator(`[data-answer="${wrong}"]`).click();
    assert(await page.locator(`[data-answer="${wrong}"]`).evaluate(b => b.classList.contains('wrong')));
    await page.locator(`[data-answer="${answer}"]`).click();
    assert(await page.locator(`[data-answer="${answer}"]`).evaluate(b => b.classList.contains('correct')));
    await page.locator('[data-next="read"]').click();
    await page.locator('#draft').waitFor();
  });

  await step('write step: requires a draft; accent keys insert; draft is saved', async () => {
    await page.locator('[data-next="write"]').click();
    assert.match(await toastText(), /Write at least one sentence/);
    await page.locator('#draft').fill('Hola, ');
    await page.locator('[data-insert="¿"]').click();
    await page.locator('#draft').press('End');
    await page.locator('#draft').type('me das un té, por favor? <img src=x onerror="window.__xss=1">');
    assert.match(await page.locator('#draft').inputValue(), /¿me das un té/);
    await page.locator('[data-next="write"]').click();
    await page.locator('#spoken').waitFor();
  });

  await step('speak step: requires confirmation, then lesson completes', async () => {
    await page.locator('[data-next="speak"]').click();
    assert.match(await toastText(), /tick the checkbox/);
    await page.locator('#spoken').check();
    await page.locator('[data-next="speak"]').click();
    await page.locator('.success-panel').waitFor();
  });

  await step('progress survives reload; draft shown escaped (no XSS)', async () => {
    await page.reload();
    await page.locator('.lesson-card').waitFor();
    const steps = await page.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage)[0])).steps.cafe);
    assert.deepEqual([...steps].sort(), ['read', 'speak', 'write']);
    await page.evaluate(() => setView('progress'));
    assert(await page.getByText('¿me das un té', {exact: false}).first().isVisible());
    assert.equal(await page.locator('main img[src="x"]').count(), 0);
    assert.equal(await page.evaluate(() => window.__xss), undefined);
  });

  await step('saving a line shows it in review with its notes', async () => {
    await openLesson('plans');
    await page.evaluate(() => { step = 'read'; render(); });
    await page.locator('[data-save="plans:0"]').click();
    assert.equal(await page.locator('[data-save="plans:0"]').getAttribute('aria-pressed'), 'true');
    await page.evaluate(() => setView('review'));
    const card = page.locator('.note-card').filter({has: page.locator('[data-save="plans:0"]')});
    await card.locator('.line-notes summary').click();
    assert(await card.getByText('Nos vamos.', {exact: true}).isVisible(), 'ver/irse comparison missing');
    await card.locator('[data-save="plans:0"]').click();
    assert.equal(await page.locator('[data-save="plans:0"]').count(), 0);
  });

  await step('every lesson renders 3 lines with notes, no errors', async () => {
    const ids = await page.evaluate(() => LESSONS.map(l => l.id));
    for (const id of ids) {
      await openLesson(id);
      await page.evaluate(() => { step = 'read'; render(); });
      const n = await page.locator('.dialogue-line').count();
      assert.equal(await page.locator('.dialogue-line .line-notes').count(), n, `${id}: notes missing`);
      for (const kind of ['write', 'speak']) { await page.evaluate(k => { step = k; render(); }, kind); }
    }
  });

  await step('every view renders (today, courses, review, progress, settings)', async () => {
    const views = await page.evaluate(() => Object.keys(titles));
    for (const v of views) { await page.evaluate(v => setView(v), v); assert((await page.locator('main').innerText()).trim().length > 20, `${v} empty`); }
  });

  await step('bible: list shows ready and pending sub-lessons with NTV credit', async () => {
    await page.setViewportSize({width: 1366, height: 900});
    await page.evaluate(() => setView('bible'));
    assert.equal(await page.locator('.bible-card[data-bible-lesson]').count(), await page.evaluate(() => bibleLessons.length));
    // every sub-lesson is ready now; pending cards appear only for ready:false lessons added later
    assert.equal(await page.locator('.bible-card.pending').count(), await page.evaluate(() => BIBLE.units.flatMap(u => u.lessons).filter(l => !l.ready).length), 'pending card count');
    assert.match(await page.locator('main').innerText(), /Tyndale House Foundation/);
  });

  await step('bible: read → grammar → talk → write completes and survives reload', async () => {
    const id = await page.evaluate(() => bibleLessons[0].id);
    await page.locator(`.bible-card[data-bible-lesson="${id}"]`).click();
    assert.equal(await page.locator('.verse-line').count(), await page.evaluate(() => bibleLessons[0].verses.length));
    assert.match(await page.locator('.verse-line .speaker-name').first().innerText(), /\(NTV\)/);
    assert(await page.locator('.verse-line .gloss-verb .conj span.hit').count() > 0, 'verb table with highlighted form not shown');
    await page.locator('#gloss-toggle').uncheck();
    assert.equal(await page.locator('.gloss:not(.hidden)').count(), 0, 'gloss toggle did not hide');
    await page.locator('#gloss-toggle').check();
    // simple-Spanish explanation: one closed panel per verse with Spanish, English and key words
    const explain = page.locator('.verse-line .verse-explain');
    assert.equal(await explain.count(), await page.evaluate(() => bibleLessons[0].verses.length), 'every verse needs an explanation panel');
    assert.equal(await explain.first().evaluate(d => d.open), false);
    await explain.first().locator('summary').click();
    assert.equal(await page.locator('.verse-explain .explain-es').first().innerText(), await page.evaluate(() => bibleLessons[0].verses[0].explain.es));
    assert(await explain.first().locator('[data-bexplain="0"]').isVisible(), 'explanation play button missing');
    assert(await explain.first().locator('.gloss-word').count() >= 2, 'explanation key words missing');
    const exTr = explain.first().locator('.translation');
    assert(await exTr.isVisible());
    await page.locator('#translation').click();
    assert.equal(await exTr.isVisible(), false, 'translation toggle should hide the explanation English');
    await page.locator('#translation').click();
    await page.locator('[data-bnext="read"]').click();
    assert.match(await toastText(), /Read the passage out loud/);
    await page.locator('#read-aloud').check();
    await page.locator('[data-bnext="read"]').click();
    await page.locator('[data-bnext="grammar"]').click();
    assert.match(await toastText(), /check question/);
    const quizzes = await page.evaluate(() => bibleLessons[0].grammar.map((g, i) => g.quiz ? [i, g.quiz.answer] : null).filter(Boolean));
    assert.equal(await page.locator('.grammar-point').count(), await page.evaluate(() => bibleLessons[0].grammar.length), 'every grammar point rendered');
    assert(quizzes.length >= 2, 'expected several grammar quizzes');
    // answering only one quiz must not let you continue
    await page.locator(`[data-banswer="${quizzes[0][0]}:${quizzes[0][1]}"]`).click();
    await page.locator('[data-bnext="grammar"]').click();
    assert.match(await toastText(), new RegExp(`grammar ${quizzes[1][0] + 1}`));
    for (const [gi, a] of quizzes.slice(1)) await page.locator(`[data-banswer="${gi}:${a}"]`).click();
    assert.match(await page.locator(`#quiz-feedback-${quizzes.at(-1)[0]}`).innerText(), /All checked/);
    await page.locator('[data-bnext="grammar"]').click();
    assert.equal(await page.locator('.talk-card').count(), 4);
    await page.locator('.talk-card summary').first().click();
    assert(await page.locator('.talk-card').first().locator('.talk-list li').count() >= 4, 'alternatives/reply missing');
    await page.locator('[data-bnext="talk"]').click();
    await page.locator('[data-bnext="write"]').click();
    assert.match(await toastText(), /Write at least one sentence/);
    await page.locator('[data-insert="¡"]').click();
    await page.locator('#bdraft').type('Confío en <b>mi</b> mamá!');
    await page.locator('[data-bnext="write"]').click();
    assert.equal(await page.locator('.success-panel').count(), 1);
    await page.reload();
    const saved = await page.evaluate(id => ({done: state.bible.completed[id], draft: state.bible.drafts[id]}), id);
    assert(saved.done, 'completion not saved'); assert.equal(saved.draft, '¡Confío en <b>mi</b> mamá!');
    await page.evaluate(id => { openBible(id); bibleStep = 'write'; render(); }, id);
    assert.equal(await page.locator('main b').count(), 0, 'draft rendered as HTML');
  });

  await step('bible: every ready sub-lesson and tab renders', async () => {
    const ids = await page.evaluate(() => bibleLessons.map(l => l.id));
    for (const id of ids) for (const t of ['read', 'grammar', 'talk', 'write']) {
      await page.evaluate(([id, t]) => { openBible(id); bibleStep = t; render(); }, [id, t]);
      assert((await page.locator('.lesson-card').innerText()).trim().length > 40, `${id} ${t} empty`);
    }
    for (const width of [360, 390, 768]) {
      await page.setViewportSize({width, height: 900});
      await page.evaluate(id => { openBible(id); bibleStep = 'read'; render(); document.querySelectorAll('.verse-explain').forEach(d => d.open = true); }, ids[0]);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `bible overflow at ${width}px (explanations open)`);
    }
    await page.setViewportSize({width: 1366, height: 900});
  });

  await step('no horizontal overflow on mobile and desktop with notes open', async () => {
    await openLesson('repeat');
    await page.evaluate(() => { step = 'read'; render(); document.querySelectorAll('.line-notes').forEach(d => d.open = true); });
    for (const width of [360, 390, 768, 1366]) {
      await page.setViewportSize({width, height: 900});
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}px`);
    }
  });

  await step('no page errors', async () => assert.deepEqual(errors, []));

  await browser.close();
  for (const [s, name, msg] of results) console.log(`${s === 'PASS' ? '✓' : '✗'} ${name}${msg ? `\n    ${msg}` : ''}`);
  const failed = results.filter(r => r[0] === 'FAIL').length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
