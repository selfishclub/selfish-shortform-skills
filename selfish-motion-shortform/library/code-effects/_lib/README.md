# _lib — 코드 효과 공유 라이브러리

코드 효과 창고(`code-effects/<id>/`)가 함께 쓰는 파일. 버전을 고정해 npm에서 받아 넣었다(2026-11-13).
각 효과 폴더에는 `_lib -> ../_lib` 바로가기(심볼릭 링크)가 있고(한 단계 더 깊은 `shader-transition/inkbleed/`는 `../../_lib`), HTML은 `_lib/...`(모듈 import는 `./_lib/...`)로 참조한다.

> 왜 `../_lib`가 아니라 바로가기인가: HyperFrames lint가 프로젝트 밖(`../`) 경로를 오류로 막는다
> (`invalid_parent_traversal_in_asset_path`, 렌더 때 프로젝트 루트로 잘려 다른 파일을 읽음).
> 바로가기는 lint·렌더 모두 통과한다(0.9.41에서 확인). zip으로 묶을 때 바로가기가 풀려 복사본이 되면 용량이 커지니
> `zip -y`(링크 보존)를 쓰거나, 풀린 뒤 깨지면 효과 폴더에서 `ln -s ../_lib _lib` 로 다시 만든다.

| 폴더 | 무엇 | 버전 | 라이선스 | 받은 곳 | 쓰는 효과 |
|---|---|---|---|---|---|
| `three/` | three.js ES 모듈(`three.module.min.js` + 그것이 불러오는 `three.core.min.js`). addons는 넣지 않음(필요한 효과 없음) | 0.181.2 (HF 문서 고정 버전과 같음) | MIT — `three/LICENSE` | npm `three@0.181.2` (`build/`) | point-wave (importmap `"three": "./_lib/three/three.module.min.js"`) |
| `paper-shaders/` | Paper Shaders ESM `dist/*.js` 전부(소스맵 줄만 지움). 셰이더 30종 문자열 + ShaderMount | 0.0.82 | Apache-2.0 — `paper-shaders/LICENSE`, `NOTICE` | npm `@paper-design/shaders@0.0.82` | mesh-gradient (셰이더 문자열만 import, 마운트는 직접 작성) |
| `shader-transitions/` | HyperFrames 공식 셰이더 전환(IIFE, 전역 `HyperShader`) → `hyper-shader.global.js` | 0.9.41 | Apache-2.0 — `shader-transitions/LICENSE` (npm README엔 MIT라 적혀 있으나 동봉 LICENSE 파일은 Apache-2.0). 안에 html2canvas 1.4.1(MIT) · tslib 포함 → `THIRD_PARTY.txt` | npm `@hyperframes/shader-transitions@0.9.41` (`dist/index.global.js`) | shader-transition (※ 아래 주의) |
| `fonts/` | Pretendard Variable (한글) | — | SIL OFL 1.1 (Pretendard) | 미리 들어 있던 파일(이 작업에서 받지 않음) | 전부 |

## 주의
- `shader-transitions/hyper-shader.global.js`를 로컬 `<script src>`로 넣으면 HF lint가 라이브러리 안의 `Date.now`·`performance.now`·
  `requestAnimationFrame`(브라우저 미리보기용 코드)를 오류 3개로 잡는다. 렌더는 되지만 lint 통과를 위해 shader-transition 효과는
  **같은 버전의 CDN** `https://cdn.jsdelivr.net/npm/@hyperframes/shader-transitions@0.9.41/dist/index.global.js` 를 쓴다.
  이 폴더의 사본은 오프라인 대비·라이선스 보관용.
- Paper의 `ShaderMount`는 ResizeObserver와 requestAnimationFrame으로 크기·재생을 잡아서 영상 렌더(프레임별 seek)에는 맞지 않는다.
  셰이더 문자열(`meshGradientFragmentShader`, `vertexShaderSource`)만 가져와 1080×1920 고정 캔버스에 `hf-seek` 시간으로 직접 그린다
  (`mesh-gradient/index.html` 참고).
- GSAP은 여기 넣지 않고 CDN `gsap@3.15.0` 고정.
- 버전을 올릴 때: 같은 폴더에 새 버전을 덮어쓰지 말고, 효과를 다시 렌더해 결과를 확인한 뒤 바꾼다(Paper는 0.0.x라 셰이더 모양이 바뀔 수 있음).
