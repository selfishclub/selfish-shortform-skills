/* 코드 효과 목록 — 시연판이 미리보기 영상을 보여 줄 때 읽는다.
   영상 파일은 sync_clips.sh가 library/code-effects/<id>/preview.mp4 → board/clips/<id>.mp4 로 복사한다.
   새 효과를 창고에 넣으면 여기에 한 줄을 더한다(library/code-effects/README.md 표와 같은 내용). */
window.CODE_FX = {
  "depth-text":        { name: "입체 적층 글자",        tech: "CSS 3D",        dur: 4, cost: "약 30초", role: "관심 · 공개",        desc: "굵은 한글 뒤로 색 글자 층이 겹겹이 쌓여 두께가 생기고 계속 흔들려요." },
  "camera-world":      { name: "3D 카메라 공간 · 카드 원", tech: "CSS 3D",     dur: 4, cost: "약 35초", role: "관심→공개 · 증거 · 비교", desc: "멀리서 카드 원으로 카메라가 날아 들어가고, 한 장이 앞으로 튀어나와요." },
  "focus-pull":        { name: "흐림에서 선명 · 초점 이동", tech: "CSS",        dur: 4, cost: "약 30초", role: "공개 · 비교",        desc: "뿌연 화면이 또렷해지고, 앞 글자에서 뒤 제품으로 초점이 넘어가요." },
  "foil-sheen":        { name: "홀로그램 포일 쿠폰",     tech: "CSS",           dur: 4, cost: "약 30~55초", role: "증거 · 행동",       desc: "기울어지는 쿠폰 카드 위로 무지갯빛 반사와 빛 띠가 훑고 지나가요." },
  "kinetic-ring":      { name: "3D 원통 키네틱 타이포",   tech: "CSS 3D",        dur: 4, cost: "약 20초", role: "관심 · 방법 · 공개",  desc: "문구가 원통 둘레를 돌고, 핵심 단어가 입체 글자로 앞으로 튀어나와요." },
  "mesh-gradient":     { name: "흐르는 메시 그라디언트",  tech: "WebGL 셰이더",   dur: 4, cost: "약 84초",  role: "배경 (전 구간)",     desc: "브랜드 색 여러 개가 물감처럼 섞이며 쉬지 않고 흘러요. 위에 문구를 얹어 써요." },
  "particle-text":     { name: "입자가 모여 글자",       tech: "canvas2D",      dur: 4, cost: "약 18초",  role: "관심 · 공개",        desc: "흩어져 있던 색 입자 수천 개가 날아와 한글 문장이 돼요." },
  "shader-transition": { name: "셰이더 장면 전환",       tech: "WebGL 셰이더",   dur: 4, cost: "29~36초",  role: "장면 사이",          desc: "다음 장면이 물결·잉크 번짐처럼 녹아들며 바뀌어요." },
  "halftone":          { name: "하프톤 전광판 숫자",     tech: "canvas2D",      dur: 4, cost: "약 52초",  role: "증거 · 배경",        desc: "색 점 격자가 물결치다 숫자를 전광판처럼 보여 줘요." },
  "point-wave":        { name: "Three.js 점 물결 바닥",  tech: "Three.js",      dur: 4, cost: "약 30초",  role: "배경 · 방법",        desc: "점 수만 개가 파도처럼 오르내리는 깊은 바닥 위로 카메라가 움직여요." }
};
// 시연판 폴더 기준 경로 채우기
Object.keys(window.CODE_FX).forEach(function (k) { var c = window.CODE_FX[k]; c.src = c.src || "clips/" + k + ".mp4"; c.poster = c.poster || "clips/" + k + ".jpg"; });
