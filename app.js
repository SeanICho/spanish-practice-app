'use strict';
const lessons = window.LESSONS;
const audioCatalog = window.LESSON_AUDIO;
const bible = window.BIBLE || {credit:'', units:[]};
const bibleLessons = bible.units.flatMap(u => (u.lessons || []).filter(l => l.ready));
const BIBLE_STEPS = ['read','grammar','talk','write'];
const lessonPlayer = new Audio();
lessonPlayer.preload = 'none';
let playbackTimer;
const KEY = 'un-poquito-v1';
const defaults = () => ({version:1, lesson:'cafe', steps:{}, completed:{}, days:[], saved:[], drafts:{}, review:{}, voice:'', audioVoice:'ef_dora', slow:false, translation:true, bible:{lesson:'', steps:{}, completed:{}, drafts:{}}});
let state = defaults();
let storageFailed = false;
try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw && raw.version === 1) state = validateState(raw); } catch { storageFailed = true; }
function validateState(raw) {
  if (!raw || raw.version !== 1) throw new Error('지원하지 않는 백업 형식이에요.');
  const s = defaults(), ids = new Set(lessons.map(l=>l.id));
  if (ids.has(raw.lesson)) s.lesson = raw.lesson;
  for (const key of ['steps','completed','drafts','review']) {
    if (raw[key] && typeof raw[key] === 'object' && !Array.isArray(raw[key])) {
      for (const l of lessons) {
        const v=raw[key][l.id];
        if(key==='steps' && Array.isArray(v)) s.steps[l.id]=[...new Set(v.filter(x=>['read','write','speak'].includes(x)))];
        if(key==='completed' && typeof v==='string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) s.completed[l.id]=v;
        if(key==='drafts' && typeof v==='string') s.drafts[l.id]=v.slice(0,5000);
      }
      if(key==='review') for(const [id,v] of Object.entries(raw.review)) if(/^\w+:\d$/.test(id) && Number.isInteger(v) && v>=0 && v<=3) s.review[id]=v;
    }
  }
  s.saved=Array.isArray(raw.saved)?[...new Set(raw.saved.filter(id=>typeof id==='string'&&lessons.some(l=>l.lines.some((_,i)=>id===`${l.id}:${i}`))))]:[];
  s.days=Array.isArray(raw.days)?[...new Set(raw.days.filter(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)))]:[];
  s.voice=typeof raw.voice==='string'?raw.voice:'';
  if(['ef_dora','em_alex','em_santa'].includes(raw.audioVoice)) s.audioVoice=raw.audioVoice;
  s.slow=raw.slow===true;s.translation=raw.translation!==false;
  const b=raw.bible;
  if(b&&typeof b==='object'&&!Array.isArray(b)){
    if(bibleLessons.some(l=>l.id===b.lesson))s.bible.lesson=b.lesson;
    for(const l of bibleLessons){
      if(Array.isArray(b.steps?.[l.id]))s.bible.steps[l.id]=[...new Set(b.steps[l.id].filter(x=>BIBLE_STEPS.includes(x)))];
      if(typeof b.completed?.[l.id]==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(b.completed[l.id]))s.bible.completed[l.id]=b.completed[l.id];
      if(typeof b.drafts?.[l.id]==='string')s.bible.drafts[l.id]=b.drafts[l.id].slice(0,5000);
    }
  }
  return s;
}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageFailed=false;}catch{storageFailed=true;toast('저장 공간에 접근할 수 없어요. 설정에서 기록을 백업해주세요.');}}
function todayKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
function touchDay(){const d=todayKey();if(!state.days.includes(d))state.days.push(d);persist();}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let toastTimer;function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),4000);}
const main=document.getElementById('main');
let view='today',step='read',quizPassed=false,bibleOpen=false,bibleStep='read',bibleQuiz=new Set(),showGloss=true,repeat=false,voices=[],speechRun=0;
let recorder=null,stream=null,recordTimer=null,recordSeconds=0,recordingUrl=null,recordingLesson=null,recordStarting=false;
const titles={today:'오늘의 연습',journey:'상황별 수업',review:'내 표현 노트',progress:'나의 발자국',settings:'설정 및 데이터',bible:'성경 읽기'};
function current(){return lessons.find(l=>l.id===state.lesson)||lessons[0];}
function completedSteps(){return state.steps[state.lesson]||[];}
function setView(v){if(!titles[v])v='today';if(v==='bible')bibleOpen=false;stopSpeech();stopRecording();view=v;location.hash=v;render();window.scrollTo({top:0,behavior:'smooth'});}
function heading(eyebrow,title,sub){return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${sub}</p></div><span class="date-label">${new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long'}).format(new Date())}</span></div>`;}
function render(){document.getElementById('lesson-count').textContent=lessons.length;document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));document.getElementById('page-label').textContent=titles[view];document.getElementById('saved-count').textContent=state.saved.length;main.innerHTML=({today:renderToday,journey:renderJourney,review:renderReview,progress:renderProgress,settings:renderSettings,bible:renderBible}[view])();if(view==='settings')populateVoices();if(view==='today'||view==='bible')updateVoiceLabel();}
function weekMarkup(){let now=new Date(),monday=new Date(now);monday.setDate(now.getDate()-((now.getDay()+6)%7));let count=0;const days=Array.from({length:7},(_,i)=>{const d=new Date(monday);d.setDate(monday.getDate()+i);const key=todayKey(d),done=state.days.includes(key);if(done)count++;return `<div class="day ${done?'done':''} ${key===todayKey()?'current':''}">${['월','화','수','목','금','토','일'][i]}<i>${done?'✓':d.getDate()}</i></div>`}).join('');return `<div class="side-card"><div class="week-header"><h3>이번 주의 작은 습관</h3>${count} / 7일</div><div class="week-days">${days}</div><p class="week-foot">${count?`이번 주 <strong>${count}일</strong>, 스페인어와 가까워졌어요.`:'오늘 첫 번째 발자국을 남겨보세요.'}</p></div>`;}
function renderToday(){const l=current(),index=lessons.indexOf(l),done=completedSteps();return heading('UN POQUITO, CADA DÍA','오늘도, 한마디 더 가까이.','완벽하지 않아도 괜찮아요. 오늘의 장면 속으로 들어가 볼까요?')+`<div class="dashboard-grid"><section><div class="hero"><div class="hero-copy"><div class="eyebrow">SCENE ${String(index+1).padStart(2,'0')} · ${l.scene}</div><h2>${l.title}</h2><p>${l.desc}</p><div class="tags"><span class="tag">${esc(l.register||'입문 · 생활 회화')}</span><span class="tag">약 10–15분</span><span class="tag">${state.completed[l.id]?'✓ 학습 완료':'읽기 + 쓰기 + 말하기'}</span></div></div><div class="hero-art" aria-hidden="true"><div class="art-circle"></div><div class="steam">〰</div><div class="saucer"></div><div class="cup"><div class="coffee"></div></div><div class="bubble">¡Hola!</div><div class="spark">✦</div></div></div><div class="tabs" role="tablist" aria-label="학습 단계">${[['read','듣고 읽기'],['write','내 말로 쓰기'],['speak','소리 내 말하기']].map(([id,label],i)=>`<button role="tab" aria-selected="${step===id}" class="tab ${step===id?'active':''}" data-step="${id}"><span class="step-num">${done.includes(id)?'✓':`0${i+1}`}</span>${label}</button>`).join('')}</div><div class="lesson-card">${step==='read'?readPanel(l):step==='write'?writePanel(l):step==='speak'?speakPanel(l):finishPanel(l)}</div></section><aside class="right-column">${weekMarkup()}<div class="side-card"><h3>오늘의 작은 목표</h3><p class="subtitle">${l.goal}</p>${[['read','◉','듣고, 뜻 이해하기'],['write','✎','내 문장으로 바꾸기'],['speak','♬','직접 소리 내 말하기']].map(([id,icon,label])=>`<div class="routine-row"><span class="routine-icon">${icon}</span>${label}<small>${done.includes(id)?'✓ 완료':'아직'}</small></div>`).join('')}<div class="progress-track"><div style="width:${done.length/3*100}%"></div></div></div><div class="side-quote"><div class="eyebrow">A LITTLE REMINDER</div><blockquote>“Poco a poco,<br>se llega lejos.”</blockquote><p>조금씩 나아가면, 멀리 갈 수 있어요.</p><div class="quote-footer">오늘은 한 문장이어도 충분해요.<button class="icon-button play-button" data-quote aria-label="오늘의 문장 듣기">▶</button></div></div></aside></div>`;}
function notesMarkup(id){const n=(window.LINE_NOTES||{})[id];if(!n)return '';const pairs=(rows,cls='')=>`<ul class="note-pairs ${cls}">${rows.map(([es,ko])=>`<li><span lang="es">${esc(es)}</span><em>${esc(ko)}</em></li>`).join('')}</ul>`,block=(title,body)=>`<div class="note-block"><h4>${title}</h4>${body}</div>`;return `<details class="line-notes"><summary>문법·표현 자세히</summary><p class="note-point">${esc(n.point)}</p>${n.forms?block(esc(n.forms.title),pairs(n.forms.rows,'forms')):''}${n.similar?block('비슷한 표현',pairs(n.similar)):''}${n.opposite?block('반대·대답 표현',pairs(n.opposite)):''}${n.nuance?block('뉘앙스 차이',`<p>${esc(n.nuance)}</p>`):''}${n.examples?block('이렇게도 써요',pairs(n.examples,'examples')):''}<p class="note-foot">추가 예문은 음성 없이 글로만 제공돼요.</p></details>`;}
function lineMarkup(l,i,withNotes=false){const [who,es,ko]=l.lines[i],id=`${l.id}:${i}`,saved=state.saved.includes(id);return `<div class="dialogue-line"><div class="speaker ${who==='나'?'you':''}">${who==='나'?'YO':'TÚ'}</div><div class="line-content"><div class="speaker-name">${who}</div><p class="spanish" lang="es">${esc(es)}</p><p class="translation ${state.translation?'':'hidden'}">${esc(ko)}</p>${withNotes?notesMarkup(id):''}</div><div class="line-actions"><button class="icon-button play-button" data-play="${id}" aria-label="${esc(es)} 듣기">▶</button><button class="icon-button ${saved?'saved':''}" data-save="${id}" aria-label="${saved?'저장 해제':'표현 저장'}" aria-pressed="${saved}">${saved?'★':'☆'}</button></div></div>`;}
function toolbar(){return `<div class="audio-toolbar"><div class="audio-options"><label><input type="checkbox" id="slow" ${state.slow?'checked':''}> 천천히</label><label><input type="checkbox" id="repeat" ${repeat?'checked':''}> 3번 반복</label></div><div><button class="small-button" data-play-all>▶ 대화 전체 듣기</button> <button class="small-button" data-stop aria-label="음성 재생 중지">■ 중지</button></div></div><p class="audio-note" id="voice-note"></p>`;}
function readPanel(l){return `<div class="lesson-card-header"><div><h3>먼저, 대화를 들어보세요</h3><p>듣기 버튼을 누르고 한 문장씩 익혀보세요. ‘문법·표현 자세히’를 펼치면 활용형과 비슷한 표현을 볼 수 있어요.</p></div><label class="translation-toggle"><input id="translation" type="checkbox" ${state.translation?'checked':''}> 해석 보기</label></div>${l.lines.map((_,i)=>lineMarkup(l,i,true)).join('')}${toolbar()}<div class="insight"><span>✧</span><div><strong>이렇게 써보세요</strong><p>${l.tip}</p></div></div><details><summary>지역과 말투도 알아보기</summary><p>${l.region}</p>${l.register?`<p><strong>사용 범위:</strong> ${esc(l.register)}</p>`:''}${l.sources?.length?`<p class="helper">표현 뜻·용법 참고 (대화는 학습용으로 작성)</p>${l.sources.map(s=>`<p><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)} ↗</a></p>`).join('')}`:''}</details><div class="section-title"><h2>대화를 이해했나요?</h2><span>문법 시험은 없어요</span></div><p class="helper">${l.question}</p><div class="choices">${l.choices.map((c,i)=>`<button class="choice ${quizPassed&&i===l.answer?'correct':''}" data-answer="${i}">${['A','B','C'][i]}. ${c}</button>`).join('')}</div><div id="quiz-feedback" role="status">${quizPassed?'<p class="feedback">맞아요! 이제 내 상황으로 바꿔볼까요?</p>':''}</div><div class="lesson-bottom"><span class="helper">이해한 표현을 직접 써볼 차례예요.</span><button class="primary-button" data-next="read">내 말로 써보기 <span>→</span></button></div>`;}
function writePanel(l){return `<div class="lesson-card-header"><div><h3>이번에는, 내 이야기로</h3><p>완벽한 문장보다 직접 써보는 것이 중요해요.</p></div><span>✎</span></div><div class="prompt-card"><div class="eyebrow">YOUR TURN</div><p>${l.write}</p></div><label class="helper" for="draft">스페인어로 답해보세요</label><div class="accent-keys">${['¿','¡','á','é','í','ó','ú','ñ','ü'].map(c=>`<button data-insert="${c}" aria-label="${c} 입력">${c}</button>`).join('')}</div><textarea class="writing-area" id="draft" lang="es" maxlength="5000" placeholder="한 문장부터, 편하게 써보세요…">${esc(state.drafts[l.id]||'')}</textarea><div class="input-meta"><span id="draft-status">이 브라우저에 자동 저장돼요</span><span id="char-count">${(state.drafts[l.id]||'').length} / 5000</span></div><button class="small-button" data-read-draft>▶ 내가 쓴 문장 듣기 · 기기 음성</button><details><summary>막힌다면, 예시 답안 보기</summary><p class="spanish" lang="es">${l.sample}</p><button class="small-button" data-sample>▶ 예시 듣기</button><p>가능한 답 중 하나예요. 단어와 내용은 내 상황에 맞게 바꿔도 좋아요. 이 버전은 자유 작문을 자동 채점하지 않아요.</p></details><div class="lesson-bottom"><span class="helper">표현이 생각나지 않으면 앞의 대화를 참고해요.</span><button class="primary-button" data-next="write">소리 내 말하기 <span>→</span></button></div>`;}
function speakPanel(l){return `<div class="lesson-card-header"><div><h3>이제, 소리 내 꺼내볼까요?</h3><p>예문을 듣고 따라 한 뒤, 상황만 보고 말해보세요.</p></div><span>♬</span></div><div class="prompt-card"><div class="eyebrow">IMAGINE THIS</div><p>${l.speak}</p></div><details><summary>표현 힌트 · 예문 듣기</summary><p>${l.hint}</p>${l.lines.map((_,i)=>lineMarkup(l,i)).join('')}</details><div class="record-zone"><button class="record-button" id="record-button" data-record aria-label="녹음 시작">●</button><div class="record-status" id="record-status">눌러서 녹음하기 · 최대 60초</div><p class="audio-note">녹음은 서버로 전송되지 않아요. 새로고침하면 사라져요.</p><div id="record-player">${recordingUrl&&recordingLesson===`today:${l.id}`?playerMarkup():''}</div></div><div class="insight"><span>✧</span><div><strong>점수 대신, 내 목소리에 귀 기울이기</strong><p>예문과 내 녹음을 번갈아 들어보세요. 단어 하나보다 문장 전체의 강세와 리듬을 따라 해보세요. 녹음 없이 소리 내 연습해도 괜찮아요.</p></div></div><label class="translation-toggle" style="margin-top:18px;font-size:12px"><input type="checkbox" id="spoken" ${completedSteps().includes('speak')?'checked':''}> 상황을 보고 직접 소리 내 말해봤어요.</label><div class="lesson-bottom"><span class="helper">잘했는지보다, 직접 말했는지가 중요해요.</span><button class="primary-button orange" data-next="speak">말하기 완료 <span>✓</span></button></div>`;}
function finishPanel(l){return `<div class="success-panel"><div class="success-icon">✳</div><div class="eyebrow">UN PASO MÁS</div><h2>오늘 한마디가 내 것이 됐어요.</h2><p>${l.goal}<br>다음에는 표현을 가리고 다시 도전해보세요.</p><div class="button-row" style="justify-content:center"><button class="primary-button" data-next-lesson>다음 장면 만나기 →</button><button class="small-button" data-view="review">저장한 표현 복습하기</button></div></div>`;}
function renderJourney(){return heading('YOUR EVERYDAY SPANISH','생활 속 장면을 골라보세요.','진도보다 쓰임새. 오늘 필요한 상황부터 시작해도 좋아요.')+`<div class="section-banner"><strong>일상에 필요한 ${lessons.length}가지 장면</strong><p>기본 대화 ${lessons.reduce((n,l)=>n+l.lines.length,0)}문장과 쓰기·말하기 연습. 수업은 직접 구성한 상황 대화이며, 새로운 콘텐츠가 자동 생성되지는 않아요. 배운 표현은 내 표현 노트에서 계속 복습할 수 있어요.</p><button class="small-button" data-lesson="casual_hello">새로 추가한 생활 회화 12개 시작하기 →</button></div><div class="course-grid">${lessons.map((l,i)=>`<button class="course-card" data-lesson="${l.id}"><span class="course-number">SCENE ${String(i+1).padStart(2,'0')} ${state.completed[l.id]?'· ✓ 완료':l.collection==='everyday'?'· 생활 회화 추가':''}</span><span class="course-emoji">${l.emoji}</span><h3>${l.title}</h3><p>${l.desc}</p><span class="course-bottom"><span>입문 · 약 10–15분</span><span>${state.completed[l.id]?'다시 연습':'시작하기'} ↗</span></span></button>`).join('')}</div>`;}
function getLine(id){const [lid,n]=id.split(':'),l=lessons.find(x=>x.id===lid);return l&&l.lines[Number(n)]?{lesson:l,line:l.lines[Number(n)]}:null;}
function renderReview(){return heading('WORDS TO KEEP','내 말로 만들고 싶은 표현들.','상황을 보고 먼저 말해본 다음, 문장을 펼쳐 확인해보세요.')+(state.saved.length?`<div class="section-banner">☆ ${state.saved.length}개 표현을 모았어요. <strong>자신 없는 표현부터</strong> 다시 만나보세요.</div>`+[...state.saved].sort((a,b)=>(state.review[a]||0)-(state.review[b]||0)).map(id=>{const {lesson:l,line:[,es,ko]}=getLine(id);return `<article class="note-card"><div class="note-top"><span class="eyebrow" style="margin:0">${l.emoji} ${l.scene}</span><button class="icon-button saved" data-save="${id}" aria-label="표현 저장 해제">★</button></div><p>${ko}</p><details><summary>스페인어 표현 확인하기</summary><p class="spanish" lang="es">${es}</p></details>${notesMarkup(id)}<div class="note-actions"><button class="small-button" data-play="${id}">▶ 발음 듣기</button><button class="small-button" data-review="${id}" data-level="0">다시 연습할래요</button><button class="small-button" data-review="${id}" data-level="${Math.min(3,(state.review[id]||0)+1)}">기억났어요 ✓</button><span class="helper" style="align-self:center">기억 확인 ${state.review[id]||0} / 3</span></div></article>`}).join(''):`<div class="empty-state"><div class="empty-icon">☆</div><h2>마음에 드는 한마디를 모아보세요</h2><p>수업에서 문장 옆 ☆를 누르면 여기 저장돼요.</p><button class="primary-button" data-view="today">오늘의 대화로 가기 →</button></div>`);}
function renderProgress(){const done=Object.keys(state.completed).length;return heading('SMALL STEPS, REAL PROGRESS','조금씩 쌓인 나의 발자국.','쉬어 간 날이 있어도 괜찮아요. 돌아온 오늘부터 이어가면 돼요.')+`<div class="stats-grid"><div class="stat"><strong>${state.days.length}</strong><span>연습한 날</span></div><div class="stat"><strong>${done}<small style="font-size:15px;color:#98a28d"> / ${lessons.length}</small></strong><span>완료한 장면</span></div><div class="stat"><strong>${state.saved.length}</strong><span>모아 둔 표현</span></div></div>${weekMarkup()}<div class="section-title"><h2>내가 직접 쓴 스페인어</h2><span>예전의 나와 비교해보세요</span></div>${lessons.filter(l=>state.drafts[l.id]).map(l=>`<article class="note-card"><div class="eyebrow">${l.emoji} ${l.title}</div><p class="spanish" lang="es" style="white-space:pre-wrap">${esc(state.drafts[l.id])}</p><div class="button-row"><button class="small-button" data-lesson="${l.id}">다시 연습하기 →</button></div></article>`).join('')||'<div class="empty-state"><p>첫 문장을 쓰면 이곳에 차곡차곡 쌓여요.</p><button class="primary-button" data-view="today">첫 문장 쓰러 가기</button></div>'}<div class="section-title"><h2>이제 할 수 있는 일</h2></div>${lessons.filter(l=>state.completed[l.id]).map(l=>`<div class="note-card">✓ ${l.goal} <span class="helper">${state.completed[l.id]}</span></div>`).join('')||'<p class="helper">읽기·쓰기·말하기를 모두 마친 장면이 여기에 표시돼요.</p>'}`;}
function renderSettings(){return heading('MAKE IT YOURS','나에게 맞게, 편하게.','음성을 고르고, 소중한 학습 기록을 보관하세요.')+`<section class="settings-card"><h2>문장별 발음 듣기</h2><p><a href="voice-preview.html" class="small-button">Kokoro 무료 AI 목소리 비교하기 ↗</a></p><p>수업 대화와 예시 답안은 미리 만든 Kokoro 음성으로 재생해요. 기기에 스페인어 음성이 없어도 들을 수 있어요. 멕시코 학습을 목표로 라틴아메리카 발음 처리를 적용했으며, 원어민 녹음이나 멕시코 억양 검수 완료 자료는 아니에요.</p><label for="lesson-voice-select">수업 목소리</label><select id="lesson-voice-select">${Object.entries(audioCatalog?.voices||{}).map(([id,name])=>`<option value="${id}" ${state.audioVoice===id?'selected':''}>${name}</option>`).join('')}</select><p class="helper">선택한 목소리는 모든 수업·복습·예시 답안에 적용돼요.</p><h3>직접 쓴 문장</h3><p>자유 작문은 미리 음성을 만들 수 없어 기기 음성으로 읽어요. 자동 선택은 멕시코 스페인어(es-MX)를 사용해요.</p><label for="voice-select">작문용 기기 음성</label><select id="voice-select"></select><div class="button-row"><button class="small-button" data-voice-test>▶ 수업 목소리 들어보기</button><button class="small-button" data-stop>■ 중지</button></div><p id="settings-voice-note"></p><p>음성 합성은 기기 설정에 따라 외부 음성 서비스에서 처리될 수 있어요. 작성한 문장은 듣기 버튼을 누를 때만 음성으로 읽어요.</p></section><section class="settings-card"><h2>내 기록 백업하기</h2><p>진도·작문·저장한 표현은 현재 브라우저에만 저장돼요. 휴대폰과 노트북은 자동 동기화되지 않아요. 백업 파일을 가져와 다른 기기에서 이어갈 수 있어요. 녹음 파일은 백업에 포함되지 않아요.</p><div class="button-row"><button class="primary-button" data-export>기록 내보내기 ↓</button><button class="small-button" data-import>백업 가져오기 ↑</button><input type="file" id="import-file" accept="application/json,.json" hidden></div><p>${storageFailed?'⚠ 현재 브라우저 저장소를 사용할 수 없어요. 기록을 내보내 보관하세요.':'브라우저 데이터를 삭제하기 전에 백업 파일을 보관해주세요.'}</p></section><section class="settings-card"><h2>지금의 Un poquito</h2><p>멕시코 스페인어를 기본으로, 상황에서 표현을 익히는 개인 학습 앱이에요. 다른 국가와 스페인 표현은 지역 설명에서 비교해요. ${lessons.length}개 장면을 담고 있으며, 장기 커리큘럼과 AI 첨삭은 아직 제공하지 않아요.</p><p>지역별 말투를 참고 정보로 제공해요. 콘텐츠는 원어민 검수를 완료한 자료가 아니며, 모든 국가에서 동일하게 쓰인다고 가정하지 않아요.</p><a class="text-button" href="https://github.com/SeanICho/spanish-practice-app" target="_blank" rel="noopener">GitHub에서 프로젝트 보기 ↗</a></section>`;}
function refreshVoices(){voices=('speechSynthesis'in window?speechSynthesis.getVoices():[]).filter(v=>/^es(?:[-_]|$)/i.test(v.lang));if(view==='settings')populateVoices();updateVoiceLabel();}
function selectedVoice(){return voices.find(v=>v.voiceURI===state.voice)||voices.find(v=>/^es[-_]MX$/i.test(v.lang));}
function populateVoices(){const el=document.getElementById('voice-select');if(!el)return;el.innerHTML=`<option value="">자동 선택 · 멕시코 스페인어 (es-MX)</option>`+voices.map(v=>`<option value="${esc(v.voiceURI)}" ${state.voice===v.voiceURI?'selected':''}>${esc(v.name)} · ${esc(v.lang)}</option>`).join('');const note=document.getElementById('settings-voice-note');note.textContent=voices.length?`${voices.length}개 스페인어 음성 · ${voices.some(v=>/^es[-_]MX$/i.test(v.lang))?'멕시코 음성 사용 가능':'멕시코 음성 없음 — 다른 지역 음성을 쓰려면 직접 선택해주세요.'}`:'등록된 스페인어 음성이 없어요. 다른 언어 음성으로 대신 읽지 않아요. 기기 설정에서 스페인어 음성을 추가해주세요.';}
function updateVoiceLabel(){const el=document.getElementById('voice-note');if(el)el.textContent=`Kokoro · ${audioCatalog?.voices[state.audioVoice]||'Dora'} · 저장된 AI 음성 · 라틴아메리카 발음 처리`;}
function stopSpeech(){speechRun++;clearTimeout(playbackTimer);lessonPlayer.onended=null;lessonPlayer.onerror=null;lessonPlayer.pause();lessonPlayer.removeAttribute('src');lessonPlayer.load();if('speechSynthesis'in window)speechSynthesis.cancel();}
function speak(texts, device=false){
  stopSpeech();
  const token=speechRun;
  let list=Array.isArray(texts)?texts:[texts];
  if(repeat)list=list.flatMap(t=>[t,t,t]);
  if(device){speakDevice(list,token);return;}
  const files=list.map(text=>audioCatalog?.entries[text]?.files[state.audioVoice]);
  if(files.some(f=>!f)){toast('이 문장의 저장된 음성을 찾지 못했어요. 페이지를 새로고침해주세요.');return;}
  let i=0;
  const fail=()=>{if(token!==speechRun)return;stopSpeech();toast('음성 파일을 재생하지 못했어요. 연결을 확인하고 듣기 버튼을 다시 눌러주세요.');};
  const next=()=>{
    if(token!==speechRun||i>=files.length)return;
    lessonPlayer.src=files[i++];
    lessonPlayer.playbackRate=state.slow?.8:1;
    lessonPlayer.preservesPitch=true;
    lessonPlayer.onended=()=>{if(token===speechRun)playbackTimer=setTimeout(next,repeat?950:300);};
    lessonPlayer.onerror=fail;
    lessonPlayer.play().catch(fail);
  };
  next();
}
function speakDevice(list,token){
  if(!('speechSynthesis'in window)){toast('이 브라우저는 직접 쓴 문장의 기기 음성을 지원하지 않아요.');return;}
  refreshVoices();const voice=selectedVoice();
  if(!voice){toast('직접 쓴 문장은 기기 음성이 필요해요. 설정에서 스페인어 음성을 선택해주세요.');return;}
  let i=0;
  const next=()=>{
    if(token!==speechRun||i>=list.length)return;
    const u=new SpeechSynthesisUtterance(list[i++]);u.lang=voice.lang;u.voice=voice;u.rate=state.slow?.78:1;
    u.onend=()=>{if(token===speechRun)playbackTimer=setTimeout(next,repeat?950:300);};
    u.onerror=e=>{if(token===speechRun&&!['interrupted','canceled'].includes(e.error))toast('기기 음성을 재생하지 못했어요. 설정에서 다른 음성을 선택해주세요.');};
    speechSynthesis.speak(u);
  };next();
}
function recordContext(){if(view==='today'&&step==='speak')return `today:${state.lesson}`;if(view==='bible'&&bibleOpen&&bibleStep==='read')return `bible:${state.bible.lesson}`;return null;}
function stopRecording(){if(recorder?.state==='recording')recorder.stop();if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}clearInterval(recordTimer);}
function playerMarkup(){return `<audio controls src="${recordingUrl}" aria-label="내 녹음 재생"></audio><a class="text-button" href="${recordingUrl}" download="un-poquito-${recordingLesson.replace(':','-')}.${recorder?.mimeType.includes('mp4')?'m4a':'webm'}">내 녹음 저장 ↓</a>`;}
async function toggleRecording(){if(recordStarting)return;if(recorder?.state==='recording'){stopRecording();return;}if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){toast('녹음은 HTTPS 또는 localhost의 지원 브라우저에서 사용할 수 있어요. 소리 내 연습으로 진행할 수 있어요.');return;}const ctx=recordContext();if(!ctx)return;recordStarting=true;stopSpeech();try{const acquired=await navigator.mediaDevices.getUserMedia({audio:true});if(recordContext()!==ctx){acquired.getTracks().forEach(t=>t.stop());return;}stream=acquired;const chunks=[];const activeRecorder=recorder=new MediaRecorder(stream);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onstop=()=>{acquired.getTracks().forEach(t=>t.stop());if(recorder!==activeRecorder)return;clearInterval(recordTimer);if(recordingUrl)URL.revokeObjectURL(recordingUrl);recordingUrl=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));recordingLesson=ctx;if(recordContext()===ctx){document.getElementById('record-player').innerHTML=playerMarkup();const b=document.getElementById('record-button');b.textContent='●';b.classList.remove('recording');b.setAttribute('aria-label','다시 녹음하기');document.getElementById('record-status').textContent='녹음 완료 · 듣고 예문과 비교해보세요';}};recorder.start();recordSeconds=0;const b=document.getElementById('record-button');b.classList.add('recording');b.textContent='■';b.setAttribute('aria-label','녹음 중지');document.getElementById('record-status').textContent='녹음 중 0:00 · 눌러서 중지';recordTimer=setInterval(()=>{recordSeconds++;const el=document.getElementById('record-status');if(el)el.textContent=`녹음 중 0:${String(recordSeconds).padStart(2,'0')} · 눌러서 중지`;if(recordSeconds>=60)stopRecording();},1000);}catch{toast('마이크를 사용할 수 없어요. 브라우저 권한을 확인하거나 녹음 없이 소리 내 연습해주세요.');if(stream)stream.getTracks().forEach(t=>t.stop());}finally{recordStarting=false;}}
function openLesson(id){if(!lessons.some(l=>l.id===id))return;state.lesson=id;quizPassed=false;step=['read','write','speak'].find(s=>!(state.steps[id]||[]).includes(s))||'read';persist();setView('today');}
function markStep(which){if(which==='read'&&!quizPassed&&!completedSteps().includes('read')){toast('내용 확인 질문에 답해보세요. 틀려도 다시 고를 수 있어요.');return;}if(which==='write'&&!(state.drafts[state.lesson]||'').trim()){toast('한 문장이라도 직접 써보세요. 예시 답안을 참고해도 괜찮아요.');document.getElementById('draft')?.focus();return;}if(which==='speak'&&!document.getElementById('spoken')?.checked){toast('직접 말해본 뒤 연습 확인에 체크해주세요.');return;}stopSpeech();stopRecording();state.steps[state.lesson]=[...new Set([...completedSteps(),which])];touchDay();if(completedSteps().length===3){
    if (state.completed[state.lesson] && which!=='speak') step=which==='read'?'write':'speak';
    else {state.completed[state.lesson]=todayKey();step='finish';}
  }else step=['read','write','speak'].find(s=>!completedSteps().includes(s));
  persist();render();document.querySelector('.tabs')?.scrollIntoView();
}
// ── 성경 읽기 (window.BIBLE, bible.js) ──
function bibleCurrent(){return bibleLessons.find(l=>l.id===state.bible.lesson)||bibleLessons[0];}
function bibleDone(id){return state.bible.steps[id]||[];}
function bibleUnitOf(l){return bible.units.find(u=>(u.lessons||[]).includes(l));}
function bibleCredit(){return `<p class="bible-credit">스페인어 본문: ${esc(bible.credit)} 한국어는 학습용으로 직접 옮긴 번역이에요.</p>`;}
function openBible(id){const l=bibleLessons.find(x=>x.id===id);if(!l)return;stopSpeech();stopRecording();state.bible.lesson=id;persist();bibleOpen=true;bibleQuiz=new Set();bibleStep=BIBLE_STEPS.find(s=>!bibleDone(id).includes(s))||'read';view='bible';location.hash='bible';render();window.scrollTo({top:0,behavior:'smooth'});}
function renderBible(){
  if(bibleOpen&&bibleLessons.length)return renderBibleLesson(bibleCurrent());
  const done=Object.keys(state.bible.completed).length,next=bibleLessons.find(l=>!state.bible.completed[l.id]);
  const lessonCard=l=>{const doneDate=state.bible.completed[l.id];return l.ready?`<button class="course-card bible-card" data-bible-lesson="${l.id}"><span class="course-number">${l.num} ${doneDate?'· ✓ 완료':bibleDone(l.id).length?'· 진행 중':''}</span><h3>${esc(l.title)}</h3><p>${esc(l.refs)} · ${l.verses.length}절</p><span class="course-bottom"><span>${esc(l.grammar[0].title)}${l.grammar.length>1?` 외 ${l.grammar.length-1}개`:''}</span><span>${doneDate?'다시 읽기':'시작하기'} ↗</span></span></button>`:`<div class="course-card bible-card pending" aria-disabled="true"><span class="course-number">${l.num} · 본문 준비 중</span><h3>${esc(l.title)}</h3><p>${esc(l.refs)}</p><span class="course-bottom"><span>곧 열려요</span></span></div>`;};
  return heading('LA PALABRA, UN POQUITO','성경으로, 매일 조금씩.','짧은 본문을 소리 내어 읽고, 본문 속 핵심 문법과 바로 쓸 수 있는 표현을 가져가요.')+
  `<div class="section-banner"><strong>하루 소단원 하나 · 2~4절 · 약 15분</strong><p>읽기 → 핵심 문법 → 회화 표현(일상·신앙) → 짧은 작문 순서로 진행해요. 완료한 소단원 ${done} / ${bibleLessons.length}개.</p>${next?`<button class="small-button" data-bible-lesson="${next.id}">${done?'이어서 하기':'첫 소단원 시작하기'} · ${next.num} ${esc(next.title)} →</button>`:''}</div>`+
  bible.units.map(u=>`<section class="bible-unit"><div class="section-title"><h2>${u.num}단원 · ${esc(u.title)}</h2><span>${esc(u.focus)} · ${u.planned}절</span></div>${u.lessons?`<div class="course-grid">${u.lessons.map(lessonCard).join('')}</div>`:`<p class="helper">${esc(u.refs)} · 준비 중이에요.</p>`}</section>`).join('')+
  `<div class="note-card">${bibleCredit()}<p class="helper">이 앱은 저작권자의 인용 허용 범위(앱 전체 500절 이하, 성경 한 권 전체 인용 금지)를 지켜 학습에 유익한 본문만 골라 실어요. 앞뒤 문맥은 각 소단원의 ‘전체 문맥 읽기’ 링크로 이어서 읽을 수 있어요.</p></div>`;
}
function renderBibleLesson(l){
  const done=bibleDone(l.id),u=bibleUnitOf(l);
  const tabs=[['read','소리 내어 읽기'],['grammar','핵심 문법'],['talk','회화 표현'],['write','짧게 쓰기']];
  const panel={read:bibleReadPanel,grammar:bibleGrammarPanel,talk:bibleTalkPanel,write:bibleWritePanel,finish:bibleFinishPanel}[bibleStep](l);
  return heading(`${u.num}단원 · ${esc(u.title)}`,`${l.num} ${esc(l.title)}`,`${esc(l.refs)} · 오늘은 ${l.verses.length}절만 읽어요.`)+
  `<div class="dashboard-grid"><section><div class="button-row" style="margin-bottom:14px"><button class="small-button" data-bible-list>← 소단원 목록</button></div><div class="tabs" role="tablist" aria-label="성경 학습 단계">${tabs.map(([id,label],i)=>`<button role="tab" aria-selected="${bibleStep===id}" class="tab ${bibleStep===id?'active':''}" data-bstep="${id}"><span class="step-num">${done.includes(id)?'✓':`0${i+1}`}</span>${label}</button>`).join('')}</div><div class="lesson-card">${panel}</div></section>`+
  `<aside class="right-column">${weekMarkup()}<div class="side-card"><h3>오늘의 작은 목표</h3><p class="subtitle">${esc(l.goal)}</p>${tabs.map(([id,label])=>`<div class="routine-row"><span class="routine-icon">${done.includes(id)?'✓':'·'}</span>${label}<small>${done.includes(id)?'✓ 완료':'아직'}</small></div>`).join('')}<div class="progress-track"><div style="width:${done.length/4*100}%"></div></div></div><div class="side-card"><h3>앞뒤 문맥도 궁금하다면</h3><p class="subtitle">이 앱에는 학습할 구절만 실려 있어요. 장 전체는 외부 사이트에서 읽을 수 있어요.</p><a class="text-button" href="${esc(l.link)}" target="_blank" rel="noopener">전체 문맥 읽기 (NTV) ↗</a></div></aside></div>`;
}
const PERSONS=['yo','tú','él·ella','nosotros','ellos'];
// 절 아래 단어 풀이: 모든 단어의 뜻, 동사는 원형·쓰인 형태·현재형 변화표를 항상 보여 줌
function glossMarkup(v,vi){
  if(!v.gloss)return '';
  return `<div class="gloss ${showGloss?'':'hidden'}" aria-label="${esc(v.ref)} 단어 풀이">${v.gloss.map(([es,ko,lemma,form],gi)=>{
    const id=`${vi}:${gi}`;
    if(!lemma)return `<button class="gloss-word" data-bgloss="${id}" aria-label="${esc(es)} 발음 듣기"><span lang="es">${esc(es)}</span><em>${esc(ko)}</em></button>`;
    const [lemmaKo,forms]=bible.verbs[lemma]||['',[]],me=es.toLowerCase();
    return `<div class="gloss-verb"><button class="gloss-word verb" data-bgloss="${id}" aria-label="${esc(es)} 발음 듣기"><span lang="es">${esc(es)}</span><em>${esc(ko)}</em></button><p class="verb-meta">원형 <b lang="es">${esc(lemma)}</b> ${esc(lemmaKo)} · ${esc(form)}</p><div class="conj" aria-label="${esc(lemma)} 현재형 변화"><span class="conj-title">현재형</span>${forms.map((f,k)=>`<span class="${f.toLowerCase()===me?'hit':''}"><small>${PERSONS[k]}</small><b lang="es">${esc(f)}</b></span>`).join('')}</div></div>`;
  }).join('')}</div>`;
}
function verseMarkup(l,i){const v=l.verses[i];return `<div class="dialogue-line verse-line"><div class="speaker">${esc(v.ref.split(' ').pop())}</div><div class="line-content"><div class="speaker-name">${esc(v.ref)} (NTV)</div><p class="spanish" lang="es">${esc(v.es)}</p><p class="translation ${state.translation?'':'hidden'}">${esc(v.ko)}</p>${glossMarkup(v,i)}</div><div class="line-actions"><button class="icon-button play-button" data-bplay="${i}" aria-label="${esc(v.ref)} 듣기">▶</button></div></div>`;}
function bibleReadPanel(l){
  const read=bibleDone(l.id).includes('read'),ctx=`bible:${l.id}`;
  return `<div class="lesson-card-header"><div><h3>듣고, 따라서 소리 내어 읽어요</h3><p>① 한 절씩 듣기 → ② ‘천천히’를 켜고 따라 읽기 → ③ 녹음해서 비교하기</p></div><div class="toggle-stack"><label class="translation-toggle"><input id="translation" type="checkbox" ${state.translation?'checked':''}> 해석 보기</label><label class="translation-toggle"><input id="gloss-toggle" type="checkbox" ${showGloss?'checked':''}> 단어 풀이</label></div></div>`+
  l.verses.map((_,i)=>verseMarkup(l,i)).join('')+
  `<div class="audio-toolbar"><div class="audio-options"><label><input type="checkbox" id="slow" ${state.slow?'checked':''}> 천천히</label><label><input type="checkbox" id="repeat" ${repeat?'checked':''}> 3번 반복</label></div><div><button class="small-button" data-bplay-all>▶ 본문 전체 듣기</button> <button class="small-button" data-stop aria-label="음성 재생 중지">■ 중지</button></div></div><p class="audio-note" id="voice-note"></p>`+
  `<div class="section-title"><h2>오늘의 단어</h2><span>눌러서 발음 듣기</span></div><div class="word-grid">${l.words.map(([es,ko],i)=>`<button class="word-chip" data-bword="${i}"><span lang="es">${esc(es)}</span><em>${esc(ko)}</em></button>`).join('')}</div>`+
  `<div class="record-zone"><button class="record-button" id="record-button" data-record aria-label="녹음 시작">●</button><div class="record-status" id="record-status">본문을 읽으며 녹음하기 · 최대 60초</div><p class="audio-note">녹음은 서버로 전송되지 않아요. 새로고침하면 사라져요.</p><div id="record-player">${recordingUrl&&recordingLesson===ctx?playerMarkup():''}</div></div>`+
  `<label class="translation-toggle" style="margin-top:18px;font-size:12px"><input type="checkbox" id="read-aloud" ${read?'checked':''}> 본문을 소리 내어 끝까지 읽어봤어요.</label>${bibleCredit()}<div class="lesson-bottom"><span class="helper">발음이 완벽하지 않아도 괜찮아요.</span><button class="primary-button" data-bnext="read">핵심 문법 →</button></div>`;
}
// 문법 포인트 여러 개: 확인 질문이 있는 포인트를 모두 맞혀야 다음 단계로 넘어감
const bibleQuizIdx=l=>l.grammar.flatMap((g,i)=>g.quiz?[i]:[]);
function bibleGrammarPassed(l){return bibleDone(l.id).includes('grammar')||bibleQuizIdx(l).every(i=>bibleQuiz.has(i));}
function bibleGrammarPanel(l){
  const done=bibleDone(l.id).includes('grammar'),n=l.grammar.length,pairs=(rows,cls='')=>`<ul class="note-pairs ${cls}">${rows.map(([es,ko])=>`<li><span lang="es">${esc(es)}</span><em>${esc(ko)}</em></li>`).join('')}</ul>`;
  return `<div class="lesson-card-header"><div><h3>본문 속 핵심 문법 ${n}가지</h3><p>본문에 나온 중요한 문법을 하나씩 살펴보고, 각각 확인 질문에 답해요.</p></div><span>✎</span></div>`+
  `<ol class="grammar-toc">${l.grammar.map((g,i)=>`<li><a href="#grammar-${i}">${esc(g.title)}</a></li>`).join('')}</ol>`+
  l.grammar.map((g,i)=>{const passed=done||bibleQuiz.has(i);return `<section class="grammar-point" id="grammar-${i}"><div class="prompt-card"><div class="eyebrow">문법 ${i+1} / ${n}</div><h3>${esc(g.title)}</h3><p>${esc(g.point)}</p></div>`+
    `<div class="note-block"><h4>모양 익히기</h4>${pairs(g.rows,'forms')}</div><div class="note-block"><h4>이렇게도 써요</h4>${pairs(g.examples,'examples')}</div>`+
    (g.note?`<div class="insight"><span>✧</span><div><strong>함께 알아 두기</strong><p>${esc(g.note)}</p></div></div>`:'')+
    (g.quiz?`<p class="helper"><strong>확인</strong> · ${esc(g.quiz.q)}</p><div class="choices">${g.quiz.choices.map((c,j)=>`<button class="choice ${passed&&j===g.quiz.answer?'correct':''}" data-banswer="${i}:${j}" lang="es">${['A','B','C'][j]}. ${esc(c)}</button>`).join('')}</div><div class="quiz-feedback" id="quiz-feedback-${i}" role="status">${passed?'<p class="feedback">맞아요!</p>':''}</div>`:'')+`</section>`;}).join('')+
  `<div class="lesson-bottom"><span class="helper">외우기보다 눈에 익히는 게 목표예요.</span><button class="primary-button" data-bnext="grammar">회화 표현 →</button></div>`;
}
function bibleTalkPanel(l){
  // rows: [[es, ko]], key(j): 재생 버튼의 data-btalk 값
  const list=(rows,key)=>`<ul class="talk-list">${rows.map(([es,ko],j)=>`<li><button class="icon-button play-button" data-btalk="${key(j)}" aria-label="${esc(es)} 듣기">▶</button><div><p class="talk-es" lang="es">${esc(es)}</p><p class="translation">${esc(ko)}</p></div></li>`).join('')}</ul>`;
  return `<div class="lesson-card-header"><div><h3>상황을 보고 먼저 말해 보세요</h3><p>떠올려 본 뒤 펼쳐서 확인해요. 듣고 세 번 따라 말한 다음, 다른 표현과 대답도 익혀요.</p></div><span>♬</span></div>`+
  l.talk.map((t,i)=>`<div class="prompt-card talk-card"><div class="eyebrow">${esc(t.kind)} 회화 · ${i+1}</div><p>${esc(t.situation)}</p><details><summary>표현과 설명 보기</summary>`+
    `<div class="talk-main">${list([[t.es,t.ko]],()=>`${i}`)}</div>`+
    `<div class="gloss">${t.parts.map(([es,ko])=>`<span class="gloss-word static"><span lang="es">${esc(es)}</span><em>${esc(ko)}</em></span>`).join('')}</div>`+
    `<div class="insight"><span>✧</span><div><strong>설명</strong><p>${esc(t.explain)}</p></div></div>`+
    `<div class="note-block"><h4>이렇게도 말해요</h4>${list(t.more,j=>`${i}:m${j}`)}</div>`+
    `<div class="note-block"><h4>상대는 이렇게 대답할 수 있어요</h4>${list([t.reply],()=>`${i}:r`)}</div>`+
  `</details></div>`).join('')+
  `<div class="lesson-bottom"><span class="helper">입으로 소리 내 말해야 내 표현이 돼요.</span><button class="primary-button" data-bnext="talk">짧게 쓰기 →</button></div>`;
}
function bibleWritePanel(l){
  const w=l.write,draft=state.bible.drafts[l.id]||'';
  return `<div class="lesson-card-header"><div><h3>한두 문장이면 충분해요</h3><p>빈칸 틀을 그대로 따라 써도 좋아요.</p></div><span>✎</span></div><div class="prompt-card"><div class="eyebrow">YOUR TURN</div><p>${esc(w.prompt)}</p><p class="spanish" lang="es">${esc(w.frame)}</p></div>`+
  `<label class="helper" for="bdraft">스페인어로 써 보세요</label><div class="accent-keys">${['¿','¡','á','é','í','ó','ú','ñ','ü'].map(c=>`<button data-insert="${c}" aria-label="${c} 입력">${c}</button>`).join('')}</div><textarea class="writing-area" id="bdraft" lang="es" maxlength="5000" placeholder="${esc(w.frame)}">${esc(draft)}</textarea><div class="input-meta"><span id="draft-status">이 브라우저에 자동 저장돼요</span><span id="char-count">${draft.length} / 5000</span></div><button class="small-button" data-bread-draft>▶ 내가 쓴 문장 듣기 · 기기 음성</button>`+
  `<details><summary>막힌다면, 예시 보기</summary><p class="spanish" lang="es">${esc(w.sample)}</p><p class="translation">${esc(w.sampleKo)}</p><button class="small-button" data-bsample>▶ 예시 듣기</button></details>`+
  `<div class="lesson-bottom"><span class="helper">틀려도 괜찮아요. 써 본 것이 중요해요.</span><button class="primary-button orange" data-bnext="write">오늘 소단원 마치기 <span>✓</span></button></div>`;
}
function bibleFinishPanel(l){const next=bibleLessons.find(x=>!state.bible.completed[x.id]);return `<div class="success-panel"><div class="success-icon">✳</div><div class="eyebrow">UN PASO MÁS</div><h2>오늘의 말씀 한 조각을 읽었어요.</h2><p>${esc(l.goal)}<br>내일 다시 한 번 본문을 소리 내어 읽어 보세요.</p><div class="button-row" style="justify-content:center">${next?`<button class="primary-button" data-bible-lesson="${next.id}">다음 소단원 · ${next.num} →</button>`:''}<button class="small-button" data-bible-list>소단원 목록</button></div></div>`;}
function markBibleStep(which){
  const l=bibleCurrent(),done=bibleDone(l.id);
  if(which==='read'&&!document.getElementById('read-aloud')?.checked){toast('본문을 소리 내어 읽어본 뒤 체크해주세요.');return;}
  if(which==='grammar'&&!bibleGrammarPassed(l)){const left=bibleQuizIdx(l).find(i=>!bibleQuiz.has(i));toast(`문법 ${left+1}의 확인 질문에 답해보세요. 틀려도 다시 고를 수 있어요.`);document.getElementById(`grammar-${left}`)?.scrollIntoView({behavior:'smooth'});return;}
  if(which==='write'&&!(state.bible.drafts[l.id]||'').trim()){toast('한 문장이라도 직접 써보세요. 예시를 참고해도 괜찮아요.');document.getElementById('bdraft')?.focus();return;}
  stopSpeech();stopRecording();
  state.bible.steps[l.id]=[...new Set([...done,which])];touchDay();
  const now=bibleDone(l.id),all=now.length===BIBLE_STEPS.length,justFinished=all&&!state.bible.completed[l.id];
  if(justFinished)state.bible.completed[l.id]=todayKey();
  // 처음 모두 마쳤거나 마지막 단계(쓰기)를 끝내면 완료 화면, 아니면 다음 단계로 이동
  bibleStep=justFinished||(which==='write'&&all)?'finish':which==='write'?BIBLE_STEPS.find(s=>!now.includes(s)):BIBLE_STEPS[BIBLE_STEPS.indexOf(which)+1];
  persist();render();document.querySelector('.tabs')?.scrollIntoView();
}
function handleBibleClick(b){
  const d=b.dataset,l=bibleCurrent();
  if(d.bibleLesson){openBible(d.bibleLesson);return true;}
  if(b.hasAttribute('data-bible-list')){stopSpeech();stopRecording();bibleOpen=false;render();return true;}
  if(!l)return false;
  if(d.bstep){stopSpeech();stopRecording();bibleStep=d.bstep;render();return true;}
  if(d.bplay!==undefined){const v=l.verses[Number(d.bplay)];if(v)speak(v.es);return true;}
  if(b.hasAttribute('data-bplay-all')){speak(l.verses.map(v=>v.es));return true;}
  if(d.bgloss){const [vi,gi]=d.bgloss.split(':').map(Number),g=l.verses[vi]?.gloss?.[gi];if(g)speak(g[0]);return true;}
  if(d.bword!==undefined){const w=l.words[Number(d.bword)];if(w)speak(w[0]);return true;}
  if(d.btalk!==undefined){const [i,sub]=d.btalk.split(':'),t=l.talk[Number(i)];if(!t)return true;const text=!sub?t.es:sub==='r'?t.reply[0]:t.more[Number(sub.slice(1))]?.[0];if(text)speak(text);return true;}
  if(b.hasAttribute('data-bsample')){speak(l.write.sample);return true;}
  if(b.hasAttribute('data-bread-draft')){const t=state.bible.drafts[l.id]?.trim();t?speak(t,true):toast('먼저 문장을 써보세요.');return true;}
  if(d.banswer!==undefined){const [gi,ci]=d.banswer.split(':').map(Number),q=l.grammar[gi]?.quiz;if(!q)return true;const ok=ci===q.answer;b.classList.add(ok?'correct':'wrong');if(ok)bibleQuiz.add(gi);const left=bibleQuizIdx(l).filter(i=>!bibleQuiz.has(i)).length;document.getElementById(`quiz-feedback-${gi}`).innerHTML=`<p class="feedback">${!ok?'다시 골라보세요. 위의 ‘모양 익히기’를 참고해도 괜찮아요.':left?`맞아요! 남은 확인 질문 ${left}개.`:'맞아요! 모두 확인했어요. 이제 회화에서 써 볼까요?'}</p>`;return true;}
  if(d.bnext){markBibleStep(d.bnext);return true;}
  return false;
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.view){setView(b.dataset.view);return;}if(b.dataset.lesson){openLesson(b.dataset.lesson);return;}if(handleBibleClick(b))return;if(b.dataset.step){stopSpeech();stopRecording();step=b.dataset.step;render();return;}if(b.dataset.play){const data=getLine(b.dataset.play);if(data)speak(data.line[1]);return;}if(b.hasAttribute('data-quote')){speak('Poco a poco, se llega lejos.');return;}if(b.hasAttribute('data-play-all')){speak(current().lines.map(l=>l[1]));return;}if(b.hasAttribute('data-stop')){stopSpeech();return;}if(b.dataset.save){const id=b.dataset.save;if(!getLine(id))return;const saved=state.saved.includes(id);state.saved=saved?state.saved.filter(x=>x!==id):[...state.saved,id];persist();if(view==='review')render();else{b.classList.toggle('saved',!saved);b.textContent=saved?'☆':'★';b.setAttribute('aria-pressed',String(!saved));b.setAttribute('aria-label',saved?'표현 저장':'저장 해제');document.getElementById('saved-count').textContent=state.saved.length;}toast(saved?'표현 노트에서 지웠어요.':'내 표현 노트에 담았어요.');return;}if(b.dataset.answer!==undefined){const correct=Number(b.dataset.answer)===current().answer;b.classList.add(correct?'correct':'wrong');document.getElementById('quiz-feedback').innerHTML=`<p class="feedback">${correct?'맞아요! 이제 내 상황으로 바꿔볼까요?':'대화를 다시 듣고 골라보세요. 해석을 확인해도 괜찮아요.'}</p>`;if(correct)quizPassed=true;return;}if(b.dataset.next){markStep(b.dataset.next);return;}if(b.dataset.insert){const t=document.querySelector('#draft,#bdraft');t.focus();t.setRangeText(b.dataset.insert,t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input',{bubbles:true}));return;}if(b.hasAttribute('data-sample')){speak(current().sample);return;}if(b.hasAttribute('data-read-draft')){const draft=state.drafts[state.lesson]?.trim();draft?speak(draft,true):toast('먼저 문장을 써보세요.');return;}if(b.hasAttribute('data-record')){toggleRecording();return;}if(b.hasAttribute('data-next-lesson')){const next=lessons.find(l=>!state.completed[l.id]);if(next)openLesson(next.id);else setView('journey');return;}if(b.dataset.review){state.review[b.dataset.review]=Number(b.dataset.level);touchDay();toast(Number(b.dataset.level)?'기억한 표현이 하나 더 늘었어요.':'다시 연습할 표현으로 표시했어요.');render();return;}if(b.hasAttribute('data-voice-test')){speak('Hola, ¿qué tal? Estoy aprendiendo español.');return;}if(b.hasAttribute('data-export')){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`un-poquito-${todayKey()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('학습 기록을 백업 파일로 저장해요.');return;}if(b.hasAttribute('data-import'))document.getElementById('import-file').click();});
document.addEventListener('input',e=>{if(e.target.id==='bdraft'){const id=state.bible.lesson;state.bible.drafts[id]=e.target.value;persist();document.getElementById('char-count').textContent=`${e.target.value.length} / 5000`;document.getElementById('draft-status').textContent=storageFailed?'저장할 수 없어요. 기록을 백업해주세요.':'✓ 자동 저장됨';return;}if(e.target.id==='draft'){state.drafts[state.lesson]=e.target.value;persist();document.getElementById('char-count').textContent=`${e.target.value.length} / 5000`;document.getElementById('draft-status').textContent=storageFailed?'저장할 수 없어요. 기록을 백업해주세요.':'✓ 자동 저장됨';}});
document.addEventListener('change',async e=>{const el=e.target;if(el.id==='slow'){state.slow=el.checked;lessonPlayer.playbackRate=state.slow?.8:1;persist();}if(el.id==='repeat')repeat=el.checked;if(el.id==='gloss-toggle'){showGloss=el.checked;document.querySelectorAll('.gloss').forEach(x=>x.classList.toggle('hidden',!el.checked));}if(el.id==='translation'){state.translation=el.checked;persist();document.querySelectorAll('.translation').forEach(x=>x.classList.toggle('hidden',!el.checked));}if(el.id==='lesson-voice-select'){state.audioVoice=el.value;persist();stopSpeech();updateVoiceLabel();}if(el.id==='voice-select'){state.voice=el.value;persist();stopSpeech();}if(el.id==='import-file'&&el.files[0]){const file=el.files[0];try{if(file.size>2000000)throw new Error('백업 파일이 너무 커요.');const imported=validateState(JSON.parse(await file.text()));if(!confirm('현재 학습 기록을 이 백업으로 바꿀까요? 필요한 경우 현재 기록을 먼저 내보내세요.')){el.value='';return;}state=imported;persist();step='read';quizPassed=false;render();toast('학습 기록을 가져왔어요.');}catch{toast('올바른 Un poquito 백업 파일인지 확인해주세요.');el.value='';}}});
window.addEventListener('hashchange',()=>{const next=location.hash.slice(1)||'today';if(next!==view&&Object.hasOwn(titles,next)){stopSpeech();stopRecording();view=next;render();}});
window.addEventListener('pagehide',()=>{stopSpeech();stopRecording();});
if('speechSynthesis'in window)speechSynthesis.addEventListener('voiceschanged',refreshVoices);
view=Object.hasOwn(titles,location.hash.slice(1))?location.hash.slice(1):'today';step=['read','write','speak'].find(s=>!completedSteps().includes(s))||'read';render();refreshVoices();
