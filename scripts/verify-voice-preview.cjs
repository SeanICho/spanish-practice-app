const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(new URL('voice-preview.html', process.env.APP_URL || 'https://local.es-prac.app/').href);
 await page.locator('audio').nth(14).waitFor();
 assert.equal(await page.locator('audio').count(),15);
 for(const width of [1366,390]){await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
 for(const i of [0,5,10]){
  const duration=await page.locator('audio').nth(i).evaluate(async a=>{await a.play();return a.duration});assert(duration>1);
  assert.equal(await page.locator('audio').evaluateAll(aa=>aa.filter(a=>!a.paused).length),1);
 }
 await page.locator('#slow-preview').check();assert.equal(await page.locator('audio').nth(10).evaluate(a=>a.playbackRate),.8);
 await page.locator('#stop-all').click();assert(await page.locator('audio').evaluateAll(aa=>aa.every(a=>a.paused)));
 assert.deepEqual(errors,[]);await browser.close();console.log('PASS: trusted HTTPS, 15 players, three voices decode/play, exclusive playback, slow/stop controls, desktop/mobile overflow.');
})().catch(e=>{console.error(e);process.exit(1)});
