# vendor/ — 가져온 셰이더 · Three.js 가이드 (MIT)

코드 효과(`library/code-effects/`)를 **새로 짜거나 크게 고칠 때** 읽는 외부 가이드다. 원래 각자 독립 스킬이었고, 우리 스킬 안에서 자동으로 켜지지 않게 `SKILL.md` 이름만 `GUIDE.md`로 바꿨다. 내용은 고치지 않았다. 라이선스 파일은 이 폴더의 `LICENSE-*`에 있다(지우지 않는다).

| 폴더 | 무엇 | 원본 · 라이선스 |
|---|---|---|
| `shader-glsl/` | GLSL 요리책: IQ 팔레트, simplex 노이즈, fbm, 도메인 워핑, SDF, 전환 셰이더 | github.com/iart-ai/webgl-animation-skills · MIT (iart.ai) |
| `particle-system/` | 입자: 컨페티 · 눈 · 연기 · curl-noise 흐름장 · GPU Points | 같은 저장소 · MIT |
| `threejs-animation/` | Three.js 장면을 시간 t 하나로 결정적으로 렌더하는 법 | 같은 저장소 · MIT |
| `motion-background/` | 메시 그라디언트 · GLSL 그라디언트+노이즈 · 캔버스 별자리 · 끊김 없는 반복 | github.com/iart-ai/motion-design-skills · MIT (iart.ai) |
| `gl-transitions/` | 전환 셰이더 220개를 고르고 progress(0→1)로 잇는 법 | github.com/gl-transitions/gl-transitions · MIT (셰이더 파일마다 헤더 라이선스 유지) |
| `threejs-shaders/`, `threejs-postprocessing/` | Three.js 셰이더 재질 · 후처리 API 정리 (r186 기준) | github.com/CloudAI-X/threejs-skills · MIT (CloudAI-X) |

## HyperFrames에 붙일 때 꼭 바꿀 것
이 가이드들의 예제는 `setAnimationLoop`, `Clock`, `requestAnimationFrame`, `Date.now`, `iTime`으로 돌아간다. HyperFrames에서는 **`hf-seek` 이벤트의 시간 t로만 그린다**(`hyperframes-animation/adapters/three.md`). 무작위는 시드 고정(mulberry32). 앞 프레임에 기대는 방식(핑퐁 유체, 셀룰러 오토마타, afterimage)은 원하는 시점으로 바로 이동할 수 없어 쓰지 않는다. 가이드에 나오는 `scripts/seek-shot.sh`, `contact-sheet.sh`는 가져오지 않았다. 우리 `tools/contact_sheet.sh`를 쓴다.

## 일부러 안 가져온 것
- MiniMax `shader-dev`(MIT, 기법 37개): 내용은 가장 넓지만 Shadertoy 기법을 옮긴 코드가 많은데 출처 표기가 없어 유료 워크숍 zip에는 넣지 않았다. 강사 컴퓨터에서 참고하려면 `npx skills add https://github.com/minimax-ai/skills --skill shader-dev`.
- Shadertoy(CC BY-NC-SA), Lygia(Prosperity), The Book of Shaders(All rights reserved), React Bits(Commons Clause): 코드 복사 금지. 원리만 참고.
