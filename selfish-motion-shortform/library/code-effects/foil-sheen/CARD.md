# 홀로그램 포일 쿠폰 · Holographic foil sheen (`foil-sheen`)

- **보이는 것**: 은박 쿠폰 카드("첫 주문 20% 할인")가 옆에서 뒤집혀 들어와 계속 기울고, 기우는 각도에 맞춰 무지갯빛 반사가 흐르며 흰 빛 띠가 두 번 훑고 지나간다. 양옆 반원 홈, 카드 두께, 반짝이 별.
- **어울리는 장면 역할**: 증거(혜택·쿠폰), 행동(CTA 마무리)
- **채우는 기준**: 입체감 ●  여러 색 ●  계속 움직임 ●  역동성 ◐
- **길이·크기**: 4초 · 1080×1920 · 30fps

## 바꿀 수 있는 값 (`index.html` 맨 위)
| 이름 | 뜻 |
|---|---|
| `LABEL` `LINE1` `BIG` `LINE2` `CODE` | 위 작은 글 · 큰 글 · 가장 큰 숫자 · 큰 글 · 아래 작은 글 (버튼 글은 HTML의 "지금 받기") |
| `SWING_DEG` / `TILT_DEG` / `SWING_SEC` | 좌우·위아래 기울기, 한 번 기우는 시간 |
| `SHEEN_AT` | 흰 빛 띠가 지나가는 시각들(초) |
| `HOLO_OPACITY` | 무지개 반사 세기 0~1 |
| `THICK_LAYERS` | 카드 두께 층 수 |
| `SPARKS` | 반짝이 별 수 |
| CSS `--bg --h1 --h2 --h3 --ink` (+`--silver`) | 바탕 · 무지개 3색 · 글자 (+은박 바탕) |

## 구현 경로
CSS. 은박 그라디언트 바탕 위에 무지개 `linear-gradient`(background-size 300%) 층을 `mix-blend-mode: hard-light`로 얹고, 그 `background-position`을 카드 `rotationY`와 같은 시간·같은 이징으로 움직여 반사처럼 보이게 한다. 글자는 무지개 층 위에 두어 읽기 쉽게, 흰 빛 띠(`screen`)는 맨 위. 홈은 `mask` 두 개, 두께는 얇은 층 8장. WebGL 없음.

## 렌더 시간 실측 (맥 로컬, HyperFrames 0.9.7, 4초 120프레임)
- 하드웨어 GPU: 29~56초 (blend·mask 층 때문에 다섯 중 가장 무거움, 동시 렌더 영향 포함)
- 소프트웨어 GL(`--no-browser-gpu`): 2분 15초

## 출처 · 라이선스
아이디어 참고: HyperFrames registry `gloss-sweep` · `light-sweep-pass` · `tilt-card`(Apache-2.0). 코드 복사 없음, 직접 작성. GSAP 3.15.0(CDN). 폰트 Pretendard(SIL OFL 1.1).

## 주의점
- 무지개 층을 글자 위로 올리면 더 화려하지만 노랑 위 노랑 글자처럼 읽기 어려워진다(처음 판에서 확인함).
- `BIG`이 4자 이상이면 `#t-big` font-size(330px)를 줄이기.
- 빛 띠·반짝이는 워크숍 품질 기준 근거로 허용(주석 표시). 폰트는 `_lib` 링크 공유.
