# Un poquito — 작업 안내

새 기능을 추가하거나 코드를 고치기 전에 [ARCHITECTURE.md](ARCHITECTURE.md)를 먼저 읽으세요. 파일 구조, 데이터 형식, 상태·렌더링·이벤트 패턴, 기능별 추가 방법, 알려진 함정이 정리되어 있습니다. 구조를 바꾸면 ARCHITECTURE.md도 함께 갱신하세요.

- 빌드 없는 정적 앱(HTML/CSS/일반 스크립트). npm 의존성을 추가하지 마세요.
- 기존 수업 id와 대화 문장 순서는 바꾸지 마세요(사용자 기록과 연결됨).
- 변경 후 `node scripts/test-data.cjs`를 실행하고, UI 흐름을 바꿨다면 `scripts/test-app.cjs`도 실행하세요.
