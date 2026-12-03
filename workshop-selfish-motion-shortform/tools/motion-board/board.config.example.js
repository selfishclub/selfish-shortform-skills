// 시연판 설정 예시 — work/<slug>/board/board.config.js 로 복사해 참가자 것으로 바꾼다.
// 문구는 BRIEF·SCENES의 실제 문구, 색은 TONE.md, 사진은 참가자 보유 사진(없으면 null → 「사진 자리」 원).
window.BOARD = {
  title: "우리동네 베이커리 · 모션 조합 시연판",
  palette: { bg: "#3b2a20", fg: "#fff6e8", accent: "#e8743b", alt: "#ffd23f", light: "#fff6e8" },
  font: { family: "Pretendard", src: "../assets/fonts/PretendardVariable.ttf" },  // 없으면 시스템 글꼴
  image: null,          // 예: "../assets/photo-main.jpg"
  skew: false,          // true면 글자를 살짝 기울임
  sample: {             // 「효과 하나씩」 카드에 쓸 문구
    hook: "아침 7시, 갓 구운", word: "바삭",
    swap: ["바삭", "촉촉", "고소"], swapBefore: "오늘의 크루아상",
    price: { from: "4,800", to: "3,900", unit: "원" },   // 확인된 숫자일 때만
    cta: "오늘 들러 보세요"
  },
  // 조합안 3개. steps = 장면을 순서대로. 장면 { fx, text, bg, label, cam:[...], hold }, 전환 { fx, color }
  combos: [
    { id: "A", name: "갓 구운 빵이 떨어진다", strength: { text: "보통", camera: "보통" },
      why: "사진이 주인공. 떨어져 눌리는 빵으로 '갓 구운'을 몸으로 보여 줘요.",
      from: ["R1 브랜드 SNS 0:03 사진 크게", "레시피 67 눌리고 늘어나는 탄성", "SELFISH 아이리스"],
      steps: [
        { fx: "mask", text: "아침 7시, 갓 구운", label: "관심", hold: 0.5 },
        { fx: "iris" },
        { fx: "drop", text: "크루아상", label: "공개", cam: ["punch"], hold: 0.6 },
        { fx: "wipe" },
        { fx: "swap", label: "증거", hold: 0.3 },
        { fx: "tracking", text: "오늘 들러 보세요", label: "행동", hold: 0.6 }
      ] },
    { id: "B", name: "3D 공간으로 날아 들어가기", strength: { text: "강하게", camera: "강하게" },
      why: "입체감·여러 색·계속 움직임을 코드 효과로 채운 안. 첫 장면부터 깊이가 보여요.",
      from: ["코드 효과 depth-text 입체 적층 글자", "코드 효과 camera-world 3D 카메라 공간", "SELFISH 와이프 전환"],
      steps: [
        { fx: "code", code: "depth-text", label: "관심", dur: 2.2 },
        { fx: "wipe" },
        { fx: "code", code: "camera-world", label: "공개", dur: 3.2 },
        { fx: "code", code: "mesh-gradient", text: "오늘 들러 보세요", label: "행동", dur: 2.4 }
      ] }
  ],
  // 코드 효과(미리 렌더한 영상) 줄: "all" | "none" | ["depth-text", ...]. 장면에 넣을 때는 { fx: "code", code: "<id>", text?: "위에 얹을 문구" }
  codeEffects: "all",
  // 톤 비교만 할 때: combos 안에 같은 steps를 넣고 palette만 다르게 3개 → combosTitle: "톤 비교", effects: "none"
  effects: "all"        // "all" | "none" | ["slam","split","cascade","cam-punch", ...]
};
