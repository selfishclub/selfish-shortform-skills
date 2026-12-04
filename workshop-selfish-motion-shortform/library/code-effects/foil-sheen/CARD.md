# 홀로그램 포일 쿠폰 · Holographic foil sheen (`foil-sheen`)

- **보이는 것**: 검정 바탕에 무광 차콜 쿠폰 카드("첫 주문 20% 할인")가 옆에서 돌아 들어와 딱 서고, 천천히 기우는 각도에 맞춰 은빛 반사가 흐르며 은색 빛 한 줄이 두 번 스친다. 미색 글자 중 숫자 20%만 크게, 버튼은 미색 얇은 테두리. 양옆 반원 홈 · 점선 절취선 · 카드 두께, 화면 위아래 작은 라벨(COUPON — N°020 · MEMBERS ONLY · VALID TODAY · 01 / 01)과 1px 선.
- **어울리는 장면 역할**: 증거(혜택·쿠폰), 행동(CTA 마무리)
- **채우는 기준**: 입체감 ●  여러 색 ◐(검정·미색·은빛 + 노랑 점 하나)  계속 움직임 ●  역동성 ◐
- **길이·크기**: 4초 · 1080×1920 · 30fps

## 바꿀 수 있는 값 (`index.html` 맨 위)
| 이름 | 뜻 |
|---|---|
| `LABEL` `LINE1` `BIG` `LINE2` `CODE` | 위 작은 글 · 큰 글 · 가장 큰 숫자 · 큰 글 · 아래 작은 글 (버튼 글은 HTML의 "지금 받기") |
| `SWING_DEG` / `TILT_DEG` / `SWING_SEC` | 좌우·위아래 기울기, 한 번 기우는 시간 (12° / 5° / 3.2초) |
| `SHEEN_AT` | 은색 빛 한 줄이 지나가는 시각들(초, [1.2, 3.0]) |
| `HOLO_OPACITY` | 은빛 반사 세기 0~1 (0.6) |
| `THICK_LAYERS` | 카드 두께 층 수 |
| CSS `--bg --h1 --h2 --h3 --ink` (+`--silver --accent`) | 바탕 `#0b0b0c` · 은빛 반사 어두운 쪽 `#6c6e74` · 중간 `#b9bbc2` · 빛줄 `#eceef2` · 글자 미색 `#f2efe8` (+카드 무광 차콜 `#1c1c1f` · 강조 노랑 점 `#e9ed12`) |

## 구현 경로
CSS. 무광 차콜 바탕 위에 은빛 `linear-gradient`(background-size 300%) 층을 `mix-blend-mode: screen`으로 얹고, 그 `background-position`을 카드 `rotationY`와 같은 시간·같은 이징으로 움직여 반사처럼 보이게 한다. 글자는 반사 층 위, 은색 빛 한 줄(`screen`)은 맨 위. 홈은 `mask` 두 개, 두께는 얇은 층 8장. WebGL 없음.

## 렌더 시간 실측 (맥 로컬, HyperFrames 0.9.7, 4초 120프레임)
- 하드웨어 GPU: 29~56초 (blend·mask 층 때문에 다섯 중 가장 무거움, 동시 렌더 영향 포함)
- 소프트웨어 GL(`--no-browser-gpu`): 2분 15초

## 출처 · 라이선스
아이디어 참고: HyperFrames registry `gloss-sweep` · `light-sweep-pass` · `tilt-card`(Apache-2.0). 코드 복사 없음, 직접 작성. GSAP 3.15.0(CDN). 폰트 Pretendard(SIL OFL 1.1).

## 주의점
- 은빛 반사(`HOLO_OPACITY`)를 0.8 넘게 올리면 카드 한쪽이 밝은 회색이 되어 미색 글자 대비가 떨어진다(12/4 0.9에서 확인 → 0.6).
- `BIG`이 4자 이상이면 `#t-big` font-size(310px)를 줄이기.
- 빛 줄은 워크숍 품질 기준 근거로 허용(주석 표시). 12/4부터 반짝이 별 · 줄무늬 배경은 뺐다(`SPARKS` 값도 삭제). 폰트는 `_lib` 링크 공유.

12/4 톤 다시 입힘 — TONE.md 「잉크/에스프레소」
