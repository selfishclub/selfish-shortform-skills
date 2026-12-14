# 느낌 말 → 창고 효과 찾아보기표

참가자가 「흐렸다가 또렷하게」처럼 **말로 원하는 느낌**을 하면 이 표에서 창고 효과를 찾아 후보로 바꾼다(4단계 「말로 느낌」, 2단계 장면표의 「원하는 느낌」 칸). 한 느낌에 후보를 2~3개 내고, 모션 모음판에서 움직여 보여 준 뒤 고르게 한다. 표에 없는 말이면 가장 가까운 줄을 쓰고 「가까운 것으로 골랐어요」라고 말한다.

표기: `모션 모음판 키`는 `tools/motion-board/effects.js`의 효과 키, `코드 효과 id`는 `library/code-effects/<id>/`, 숫자는 `recipes-72.md` 레시피 번호, 이름은 `selfish-29.md` 효과. 코드 효과는 렌더가 확인된 것만 README에 「검증」으로 표시돼 있다.

## 입체감 · 공간

| 참가자 말 (예) | 모션 모음판 키 | 코드 효과 id | 레시피 · SELFISH |
|---|---|---|---|
| 글자가 두껍게, 입체로, 튀어나오게 | `pop`, `stretch` | `depth-text` | 36 글자 3D 뒤집기 |
| 공간이 깊게, 안으로 빨려 들어가게 | `zoomThrough`, `crash` | `camera-world` | 01 글자 관통 줌, 51 2.5D 파랄랙스 · 줌 트랜지션 |
| 멀리서 보다가 확 가까이 (와이드 → 클로즈) | 카메라 `push`, `pullback` | `camera-world` | 03 줌 아웃 공개 |
| 카드 · 사진이 공중에 둥둥 떠 있게 | `flip` | `camera-world` | 43 사진 카드 기울이기, 44 궤도 카드 |
| 글자가 빙글빙글 돌면서 | `wave` | `kinetic-ring` | 32 곡선 따라 흐르는 글자 |
| 바닥이 물결치는 테크 느낌 | — | `point-wave` (Three.js) | — |

## 초점 · 선명도

| 참가자 말 (예) | 모션 모음판 키 | 코드 효과 id | 레시피 · SELFISH |
|---|---|---|---|
| 흐렸다가 또렷하게 | `mask` | `focus-pull` | 22 흐림 이동 전환 · 페이드 인 |
| 앞 글자에서 뒤 제품으로 시선이 넘어가게 | — | `focus-pull` | 디테일 포커스 |
| 화면이 렌즈처럼 일렁이다 정착 | — | `shader-transition` | 12 액체 전환 |

## 색 · 빛

| 참가자 말 (예) | 모션 모음판 키 | 코드 효과 id | 레시피 · SELFISH |
|---|---|---|---|
| 색이 여러 개, 물감처럼 섞이며 흐르게 | `colorFlip` | `mesh-gradient` | — |
| 반짝이는, 홀로그램, 쿠폰 같은 | `highlight` | `foil-sheen` | 43 사진 카드 기울이기 |
| 박마다 배경색이 확확 바뀌게 | `colorFlip`, `wipe` | `mesh-gradient` (색 변수만 박에 맞춰) | 와이프 전환 |
| 전광판, 점으로 찍힌 숫자 | `roll`, `dominoDigits` | `halftone` | 35 숫자 굴리기 |

## 계속 움직임 · 역동성

| 참가자 말 (예) | 모션 모음판 키 | 코드 효과 id | 레시피 · SELFISH |
|---|---|---|---|
| 점이 흩어졌다 모이며 글자가 되게 | `slices` | `particle-text` | 46 입자가 사진으로 |
| 쾅쾅 박히게, 세게 | `slam`, `topple`, 카메라 `punch` | `depth-text` (강도 변수 올림) | 40 글자 착지 충격 · 키네틱 타이포 |
| 화면이 쉬지 않고 계속 움직이게 | 카메라 `push` | `mesh-gradient` 배경 + `point-wave` | 71 정착 후 작은 움직임 |
| 장면이 녹아내리듯, 소용돌이치며 바뀌게 | `wipe`, `iris` | `shader-transition` | 12 액체, 13 잉크 번짐 |
| 휙휙 넘어가게 | `whip`, `cascade` | `shader-transition` (whip 계열) | 휩 팬 |
| 도미노처럼 차례로 | `cascade`, `dominoDigits`, `topple` | — | 69 가운데부터 퍼지기 |

## 차분 · 고급

| 참가자 말 (예) | 모션 모음판 키 | 코드 효과 id | 레시피 · SELFISH |
|---|---|---|---|
| 차분하게, 고급스럽게 | `tracking`, `kenburns` | `focus-pull`, `mesh-gradient`(느린 속도) | 자간 변화 · 크로스페이드 |
| 손글씨처럼 하나씩 | `typewriter`, `underline` | — | 타이프라이터 · 언더라인 드로우 |

## 쓰는 규칙
- 말 하나에 효과 하나로 끝내지 않는다. 모션 모음판 키(2D) 하나 + 코드 효과 하나를 같이 보여 주면 참가자가 「이 정도」를 고르기 쉽다.
- 코드 효과는 렌더가 무겁다. 한 영상에 WebGL(셰이더 · Three.js) 효과는 1~2층까지([code-effects/README.md](code-effects/README.md)의 렌더 시간 참고).
- 새 효과가 창고에 들어오면(강사가 `library/inbox/`에 넣은 자료 포함) 이 표에 줄을 더한다.
