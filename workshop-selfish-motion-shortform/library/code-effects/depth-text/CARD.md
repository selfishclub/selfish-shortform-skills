# 입체 적층 글자 · Layered depth text (`depth-text`)

- **보이는 것**: 거의 검정 바탕에 미색 한글 제목이 부드럽게 다가와 서고, 뒤로 짙은 회색 층이 겹겹이 쌓여 단색 두께가 생긴다(앞면 바로 뒤 한 층만 노랑 테두리). 천천히 작게 좌우·위아래로 기운다. 모서리에 작은 라벨(VOL.01 · TONIGHT'S MENU · 01 / 05 · SEOUL — 2026)과 1px 선 · 십자 표시, 얇은 필름 입자.
- **어울리는 장면 역할**: 관심(첫 1.5초 훅), 공개(메뉴·가격 한 줄)
- **채우는 기준**: 입체감 ●  여러 색 ◐(바탕·글자·강조 3색)  계속 움직임 ●  역동성 ◐(부드러운 등장)
- **길이·크기**: 4초 · 1080×1920 · 30fps

## 바꿀 수 있는 값 (`index.html` 맨 위)
| 이름 | 뜻 |
|---|---|
| `TEXT_LINES` | 문구, 한 줄씩 (기본 "오늘 저녁," / "뭐 먹지?") |
| `FONT_SIZE` | 글자 크기 px (220). 한 줄 6자 넘으면 줄이기 |
| `LAYERS` / `DEPTH_STEP` | 층 수 × 층 간격 = 두께 (32 × 5px). 간격 6px 넘으면 층 사이가 비어 보임 |
| `SWING_DEG` / `TILT_DEG` | 좌우 / 위아래 흔들림 각도 (16° / 6°) |
| `SWING_SEC` | 한 번 도는 시간(초, 4). 작을수록 빠름 |
| `BG_SPIN_DEG` | 배경 한 색 빛(비켜 있는 타원)이 4초 동안 도는 각도 (24) |
| `CORNER_LABELS` | 모서리 작은 라벨 4개 (왼위 · 오위 · 왼아래 · 오아래) |
| CSS `--bg --bg2 --face --side1 --side2 --accent` | 바탕 `#0b0b0c` · 배경 빛 `#1b1b1d` · 글자 앞면 미색 `#f2efe8` · 두께 앞쪽 회색 `#77746e` · 두께 뒤쪽 짙은 회색 `#161617` · 강조 노랑 `#e9ed12`(앞면 뒤 한 층 + 점 하나) |

## 구현 경로
CSS 3D + GSAP. 같은 글자 div를 `LAYERS`장 복제해 GSAP `z: -i*DEPTH_STEP`로 뒤로 쌓고 층마다 색을 보간(맨 뒤 층은 어둡게 해서 윤곽). 부모 `#stack`(preserve-3d)을 `rotationY/rotationX`로 흔든다. WebGL 없음, 난수는 시드 고정(mulberry32).

## 렌더 시간 실측 (맥 로컬, HyperFrames 0.9.7, 4초 120프레임)
- 하드웨어 GPU: 26~38초 (같은 맥에서 다른 렌더가 동시에 돌 때 느려짐)
- 소프트웨어 GL(`--no-browser-gpu`): 4분 49초 (capture 4분 34초. 층 33장 × 큰 글자가 소프트웨어에선 매우 무거움 → 모션 모음판·도커 렌더면 LAYERS 16 정도로 줄이기)

## 출처 · 라이선스
기법(라이선스 없음). 참고만: three.js `webgl_geometry_text`(MIT). 코드 복사 없음, 직접 작성. GSAP 3.15.0(CDN, GSAP Standard License). 폰트 Pretendard(SIL OFL 1.1, `_lib/fonts`).

## 주의점
- 층 수가 곧 렌더 비용. 50층 이상이나 글자 4줄 이상은 느려짐.
- 회전 각도가 35°를 넘으면 층 사이 틈이 보이기 시작함 → `DEPTH_STEP`을 줄이고 `LAYERS`를 늘리기.
- 폰트는 `_lib → ../_lib` 심볼릭 링크로 공유. 폴더만 따로 옮길 땐 `_lib/fonts/PretendardVariable.ttf`를 실제 파일로 넣어야 함.
- HF spec의 "BANNED by default"(장식 도형)는 워크숍 품질 기준 근거로 허용(주석에 표시). 12/4부터 색 도형 · 햇살은 빼고 라벨 · 선만 쓴다.
- 투명도 등장은 `#stage`에 건다. preserve-3d인 `#stack`에 opacity를 걸면 입체가 납작해진다.

12/4 톤 다시 입힘 — TONE.md 「잉크/에스프레소」
