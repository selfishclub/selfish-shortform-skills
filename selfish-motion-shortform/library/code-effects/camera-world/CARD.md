# 카메라 깊이 비행 + 3D 카드 공간 · Camera fly-through card world (`camera-world`)

- **보이는 것**: 멀리서 내려다본 바닥 격자 위 카드 원(8장)으로 카메라가 날아 들어가고, 원이 돌다 멈추며 한 장(★4.9 재주문 1위)이 앞으로 튀어나온다. 색 조각이 카메라 곁을 지나간다.
- **어울리는 장면 역할**: 관심→공개 연결, 증거(후기·작업물), 비교
- **채우는 기준**: 입체감 ●  여러 색 ●  계속 움직임 ●  역동성 ●
- **길이·크기**: 4초 · 1080×1920 · 30fps

## 바꿀 수 있는 값 (`index.html` 맨 위)
| 이름 | 뜻 |
|---|---|
| `TITLE` | 뒤쪽 큰 제목 |
| `CARD_LABELS` | 카드 글자(개수 = 카드 수, 6~10장 권장) |
| `HERO` / `HERO_TOP` / `HERO_SUB` | 앞으로 나올 카드 번호(0부터)와 그 카드 문구 |
| `RING_RADIUS` | 카드 원 반지름 px (460) |
| `CAM_START_Z` / `CAM_TILT_DEG` | 시작 카메라 거리(더 작을수록 더 와이드) / 내려다보는 각도 |
| `FLY_SEC` | 날아 들어가는 시간 |
| `SPINS` | 멈추기 전 도는 바퀴 수 |
| `HERO_PUSH` | 영웅 카드가 앞으로 나오는 거리 px (170. 250 넘으면 화면 밖으로 잘림) |
| `BITS` | 공중 색 조각 수 |
| CSS `--bg --c1 --c2 --c3 --c4 --ink` | 바탕 · 카드 4색 · 글자색 |

## 구현 경로
CSS 3D 월드(`perspective` + `preserve-3d`) + GSAP. `#cam`(월드 전체)을 `z`·`rotationX`로 옮겨 카메라 이동을 만든다. 카드는 slot(`rotationY` 각도) > card(`z` 반지름) > 앞면/뒷면(`backface-visibility:hidden`). 링 `rotationY` 끝값을 `-(360×SPINS + HERO×각도)`로 맞춰 영웅 카드가 정면에서 멈춤. 사진을 쓰려면 `.front` 안에 `<img>`를 넣으면 된다. WebGL 없음, 시드 고정 난수.

## 렌더 시간 실측 (맥 로컬, HyperFrames 0.9.7, 4초 120프레임)
- 하드웨어 GPU: 28~45초 (다른 렌더와 동시에 돌 때 느려짐)
- 소프트웨어 GL(`--no-browser-gpu`): 1분 1초

## 출처 · 라이선스
아이디어 참고: HyperFrames registry `carousel-orbit` · `camera-dolly-zoom`(Apache-2.0), three.js `css3d_periodictable`(MIT). 코드 복사 없음, 직접 작성. GSAP 3.15.0(CDN). 폰트 Pretendard(SIL OFL 1.1).

## 주의점
- 처음 0.5초는 와이드라 카드가 작다. 훅으로 쓸 땐 `CAM_START_Z`를 -1600쯤으로.
- preserve-3d 요소에 opacity/filter를 걸면 3D가 납작해진다 → 흐림·투명은 앞면(.face)에만.
- 카드 12장 이상·실제 조명이 필요하면 Three.js 경로로.
- 폰트는 `_lib → ../_lib` 심볼릭 링크 공유. 떠다니는 조각은 워크숍 품질 기준 근거로 허용(주석 표시).
