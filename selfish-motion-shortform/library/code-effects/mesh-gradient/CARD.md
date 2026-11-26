# 흐르는 메시 그라디언트 · Flowing mesh gradient (카드 08/09)

- **보이는 것**: 브랜드 색 5개가 물감처럼 섞이며 쉬지 않고 흐르는 배경(필름 입자 포함) 위에 한글 제목 한 줄이 한 자씩 서며 들어온다.
- **장면 역할**: 배경(전 구간), 관심(첫 장면 제목 카드), 행동(마지막 CTA 배경)
- **채우는 기준**: 여러 색 · 계속 움직임 (+ 제목 그림자로 약간의 입체감)
- **바꿀 수 있는 값** (`index.html` 맨 위 `window.FX`): `colors`(4~5개, 최대 10), `title`/`kicker`/`sub`, `speed`(흐름 속도), `distortion`(휘어짐), `swirl`(소용돌이), `grain`(입자), `zoom`(무늬 크기)
- **구현 경로**: Paper Shaders `meshGradientFragmentShader` + `vertexShaderSource` 문자열만 `_lib/paper-shaders`에서 import → 직접 쓴 작은 WebGL2 마운트(1080×1920 고정, `preserveDrawingBuffer`)로 `hf-seek` 시간 t마다 `u_time = 2 + t·speed`를 넣고 그린다. 제목은 GSAP 타임라인. Paper의 `ShaderMount`는 ResizeObserver·rAF 의존이라 쓰지 않았다.
- **렌더 시간 실측** (4초 · 120프레임, Apple M2, HF 0.9.41, `--quality looks`)
  - GPU(하드웨어): HF 표시 84.4초 (캡처 29.2초 · 인코딩 44.0초), 명령 전체 132초
  - 소프트웨어(`--no-browser-gpu`, SwiftShader): HF 표시 1분 45.8초 (캡처 1분 22.9초 · 인코딩 18.5초). 화면 정상(검은 화면 없음). 6fps 표본(24프레임)은 19.6초
  - 인코딩이 긴 이유: 필름 입자(grain)가 프레임마다 달라 H.264가 무겁다. `grain`을 0.1 이하로 낮추면 빨라지고 파일도 작아진다(13.4MB → 더 작게).
- **확인한 것**: lint 0/0, 실제 MP4 1080×1920·30fps·120프레임·4.000초, 0.5초 간격 시트(`sheet.jpg`)에서 한글 정상·잘림 없음·검은 화면 없음·배경이 매 장 다르게 흐름, 같은 시각 스냅샷 2번 비교(결정성) (2.3초) → MD5 동일.
- **출처 · 라이선스**: Paper Shaders 0.0.82 (Apache-2.0, https://github.com/paper-design/shaders — `_lib/paper-shaders/LICENSE`·`NOTICE`). 마운트·타이밍 코드는 직접 작성. Pretendard(OFL).
- **주의점**
  - HF spec 기본 금지 항목(mesh gradient)이다. 장면표·스펙에 "근거: 워크숍 품질 기준(여러 색·계속 움직임)"을 적어야 HF 스킬이 빼지 않는다(파일 주석에 적어 둠).
  - 흰 제목은 밝은 노랑·분홍 위에서 대비가 약할 수 있다. 색을 바꾸면 제목 자리 색을 확인하고, 필요하면 `colors` 마지막에 어두운 색을 둔다.
  - 9:16 전체 화면 셰이더라 소프트웨어 렌더(도커·리눅스)에서는 느리다. 이때는 CSS radial-gradient 판(HF `mesh-gradient-bg`)으로 대체.
  - 효과 폴더의 `_lib`는 `../_lib` 바로가기다. 다른 곳으로 복사하면 `_lib` 폴더를 함께 복사한다.
