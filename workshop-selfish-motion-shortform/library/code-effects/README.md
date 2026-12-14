# 코드 효과 창고

워크숍 품질 기준 **입체감 · 여러 색 · 계속 움직임 · 역동성**을 채우는 코드 효과다. 효과마다 폴더 하나가 **바로 렌더되는 HyperFrames 프로젝트**다(1080×1920, 30fps, 4초). 쓰는 법: `bash use_effect.sh <id> <받을 폴더>`로 복사(공유 라이브러리 `_lib`까지 같이 복사된다. 폴더만 손으로 복사하면 `_lib`가 빠져 글꼴 · three.js를 못 읽는다) → `index.html` 맨 위 변수(문구 · 색 · 속도 · 강도)만 바꾼다 → 길이를 장면에 맞춘다. 자세한 값은 폴더마다 `CARD.md`. 렌더 확인용 원본(`renders/`)은 zip에 넣지 않았다.

참가자에게는 모션 모음판의 「코드 효과」 줄(미리보기 영상)로 보여 주고 고르게 한다. 카드 영상 속 문구 · 색은 예시지만, 장면에 넣으면 모션 모음판이 이 폴더의 실제 효과를 그 장면 문구 · 고른 색으로 돌린다(`_lib/mb-live.js`: 주소 `#` 뒤 JSON `{fx, vars, play}`를 `window.FX` · `:root` 변수에 덮어쓰고 메인 타임라인을 재생, `#`이 없으면 아무것도 안 해 렌더에는 영향 없음). 새 효과를 만들면 `window.FX`를 정한 뒤 `<script src="_lib/mb-live.js"></script>`를 넣고(FX와 메인 코드가 한 블록이면 그 앞에), 모션 모음판 `code-effects.js`의 `CODE_FX_LIVE` 표에 문구 칸을 한 줄 더한다.

**톤: [TONE.md](TONE.md)** — 12/4 젬마 「색감이 촌스러워서 쓰고 싶지 않다」로 10개 모두 다시 입혔다. 바탕 1 + 글자 1 + 강조 1, 거의 검정 · 미색 바탕, 한 색 빛, 작은 라벨 · 가는 선, 튕김 · 색종이 · 무지개 없음. 새 효과를 만들 때도 이 기준을 따른다. 같은 날 타이포 중심 8개와 「우와」 8개를 더해 26개다.

## 1차: 렌더 검증 완료 (10개)

| id | 이름 | 기술 | 어울리는 장면 | 채우는 기준 | 렌더 (맥 GPU, 4초) |
|---|---|---|---|---|---|
| `depth-text` | 입체 적층 글자 | CSS 3D | 관심 · 공개 | 입체 · 색 · 움직임 | 26~38초 |
| `camera-world` | 3D 카메라 공간 · 카드 원 | CSS 3D | 관심→공개 · 증거 · 비교 | 입체 · 색 · 움직임 · 역동 | 28~45초 |
| `focus-pull` | 흐림에서 선명 · 초점 이동 | CSS | 공개 · 비교 | 입체 · 색 · 움직임 | 28~34초 |
| `foil-sheen` | 홀로그램 포일 쿠폰 | CSS | 증거 · 행동 | 입체 · 색 · 움직임 | 29~56초 |
| `kinetic-ring` | 3D 원통 키네틱 타이포 | CSS 3D | 관심 · 방법 · 공개 | 입체 · 색 · 움직임 · 역동 | 18~27초 |
| `mesh-gradient` | 흐르는 메시 그라디언트 | WebGL 셰이더 (Paper Shaders) | 배경 (전 구간) | 색 · 움직임 | 약 84초 |
| `particle-text` | 입자가 모여 글자 | canvas2D | 관심 · 공개 | 색 · 움직임 · 역동 | 약 18초 |
| `shader-transition` | 셰이더 장면 전환 (HF 내장 domain-warp, 렌더 때 인터넷 필요 · 하위 폴더 `inkbleed/`는 gl-transitions 잉크 번짐 변형) | WebGL 셰이더 | 장면 사이 | 색 · 역동 | 29~36초 |
| `halftone` | 하프톤 전광판 숫자 | canvas2D | 증거 · 배경 | 색 · 움직임 | 약 52초 |
| `point-wave` | Three.js 점 물결 바닥 | Three.js | 배경 · 방법 | 입체 · 색 · 움직임 | 약 30초 |

렌더 시간은 같은 맥에서 다른 렌더가 동시에 돌 때 늘어난다. 15초 본편이면 대략 위 값의 3~4배로 잡는다.

## 2차: 타이포 중심 8개 (12/4 다니 「10보다 더, 특히 타이포 중심」)

글자 자체가 움직임의 주인공이다. 사진 · 3D 없이 문구만 바꿔도 바로 쓴다. 색은 TONE.md 팔레트 5개 중 하나.

| id | 이름 | 기술 | 어울리는 장면 | 톤 | 렌더 (맥 GPU, 4초) |
|---|---|---|---|---|---|
| `weight-breath` | 굵기 숨쉬기 | CSS | 관심 · 공개 | 잉크 | 약 14초 |
| `split-flap` | 전광판 넘김 | CSS 3D | 관심 · 공개 · 행동 | 종이 | 약 17초 |
| `editorial-mask` | 에디토리얼 줄 리빌 | CSS | 공개 · 증거 | 종이 | 약 17초 |
| `type-tunnel` | 글자 터널 | CSS 3D | 관심 · 공개 | 밤 | 약 25초 |
| `stretch-type` | 늘어나는 글자 | CSS | 관심 · 공개 | 남색 금 | 약 22초 |
| `outline-echo` | 외곽선 잔상 | CSS | 관심 · 공개 | 잉크 | 약 18초 |
| `circle-badge` | 원형 글자 회전 | CSS | 공개 · 증거 | 에스프레소 | 약 23초 |
| `giant-crop` | 거대 글자 크롭 흐름 | CSS | 관심 · 공개 | 종이 | 약 44초 |

## 3차: 「우와」 8개 (12/4 다니 「색깔 진짜 세련되고 멋있게, 우와 싶은 것도」)

첫 장면 · 공개 장면에서 한 번 쓰는 화려한 층. 한 색 계열 빛이 어둠에서 나온다(TONE.md 「우와」 층). 레퍼런스 사이트의 느낌을 따라 직접 짰고 코드를 가져오지 않았다.

| id | 이름 | 기술 | 어울리는 장면 | 톤 | 렌더 (맥 GPU, 4초) |
|---|---|---|---|---|---|
| `glass-fold` | 한 색 유리 접힘 | canvas2D | 관심 · 공개 | 한 색 유리 | 약 40초 |
| `pastel-blur` | 파스텔 빛 번짐 | canvas2D | 관심 · 공개 · 행동 | 파스텔 번짐 | 약 36초 |
| `ember-lines` | 불꽃 세로 줄 | canvas2D | 관심 · 공개 | 불꽃 줄 | 약 55초 |
| `glyph-bloom` | 글자로 된 빛나는 형체 | canvas2D | 관심 · 공개 | 지평선 빛 계열 | 약 22초 |
| `horizon-glow` | 지평선 빛 | canvas2D | 관심 · 공개 | 지평선 빛 | 약 28초 |
| `red-noir` | 레드 누아르 | canvas2D | 관심 · 공개 | 레드 누아르 | 약 42초 |
| `light-beam` | 청록 빛줄기 | canvas2D | 관심 · 공개 | 청록 빛줄기 | 렌더 전 (디스크 부족) |
| `chrome-type` | 크롬 금속 글자 | CSS | 관심 · 공개 | 크롬 | 렌더 전 (디스크 부족) |

## 쓸 때 규칙
- **WebGL(셰이더 · Three.js) 층은 한 영상에 1~2개까지.** CSS · canvas2D 효과를 먼저 쓴다.
- 입자 · 빛 · 그라디언트는 장식으로 떠다니게 두지 않는다. 글자로 모이거나, 카메라와 함께 움직이거나, 장면 전환을 가리는 역할을 준다.
- HyperFrames 기본 규칙이 glow · mesh gradient · 장식 입자를 막는다. 각 `index.html` 주석의 「근거: 워크숍 품질 기준」을 지우지 않는다.
- 공유 라이브러리는 `_lib/`(three.js · Paper Shaders · HyperFrames 셰이더 전환 · Pretendard 폰트, 버전 고정, 라이선스 파일 포함). 효과 폴더를 다른 곳으로 복사할 때 `_lib`도 같이 복사하거나 경로를 고친다.
- 문구가 길면 글자 크기 변수를 줄인다. 한 줄 6자 안팎이 기본.

## 2차 후보: 설명만 (아직 만들지 않음)

리서치에서 고른 것. 필요하면 `vendor/` 가이드와 HyperFrames registry 블록을 참고해 같은 방식(폴더 하나 · 4초 · 렌더 검증 · CARD.md)으로 만든다.

| 후보 | 보이는 것 | 경로 | 주의 |
|---|---|---|---|
| 3D 돌출 글자 | 금속 · 플라스틱 질감의 진짜 3D 글자 | Three.js TextGeometry, HF `extruded-logo` | 한글은 필요한 글자만 서브셋한 폰트 필요 |
| 유리 굴절 | 투명 유리가 제목 앞을 지나며 글자가 휘고 무지개로 갈라짐 | Paper `FlutedGlass` · `LensDistortion`, HF `glass-hero` | Three.js transmission은 매우 무거움 |
| 리퀴드 왜곡 | 사진 · 글자가 물결처럼 일렁이다 정착 | SVG `feTurbulence` + `feDisplacementMap` | — |
| 빛 번짐 · 라이트 리크 | 필름이 탄 듯한 빛이 화면을 쓸고 지나감 | CSS 큰 radial 블롭 + `screen`, HF `light-leak` | bloom 패스는 무거움 |
| 깊이 보케 입자장 | 앞쪽 큰 흐린 빛망울 · 뒤쪽 작은 점이 카메라와 함께 흐름 | canvas2D | 카메라와 연동해야 함 |
| 입자가 사진으로 | 제품 사진 색 점들이 모여 사진이 됨 | canvas2D, HF `particle-image-reveal` | — |
| 그레인 · 워프 그라디언트 | 필름 입자 섞인 색 띠가 휘며 흐름 | Paper `GrainGradient` · `Warp` | — |

## 출처 · 라이선스
코드는 이 창고에서 직접 작성했다. 가져온 라이브러리: three.js (MIT), Paper Shaders (Apache-2.0), HyperFrames 셰이더 전환 (Apache-2.0), gl-transitions 셰이더 (MIT, 파일 헤더 유지), GSAP (CDN, Standard no-charge license), Pretendard (OFL, `_lib/fonts/LICENSE-Pretendard-OFL.txt`). 라이선스 파일은 `_lib/`에 있다. 리서치 근거: Shadertoy · Lygia · The Book of Shaders · React Bits 코드는 쓰지 않았다(재배포 불가).
