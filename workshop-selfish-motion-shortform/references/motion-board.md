# 시연판: 효과를 말 대신 움직여서 보여 주기

참가자는 「스플릿 텍스트」 「휩 팬」 같은 이름이나 설명만으로는 고르지 못한다. 시연판은 **참가자 문구·톤 색·사진으로** 조합안과 효과 30여 개를 브라우저에서 반복 재생해 보여 주고, **코드 효과(Three.js · 셰이더 · CSS 3D)는 HyperFrames로 미리 렌더한 영상**으로 보여 주는 한 페이지다. 카드를 누르면 크게 보이고, 조합안 카드에는 장면 흐름과 출처가 같이 나온다.

- 도구 위치: 이 스킬의 `tools/motion-board/` (`board.html`, `effects.js`, `code-effects.js`, `board.config.example.js`, `sync_clips.sh`)
- 엔진: 브라우저 + GSAP. **HyperFrames 렌더가 아니다.** 고르기용 미리보기이며, 시간·강도는 제안값이고 소리는 없다.

## 언제 쓰나

| 단계 | 무엇을 보여 주나 |
|---|---|
| 1-2 톤 | 같은 장면 2~3개를 무드 A/B/C 색으로 나란히 (`combos`마다 `palette`만 다르게, `effects: "none"`) |
| 3 창고 조합 고르기 | 조합안 3개 + 코드 효과 미리보기 + 바꿔 쓸 효과 카드 (기본). 직접 고르기 방식이면 코드 효과 · 효과 카드 전체 |
| 4 레퍼런스로 다듬기 | 원리 카드를 반영해 고친 조합 하나 |
| 7 피드백 뒤 | 「더 역동적으로」 같은 요청에 새 안 2~3개 |

## 만들기

1. 복사: `work/<slug>/board/`에 `board.html`, `effects.js`, `code-effects.js`를 복사하고, `board.config.example.js`를 `board.config.js`로 복사한다. 그리고 `bash <스킬>/tools/motion-board/sync_clips.sh work/<slug>/board`로 코드 효과 미리보기 영상을 `board/clips/`에 넣는다.
2. `board.config.js`를 채운다.
   - `palette`: TONE.md의 색 토큰 `bg · fg · accent · alt · light`
   - `font`: 작업 폴더의 한글 글꼴 파일 경로(board 폴더 기준 상대 경로). 없으면 시스템 글꼴로 나온다.
   - `image`: 참가자 보유 사진 경로. 없으면 `null` → 「사진 자리」 원.
   - `sample`: 「효과 하나씩」 카드에 쓸 실제 문구. 숫자(`price`)는 BRIEF에서 확인된 값만.
   - `combos`: 조합안 3개. 문구는 SCENES.md의 실제 화면 문구를 쓴다.
   - `effects`: `"all"`(전부) / `"none"` / 키 배열(조합안에 쓴 것 + 바꿔 쓸 후보 6~10개를 추천).
   - `codeEffects`: `"all"`(기본) / `"none"` / 코드 효과 id 배열. 조합안에 쓴 것 + 품질 기준(입체감 · 여러 색 · 계속 움직임)을 채울 후보를 띄운다.
3. 조합안 `steps`는 장면을 순서대로 적는다.
   - 장면: `{ fx, text, bg, label, cam, hold, size, y, color, words, before, from, to, unit }` — `fx`만 필수. `label`은 장면 역할(관심·공개…). `cam`은 카메라 키 배열. `hold`는 다 움직인 뒤 머무는 초.
   - 전환: `{ fx, color }` — 앞 장면과 뒤 장면 사이에 넣는다.
   - 코드 효과 장면: `{ fx: "code", code: "depth-text", label, text?, dur? }` — 미리 렌더한 영상을 그 장면에 넣는다. `text`를 주면 영상 위에 참가자 문구를 얹는다(배경형 효과 `mesh-gradient` · `point-wave`에 좋다). 영상 속 문구 · 색은 예시라고 참가자에게 한 줄 말한다.
   - 조합안 하나는 5~7초 안팎으로 줄여 보여 준다. 15초 전체를 다 넣지 않는다.

## 효과 키

| 묶음 | 키 (카드 이름) |
|---|---|
| 글자 | `stagger` 단어 차례로 · `slam` 글자 슬램 · `topple` 넘어지며 착지 · `split` 양쪽에서 모이기 · `mask` 아래에서 올라오기 · `tracking` 자간 모이기 · `typewriter` 타자 치듯 · `highlight` 형광펜 · `underline` 밑줄 · `stretch` 늘었다 줄며 박힘 · `wave` 물결 · `swap` 같은 자리 바꿔 끼우기 (`words`, `before`) |
| 숫자 | `roll` 숫자 굴리기 · `dominoDigits` 숫자 도미노 (`from`, `to`, `unit`) — 확인된 숫자만 |
| 사진·제품 | `pop` 톡 튀어나오기 · `drop` 떨어져 눌리기 · `kenburns` 천천히 다가가기 |
| 장면 전환 | `cascade` 도미노 타일 연쇄 · `wipe` 색면 와이프 · `iris` 원으로 열기 · `zoomThrough` 글자 속으로 줌 · `crash` 돌진 줌 · `whip` 휙 넘기기 · `flip` 카드 뒤집기 · `slices` 조각으로 터지기(앞 장면에 사진 원) · `colorFlip` 박마다 색 뒤집기(장면처럼 씀) |
| 카메라 (`cam`) | `punch` 박 타격 줌 · `shake` 화면 흔들림 · `pullback` 확 빠지며 시작 · `push` 천천히 밀고 들어가기 — 「효과 하나씩」에는 `cam-punch`처럼 적는다 |
| 기타 | `hold` 움직임 없이 놓기 |

카드마다 라이브러리 출처(SELFISH 효과 이름, 레시피 번호)가 적혀 있다. MOTION_PLAN과 (4단계를 했다면) 원리 카드의 「창고에서 가까운 효과」 칸에 이 키를 그대로 쓴다. 코드 효과는 아래 「코드 효과 미리보기」의 id를 쓴다.

## 열기

- **Claude 데스크톱 앱(브라우저 패널)**: 브라우저 패널은 `file://`을 정지 화면으로만 보여 주므로 정적 서버로 연다. 프로젝트의 `.claude/launch.json`에 아래를 넣고 `preview_start`로 켠 뒤 `/board/board.html`로 이동한다.
  ```json
  { "name": "board-preview", "runtimeExecutable": "python3",
    "runtimeArgs": ["-m", "http.server", "3021", "--directory", "work/<slug>"], "port": 3021 }
  ```
- **그 밖의 환경**: 터미널에서 `python3 -m http.server 3021 --directory work/<slug>`를 켜고 브라우저로 `http://localhost:3021/board/board.html`. 서버 없이 `open work/<slug>/board/board.html`로 열어도 움직임은 보이지만, 글꼴 파일이 막혀 시스템 글꼴로 나올 수 있다.
- **참가자가 이 컴퓨터 화면을 못 볼 때**(휴대폰 원격 등): 카드를 「크게 보기」로 열어 장면별 스크린샷 몇 장을 보내거나, Artifact 도구가 있으면 참가자에게 묻고 비공개 페이지로 게시한다. 게시할 때는 효과 코드와 설정을 한 파일에 넣고, **공식 사진·로고처럼 게시 금지 소재는 빼고** 「사진 자리」로 바꾼다.

열고 나서 한 번 확인한다: 콘솔 오류 없음, 조합안 카드가 움직임, 한글이 글꼴대로 나옴. 그다음 「시연판을 열었어요. 조합안 A·B·C를 보고 골라 주세요」라고 알린다.

## 효과 더하기

`effects.js`의 `add("키", { kind, group, name, src, desc, run })` 형식으로 넣는다.
- 장면 효과(`kind: "content"`): `run(C, layer, step, t)`가 `C.tl`에 애니메이션을 넣고 `{ dur, land }`(움직이는 시간, 카메라 타격 시점)를 돌려준다.
- 전환(`kind: "transition"`): `run(C, step, t, prev)`가 `{ dur, cut, hidePrev?, bgDelay?, enter? }`를 돌려준다. `cut`은 뒤 장면이 시작되는 시점이다.
- 같은 요소에 `fromTo`를 두 번 이상 걸면 두 번째부터 `immediateRender: false`를 준다([motion-quality.md](motion-quality.md) 「시뮬레이션에서 확인한 구현 함정」).

## 본편으로 옮길 때

**고른 조합안을 그대로 본편으로 렌더할 수 있다**(음식 편 v5에서 확인). `effects.js`를 HyperFrames 프로젝트에 복사하고, 장면 목록을 15초로 늘려 `MotionBoard.build(stage, STEPS, ctx, { loop: false })`의 타임라인을 `window.__timelines["main"]`에 넣는다. 예시: 음식 편 `work/dominos/video/v5/index.html`.
- 무대 div에 `class="clip" data-start="0" data-duration="15"`, 루트에 `<audio>`. 시연판 CSS의 무대 부분(`.mb-*`)을 함께 넣는다.
- 본편에만 필요한 장면(엔드 카드 등)은 `MotionBoard.add("키", {...})`로 그 프로젝트 안에서 더한다.
- 반드시 같이 보여야 하는 조건 문구는 장면의 `sub`로 넣는다. 사진 장면마다 다른 사진은 `img`, 사진 위 글자 등장은 `textFx: "slam" | "wave" | "split"`.
- 빌드 뒤 `__marks`(장면·전환 시각)를 읽어 효과음 큐를 맞춘다.
- `hyperframes lint`가 effects.js의 시연판용 `repeat: -1`에 경고를 내지만, `loop: false`면 쓰이지 않는다.
