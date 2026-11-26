# 흐림에서 선명, 초점 이동 · Blur→sharp rack focus (`focus-pull`)

- **보이는 것**: 뿌연 화면이 렌즈 초점이 맞듯 앞 글자("갓 튀긴 도넛")부터 또렷해지고, 2초쯤 초점이 뒤의 돌고 있는 도넛으로 넘어가며 글자는 흐려진다. 뒤로 보케 빛망울이 떠오른다.
- **어울리는 장면 역할**: 공개(제품 첫 등장), 비교(말 → 물건)
- **채우는 기준**: 입체감 ●(앞뒤 깊이)  여러 색 ●  계속 움직임 ●  역동성 ◐
- **길이·크기**: 4초 · 1080×1920 · 30fps

## 바꿀 수 있는 값 (`index.html` 맨 위)
| 이름 | 뜻 |
|---|---|
| `FRONT_LINES` | 앞 글자, 한 줄씩 |
| `CAPTION` | 초점이 넘어간 뒤 나오는 작은 글 |
| `BLUR_START` | 처음 전체 흐림 px (30) |
| `BLUR_BACK` / `BLUR_FRONT` | 글자에 초점일 때 물체 흐림 / 물체에 초점일 때 글자 흐림 |
| `RESOLVE_SEC` | 처음 흐림→선명 시간 |
| `RACK_AT` / `RACK_SEC` | 초점 이동 시작 시각 / 걸리는 시간 |
| `SPIN_DEG` | 도넛이 4초 동안 도는 각도 |
| `BOKEH` | 빛망울 수 |
| CSS `--warm --sun --pink --mint --cream` (+`--dough --ink`) | 바탕 위·아래 · 아이싱 · 보케 · 글자 (+반죽·작은 글) |

## 구현 경로
CSS `filter: blur()` + scale + opacity를 GSAP 타임라인으로. 전체 화면이 아니라 층(글자 / 물체 / 보케)마다 흐림을 걸어 가볍게. 도넛은 CSS radial-gradient로 그린 것(눕힌 원판 `rotationX` + `transformPerspective`) — `#donut` 안을 제품 사진 `<img>`로 바꿔 써도 된다. WebGL 없음, 시드 고정 난수.

## 렌더 시간 실측 (맥 로컬, HyperFrames 0.9.7, 4초 120프레임)
- 하드웨어 GPU: 28~34초
- 소프트웨어 GL(`--no-browser-gpu`): 1분 47초 (blur 층 때문)

## 출처 · 라이선스
아이디어 참고: HyperFrames registry `focus-blur-resolve` · `focus-rack`(Apache-2.0). 코드 복사 없음, 직접 작성. GSAP 3.15.0(CDN). 폰트 Pretendard(SIL OFL 1.1).

## 주의점
- blur 반경이 클수록, 흐린 층이 넓을수록 느려짐(특히 소프트웨어 렌더). 1080×1920 전체에 30px 넘는 blur는 피하기.
- 실사 영상(footage)에 흐림을 걸 땐 HF 규칙대로 `media-treatment`를 쓰고 CSS filter는 그래픽 층에만.
- 보케 빛망울은 워크숍 품질 기준 근거로 허용(주석 표시). 폰트는 `_lib` 링크 공유.
