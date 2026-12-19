const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true});
try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.APP_URL||'https://local.es-prac.app/');
 await page.evaluate(()=>{window.synthCalls=0;window.speechSynthesis.speak=()=>{window.synthCalls++};});
 await page.locator('[data-play="cafe:0"]').click();
 await page.waitForFunction(()=>!lessonPlayer.paused && lessonPlayer.currentTime>0);
 assert((await page.evaluate(()=>lessonPlayer.src)).includes('ef_dora-'));
 await page.locator('#slow').check();assert.equal(await page.evaluate(()=>lessonPlayer.playbackRate),.8);
 await page.locator('[data-stop]').click();assert(await page.evaluate(()=>lessonPlayer.paused));
 await page.locator('#repeat').check();await page.locator('[data-play="cafe:0"]').click();
 const first=await page.evaluate(()=>lessonPlayer.src);
 await page.waitForFunction(()=>!lessonPlayer.paused && lessonPlayer.currentTime>0);
 await page.evaluate(()=>{lessonPlayer.pause();lessonPlayer.dispatchEvent(new Event('ended'));});
 await page.waitForFunction(()=>!lessonPlayer.paused);assert.equal(await page.evaluate(()=>lessonPlayer.src),first);
 await page.locator('[data-stop]').click();await page.waitForTimeout(1100);assert(await page.evaluate(()=>lessonPlayer.paused));
 await page.locator('#repeat').uncheck();await page.locator('[data-play-all]').click();
 await page.waitForFunction(()=>!lessonPlayer.paused && lessonPlayer.currentTime>0);
 await page.evaluate(()=>{lessonPlayer.pause();lessonPlayer.dispatchEvent(new Event('ended'));});
 await page.waitForFunction(first=>lessonPlayer.src!==first&&!lessonPlayer.paused,first);
 await page.evaluate(()=>setView('settings'));assert(await page.evaluate(()=>lessonPlayer.paused));
 await page.locator('#lesson-voice-select').selectOption('em_alex');await page.locator('[data-voice-test]').click();await page.waitForFunction(()=>!lessonPlayer.paused);
 assert((await page.evaluate(()=>lessonPlayer.src)).includes('em_alex-'));
 await page.reload();assert.equal(await page.locator('#lesson-voice-select').inputValue(),'em_alex');
 await page.locator('#lesson-voice-select').selectOption('em_santa');await page.evaluate(()=>setView('today'));
 await page.locator('[data-save="cafe:0"]').click();await page.evaluate(()=>setView('review'));
 await page.locator('[data-play="cafe:0"]').click();await page.waitForFunction(()=>!lessonPlayer.paused);assert((await page.evaluate(()=>lessonPlayer.src)).includes('em_santa-'));
 await page.evaluate(()=>{setView('today');step='write';render()});
 await page.locator('details summary').click();await page.locator('[data-sample]').click();await page.waitForFunction(()=>!lessonPlayer.paused);
 assert.equal(await page.evaluate(()=>window.synthCalls||0),0);
 // Failure must not silently return to device TTS.
 await page.route('**/audio/lessons/*.mp3',route=>route.abort());
 await page.evaluate(()=>{setView('today');step='read';render()});await page.locator('[data-play="cafe:1"]').click();
 await page.waitForFunction(()=>document.getElementById('toast').textContent.includes('Couldn\'t play the audio file'));
 assert(await page.evaluate(()=>lessonPlayer.paused));
 for(const width of [390,1366]){await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
 assert.deepEqual(errors,[]);console.log('PASS: real MP3 playback, speed, repeat/stop, sequence, voice selection persistence, notes/examples, error handling, mobile/desktop.');
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
