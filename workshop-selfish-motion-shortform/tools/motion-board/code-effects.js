/* 코드 효과 목록 — 모션 모음판이 미리보기 영상을 보여 줄 때 읽는다.
   영상 파일은 sync_clips.sh가 library/code-effects/<id>/preview.mp4 → board/clips/<id>.mp4 로 복사한다.
   새 효과를 창고에 넣으면 여기에 한 줄을 더한다(library/code-effects/README.md 표와 같은 내용).
   no  = 모션 모음판 카드 번호(C1~). 참가자가 「C6」처럼 부른다. 번호는 여기 한 곳에서만 정한다.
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
// 모션 모음판 폴더 기준 경로 채우기
Object.keys(window.CODE_FX).forEach(function (k) { var c = window.CODE_FX[k]; c.src = c.src || "clips/" + k + ".mp4"; c.poster = c.poster || "clips/" + k + ".jpg"; });

/* 라이브 미리보기 — 모션 모음판 폴더에 fx/<id>/ (sync_clips.sh)가 있으면 미리 렌더한 영상 대신 실제 효과를
   「내 장면 문구 · 고른 색」으로 바로 돌린다(fx/_lib/mb-live.js). 여기서 장면 문구를 효과마다 맞는 칸에 넣는다.
   L = 문구 줄 배열, one = 한 줄로 붙인 문구, P = 팔레트 { bg, fg, accent }. 반환: { fx: window.FX 덮어쓸 값, vars: CSS 변수 }
   큰 글자 효과는 문구를 짧은 줄로 다시 나누고(wr) 글자 크기를 화면 폭에 맞춘다(fit).
   예시 라벨(가게 이름 · 영업시간 같은 것)은 내 영상과 상관없으니 비운다. 영상(미리 렌더)만 있는 효과(C7 · C8 · C9)는 여기 없다. */
(function () {
  var blank4 = ["", "", "", ""];
  var ink = function (P) { return { "--bg": P.bg, "--ink": P.fg, "--accent": P.accent }; };
  // 낱말 단위로 n자 안팎 줄로 다시 나누기 (최대 max줄, 넘치면 마지막 줄에 붙임)
  var wr = function (one, n, max) {
    var words = one.split(" ").filter(Boolean);
    for (var k = n; ; k++) {   // max줄 안에 들어갈 때까지 한 줄 글자 수를 늘린다
      var out = [], cur = "";
      words.forEach(function (w) { if (cur && (cur + " " + w).length > k) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; });
      if (cur) out.push(cur);
      if (out.length <= (max || 3) || k > 60) return out;
    }
  };
  var len = function (L) { return Math.max.apply(null, L.map(function (x) { return x.replace(/ /g, "").length + x.split(" ").length * 0.3; })); };
  var fit = function (L, base, w) { return Math.min(base, Math.floor((w || 940) / Math.max(1, len(L)))); };
  var keyWord = function (L) { var w = L[L.length - 1].split(" "); return w.reduce(function (a, b) { return b.length > a.length ? b : a; }, w[0]); };
  var M = {
    "depth-text":     function (L, one, P) { var t = wr(one, 8, 4); return { fx: { TEXT_LINES: t, FONT_SIZE: fit(t, 220), CORNER_LABELS: blank4 }, vars: { "--bg": P.bg, "--face": P.fg, "--accent": P.accent } }; },
    "camera-world":   function (L, one, P) { var w = one.split(" ").filter(Boolean); return { fx: { TITLE: L[0], TITLE_LABEL: "", CARD_LABELS: w.concat(w).slice(0, 8) }, vars: ink(P) }; },
    "focus-pull":     function (L, one) { return { fx: { FRONT_LINES: wr(one, 8, 3), CAPTION: "" } }; },
    "foil-sheen":     function (L, one, P) { var t = wr(one, 7, 2); return { fx: { LABEL: "", LINE1: t[0], LINE2: t[1] || "" }, vars: ink(P) }; },
    "kinetic-ring":   function (L, one, P) { return { fx: { RINGS: [one + " · ", one + " · ", one + " · "], KEYWORD: keyWord(L) }, vars: { "--bg": P.bg, "--ink": P.fg, "--gold": P.accent } }; },
    "mesh-gradient":  function (L, one) { return { fx: { title: one } }; },
    "point-wave":     function (L, one) { return { fx: { title: one } }; },
    "weight-breath":  function (L, one, P) { var t = wr(one, 6, 4); return { fx: { LINES: t, KEY_LINE: t.length - 1, FONT_SIZE: fit(t, 290, 980) }, vars: ink(P) }; },
    "split-flap":     function (L, one, P) { var t = wr(one, 7, 3), n = Math.max.apply(null, t.map(function (x) { return x.length; })); var cw = Math.min(154, Math.floor(1000 / n));
      return { fx: { ROWS: t.map(function (x) { while (x.length < n) x += " "; return x; }), CELL_W: cw, CELL_H: Math.round(cw * 1.53), FONT_SIZE: Math.round(cw * 1.06) }, vars: ink(P) }; },
    "editorial-mask": function (L, one, P) { var t = wr(one, 5, 4); return { fx: { TITLE: t, TITLE_SIZE: fit(t, 260), CAPTION: ["", ""] }, vars: ink(P) }; },
    "type-tunnel":    function (L, one, P) { var t = wr(one, 8, 3); return { fx: { EDGE_TEXT: one + " · ", TITLE: t, TITLE_SIZE: fit(t, 118, 820) }, vars: ink(P) }; },
    "stretch-type":   function (L, one, P) { return { fx: { LINES: wr(one, 5, 4), LABELS: blank4 }, vars: { "--bg": P.bg, "--ink": P.fg, "--gold": P.accent } }; },
    "outline-echo":   function (L, one, P) { return { fx: { WORD: keyWord(L), LABELS: blank4 }, vars: ink(P) }; },
    "circle-badge":   function (L, one, P) { var m = one.match(/[0-9][0-9,.%~]*\S*/); return { fx: { NUMBER: m ? m[0] : keyWord(L), COPY: m ? one.replace(m[0], "").trim() : L[0], LABELS: blank4 }, vars: { "--bg": P.bg, "--ink": P.fg, "--spot": P.accent } }; },
    "giant-crop":     function (L, one, P) { return { fx: { FLOW: one, SUB: "", LABELS: blank4 }, vars: { "--bg": P.bg, "--ink": P.fg, "--dot": P.accent } }; },
    "glass-fold":     function (L, one) { return { fx: { kicker: "", title: one, sub: "", labels: blank4 } }; },
    "pastel-blur":    function (L, one) { return { fx: { title: wr(one, 8, 3), labels: blank4 } }; },
    "ember-lines":    function (L, one, P) { return { fx: { title: one, labels: blank4, text: P.fg } }; },
    "glyph-bloom":    function (L, one) { return { fx: { title: one, labels: blank4 } }; },
    "horizon-glow":   function (L, one, P) { return { fx: { lines: wr(one, 7, 3), textColor: P.fg } }; },
    "red-noir":       function (L, one) { var t = wr(one, 9, 2), last = t[t.length - 1], w = last.split(" "), k = keyWord([last]), i = w.indexOf(k);
      return { fx: { line1: t.length > 1 ? t[0] : "", line2: [w.slice(0, i).join(" ") + (i > 0 ? " " : ""), k, (i < w.length - 1 ? " " : "") + w.slice(i + 1).join(" ")] } }; },
    "light-beam":     function (L, one, P) { return { fx: { title: one, textColor: P.fg } }; },
    "chrome-type":    function (L, one) { return { fx: { lines: wr(one, 4, 3) } }; },
  };
  // 예시 가게 이야기(작은 라벨 · 부제 · 쿠폰 코드 같은 것)는 내 영상과 상관없어 비운다
  var none = { kicker: "", sub: "" };
  var X = {
    "camera-world": { TITLE_LABEL: "", HERO_TOP: "", HERO_SUB: "" },
    "foil-sheen": { CODE: "" },
    "mesh-gradient": none, "point-wave": none, "ember-lines": none, "glyph-bloom": none, "horizon-glow": none,
    "red-noir": none, "light-beam": none, "chrome-type": none, "glass-fold": none,
    "pastel-blur": { pill: "", sub: "" },
    "editorial-mask": { MASTHEAD: ["", ""], PAGE_NO: "", DATE: "", SIDE: "" },
    "stretch-type": { SUB: "" }, "giant-crop": { SUB: "" },
    "circle-badge": { UNIT: "" },
  };
  Object.keys(M).forEach(function (k) {
    if (!window.CODE_FX[k]) return;
    window.CODE_FX[k].live = function (L, one, P) {
      var r = M[k](L, one, P); r.fx = Object.assign({}, X[k] || {}, r.fx);
      var chars = Array.from(one.replace(/\s/g, ""));
      if (k === "foil-sheen") { var m = one.match(/[0-9][0-9,.%]*\S*/); r.fx.BIG = m ? m[0] : ""; }
      if (k === "outline-echo") r.fx.SUB = one;
      if (k === "circle-badge") r.fx.RING = one + " · ";
      if (k === "glyph-bloom") r.fx.glyphs = chars.slice(0, 3).concat(["·"]);
      if (k === "split-flap") r.fx.POOL = "가나다라마바사아자차카타파하0123456789" + chars.join("");
      return r;
    };
  });
  // 장면 문구 → 효과 칸 (따옴표는 큰 글자에서 어색해 뺀다)
  window.CODE_FX_LIVE = function (k, text, pal) {
    var c = window.CODE_FX[k]; if (!c || !c.live) return null;
    var L = String(text || "").replace(/["“”「」]/g, "").split(/\n| \/ /).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!L.length) return null;
    return c.live(L, L.join(" "), { bg: pal.bg, fg: pal.fg, accent: pal.accent });
  };
})();
