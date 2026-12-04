/* 코드 효과 목록 — 모션판이 미리보기 영상을 보여 줄 때 읽는다.
   영상 파일은 sync_clips.sh가 library/code-effects/<id>/preview.mp4 → board/clips/<id>.mp4 로 복사한다.
   새 효과를 창고에 넣으면 여기에 한 줄을 더한다(library/code-effects/README.md 표와 같은 내용).
   no  = 모션판 카드 번호(C1~). 참가자가 「C6」처럼 부른다. 번호는 여기 한 곳에서만 정한다.
   use = 어디에 넣는 효과인가: 없으면 장면 하나 · "transition" 장면 사이 · "background" 영상 전체 배경(장면에도 넣을 수 있음)
   textOver = 영상 위에 참가자 문구를 얹어도 되는 효과(배경형). 영상 안에 이미 글자가 있는 효과는 false.
   clipFrom · clipDur = 장면 사이에 넣을 때 영상에서 잘라 쓸 구간(초).
   bgCss = 배경으로 깔거나 위에 문구를 얹을 때 미리보기 영상 속 예시 글자를 가리는 방법(흐리게 · 확대해서 밀어내기). */
window.CODE_FX = {
  "depth-text":        { no: "C1", name: "입체 적층 글자",        tech: "CSS 3D",        dur: 4, cost: "약 30초", role: "관심 · 공개",        desc: "검정 바탕에 미색 글자가 짙은 회색 두께로 쌓여 천천히 기울어요. 모서리에 작은 라벨." },
  "camera-world":      { no: "C2", name: "3D 카메라 공간 · 카드 원", tech: "CSS 3D",     dur: 4, cost: "약 35초", role: "관심→공개 · 증거 · 비교", desc: "미색 바닥 위 무채색 카드 원으로 카메라가 들어가고, 한 장이 앞으로 나와 서요." },
  "focus-pull":        { no: "C3", name: "흐림에서 선명 · 초점 이동", tech: "CSS",        dur: 4, cost: "약 30초", role: "공개 · 비교",        desc: "에스프레소 바탕, 카라멜 빛 속에서 앞 글자에서 뒤 제품으로 초점이 넘어가요." },
  "foil-sheen":        { no: "C4", name: "홀로그램 포일 쿠폰",     tech: "CSS",           dur: 4, cost: "약 30~55초", role: "증거 · 행동",       desc: "무광 차콜 카드가 기울며 은색 빛 한 줄이 스치고 지나가요." },
  "kinetic-ring":      { no: "C5", name: "3D 원통 키네틱 타이포",   tech: "CSS 3D",        dur: 4, cost: "약 18초", role: "관심 · 방법 · 공개",  desc: "거의 검정 바탕, 미색 문구가 원통 둘레를 돌고 핵심 단어가 앞에 서요." },
  "mesh-gradient":     { no: "C6", use: "background", textOver: true, bgCss: { filter: "blur(40px)", transform: "scale(1.15)" }, name: "흐르는 메시 그라디언트",  tech: "WebGL 셰이더",   dur: 4, cost: "약 84초",  role: "배경 (전 구간)",     desc: "한 색의 빛이 밝기만 바뀌며 천천히 접히고 흘러요. 위에 문구를 얹어 써요." },
  "particle-text":     { no: "C7", name: "입자가 모여 글자",       tech: "canvas2D",      dur: 4, cost: "약 18초",  role: "관심 · 공개",        desc: "흩어져 있던 미색 입자 수천 개가 모여 한글 문장이 돼요." },
  "shader-transition": { no: "C8", use: "transition", clipFrom: 1.3, clipDur: 1.3, name: "셰이더 장면 전환",       tech: "WebGL 셰이더",   dur: 4, cost: "29~36초",  role: "장면 사이",          desc: "검정 장면이 물결·잉크 번짐처럼 녹으며 미색 장면으로 바뀌어요." },
  "halftone":          { no: "C9", name: "하프톤 전광판 숫자",     tech: "canvas2D",      dur: 4, cost: "약 52초",  role: "증거 · 배경",        desc: "미색 점 격자가 물결치다 숫자를 전광판처럼 보여 줘요." },
  "point-wave":        { no: "C10", use: "background", textOver: true, bgCss: { transform: "scale(1.75)", transformOrigin: "50% 100%" }, name: "Three.js 점 물결 바닥",  tech: "Three.js",      dur: 4, cost: "약 30초",  role: "배경 · 방법",        desc: "한 색 점 수만 개가 파도처럼 오르내리는 깊은 바닥 위로 카메라가 움직여요." },
  // 12/4 타이포 중심 추가 (TONE.md)
  "weight-breath":     { no: "C11", name: "굵기 숨쉬기",          tech: "CSS",    dur: 4, cost: "약 14초", role: "관심 · 공개",        desc: "검정 바탕 큰 미색 글자에 굵기 물결이 지나가고, 핵심 단어만 굵게 남아요." },
  "split-flap":        { no: "C12", name: "전광판 넘김",          tech: "CSS 3D", dur: 4, cost: "약 17초", role: "관심 · 공개 · 행동", desc: "먹색 칸이 반으로 접히며 글자가 넘어가 문구가 맞춰지고, 주홍 점이 켜져요." },
  "editorial-mask":    { no: "C13", name: "에디토리얼 줄 리빌",    tech: "CSS",    dur: 4, cost: "약 17초", role: "공개 · 증거",        desc: "매거진 표지처럼 큰 제목이 줄마다 올라오고, 선 · 쪽 번호 · 캡션이 차례로 들어와요." },
  "type-tunnel":       { no: "C14", name: "글자 터널",            tech: "CSS 3D", dur: 4, cost: "약 25초", role: "관심 · 공개",        desc: "같은 문구를 두른 사각 틀이 겹겹이 안으로 빨려 들고, 가운데 문구가 또렷이 서요." },
  "stretch-type":      { no: "C15", name: "늘어나는 글자",        tech: "CSS",    dur: 4, cost: "약 22초", role: "관심 · 공개",        desc: "짙은 남색 바탕, 큰 글자 줄이 하나씩 세로로 길게 늘어났다 제자리에 서요." },
  "outline-echo":      { no: "C16", name: "외곽선 잔상",          tech: "CSS",    dur: 4, cost: "약 18초", role: "관심 · 공개",        desc: "꽉 찬 글자 뒤로 외곽선 잔상이 계단처럼 따라오다 겹쳐 사라져요." },
  "circle-badge":      { no: "C17", name: "원형 글자 회전",       tech: "CSS",    dur: 4, cost: "약 23초", role: "공개 · 증거",        desc: "제품 사진 둘레로 문구가 천천히 돌고 아래로 큰 숫자가 올라와요." },
  "giant-crop":        { no: "C18", name: "거대 글자 크롭 흐름",   tech: "CSS",    dur: 4, cost: "약 44초", role: "관심 · 공개",        desc: "화면보다 큰 글자가 잘린 채 흐르다 멈추며 단어 하나가 화면에 꼭 맞게 들어와요." },
  // 12/4 「우와」 색 · 빛 (TONE.md 「우와」 층)
  "glass-fold":        { no: "C19", name: "한 색 유리 접힘",       tech: "canvas2D", dur: 4, cost: "약 40초", role: "관심 · 공개",        desc: "남색 어둠 속에서 파랑 유리판들이 비단처럼 접히며 겹치고, 가장자리에 빛이 스쳐요." },
  "pastel-blur":       { no: "C20", name: "파스텔 빛 번짐",        tech: "canvas2D", dur: 4, cost: "약 36초", role: "관심 · 공개 · 행동", desc: "미색 바탕에 살구 · 라일락 · 민트 빛이 아주 옅게 번져 떠다니고, 먹색 큰 제목이 떠올라요." },
  "ember-lines":       { no: "C21", name: "불꽃 세로 줄",          tech: "canvas2D", dur: 4, cost: "약 55초", role: "관심 · 공개",        desc: "검정 바탕 아래에서 가는 줄 수백 개가 불꽃처럼 솟아 주황에서 살구빛으로 달아올라요." },
  "glyph-bloom":       { no: "C22", name: "글자로 된 빛나는 형체",  tech: "canvas2D", dur: 4, cost: "약 22초", role: "관심 · 공개",        desc: "글자 수천 개가 모여 김 나는 빵이 되고, 안쪽이 빨강-주황으로 은은히 빛나며 깜빡여요." },
  "horizon-glow":      { no: "C23", name: "지평선 빛",            tech: "canvas2D", dur: 4, cost: "약 28초", role: "관심 · 공개",        desc: "검정 화면 아래로 행성 가장자리가 떠오르며 빨강에서 미색으로 빛이 번지고, 그 빛을 받아 제목이 드러나요." },
  "red-noir":          { no: "C24", name: "레드 누아르",          tech: "canvas2D", dur: 4, cost: "약 42초", role: "관심 · 공개",        desc: "옅은 격자 위로 빨강 빛줄기가 대각선으로 스치며 은빛 제목이 드러나고, 핵심 단어 하나에 손글씨 밑줄이 그어져요." },
  "light-beam":        { no: "C25", name: "청록 빛줄기",          tech: "canvas2D", dur: 4, cost: "렌더 전", role: "관심 · 공개",        desc: "어둠 속에 비스듬한 청록 빛줄기가 하나씩 켜져 천천히 흔들리고, 수면처럼 밝은 바닥 위로 제목이 떠올라요." },
  "chrome-type":       { no: "C26", name: "크롬 금속 글자",        tech: "CSS",      dur: 4, cost: "렌더 전", role: "관심 · 공개",        desc: "녹은 금속처럼 일렁이던 큰 글자가 은빛 크롬으로 굳으며 일어서고, 반사 띠가 천천히 흘러가요." }
};
// 모션판 폴더 기준 경로 채우기
Object.keys(window.CODE_FX).forEach(function (k) { var c = window.CODE_FX[k]; c.src = c.src || "clips/" + k + ".mp4"; c.poster = c.poster || "clips/" + k + ".jpg"; });
