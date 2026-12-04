/* 코드 효과 목록 — 모션판이 미리보기 영상을 보여 줄 때 읽는다.
   영상 파일은 sync_clips.sh가 library/code-effects/<id>/preview.mp4 → board/clips/<id>.mp4 로 복사한다.
   새 효과를 창고에 넣으면 여기에 한 줄을 더한다(library/code-effects/README.md 표와 같은 내용).
   no  = 모션판 카드 번호(C1~). 참가자가 「C6」처럼 부른다. 번호는 여기 한 곳에서만 정한다.
   use = 어디에 넣는 효과인가: 없으면 장면 하나 · "transition" 장면 사이 · "background" 영상 전체 배경(장면에도 넣을 수 있음)
   textOver = 영상 위에 참가자 문구를 얹어도 되는 효과(배경형). 영상 안에 이미 글자가 있는 효과는 false.
   clipFrom · clipDur = 장면 사이에 넣을 때 영상에서 잘라 쓸 구간(초).
   bgCss = 배경으로 깔거나 위에 문구를 얹을 때 미리보기 영상 속 예시 글자를 가리는 방법(흐리게 · 확대해서 밀어내기). */
window.CODE_FX = {
  "depth-text":        { no: "C1", name: "입체 적층 글자",        tech: "CSS 3D",        dur: 4, cost: "약 30초", role: "관심 · 공개",        desc: "굵은 한글 뒤로 색 글자 층이 겹겹이 쌓여 두께가 생기고 계속 흔들려요." },
  "camera-world":      { no: "C2", name: "3D 카메라 공간 · 카드 원", tech: "CSS 3D",     dur: 4, cost: "약 35초", role: "관심→공개 · 증거 · 비교", desc: "멀리서 카드 원으로 카메라가 날아 들어가고, 한 장이 앞으로 튀어나와요." },
  "focus-pull":        { no: "C3", name: "흐림에서 선명 · 초점 이동", tech: "CSS",        dur: 4, cost: "약 30초", role: "공개 · 비교",        desc: "뿌연 화면이 또렷해지고, 앞 글자에서 뒤 제품으로 초점이 넘어가요." },
  "foil-sheen":        { no: "C4", name: "홀로그램 포일 쿠폰",     tech: "CSS",           dur: 4, cost: "약 30~55초", role: "증거 · 행동",       desc: "기울어지는 쿠폰 카드 위로 무지갯빛 반사와 빛 띠가 훑고 지나가요." },
  "kinetic-ring":      { no: "C5", name: "3D 원통 키네틱 타이포",   tech: "CSS 3D",        dur: 4, cost: "약 20초", role: "관심 · 방법 · 공개",  desc: "문구가 원통 둘레를 돌고, 핵심 단어가 입체 글자로 앞으로 튀어나와요." },
  "mesh-gradient":     { no: "C6", use: "background", textOver: true, bgCss: { filter: "blur(40px)", transform: "scale(1.15)" }, name: "흐르는 메시 그라디언트",  tech: "WebGL 셰이더",   dur: 4, cost: "약 84초",  role: "배경 (전 구간)",     desc: "브랜드 색 여러 개가 물감처럼 섞이며 쉬지 않고 흘러요. 위에 문구를 얹어 써요." },
  "particle-text":     { no: "C7", name: "입자가 모여 글자",       tech: "canvas2D",      dur: 4, cost: "약 18초",  role: "관심 · 공개",        desc: "흩어져 있던 색 입자 수천 개가 날아와 한글 문장이 돼요." },
  "shader-transition": { no: "C8", use: "transition", clipFrom: 1.3, clipDur: 1.3, name: "셰이더 장면 전환",       tech: "WebGL 셰이더",   dur: 4, cost: "29~36초",  role: "장면 사이",          desc: "다음 장면이 물결·잉크 번짐처럼 녹아들며 바뀌어요." },
  "halftone":          { no: "C9", name: "하프톤 전광판 숫자",     tech: "canvas2D",      dur: 4, cost: "약 52초",  role: "증거 · 배경",        desc: "색 점 격자가 물결치다 숫자를 전광판처럼 보여 줘요." },
  "point-wave":        { no: "C10", use: "background", textOver: true, bgCss: { transform: "scale(1.75)", transformOrigin: "50% 100%" }, name: "Three.js 점 물결 바닥",  tech: "Three.js",      dur: 4, cost: "약 30초",  role: "배경 · 방법",        desc: "점 수만 개가 파도처럼 오르내리는 깊은 바닥 위로 카메라가 움직여요." }
};
// 모션판 폴더 기준 경로 채우기
Object.keys(window.CODE_FX).forEach(function (k) { var c = window.CODE_FX[k]; c.src = c.src || "clips/" + k + ".mp4"; c.poster = c.poster || "clips/" + k + ".jpg"; });
