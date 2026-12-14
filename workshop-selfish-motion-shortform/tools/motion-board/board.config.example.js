// 모션 모음판 설정 예시 — motion/<slug>/board/board.config.js 로 복사해 참가자 것으로 바꾼다.
// 문구는 PLAN_READ · SCENES의 실제 문구, 색 · 글꼴은 STYLE.md에서 「고른 안」 그대로, 사진은 참가자 보유 사진(없으면 null → 「사진 자리」 원).
// 장면마다 bg · color는 STYLE.md 「장면마다 바뀌는 것」 줄을 그대로 옮긴다 — 안 적으면 모든 장면이 같은 색으로 나온다.
// 경로는 모두 board 폴더 기준이다(예: "../assets/..." = motion/<slug>/assets/...).
window.BOARD = {
  title: "우리동네 베이커리 · 모션 조합 모션 모음판",   // 고른 것은 이 제목으로 브라우저에 저장된다(제목을 바꾸면 새로 시작)
  style: "② 브랜드 색 — 진하게",   // 3단계에서 고른 안 이름. 고정판 맨 위에 색 칸과 함께 보인다
  palette: { bg: "#3a2a20", fg: "#fff4e3", accent: "#f2c14e", alt: "#7d4f31", light: "#fffaf4" },   // STYLE.md 고른 안의 palette
  font: { family: "Do Hyeon", src: "../assets/fonts/DoHyeon-Regular.ttf" },  // STYLE.md 고른 안의 제목 글꼴. 없으면 시스템 글꼴
  image: null,          // 예: "../assets/photo-main.jpg"
  skew: false,          // true면 글자를 살짝 기울임
  sample: {             // 「효과 하나씩」 카드에 쓸 문구
    hook: "아침 7시, 갓 구운", word: "바삭",
    swap: ["바삭", "촉촉", "고소"], swapBefore: "오늘의 크루아상",
    price: { from: "4,800", to: "3,900", unit: "원" },   // 확인된 숫자일 때만
    cta: "출근길에 들러 보세요"
  },

  // 참가자 장면표(SCENES.md) 그대로 4~6개. 맨 위 「내가 고른 것」 판의 줄이 된다.
  // 장면마다 더 적을 수 있는 것: bg(그 장면 배경색) · color(글자색) · img(사진 장면 사진) · from/to/unit(숫자 효과) · words(바꿔 끼우기 단어들) · hold(머무는 초)
  // 아래 bg · color = ②안 「1~2 진갈색 전면, 3 「공개」에서 버터 노랑 전면으로 뒤집힘, 마지막은 크림으로 바꿔 행동」
  scenes: [
    { no: 1, role: "관심", text: "뭐가 제일 맛있어요?" },
    { no: 2, role: "문제", text: "사진만 보고 고르면 늘 실망" },
    { no: 3, role: "공개", text: "다음 날 또 생각나는 빵", bg: "#f2c14e", color: "#3a2a20" },
    { no: 4, role: "증거", text: "크루아상, 아침 7시" },
    { no: 5, role: "행동", text: "출근길에 들러 보세요", bg: "#fff4e3", color: "#3a2a20" }
  ],
  recommended: "A",     // 「내가 고른 것」을 처음에 채울 추천 조합안 id. 없으면 첫 조합안

  // 음악(선택). 있으면 「소리 켜기」 버튼이 생기고, 장면이 바뀌는 순간과 박 타격 줌이 박자(60/bpm초)에 맞춰진다.
  // offset = 노래에서 첫 박이 나오는 초(앞의 조용한 부분 건너뛰기). 음악이 없으면 이 줄을 지우거나 null.
  // 음악은 7단계에서 넣는다. 그 전에는 박만: tempo: { bpm: 120 } (SCENES.md 의 박)
  tempo: { bpm: 120 },
  // music: { src: "../assets/music/track.mp3", bpm: 120, offset: 0 },   // 7단계에서 곡을 넣은 뒤 다시 열 때만

  // 조합안 3개. steps = 장면을 순서대로. 장면 { fx, text, bg, label, cam:[...], hold }, 전환 { fx, color }
  // 장면(전환 아닌 것) 순서가 scenes 1·2·3…에 맞춰진다. 조합안마다 font · palette · backdrop(배경 코드 효과)을 따로 줄 수 있다.
  combos: [
    { id: "A", name: "갓 구운 빵이 떨어진다", strength: { text: "보통", camera: "보통" },
      why: "사진이 주인공. 떨어져 눌리는 빵으로 '갓 구운'을 몸으로 보여 줘요.",
      from: ["R1 브랜드 SNS 0:03 사진 크게", "레시피 67 눌리고 늘어나는 탄성", "SELFISH 아이리스"],
      steps: [
        { fx: "typewriter", text: "뭐가 제일 맛있어요?", label: "관심", hold: 0.4 },
        { fx: "whip" },
        { fx: "slam", text: "사진만 보고 고르면 늘 실망", label: "문제", cam: ["punch"], hold: 0.4 },
        { fx: "iris" },
        { fx: "drop", text: "다음 날 또 생각나는 빵", label: "공개", cam: ["punch"], hold: 0.4 },
        { fx: "wipe" },
        { fx: "highlight", text: "크루아상, 아침 7시", label: "증거", hold: 0.4 },
        { fx: "tracking", text: "출근길에 들러 보세요", label: "행동", hold: 0.5 }
      ] },
    { id: "B", name: "3D 공간으로 날아 들어가기", strength: { text: "강하게", camera: "강하게" },
      why: "입체감·여러 색·계속 움직임을 코드 효과로 채운 안. 첫 장면부터 깊이가 보여요.",
      from: ["코드 효과 C1 입체 적층 글자", "코드 효과 C2 3D 카메라 공간", "코드 효과 C6 흐르는 메시 그라디언트 배경"],
      backdrop: "mesh-gradient",   // 이 안은 영상 전체 배경으로 C6을 깐다
      steps: [
        { fx: "code", code: "depth-text", label: "관심", dur: 2.0 },
        { fx: "slam", text: "사진만 보고 고르면 늘 실망", label: "문제", cam: ["shake"], hold: 0.4 },
        { fx: "code", code: "camera-world", label: "공개", dur: 2.4 },
        { fx: "stretch", text: "크루아상, 아침 7시", label: "증거", hold: 0.4 },
        { fx: "tracking", text: "출근길에 들러 보세요", label: "행동", hold: 0.6 }
      ] },
    { id: "C", name: "박자마다 꽝꽝", strength: { text: "강하게", camera: "보통" },
      why: "음악 박자에 맞춰 장면이 바뀌고 색이 뒤집혀요. 짧고 세게.",
      from: ["SELFISH 비트 싱크", "레시피 08 타일 뒤집기 응용", "코드 효과 C8 셰이더 장면 전환"],
      steps: [
        { fx: "slam", text: "뭐가 제일 맛있어요?", label: "관심", cam: ["punch"], hold: 0.3 },
        { fx: "cascade" },
        { fx: "split", text: "사진만 보고 고르면 늘 실망", label: "문제", cam: ["shake"], hold: 0.3 },
        { fx: "colorFlip", text: "다음 날 또 생각나는 빵", label: "공개", hold: 0.2 },
        { fx: "flip" },
        { fx: "mask", text: "크루아상, 아침 7시", label: "증거", hold: 0.3 },
        { fx: "code", code: "shader-transition" },
        { fx: "wave", text: "출근길에 들러 보세요", label: "행동", cam: ["punch"], hold: 0.5 }
      ] }
  ],
  // 코드 효과(미리 렌더한 영상) 줄: "all" | "none" | ["depth-text", ...]. 장면에 넣을 때는 { fx: "code", code: "<id>", text?: "위에 얹을 문구" }
  codeEffects: "all",
  effects: "all"        // "all" | "none" | ["slam","split","cascade","cam-punch", ...]
};

/* ── 스타일 3안 비교 (3단계 「글꼴 · 색 3안」에서) ─────────────────────────────
   같은 첫 장면을 글꼴 + 색 + 장면 배경만 다르게 3안으로 나란히 보여 준다.
   위 window.BOARD 대신 아래를 쓴다(주석을 풀고 위 것을 지운다). 글꼴 파일은 motion/<slug>/assets/fonts/ 에 둔다.
   참가자는 「B안」처럼 말로 고르면 된다(scenes를 안 적으면 「내가 고른 것」 판은 나오지 않는다).

window.BOARD = {
  title: "우리동네 베이커리 · 스타일 3안",
  palette: { bg: "#3b2a20", fg: "#fff6e8", accent: "#e8743b", alt: "#ffd23f", light: "#fff6e8" },
  font: { family: "Pretendard", src: "../assets/fonts/PretendardVariable.ttf" },
  sample: { hook: "뭐가 제일 맛있어요?" },
  combosTitle: "스타일 3안 — 같은 첫 장면, 글꼴과 색만 달라요",
  combosHint: "움직임은 똑같고 글꼴 · 색 · 배경만 달라요. ①② 는 우리 브랜드 색, ③ 은 레퍼런스 결이에요. 마음에 드는 번호를 말해 주세요.",
  combosLayout: "side",       // 조합안을 옆으로 나란히
  combos: [
    // 12/4: 3안 = ① 브랜드 색 밝게 ② 브랜드 색 진하게 ③ 레퍼런스 결 그대로 (캐릭터성으로 고르지 않음, references/style.md)
    { id: "A", name: "① 브랜드 색 — 밝게",
      font: { family: "Do Hyeon", src: "../assets/fonts/DoHyeon-Regular.ttf" },
      palette: { bg: "#f6efe6", fg: "#3a2a20", accent: "#7d4f31", alt: "#f2c14e", light: "#fffaf4" },
      steps: [
        { fx: "typewriter", text: "뭐가 제일 맛있어요?", label: "관심", hold: 0.6 },
        { fx: "wipe" },
        { fx: "slam", text: "사진만 보고 고르면 늘 실망", bg: "#3a2a20", color: "#fff4e3", label: "문제", hold: 0.8 }
      ] },
    { id: "B", name: "② 브랜드 색 — 진하게",
      font: { family: "Do Hyeon", src: "../assets/fonts/DoHyeon-Regular.ttf" },
      palette: { bg: "#3a2a20", fg: "#fff4e3", accent: "#f2c14e", alt: "#7d4f31", light: "#fffaf4" },
      steps: [
        { fx: "typewriter", text: "뭐가 제일 맛있어요?", label: "관심", hold: 0.6 },
        { fx: "wipe" },
        { fx: "slam", text: "사진만 보고 고르면 늘 실망", bg: "#f2c14e", color: "#3a2a20", label: "문제", hold: 0.8 }
      ] },
    { id: "C", name: "③ 레퍼런스 결 그대로",
      font: { family: "Bagel Fat One", src: "../assets/fonts/BagelFatOne-Regular.ttf" },
      palette: { bg: "#f2c14e", fg: "#1d1a14", accent: "#7d4f31", alt: "#3a2a20", light: "#fff8dc" },
      steps: [
        { fx: "typewriter", text: "뭐가 제일 맛있어요?", label: "관심", hold: 0.6 },
        { fx: "wipe" },
        { fx: "slam", text: "사진만 보고 고르면 늘 실망", bg: "#1d1a14", color: "#fff8dc", label: "문제", hold: 0.8 }
      ] }
  ],
  codeEffects: "none",
  effects: "none"
};
*/
