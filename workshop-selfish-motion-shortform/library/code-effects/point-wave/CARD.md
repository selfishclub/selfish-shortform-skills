# 점 물결 지형 · Point-wave field (카드 17) — Three.js 대표 예시

- **보이는 것**: 바닥에 깔린 점 3만 2천 개가 파도처럼 오르내리며 지평선까지 이어지고, 카메라가 그 위를 천천히 앞으로 날아간다. 하늘 쪽에 한글 제목.
- **장면 역할**: 배경(테크·서비스 소개), 방법(흐름·데이터 설명), 관심(첫 장면)
- **채우는 기준**: 입체감(원근·안개·카메라 이동) · 계속 움직임 · 여러 색(높이에 따라 4색)
- **바꿀 수 있는 값** (`index.html` 맨 위 `window.FX`): `title`/`kicker`/`sub`, `colors`(골→마루 4색), `fogColor`(하늘 지평선 색과 맞춤), `cols`·`rows`(점 개수), `waveHeight`, `waveSpeed`, `dotSize`, `camTravel`(카메라 전진 거리), `seed`
- **구현 경로**: three.js 0.181.2(`_lib/three`, importmap) `Points` + `ShaderMaterial`. 정점 셰이더에서 높이 = sin 파도 3겹(uTime), 점 크기는 거리에 반비례(최대 30px), 색은 높이로 4색 보간, 멀수록 안개색. `hf-seek` t로 `uTime`과 카메라 위치·시선을 정해 `renderer.render` 한 번. 셰이더 컴파일은 `renderer.compileAsync`를 `buildReady`에 등록. `setPixelRatio(1)`, `setSize(1080,1920)`, `preserveDrawingBuffer`. 제목은 GSAP.
- **렌더 시간 실측** (4초 · 120프레임, Apple M2, HF 0.9.41, `--quality looks`)
  - GPU(하드웨어): HF 표시 30.1초 (캡처 16.9초 · 인코딩 11.2초), 명령 전체 32.2초. 두 번째 렌더 29.9초
  - 소프트웨어(`--no-browser-gpu`): HF 표시 1분 54.4초 (캡처 1분 44.7초 — 프레임당 약 0.9초 · 인코딩 2.4초). 화면 정상. HF가 고비용으로 판단해 워커를 1개로 줄임
- **확인한 것**: lint 0/0, MP4 1080×1920·30fps·120프레임·4.000초, WebGL 검은/투명 화면 없음(알파 캔버스 + CSS 하늘 정상 합성), 시트에서 파도가 매 장 다르게 움직이고 카메라 전진 확인, **결정성: 전체를 두 번 렌더해 120프레임 모두 MD5 동일·PSNR inf**.
- **출처 · 라이선스**: three.js (MIT, `_lib/three/LICENSE`). 아이디어: three.js 공식 예제 `webgl_points_waves`(MIT). 셰이더·카메라 코드는 직접 작성. Pretendard(OFL).
- **주의점**
  - 첫 판은 카메라가 높아 바닥이 평평해 보였다 → 카메라 시작 높이를 9.5→7.2로 낮추고 파도 높이를 1.35로 올려 다시 렌더.
  - 점 수를 늘리면(`cols×rows` > 5만) 소프트웨어 렌더가 느려진다.
  - `fogColor`가 CSS 하늘의 지평선 색(`#2a1747`)과 다르면 지평선에 띠가 생긴다. 둘을 같이 바꾼다.
  - 점(입자)은 바닥 지형이고 카메라와 함께 움직이므로 HF "장식용 입자" 금지에 해당하지 않는다(근거 주석 있음).
