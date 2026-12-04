# 셰이더 장면 전환 · Shader transitions (카드 10)

- **보이는 것**: 장면 A 「잉크」(검정 바탕 · 미색 "어제까지는 / 평범한 피드" · 노랑 점 하나)가 노이즈로 휘며 녹아 장면 B 「종이」(미색 바탕 · 검정 "오늘부터는 / 셀피쉬하게" · 주홍 점 하나)로 바뀐다. 변형 B는 종이색이 잉크 방울처럼 번지며 검정 장면을 덮는다. 두 장면 모두 모서리 작은 라벨 · 1px 선, 글자는 줄 안에서 올라와 선다(튕김 없음).
- **장면 역할**: 장면 사이(관심→문제, 문제→공개, before→after)
- **채우는 기준**: 역동성 · 여러 색
- **프로젝트 두 개** (HF는 한 프로젝트에 루트 컴포지션 1개만 허용 → 변형 B는 하위 폴더)
  - `index.html` — 변형 A: HF 내장 셰이더 전환 `domain-warp` (`HyperShader.init`). 결과 `renders/full.mp4`, `preview.mp4`, `poster.jpg`, `sheet.jpg`
  - `inkbleed/index.html` — 변형 B: gl-transitions **InkBleed**(MIT) 이식. 독립 프로젝트(`inkbleed/_lib -> ../../_lib`). 결과 `inkbleed/renders/full.mp4`, `inkbleed/preview.mp4`, `inkbleed/poster.jpg`, `inkbleed/sheet.jpg`
- **바꿀 수 있는 값**
  - A(`FX`): 장면별 문구 `a`/`b`, `shader`(내장 14종 이름), `at`(시작), `dur`(길이), `accent`(가장자리 빛 색, 기본 `#efebe3` 종이색). 장면 색은 CSS `#s1`(바탕 `#0b0b0c` · 글자 `#f2efe8` · 점 `#e9ed12`)/`#s2`(바탕 `#efebe3` · 글자 `#141414` · 점 `#ff4a1c`)에 직접(캡처 규칙상 var() 금지).
  - B(`FX`): 장면별 문구·색 `a`/`b`(기본 a: bg `#0b0b0c` · 글자 `#f2efe8` · accent `#e9ed12`, b: bg `#efebe3` · 글자 `#141414` · accent `#ff4a1c`, `labels` 모서리 라벨), `at`, `dur`, `drops`(방울 수, 기본 3), `tendrils`(0.6), `rim`(0.35), `inkSeed`
- **구현 경로**
  - A: `@hyperframes/shader-transitions@0.9.41` IIFE(CDN 고정 버전)의 `HyperShader.init({scenes, transitions})`가 타임라인을 만들고 장면 보이기를 관리. 렌더 때는 HF 프로듀서가 장면을 층별로 캡처해 셰이더로 섞는다. 장면 안 글자 움직임은 돌려받은 tl에 GSAP로 더함(나가는 장면 퇴장 애니메이션 없음).
  - B: 두 장면을 canvas2D로 매 프레임 그려(글자 들어오는 움직임 포함) WebGL 텍스처로 올리고, InkBleed GLSL 원문 + 직접 쓴 harness(`getFromColor/getToColor/main`)에 `progress = easeInOut((t-at)/dur)`. html2canvas가 필요 없어 **gl-transitions 220종 어느 것이든 같은 방식으로** 바꿔 끼울 수 있다.
- **렌더 시간 실측** (4초 · 120프레임, Apple M2, HF 0.9.41, `--quality looks`)
  - A GPU: HF 표시 29.3초 (캡처 21.9초, 인코딩은 캡처와 동시), 명령 전체 49.9초 · 소프트웨어: HF 표시 41.6초 (캡처 38.2초), 셰이더 정상 적용
  - B GPU: HF 표시 21.2초 (캡처 12.2초 · 인코딩 6.3초), 명령 전체 24.5초 (하위 폴더로 옮긴 뒤 최종 렌더. 옮기기 전 첫 렌더는 35.7초) · 소프트웨어: HF 표시 1분 14.7초 (캡처 1분 2.5초 · 인코딩 5.8초), 잉크 정상
- **확인한 것**: 두 프로젝트 모두 lint 0/0(처음엔 한 폴더에 두 파일을 둬서 `multiple_root_compositions` 오류 → 분리), MP4 1080×1920·30fps·4.000초, 전환 구간(A 1.5~2.4초, B 1.3~2.8초)을 3·5프레임 간격으로 뽑아 확인 — 셰이더가 실제로 적용됨(검은 화면·투명 없음), 한글 정상, 전환 전후 깜빡임 없음.
- **출처 · 라이선스**
  - A: `@hyperframes/shader-transitions` 0.9.41 (Apache-2.0 LICENSE 동봉, html2canvas 1.4.1 MIT 포함) — CDN 사용, 사본은 `_lib/shader-transitions/`
  - B: gl-transitions `InkBleed.glsl` (Author: gre, License: MIT — 파일 헤더 그대로 유지, 저장소 MIT "Copyright (c) 2017-present gl-transitions contributors"). harness·장면 그리기는 직접 작성.
  - Pretendard(OFL)
- **주의점**
  - A를 로컬 `_lib/shader-transitions/hyper-shader.global.js`로 바꾸면 lint 오류 3개(라이브러리 안 Date.now·rAF). 렌더는 되지만 lint 통과를 위해 CDN을 쓴다 → **인터넷 필요**.
  - A의 캡처 규칙: 장면 div마다 background-color, 캡처되는 요소에 `var()`·`transparent` 금지, 그라디언트 불투명도 0.15 이상. HF 안내대로 한 영상에 셰이더 전환은 2개 이하.
  - B는 장면을 canvas2D로 다시 그리므로 사진·영상 장면을 쓰려면 `drawScene`에서 `drawImage`로 바꿔 넣는다(이미지는 buildReady에서 미리 로드).
  - 셰이더 전환은 장면 사이에만 비용이 든다. 소프트웨어 렌더에서는 전환 구간 프레임이 느리다.

12/4 톤 다시 입힘 — TONE.md 「밤/잉크/종이」
