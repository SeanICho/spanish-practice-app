# 아키텍처

새 기능을 추가할 때 코드 전체를 다시 읽지 않아도 되도록 앱 구조, 데이터 형식, 확장 방법, 주의할 점을 정리한 문서입니다. 사용법과 로컬 실행 방법은 [README.md](README.md)를 참고하세요.

> 코드를 바꿔 이 문서와 달라지면 이 문서도 함께 고쳐 주세요. 특히 데이터 스키마, `state` 필드, 테스트 목록이 바뀔 때 갱신이 필요합니다.

## 1. 한눈에 보기

- **빌드 없는 정적 웹앱**입니다. 프레임워크, 번들러, npm 의존성, 백엔드가 없습니다. HTML 1개, CSS 1개, 일반 `<script>` 5개로 구성됩니다.
- **데이터는 전역 변수**로 전달됩니다. 각 데이터 파일이 `window.XXX = {...}`를 정의하고 `app.js`가 이를 읽습니다. `import`/`export`는 사용하지 않습니다.
- **렌더링은 문자열 템플릿 + `innerHTML`** 방식입니다. 상태가 바뀌면 `render()`가 `#main` 전체를 다시 그립니다.
- **이벤트는 `document`에 위임**합니다. 버튼마다 리스너를 붙이지 않고 `data-*` 속성으로 동작을 구분합니다.
- **학습 기록은 브라우저 `localStorage` 한 키**(`un-poquito-v1`)에 JSON으로 저장됩니다. 서버나 계정은 없습니다.
- **수업 음성은 미리 생성한 Kokoro MP3**입니다. 스페인어 문장 텍스트를 키로 `audio/catalog.js`에서 파일을 찾습니다. 사용자가 직접 쓴 작문만 브라우저 `speechSynthesis`(기기 음성)로 읽습니다.
- **배포:** GitHub Pages가 `main` 브랜치 루트를 그대로 제공합니다. 로컬 개발은 Docker(nginx)가 소스 파일을 읽기 전용으로 마운트해 제공합니다.

## 2. 파일 지도

| 경로 | 역할 | 수정하는 경우 |
|---|---|---|
| [index.html](index.html) | 사이드바, 상단바, 빈 `<main id="main">`, 토스트 등 고정 뼈대. 스크립트 로드 순서를 정의합니다. | 메뉴 항목 추가, 새 스크립트/CSS 연결 |
| [app.js](app.js) | 앱 로직 전체: 상태, 저장, 렌더링, 이벤트, 오디오, 녹음, 백업 | 거의 모든 기능 |
| [lessons.js](lessons.js) | `window.LESSONS` — 수업(장면) 26개 | 수업 추가·수정 |
| [notes.js](notes.js) | `window.LINE_NOTES` — 대화 문장별 문법·표현 노트 | 문장 추가 시 반드시 함께 |
| [bible.js](bible.js) | `window.BIBLE` — 성경 읽기 과정(NTV 본문, 단원·소단원) | 소단원 추가, 본문 입력 (4.5 참고) |
| [styles.css](styles.css) | 전체 스타일(다크 모드 전용, CSS 변수 사용) | UI 변경 |
| [audio/catalog.js](audio/catalog.js) | `window.LESSON_AUDIO` — 문장 텍스트 → 목소리별 MP3 경로. **자동 생성 파일이므로 직접 편집하지 않습니다.** | 음성 재생성 시 스크립트가 덮어씀 |
| `audio/lessons/*.mp3` | 수업 음성(`{voice}-{sha256 앞 16자}.mp3`), 목소리 3개 × 문장 | 자동 생성 |
| `audio/kokoro-preview/` | 목소리 비교 페이지용 WAV, `manifest.json`, 검증 기록 | 목소리 비교 샘플 변경 |
| [voice-preview.html](voice-preview.html) | 독립된 목소리 비교 페이지(자체 인라인 스크립트, `manifest.json` 사용) | 비교 페이지 변경 |
| [scripts/generate-lesson-audio.py](scripts/generate-lesson-audio.py) | `lessons.js`를 읽어 MP3와 `audio/catalog.js` 생성 | 음성에 포함할 고정 문장 추가, 목소리 추가 |
| [scripts/generate-kokoro-preview.py](scripts/generate-kokoro-preview.py) | 비교 페이지용 샘플 생성 | — |
| [scripts/test-data.cjs](scripts/test-data.cjs) | 데이터 무결성 테스트(Node만 필요) | 새 데이터 규칙 추가 |
| [scripts/fetch-ntv.py](scripts/fetch-ntv.py) | BibleGateway에서 NTV 장 본문을 절별 JSON으로 출력(저장 안 함) | 성경 소단원 본문 입력 |
| [scripts/test-app.cjs](scripts/test-app.cjs) | Playwright 브라우저 E2E 테스트(서버 불필요) | 새 사용자 흐름 추가 |
| `scripts/verify-*.cjs`, `verify-kokoro-audio.py` | 실행 중인 로컬 앱(Docker)에서 실제 오디오 재생 검증 | — |
| [Dockerfile](Dockerfile), [compose.yaml](compose.yaml), [.dockerignore](.dockerignore), [docker/nginx.conf](docker/nginx.conf) | 로컬 HTTPS 서버(`https://local.es-prac.app`) | **새 정적 파일을 추가하면 여기 모두에 등록** |
| [scripts/setup-local.sh](scripts/setup-local.sh) | mkcert 인증서·`/etc/hosts` 최초 설정 | — |

## 3. 런타임 구조 (app.js)

### 3.1 로드 순서

`index.html`의 `<script defer>` 순서대로 실행됩니다.

```
lessons.js  → window.LESSONS
notes.js    → window.LINE_NOTES
bible.js    → window.BIBLE
audio/catalog.js → window.LESSON_AUDIO
app.js      → 위 세 전역을 읽고 앱 시작
```

`app.js`는 맨 위에서 `const lessons = window.LESSONS`처럼 값을 가져오므로 **데이터 스크립트가 항상 `app.js`보다 먼저** 와야 합니다. 새 데이터 파일도 같은 방식(`window.NEW_THING = …`)으로 만들고 `app.js` 앞에 넣습니다.

`app.js`의 함수와 최상위 변수는 모두 전역 스코프에 있습니다(`'use strict'` 일반 스크립트). E2E 테스트가 `page.evaluate(() => openLesson('cafe'))`, `setView('settings')`, `lessonPlayer`처럼 이를 직접 호출하므로, 이름을 바꾸면 테스트도 함께 고쳐야 합니다.

### 3.2 상태

상태는 두 종류입니다.

**영구 상태 `state`** — `localStorage['un-poquito-v1']`에 저장되고 백업 파일로 내보내집니다.

```js
{
  version: 1,
  lesson: 'cafe',            // 현재 수업 id
  steps: { [lessonId]: ['read'|'write'|'speak', ...] },   // 완료한 단계
  completed: { [lessonId]: 'YYYY-MM-DD' },               // 3단계 모두 완료한 날짜
  days: ['YYYY-MM-DD', ...], // 연습한 날(주간 습관 표시)
  saved: ['cafe:0', ...],    // 별표 저장한 문장 id
  drafts: { [lessonId]: string },  // 작문(최대 5000자)
  review: { 'cafe:0': 0..3 },      // 표현 노트 기억 단계
  voice: '',                 // 작문용 기기 음성 voiceURI ('' = es-MX 자동)
  audioVoice: 'ef_dora',     // 수업 Kokoro 목소리
  slow: false,               // 천천히(재생 속도 0.8)
  translation: true,         // 영어 해석 표시
  bible: {                   // 성경 읽기 진도
    lesson: 'b1_5',          // 마지막으로 연 소단원 id
    steps: { [id]: ['read'|'grammar'|'talk'|'write', ...] },
    completed: { [id]: 'YYYY-MM-DD' },
    drafts: { [id]: string } // 최대 5000자
  }
}
```

- 기본값은 `defaults()`, 검증은 `validateState(raw)`가 담당합니다. 앱 시작 시와 백업 가져오기 시 **모두 `validateState`를 거칩니다**. 이 함수는 화이트리스트 방식이라 **여기 명시하지 않은 필드는 불러올 때 버려집니다.**
- 저장은 `persist()`, 오늘 날짜 기록은 `touchDay()`(내부에서 `persist()` 호출)입니다.

**화면 상태(메모리 전용)** — 새로고침하면 초기화됩니다.

| 변수 | 의미 |
|---|---|
| `view` | 현재 화면: `today` `journey` `review` `progress` `settings` `bible` |
| `bibleOpen`, `bibleStep`, `bibleQuiz` | 성경 화면: 소단원을 열었는지(목록/학습), 현재 탭(`read` `grammar` `talk` `write` `finish`), 정답을 맞힌 문법 포인트 index의 `Set`(버튼은 `data-banswer="포인트:보기"`) |
| `step` | 오늘의 연습 탭: `read` `write` `speak` `finish` |
| `quizPassed` | 현재 수업의 이해 확인 질문 정답 여부 |
| `repeat` | 3번 반복 재생(저장하지 않음) |
| `voices` | 사용 가능한 스페인어 기기 음성 목록 |
| `speechRun` | 재생 세대 토큰(아래 3.5 참고) |
| `recorder`, `stream`, `recordingUrl`, `recordingLesson`, … | 녹음 상태 |

### 3.3 화면(view)과 렌더링

```
setView(v)  → 재생·녹음 중지 → view 변경 → location.hash = v → render()
render()    → 사이드바 활성 표시·카운트 갱신 → #main.innerHTML = render{View}()
```

- 화면 목록은 `titles` 객체가 기준입니다. `titles`에 없는 view는 `today`로 대체되고, `hashchange`·초기 로드도 `titles`로 검사합니다.
- 화면별 렌더 함수: `renderToday`, `renderJourney`, `renderReview`, `renderProgress`, `renderSettings`. `render()` 안의 객체 맵에서 연결됩니다.
- `renderToday`는 `step`에 따라 `readPanel` / `writePanel` / `speakPanel` / `finishPanel` 중 하나를 그립니다.
- 공통 조각: `heading(eyebrow,title,sub)`, `weekMarkup()`, `lineMarkup(lesson,i,withNotes)`(대화 한 줄 + ▶/☆ 버튼), `notesMarkup(id)`(문법 노트 `<details>`), `toolbar()`(오디오 옵션).
- 렌더 후 DOM이 필요한 작업은 `render()` 끝에서 처리합니다(예: 설정 화면의 `populateVoices()`).
- **부분 갱신 예외:** 별표 토글(리뷰 화면이 아닐 때), 작문 입력 카운터, 해석 토글, 녹음 버튼/상태는 전체 재렌더 없이 해당 요소만 직접 수정합니다. 작문 중 재렌더하면 커서·포커스가 사라지므로 이 방식을 유지하세요.

### 3.4 이벤트 처리

`app.js` 하단에 리스너가 세 개 있습니다.

- `document` **click**: 가장 가까운 `<button>`의 `data-*`로 분기합니다. 처리한 분기는 `return`합니다.

  | 속성 | 동작 |
  |---|---|
  | `data-view="x"` | `setView(x)` |
  | `data-lesson="id"` | `openLesson(id)` — 미완료 첫 단계로 이동 |
  | `data-step="read"` | 탭 전환 |
  | `data-play="cafe:0"` | 해당 문장 재생 |
  | `data-play-all`, `data-quote`, `data-sample`, `data-voice-test` | 전체 대화 / 오늘의 문장 / 예시 답안 / 목소리 테스트 재생 |
  | `data-read-draft` | 작문을 기기 음성으로 읽기 |
  | `data-stop` | 재생 중지 |
  | `data-save="cafe:0"` | 표현 저장 토글 |
  | `data-answer="i"` | 이해 확인 질문 응답 |
  | `data-next="read"` | `markStep(step)` — 단계 완료 처리 |
  | `data-insert="ñ"` | 작문 칸에 특수문자 삽입 |
  | `data-record` | 녹음 시작/중지 |
  | `data-next-lesson` | 다음 미완료 수업 열기 |
  | `data-review="id" data-level="n"` | 기억 단계 기록 |
  | `data-export`, `data-import` | 백업 내보내기/가져오기 |

  `data-view`가 가장 먼저 검사되므로 **`data-view`가 있는 버튼에 다른 동작을 함께 붙이면 동작하지 않습니다.** 링크(`<a>`)는 이 리스너의 대상이 아닙니다.

- `document` **input**: `#draft` 작문 자동 저장.
- `document` **change**: `#slow`, `#repeat`, `#translation`, `#lesson-voice-select`, `#voice-select`, `#import-file`. 요소 `id`로 분기합니다.

그 외: `hashchange`(뒤로 가기 등), `pagehide`(재생·녹음 중지), `speechSynthesis` `voiceschanged`.

### 3.5 오디오

- `speak(texts, device=false)`가 유일한 재생 진입점입니다. 문자열 또는 문자열 배열을 받습니다.
- 수업 음성: `audioCatalog.entries[text].files[state.audioVoice]`로 MP3를 찾아 공유 `Audio` 객체 `lessonPlayer`로 차례대로 재생합니다. **텍스트가 카탈로그에 정확히 일치하지 않으면 재생하지 않고 토스트를 띄웁니다.** 기기 음성으로 몰래 대체하지 않는 것은 의도된 정책입니다(README 참고).
- `device=true`(작문 읽기만 해당): `speakDevice`가 `speechSynthesis`로 읽습니다. 스페인어 음성이 없으면 다른 언어 음성으로 대체하지 않습니다.
- `slow`는 재생 속도(0.8 / 기기 음성 0.78), `repeat`는 각 문장을 3번 반복합니다.
- **취소 방식:** `stopSpeech()`는 `speechRun`을 1 증가시키고, 진행 중인 재생 콜백은 시작할 때 받은 토큰과 비교해 다르면 멈춥니다. 새 재생 기능도 반드시 `stopSpeech()` → `const token = speechRun` → 콜백마다 `token === speechRun` 확인 패턴을 따르세요.
- 화면·탭 전환, 수업 변경, 녹음 시작 시 항상 `stopSpeech()`(필요하면 `stopRecording()`)를 호출합니다.

### 3.6 녹음

`toggleRecording()`이 `MediaRecorder`로 최대 60초를 녹음하고 Blob URL을 `recordingUrl`에 둡니다. 서버로 보내지 않고 백업에도 포함하지 않습니다. 마이크 권한을 받는 동안 사용자가 화면·수업을 바꾸면 결과를 버립니다. HTTPS(또는 localhost)에서만 동작하므로 로컬에서는 `https://local.es-prac.app`을 사용합니다.

녹음 화면은 `recordContext()`가 정합니다. `today:{lessonId}`(오늘의 연습 말하기 탭) 또는 `bible:{id}`(성경 읽기 탭)이며, 마이크 권한을 받는 사이 이 값이 바뀌면 녹음을 버립니다. 새 화면에서 녹음을 쓰려면 여기에 조건을 추가하세요.

### 3.7 학습 흐름 규칙 (`markStep`)

- `read`: 이해 확인 질문을 맞혀야 완료됩니다(이미 완료한 경우 제외).
- `write`: 작문이 비어 있으면 완료할 수 없습니다.
- `speak`: "직접 말해봤어요" 체크가 필요합니다.
- 세 단계가 모두 끝나면 `completed[lessonId] = 오늘`, `step = 'finish'`가 됩니다. 단계 완료 시 `touchDay()`로 연습한 날을 기록합니다.

### 3.8 보안·출력

`innerHTML`을 쓰므로 **사용자 입력(작문, 백업 파일 내용, 기기 음성 이름 등)은 반드시 `esc()`로 이스케이프**합니다. E2E 테스트가 작문 XSS를 검사합니다. 저장소에서 직접 작성한 수업 데이터 일부(`title`, `desc`, `tip`, `region`, `write`, `speak`, `hint`, `choices`, `sample`)는 이스케이프 없이 출력되므로 데이터에 HTML 특수문자를 넣지 마세요. 반대로 외부·사용자 유래 값이 들어올 가능성이 생기면 `esc()`를 추가하세요.

## 4. 데이터 형식

### 4.1 수업 (`window.LESSONS`, lessons.js)

```js
{
  id: 'cafe',                 // 고유. 영문·숫자·밑줄만 (\w+) — 아래 ID 규칙 참고
  title: '커피 한 잔으로 시작하기',
  scene: '동네 카페에서',
  emoji: '☕',
  desc: '…',                  // 카드·히어로 설명
  goal: '원하는 음료를 주문할 수 있어요.',
  lines: [                    // [화자, 스페인어, 영어]. 화자가 'Me'면 YO로 표시
    ['Me', 'Hola, ¿me das un café con leche, por favor?', 'Hi, could I get …'],
    ['직원', 'Claro. ¿Para aquí o para llevar?', '…'],
  ],
  tip: '…',                   // "이렇게 써보세요"
  region: '…',                // "지역과 말투도 알아보기"
  question: '…', choices: ['…','…','…'], answer: 1,  // 이해 확인(보기는 최대 3개, A/B/C)
  write: '…',                 // 작문 과제
  sample: 'Hola, ¿me das un té, por favor? …',      // 예시 답안(음성 있음)
  speak: '…',                 // 말하기 상황
  hint: '¿Me das…? / Para llevar',
  // 선택 필드
  register: '멕시코 · 친구 사이',  // 사용 범위 태그
  sources: [{ title: '…', url: 'https://…' }],      // 표현 출처
  collection: 'everyday'      // "생활 회화 추가" 표시
}
```

- 배열 순서가 화면의 SCENE 번호와 "다음 장면" 순서입니다.
- 파일 앞 14개는 JS 객체 리터럴, 뒤 12개(`collection:'everyday'`)는 JSON 형식으로 작성되어 있습니다. 둘 다 유효하며 새로 추가할 때는 어느 쪽이든 괜찮습니다.

### 4.2 문법 노트 (`window.LINE_NOTES`, notes.js)

키는 `${lessonId}:${lineIndex}`입니다. **모든 대화 문장에 노트가 정확히 하나씩 있어야 합니다**(테스트로 강제).

```js
'cafe:0': {
  point: '핵심 설명(필수, 10자 초과)',
  forms: { title: 'dar (주다) · 현재', rows: [['yo doy','나는 준다'], …] },  // 활용표
  similar:  [['스페인어', '영어 설명'], …],   // 비슷한 표현
  opposite: [['스페인어', '영어 설명'], …],   // 반대·대답 표현
  nuance: '뉘앙스 설명',
  examples: [['스페인어 예문', '영어 뜻'], …] // 음성 없음(글로만 제공)
}
```

규칙(`test-data.cjs`): 허용 필드는 위 6개뿐, `forms`/`similar`/`opposite` 중 하나 이상, `examples`나 `forms` 중 하나 이상 필요. 쌍의 왼쪽은 스페인어(한글 금지), 오른쪽과 `point`·`nuance`·`forms.title`은 영어여야 합니다.

### 4.3 음성 카탈로그 (`window.LESSON_AUDIO`, audio/catalog.js)

```js
{ version:1, engine:'Kokoro-82M', phonemizer:'es-419',
  voices: { ef_dora:'Dora', em_alex:'Alex', em_santa:'Santa' },
  entries: { '<스페인어 문장 원문>': { phonemes:'…', files: { ef_dora:'audio/lessons/ef_dora-<hash>.mp3', … } } } }
```

카탈로그 대상 문장: 모든 `lines[i][1]`, 모든 `sample`, 준비된 성경 소단원의 절·단어·회화·작문 예시, 그리고 `generate-lesson-audio.py`에 하드코딩된 고정 문장 2개(`'Poco a poco, se llega lejos.'` 오늘의 문장, `'Hola, ¿qué tal? Estoy aprendiendo español.'` 목소리 테스트). 파일명 해시는 텍스트의 SHA-256 앞 16자이므로 **문장이 바뀌면 새 파일이 생기고 기존 파일은 재사용**됩니다(이전 파일은 자동 삭제되지 않음).

### 4.4 ID 규칙과 하위 호환

- 문장 id `"{lessonId}:{index}"`는 `saved`, `review`, `LINE_NOTES`, `data-play`, `data-save`에 쓰입니다.
- **기존 수업 `id`와 대화 문장 순서를 바꾸지 마세요.** 사용자의 진도·저장 표현·백업이 이 id로 연결됩니다. 수업을 지우거나 id를 바꾸면 다음 로드 때 `validateState`가 해당 기록을 조용히 버립니다.
- 새 문장은 대화 **끝에** 추가하세요(중간에 넣으면 이후 문장 index가 밀립니다).
- `review` 검증 정규식이 `/^\w+:\d$/`이므로 **한 수업의 대화는 최대 10문장(index 0–9)**, 수업 id는 `\w`(영문·숫자·밑줄)만 가능합니다. 하이픈 id나 11문장 이상이 필요하면 이 정규식부터 고치세요.

### 4.5 성경 읽기 (`window.BIBLE`, bible.js)

```js
{
  credit: 'La Santa Biblia, Nueva Traducción Viviente, © Tyndale House Foundation, 2010. Todos los derechos reservados.',
  verbs: { confiar: ['to trust', ['confío','confías','confía','confiamos','confían']], … },  // 원형 → [뜻, 현재형 yo/tú/él/nosotros/ellos]
  units: [
    { id:'u1', num:1, title:'Short psalms and proverbs', focus:'Present tense and basic phrases', planned:32,   // planned = 계획 절 수
      lessons: [
        { id:'b1_1', num:'1-1', title, refs:'Psalm 23:1-3', link:'https://www.biblegateway.com/…', ready:false },  // 본문 준비 중
        { id:'b1_5', num:'1-5', title, refs, link, ready:true, goal,
          verses: [{ ref:'Proverbios 3:5', es:'NTV 원문 그대로', en:'직접 쓴 영어 학습용 번역',
                     gloss: [['en','in (confiar en: to trust in)'], ['Confía','trust','confiar','command · to tú'], …],
                     explain: { es:'앱이 직접 쓴 쉬운 스페인어 해설 1–2문장(음성 있음)', en:'그 영어 번역',
                                words: [['tu confianza','your trust'], …] } }],   // 1–5절
          // gloss: 본문의 모든 단어 뜻. 4칸이면 동사 [쓰인 형태, 뜻, 원형, 형태 설명] → 화면에 원형과 현재형 변화표가 항상 표시됨
          // explain: 각 절 아래 접힌 “En palabras sencillas” 칸. NTV가 아니라 500절 한도에 포함되지 않음.
          //   words의 스페인어는 explain.es 안에 그대로 있어야 함(테스트 검사). 재생 버튼 속성은 data-bexplain(절 index)
          words: [['confiar en','to trust (in)'], …],
          grammar: [   // 본문에 나온 중요한 문법을 모두 포인트로 담음(하나로 제한하지 않음). 첫 포인트가 목록 카드에 표시됨
            { title, point, rows:[[es,en]], examples:[[es,en]], note?:'함께 알아 두기', quiz?:{ q, choices:[…최대 3], answer } }, … ],
          talk: [   // 정확히 Everyday 2개 + Faith 2개 (이 순서)
            { kind:'Everyday', situation, es, en,
              parts: [['Confío en ti','I trust you'], …],   // es 문장을 덩어리로 끊은 뜻풀이(각 덩어리는 es에 그대로 있어야 함)
              explain: '문법·뉘앙스·지역 설명',
              more: [['¡Tú puedes!','You can do it!'], …],      // 같은 상황의 다른 표현 2개 이상(음성 있음)
              reply: ['Gracias, …','Thanks, …'] }, …],          // 상대의 대답 예시(음성 있음)
          write: { prompt, frame, sample, sampleEn } }
      ] },
    { id:'u2', num:2, title, focus, planned:47, refs:'…' }   // lessons가 없으면 목록에 '준비 중'으로 표시
  ]
}
```

- 화면 흐름: 목록 → 소단원(소리 내어 읽기 → 핵심 문법(포인트 여러 개, 확인 질문을 모두 맞혀야 다음 단계) → 회화 표현 → 짧게 쓰기 → 완료). `app.js`의 `renderBible`, `markBibleStep`, `handleBibleClick` 참고.
- **저작권:** NTV는 Tyndale의 무단 인용 허용 범위 안에서만 씁니다. 조건은 앱 전체 500절 이하, 성경 한 권 전체 인용 금지, 원문 그대로, 출처 표시입니다. `test-data.cjs`가 절 수 합계·중복·계획 합계·책 전체 인용 여부를 검사합니다. 새 책을 쓰면 테스트의 `BOOK_VERSES`에 그 책의 전체 절 수를 추가하세요.
- 본문은 기억으로 쓰지 말고 NTV 원문에서 그대로 옮기세요(각주 표시 `[a]`와 소제목은 뺍니다). `python3 scripts/fetch-ntv.py 'Mateo 5'`가 BibleGateway에서 장 전체를 절별 JSON으로 화면에 출력합니다(시·문단 줄바꿈은 공백 하나). 출력은 커밋하지 말고 수업에 쓰는 절만 옮기세요.
- 129개 소단원이 모두 채워져 있습니다(총 461절, 단원별 절 수 합계 = `planned`). 새 소단원을 추가할 때는 먼저 `ready:false` 줄로 계획을 넣고, 본문을 채울 때 그 줄을 같은 id의 완성된 소단원으로 바꾸세요. NTV 절은 앱 전체에서 500절을 넘으면 안 됩니다. 영어는 기존 번역(NIV·ESV 등)을 옮기지 말고 직접 번역합니다. 예문과 `explain` 해설도 다른 NTV 구절이나 출판된 주석을 옮기지 말고 직접 씁니다(NTV 구절을 쓰면 500절에 포함됨).
- 음성: `generate-lesson-audio.py`가 준비된 소단원의 절·해설(`explain.es`)·단어 풀이·단어·회화(다른 표현·대답 포함)·작문 예시를 함께 생성합니다.
- `test-data.cjs`는 본문의 모든 단어가 `gloss`에 들어 있는지, 동사의 원형이 `verbs`에 있는지도 검사합니다. 새 동사를 쓰면 `verbs`에 현재형 5개를 추가하세요.
- 소단원 id도 `\w`만 씁니다. 수업 id와 겹치면 안 됩니다. 절 ☆ 저장은 아직 지원하지 않습니다(`getLine`, `validateState`의 `saved`, `renderReview`가 `lessons`만 봄).

## 5. 기능 추가 레시피

### 5.1 새 수업 추가

1. `lessons.js` 배열에 객체 추가(위 4.1 형식, 새 고유 id).
2. `notes.js`에 `'{id}:0'`, `'{id}:1'`, … 문장 수만큼 노트 추가.
3. 음성 생성: `.venv-kokoro/bin/python scripts/generate-lesson-audio.py` → `audio/lessons/*.mp3`와 `audio/catalog.js` 갱신(환경 준비는 [audio/kokoro-preview/README.md](audio/kokoro-preview/README.md) 참고, espeak-ng·ffmpeg 필요).
4. `node scripts/test-data.cjs`로 확인.
5. 필요하면 README의 장면 수·설명 갱신. (사이드바 숫자와 수업 목록 문장 수는 자동 계산되지만, `index.html`의 `lesson-count` 초깃값 `26`은 정적 값입니다.)

### 5.2 기존 문장 수정

스페인어 텍스트를 한 글자라도 바꾸면 카탈로그 키가 달라지므로 **음성을 다시 생성해야** 합니다(안 하면 재생 시 "Couldn't find the saved audio for this line"가 뜨고 `test-data.cjs`가 실패). 영어 번역·노트만 바꾸는 경우는 재생성이 필요 없습니다.

### 5.3 재생 가능한 고정 문장 추가 (예: 새 "오늘의 문장")

`scripts/generate-lesson-audio.py`의 `texts` 목록 끝에 문장을 추가하고 재생성한 뒤, `app.js`에서 `speak('그 문장')`을 호출합니다. 테스트로 보장하려면 `test-data.cjs`의 카탈로그 검사 목록에도 추가하세요.

### 5.4 새 화면(view) 추가

1. `titles`에 `{key: '영어 제목'}` 추가.
2. `renderXxx()` 함수 작성(`heading(...)` + 본문 문자열 반환).
3. `render()`의 객체 맵에 `xxx: renderXxx` 추가.
4. `index.html` 사이드바 `<nav>`에 `<button class="nav-item" data-view="xxx">` 추가(또는 다른 화면에서 `data-view` 버튼으로 진입).
5. `test-app.cjs`의 "every view renders" 단계에 추가.

### 5.5 새 버튼 동작 추가

1. 마크업에 `<button data-my-action="...">` 추가.
2. `document` click 리스너에 `if (b.dataset.myAction) { …; return; }` 분기 추가. `data-view`, `data-lesson` 등 앞선 분기와 같은 버튼에 겹치지 않게 하세요.
3. 상태를 바꿨다면 `persist()` 후 `render()`(또는 필요한 요소만 갱신).

체크박스·select는 `change` 리스너에 `el.id`로 분기를 추가합니다.

### 5.6 저장되는 상태 필드 추가

1. `defaults()`에 기본값 추가.
2. **`validateState()`에 검증·복사 코드 추가** — 빠뜨리면 새로고침할 때마다 값이 사라집니다.
3. 형식이 호환되지 않게 바뀌면 `version`과 `KEY`(`un-poquito-v1`) 처리 방안을 정하세요. 현재는 `version !== 1`이면 기록을 불러오지 않고 백업 가져오기도 거부합니다. 기존 사용자 기록을 지키려면 마이그레이션 코드를 추가해야 합니다.
4. 백업 내보내기는 `state` 전체를 그대로 내보내므로 별도 작업이 필요 없습니다.

### 5.7 새 정적 파일(JS/CSS/데이터) 추가

`index.html`에 연결하는 것 외에 **다음 세 곳에 모두 등록**해야 로컬 Docker에서 동작합니다.

- `Dockerfile`의 `COPY` 목록
- `compose.yaml`의 `volumes` 마운트(`./file:/usr/share/nginx/html/file:ro`)
- `.dockerignore`의 허용 목록(`!file`) — 파일이 `*`로 전부 제외된 뒤 허용 목록만 빌드 컨텍스트에 들어갑니다.

`test-data.cjs`가 `index.html`이 불러오는 파일이 세 곳에 모두 등록됐는지 검사합니다. 새 파일을 마운트에 추가했다면 실행 중인 컨테이너는 새 마운트를 모르므로 `docker compose up --build -d --wait`로 다시 만들어야 합니다(새로고침만으로는 404). 단, `voice-preview.html`처럼 `index.html`이 불러오지 않는 파일은 검사 대상이 아니므로 직접 확인하세요.

### 5.8 목소리 추가

목소리 id가 세 곳에 하드코딩되어 있습니다: `generate-lesson-audio.py`의 `voices`, `app.js` `validateState`의 허용 목록 `['ef_dora','em_alex','em_santa']`, `defaults()`의 기본값. 설정 화면의 선택지는 `audioCatalog.voices`에서 자동 생성됩니다. 추가 후 음성을 재생성하세요(문장 수 × 1개 파일 추가).

### 5.9 스타일

`styles.css`는 다크 모드 전용이며 `:root`의 CSS 변수(`--paper`, `--white`(카드 배경), `--ink`, `--muted`, `--line`, `--orange`, `--green`, `--light`)를 사용합니다. 색을 직접 쓰기보다 변수를 사용하세요. E2E 테스트가 본문·노트 텍스트 대비(7:1 이상)와 모바일 가로 넘침을 검사합니다. GitHub Pages 캐시 갱신이 필요하면 `index.html`의 `styles.css?v=…` 값을 바꾸세요. (`voice-preview.html`도 같은 `styles.css`를 쓰지만 자체 인라인 스타일에 `background:white`가 남아 있습니다.)

## 6. 테스트

| 명령 | 확인 내용 | 필요한 것 |
|---|---|---|
| `node scripts/test-data.cjs` | 성경 NTV 절 수(≤500)·중복·책 전체 인용·출처 문구·음성, 수업 필수 필드·id 중복, 문장 형식, 퀴즈 정답 범위, ¿?/¡! 짝, 출처 https, 노트 누락·스키마, 카탈로그 누락·MP3 존재, Dockerfile/compose/.dockerignore 등록 | Node |
| `PLAYWRIGHT_MODULE=… CHROME_PATH=… node scripts/test-app.cjs` | 성경 목록·읽기→문법→회화→쓰기 흐름·새로고침 유지·모든 소단원 렌더, 다크 모드·대비, 노트 패널, 해석 토글, 읽기→쓰기→말하기 흐름, 새로고침 후 유지, XSS, 표현 저장→복습, 모든 수업·화면 렌더, 모바일 넘침, 페이지 오류 없음 | Playwright, Chrome. 서버 불필요(저장소 파일을 직접 제공, 외부 네트워크 차단) |
| `node scripts/verify-lesson-audio.cjs` | 실제 MP3 재생, 느리게·반복·전체 듣기, 목소리 변경 유지 | Docker 앱 실행 중(`APP_URL`로 주소 변경 가능) |

새 기능을 추가하면 데이터 규칙은 `test-data.cjs`의 `check(...)`로, 사용자 흐름은 `test-app.cjs`의 `step(...)`으로 추가하세요. 둘 다 실패 시 종료 코드 1을 반환합니다.

## 7. 알려진 함정

- 새 정적 파일은 Dockerfile·compose.yaml·`.dockerignore` 세 곳에 모두 등록해야 합니다(5.7). 과거에 `.dockerignore`에서 `notes.js`가 빠져 이미지 빌드가 깨질 뻔했습니다.
- 수업 id·문장 순서 변경 = 사용자 기록 유실(4.4).
- 한 수업 대화 10문장 초과, 하이픈 포함 id 불가(4.4).
- 스페인어 문장을 고치면 음성 재생성 필수(5.2).
- `validateState`에 추가하지 않은 상태 필드는 저장되지 않음(5.6).
- `renderJourney`의 "새로 추가한 생활 회화 12개 시작하기" 버튼은 `casual_hello` id와 개수가 하드코딩되어 있습니다.
- `index.html`의 `lesson-count` 초깃값 `26`은 렌더 전 잠깐 보이는 정적 값입니다.
- localhost:8080, `local.es-prac.app`, GitHub Pages는 origin이 달라 학습 기록(localStorage)을 공유하지 않습니다.
- nginx는 `Cache-Control: no-store`라 로컬에서는 새로고침만으로 반영되지만, GitHub Pages는 캐시될 수 있습니다.
- 생성된 음성은 es-419 음소 처리의 AI 합성음이며 멕시코 원어민 검수를 거치지 않았습니다. UI와 README 문구에서 "검수 완료"처럼 표현하지 않는 것이 이 프로젝트의 원칙입니다.
