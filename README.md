# Un poquito

[바로 연습하기](https://seanicho.github.io/spanish-practice-app/)

멕시코 스페인어를 기준으로, 여러 지역에서 활용할 수 있는 26가지 일상 장면을 한국어 안내와 함께 연습합니다.

1. 스페인어 대화를 듣고 뜻을 확인합니다. 문장별 재생, 느리게 듣기, 3회 반복과 해석 가리기를 사용할 수 있습니다.
2. 내 상황에 맞게 문장을 쓰고 예시와 비교합니다.
3. 소리 내어 말하고, 원하면 최대 60초까지 녹음해 들어 봅니다.
4. 별표로 저장한 표현은 한국어 뜻만 보고 떠올린 뒤 기억 정도를 표시합니다.

## 성경 읽기

성경 본문을 하루 2~4절씩 소리 내어 읽고, 본문에 나온 핵심 문법(명령형·미래형·재귀동사 등 중요한 것은 모두)과 바로 쓸 수 있는 회화 표현(일상·신앙 생활)을 익힌 뒤 짧게 써 봅니다. 8단원 계획 중 1단원(시편·잠언·전도서)부터 소단원 단위로 열립니다.

스페인어 본문은 *La Santa Biblia, Nueva Traducción Viviente*, © Tyndale House Foundation, 2010. Todos los derechos reservados. 저작권자의 무단 인용 허용 범위(앱 전체 500절 이하, 성경 한 권 전체 인용 금지)를 지키도록 학습에 유익한 구절만 골라 싣고, 자동 테스트로 한도를 검사합니다. 앞뒤 문맥은 각 소단원의 외부 링크로 읽을 수 있습니다. 한국어는 이 앱에서 직접 옮긴 학습용 번역입니다.

## 음성과 기록

수업 대화·예시 답안·오늘의 문장은 로컬에서 생성한 Kokoro MP3를 재생합니다. 기본 목소리는 Dora이며 설정에서 Alex 또는 Santa를 선택할 수 있습니다. 문장별 듣기, 전체 대화, 3회 반복, 느리게 듣기, 표현 노트에도 같은 목소리가 적용됩니다. 음성 파일 재생에는 계정이나 음성 생성 API가 필요하지 않습니다.

멕시코 스페인어가 학습 목표이며 생성에는 라틴아메리카 음소 처리(es-419)를 사용합니다. 멕시코 고유 억양의 원어민 검수를 완료한 음성은 아닙니다.

직접 쓴 자유 작문은 **기기 음성**으로 읽습니다. 자동 선택은 es-MX이며 다른 지역 음성은 설정에서 선택할 수 있습니다. 해당 음성은 기기 설정에 따라 외부 서비스에서 처리될 수 있습니다. 녹음·자동 첨삭·발음 채점과는 별개입니다.

진도, 작문, 표현 노트는 해당 브라우저의 로컬 저장소에 보관합니다. 기기를 바꾸거나 브라우저 데이터를 지우기 전에 설정에서 JSON 백업을 내보내세요. 마이크 녹음은 앱에서 서버로 전송하지 않으며, 새로고침하면 사라집니다. 보관하려면 녹음 직후 파일로 저장하세요.

## 개발 및 배포

별도 프런트엔드 빌드가 필요 없는 HTML, CSS, JavaScript 앱입니다. 로컬 테스트는 Docker Compose로 실행합니다. 코드 구조와 기능 추가 방법은 [ARCHITECTURE.md](ARCHITECTURE.md)를 참고하세요.

### 로컬 실행

Docker Desktop을 시작하고, 처음 한 번 로컬 인증서와 도메인을 설정합니다(macOS).

```sh
brew install mkcert nss
./scripts/setup-local.sh
```

설정 중 macOS 관리자 비밀번호가 필요할 수 있습니다. 로컬 개발용 인증기관을 신뢰하도록 등록하고, `/etc/hosts`에 `127.0.0.1 local.es-prac.app`을 추가합니다. 인증서와 개인 키는 Git에서 제외된 `.certs/`에 저장되며 공유하지 않습니다. 다른 컴퓨터에서는 설정을 별도로 실행하세요.

**[로컬 앱 열기](https://local.es-prac.app)** — `.app` 도메인은 HTTPS를 요구합니다. Docker의 80·443 포트를 사용하며 HTTP 접속은 HTTPS로 이동합니다. 다른 서비스가 이 포트를 사용 중이면 먼저 해당 서비스와의 충돌을 해결하세요.

이후 실행과 종료:

```sh
docker compose up --build -d --wait
docker compose ps
docker compose logs -f app
docker compose down
```

HTML·CSS·JavaScript 파일을 수정한 뒤 브라우저를 새로고침하면 반영됩니다. 소스 변경만으로는 재빌드가 필요하지 않습니다. 마이크 권한을 허용하면 HTTPS에서 녹음을 테스트할 수 있습니다.

서버는 현재 컴퓨터에서만 접속하도록 `127.0.0.1`에 바인딩됩니다. 이전 `localhost:8080`, 새 로컬 도메인, GitHub Pages는 각각 별도의 학습 기록을 사용합니다. 기록을 옮기려면 앱 설정에서 백업 내보내기·가져오기를 사용하세요. 컨테이너를 삭제해도 브라우저의 기록은 유지됩니다.

설정을 해제하려면 컨테이너를 종료하고 `/etc/hosts`에서 해당 도메인 줄을 삭제하세요. `mkcert -uninstall`은 이 컴퓨터의 mkcert 인증기관 신뢰를 해제하므로 다른 로컬 프로젝트도 사용 중인지 확인하세요.

### 테스트

```sh
node scripts/test-data.cjs   # 수업·문법 노트·음성 목록 데이터 검사 (브라우저 불필요)
PLAYWRIGHT_MODULE=/path/to/node_modules/playwright \
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
node scripts/test-app.cjs    # 학습 흐름 브라우저 테스트 (Docker·서버 불필요)
```

`test-app.cjs`는 저장소 파일을 Playwright가 직접 제공하므로 앱을 띄우지 않아도 됩니다. 실제 음성 재생은 Docker 실행 후 `scripts/verify-lesson-audio.cjs`로 확인합니다.

### 배포

학습 자료는 `lessons.js`에 있습니다. 기존 학습 기록과 연결되는 장면 ID와 대화 순서는 유지하세요. GitHub Pages가 `main` 브랜치의 루트에서 배포합니다.

## Kokoro 음성 샘플 비교

Docker 실행 후 [음성 비교 페이지](https://local.es-prac.app/voice-preview.html)에서 Dora·Alex·Santa의 카페 대화와 발음 비교 문장을 들어볼 수 있습니다. 학습 앱의 설정에서도 이동할 수 있습니다.

음성은 로컬에서 생성한 AI 합성 WAV이며, 재생에 계정이나 API가 필요하지 않습니다. 라틴아메리카 음소 처리(es-419)를 사용한 샘플이며, 멕시코 억양으로 검증되지는 않았습니다. 기본 수업에도 같은 세 목소리를 사용할 수 있습니다. 생성 방법과 모델 정보는 `audio/kokoro-preview/README.md`를 참고하세요.

### Firefox 인증서 오류

Firefox와 Developer Edition은 별도 인증서 저장소를 사용합니다. macOS에서 `brew install nss` 후 `TRUST_STORES=nss mkcert -install`을 실행하고 Firefox를 완전히 종료했다가 다시 여세요. HSTS 또는 인증서 검증을 끄지 마세요.

### 전체 수업 음성 다시 생성하기

```sh
.venv-kokoro/bin/python scripts/generate-lesson-audio.py
```

`lessons.js`의 대화·예시 답안과 공통 문장을 읽어 `audio/lessons/`의 MP3와 `audio/catalog.js`를 만듭니다. 텍스트 해시를 파일명으로 사용해 기존 파일을 재사용합니다. 모델·발음 처리·생성 속도를 바꾸면 이전 파일을 별도 보관 후 다시 생성하세요. 기본 수업 음성이 없거나 재생에 실패하면 오류를 표시하며 기기 음성으로 몰래 전환하지 않습니다.

## 추가 생활 회화 컬렉션

친구 인사, 제안에 동의하기, 통로 지나가기, 도움 부탁, 계산서, 각자 결제, 남은 음식 포장, 식사 인사, 와이파이, 거스름돈, 봉투 거절, 빈자리 확인의 12개 장면을 추가했습니다. 전체 대화 78문장과 각 장면의 작문 예시를 세 목소리로 들을 수 있습니다. 기존 장면 ID와 문장 순서는 유지됩니다.

`¿Qué onda?`, `¡Órale!`, `Provecho`, `echar una mano`의 뜻·용법 참고 출처는 해당 수업의 “지역과 말투도 알아보기”에 있습니다. 사전·연구 자료는 표현의 쓰임을 확인하기 위한 자료이며, 전체 대화는 별도로 작성한 학습용 예시입니다. 지역 용법 자료 확인은 원어민의 전체 대화·음성 검수를 뜻하지 않습니다. 나머지 장면은 멕시코에서도 사용할 수 있는 일반 생활 표현으로, 멕시코 전용 속어라고 표시하지 않습니다.
