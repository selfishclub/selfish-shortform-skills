/* 셀피쉬 모션 모음판 — 효과 모음 (GSAP 3 필요)
   참가자의 문구·색·사진으로 효과를 실제로 움직여 보여 주기 위한 미리보기 전용 코드다.
   HyperFrames 본편 코드가 아니다(반복 재생 repeat:-1을 쓰므로 렌더용으로 그대로 옮기지 않는다).
   효과 하나 = { no, kind, group, name, src, desc, run } . no = 모션 모음판 카드 번호(참가자가 「2번」처럼 부른다, 여기 한 곳에서만 정한다).
   화면 좌표는 1080×1920 기준. */
(function () {
  const W = 1080, H = 1920;
  const el = (tag, cls, parent, css) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (css) Object.assign(e.style, css);
    if (parent) parent.appendChild(e);
    return e;
  };

  // ── 글자 만들기: 한글은 음절 단위로 쪼갠다(자모는 쪼개지 않음) ──
  function textBox(layer, text, o) {
    const lines = String(text).split("\n");
    const size = o.size || 150, lh = size * 1.12;
    const box = el("div", "mb-line", layer, { top: (o.cy - (lines.length * lh) / 2) + "px", fontSize: size + "px", color: o.color, lineHeight: lh + "px" });
    const ink = el("span", "mb-ink" + (o.skew ? " mb-skew" : ""), box);
    const rows = [], units = [];
    lines.forEach((ln) => {
      const row = el("span", "mb-row", ink);
      rows.push(row);
      if (o.unit === "word") {
        ln.split(" ").forEach((w, i, a) => { const s = el("span", "mb-ch", row); s.textContent = w + (i < a.length - 1 ? " " : ""); units.push(s); });
      } else {
        Array.from(ln).forEach((c) => { const s = el("span", "mb-ch", row); s.textContent = c === " " ? " " : c; units.push(s); });
      }
    });
    return { box, ink, rows, chars: units, size };
  }
  // ── 긴 문구 맞추기: 화면(가로 1080) 밖으로 나가면 가운데 띄어쓰기에서 두 줄로 나누고, 그래도 넘치면 글자를 줄인다 ──
  // 장면에 크기(size)를 직접 적었으면 건드리지 않는다.
  const MAXW = 980;
  const lineW = (ln, size) => Array.from(ln).reduce((w, c) => w + size * (c === " " ? 0.3 : /[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af\u4e00-\u9fff]/.test(c) ? 0.95 : 0.6), 0);
  function fitText(text, size, maxw) {
    const MAXW_ = maxw || MAXW;
    let lines = String(text).split("\n");
    const widest = () => Math.max.apply(null, lines.map((ln) => lineW(ln, size)));
    if (lines.length === 1 && widest() > MAXW_ && lines[0].includes(" ")) {
      const ln = lines[0], mid = ln.length / 2; let best = -1;
      for (let i = 0; i < ln.length; i++) if (ln[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
      lines = [ln.slice(0, best), ln.slice(best + 1)];
    }
    const w = widest();
    return { text: lines.join("\n"), size: w > MAXW_ ? Math.floor(size * MAXW_ / w) : size };
  }
  const TXT = (C, layer, s, o = {}) => {
    let text = s.text != null ? s.text : C.sample.hook, size = s.size || o.size || 150;
    if (!s.size) { const f = fitText(text, size); text = f.text; size = f.size; }
    return textBox(layer, text, { cy: s.y || o.cy || 900, size, color: s.color || C.pal.fg, unit: o.unit, skew: s.skew != null ? s.skew : C.skew });
  };

  // ── 사진 원(보유 사진이 없으면 「사진 자리」 원) ──
  function discHTML(C, img) {
    img = img || C.img;
    return img
      ? `<div class="mb-win"><img class="mb-photo" src="${img}" alt=""></div><div class="mb-ring"></div>`
      : `<div class="mb-win mb-ph"><span>사진 자리</span></div><div class="mb-ring"></div>`;
  }
  function disc(C, layer, s) {
    const wrap = el("div", "mb-full", layer);
    wrap.innerHTML = discHTML(C, s.img);
    const T = s.text ? TXT(C, layer, Object.assign({}, s, { y: s.textY || 1420, size: s.textSize }), { size: 110 }) : null;
    return { wrap, T, photo: wrap.querySelector(".mb-photo") || wrap.querySelector(".mb-win") };
  }
  // 사진 장면의 글자 등장 방식 (textFx: slam | wave | split | 없으면 그대로)
  function textIn(C, T, s, t) {
    if (!T || !s.textFx) return;
    const ch = T.chars, n = ch.length;
    if (s.textFx === "slam") C.tl.fromTo(ch, { scale: 3.2, opacity: 0, filter: "blur(14px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.16, ease: "power4.in", stagger: 0.045 }, t);
    if (s.textFx === "wave") C.tl.fromTo(ch, { y: 200, rotate: 25, scale: 0.3, opacity: 0 }, { y: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2.6)", stagger: 0.035 }, t);
    if (s.textFx === "split") ch.forEach((c, i) => { const side = i < n / 2 ? -1 : 1;
      C.tl.fromTo(c, { x: side * 600, opacity: 0, filter: "blur(12px)" }, { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.in" }, t + i * 0.025); });
  }

  const FX = {};
  const add = (key, def) => { FX[key] = def; };

  // ────────── 글자 ──────────
  add("hold", { no: 31, kind: "content", group: "기타", name: "그대로 보여 주기", src: "-", desc: "움직임 없이 글자만 놓아요.", run(C, L, s, t) { TXT(C, L, s); return { dur: 0.01, land: 0 }; } });

  add("stagger", { no: 1, kind: "content", group: "글자", name: "단어 차례로", src: "SELFISH 워드 스태거", desc: "단어가 하나씩 아래에서 올라와요.",
    run(C, L, s, t) { const T = TXT(C, L, s, { unit: "word" }); const n = T.chars.length;
      C.tl.fromTo(T.chars, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", stagger: 0.12 }, t);
      const d = 0.35 + 0.12 * (n - 1); return { dur: d, land: d }; } });

  add("slam", { no: 2, kind: "content", group: "글자", name: "글자 슬램", src: "레시피 40 글자 착지 충격 · SELFISH 키네틱 타이포", desc: "화면보다 크고 흐린 글자가 한 자씩 쾅 떨어져 박혀요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const n = T.chars.length;
      C.tl.fromTo(T.chars, { scale: 4, y: -60, opacity: 0, filter: "blur(20px)" }, { scale: 1, y: 0, opacity: 1, filter: "blur(0px)", duration: 0.16, ease: "power4.in", stagger: 0.06 }, t);
      const d = 0.16 + 0.06 * (n - 1); return { dur: d, land: d }; } });

  add("topple", { no: 3, kind: "content", group: "글자", name: "넘어지며 착지", src: "레시피 40 응용 (도미노 시뮬레이션)", desc: "글자가 왼쪽 모서리를 축으로 한 자씩 넘어지며 서요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const n = T.chars.length;
      C.tl.fromTo(T.chars, { rotate: -95, opacity: 0, transformOrigin: "0% 100%" }, { rotate: 0, opacity: 1, duration: 0.22, ease: "back.out(1.8)", stagger: 0.05 }, t);
      const d = 0.22 + 0.05 * (n - 1); return { dur: d, land: d }; } });

  add("split", { no: 4, kind: "content", group: "글자", name: "양쪽에서 모이기", src: "SELFISH 스플릿 텍스트", desc: "글자가 양쪽에서 날아와 가운데로 모여요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const n = T.chars.length;
      T.chars.forEach((c, i) => { const side = i < n / 2 ? -1 : 1;
        C.tl.fromTo(c, { x: side * 620, scale: 2.4, rotate: side * 25, opacity: 0, filter: "blur(14px)" }, { x: 0, scale: 1, rotate: 0, opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.in" }, t + i * 0.03); });
      const d = 0.2 + 0.03 * (n - 1); return { dur: d, land: d }; } });

  add("mask", { no: 5, kind: "content", group: "글자", name: "아래에서 올라오기", src: "SELFISH 텍스트 마스크 리빌", desc: "보이지 않는 선 아래에서 글자가 스르륵 올라와요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const n = T.chars.length; T.rows.forEach((r) => r.classList.add("mb-clip"));
      C.tl.fromTo(T.chars, { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: "power4.out", stagger: 0.03 }, t);
      const d = 0.5 + 0.03 * (n - 1); return { dur: d, land: 0.3 }; } });

  add("tracking", { no: 6, kind: "content", group: "글자", name: "자간 모이기", src: "SELFISH 자간 변화", desc: "넓게 벌어진 글자 간격이 천천히 모여요. 차분하고 고급스러워요.",
    run(C, L, s, t) { const T = TXT(C, L, s);
      C.tl.fromTo(T.ink, { letterSpacing: "0.5em", opacity: 0, filter: "blur(8px)" }, { letterSpacing: "-0.04em", opacity: 1, filter: "blur(0px)", duration: 1.0, ease: "power3.out" }, t);
      return { dur: 1.0, land: 0.6 }; } });

  add("typewriter", { no: 7, kind: "content", group: "글자", name: "타자 치듯", src: "SELFISH 타이프라이터", desc: "글자가 한 자씩 입력돼요. 검색어·질문에 어울려요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const n = T.chars.length;
      const caret = el("span", "mb-caret", T.rows[T.rows.length - 1]); caret.style.background = s.color || C.pal.fg;
      C.tl.fromTo(T.chars, { opacity: 0 }, { opacity: 1, duration: 0.01, stagger: 0.08 }, t);
      C.tl.fromTo(caret, { opacity: 1 }, { opacity: 0, duration: 0.01, repeat: 5, yoyo: true, repeatDelay: 0.2 }, t + 0.08 * n);
      return { dur: 0.08 * n, land: 0.08 * n }; } });

  add("highlight", { no: 8, kind: "content", group: "글자", name: "형광펜 칠하기", src: "SELFISH 하이라이트 스윕", desc: "핵심 단어 뒤로 색 띠가 쓱 지나가요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const bar = el("i", "mb-bar", T.ink); bar.style.background = s.barColor || C.pal.accent;
      C.tl.fromTo(T.ink, { opacity: 0 }, { opacity: 1, duration: 0.2 }, t);
      C.tl.fromTo(bar, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.45, ease: "power2.inOut" }, t + 0.15);
      return { dur: 0.6, land: 0.6 }; } });

  add("underline", { no: 9, kind: "content", group: "글자", name: "밑줄 긋기", src: "SELFISH 언더라인 드로우", desc: "글자 아래에 선이 그려지며 강조해요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const u = el("i", "mb-under", T.ink); u.style.background = s.barColor || C.pal.alt;
      C.tl.fromTo(T.ink, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, t);
      C.tl.fromTo(u, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.4, ease: "power3.inOut" }, t + 0.25);
      return { dur: 0.65, land: 0.65 }; } });

  add("stretch", { no: 10, kind: "content", group: "글자", name: "늘었다 줄며 박힘", src: "레시피 28 늘었다 줄며 정착", desc: "가로로 길게 늘어난 글자가 탁 줄어들며 자리 잡아요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const n = T.chars.length;
      C.tl.fromTo(T.chars, { scaleX: 4, scaleY: 0.3, opacity: 0, filter: "blur(18px)" }, { scaleX: 1, scaleY: 1, opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "expo.out", stagger: 0.04 }, t);
      return { dur: 0.3 + 0.04 * (n - 1), land: 0.12 }; } });

  add("wave", { no: 11, kind: "content", group: "글자", name: "물결로 튀어 오르기", src: "레시피 31 글자 물결", desc: "글자가 아래에서 물결처럼 차례로 튀어 올라요.",
    run(C, L, s, t) { const T = TXT(C, L, s); const n = T.chars.length;
      C.tl.fromTo(T.chars, { y: 240, rotate: 30, scale: 0.3, opacity: 0 }, { y: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.32, ease: "back.out(2.6)", stagger: 0.04 }, t);
      const d = 0.32 + 0.04 * (n - 1); return { dur: d, land: d }; } });

  add("swap", { no: 12, kind: "content", group: "글자", name: "같은 자리 바꿔 끼우기", src: "레시피 37 문장 일부 바꿔 끼우기", desc: "같은 자리에서 단어만 차례로 바뀌어요. 여러 장점을 짧게 보여 줄 때.",
    run(C, L, s, t) { const words = s.words || C.sample.swap; const cy = s.y || 900;
      if (s.before) textBox(L, s.before, { cy: cy - 190, size: 90, color: s.color || C.pal.fg, skew: C.skew });
      words.forEach((w, i) => { const T = textBox(L, w, { cy, size: s.size || 170, color: i % 2 ? C.pal.alt : (s.color || C.pal.fg), skew: C.skew });
        T.rows.forEach((r) => r.classList.add("mb-clip"));
        C.tl.fromTo(T.chars, { yPercent: 110 }, { yPercent: 0, duration: 0.25, ease: "power3.out", stagger: 0.02 }, t + i * 0.6);
        if (i < words.length - 1) C.tl.to(T.chars, { yPercent: -110, duration: 0.2, ease: "power3.in", stagger: 0.02 }, t + i * 0.6 + 0.42); });
      return { dur: 0.6 * words.length, land: 0.25 }; } });


  // ────────── 타이핑 · 입력창 ──────────
  // 글자를 display로 한 자씩 켜서 커서가 글자를 따라간다. tl.set만 쓰므로 본편(HyperFrames seek)에서도 그대로 재현된다.
  const HANGUL = /[가-힯]/;
  // 줄(row)마다 끝에 커서를 하나씩 붙인다. 그 줄을 치는 동안만 보이고, 마지막 줄 커서는 다 친 뒤 깜빡인다.
  function addCarets(rows, color) { return rows.map((r) => { const c = el("span", "mb-caret", r); c.style.background = color; return c; }); }
  function rowIndex(T) { const out = []; T.rows.forEach((r, ri) => r.querySelectorAll(".mb-ch, .mb-tch").forEach(() => out.push(ri))); return out; }
  // 한 자씩 켜기. 끝난 시각(절대 초)을 돌려준다.
  function typeOn(C, chars, carets, rowOf, t, cps, o = {}) {
    C.tl.set(chars, { display: "none" }, 0);
    if (carets.length) C.tl.set(carets, { autoAlpha: 0 }, 0);
    let tt = t, lastRow = -1;
    chars.forEach((ch, k) => {
      const r = rowOf[k] || 0;
      if (r !== lastRow) { if (lastRow >= 0) { tt += cps * 2; if (carets[lastRow]) C.tl.set(carets[lastRow], { autoAlpha: 0 }, tt); } if (carets[r]) C.tl.set(carets[r], { autoAlpha: 1 }, tt); lastRow = r; }
      tt += cps; C.tl.set(ch, { display: "inline-block" }, tt);
      if (o.punch) C.tl.fromTo(ch, { scale: 1.7, y: -20 }, { scale: 1, y: 0, duration: 0.14, ease: "expo.out", immediateRender: false }, tt);
    });
    if (lastRow < 0 && carets[0]) C.tl.set(carets[0], { autoAlpha: 1 }, t);
    const last = carets[Math.max(lastRow, 0)];
    if (last && o.blink !== false) C.tl.fromTo(last, { opacity: 1 }, { opacity: 0, duration: 0.01, repeat: 5, yoyo: true, repeatDelay: 0.22, immediateRender: false }, tt + 0.2);
    return tt;
  }
  // 입력창 안에 왼쪽 정렬로 글자 줄 만들기(검색창 · AI 입력창 · 말풍선)
  function typeBox(parent, text, size, color) {
    const rows = [], chars = [], rowOf = [];
    String(text).split("\n").forEach((ln, ri) => { const row = el("div", "mb-trow", parent); rows.push(row);
      Array.from(ln).forEach((c) => { const s = el("span", "mb-tch", row); s.textContent = c === " " ? " " : c; chars.push(s); rowOf.push(ri); }); });
    Object.assign(parent.style, { fontSize: size + "px", color, lineHeight: Math.round(size * 1.28) + "px" });
    return { rows, chars, rowOf };
  }
  const textOf = (C, s) => (s.text != null ? s.text : C.sample.hook);
  const speed = (n, cps, max) => Math.min(cps, max / Math.max(n, 1));   // 긴 문구는 빨리 쳐서 장면이 늘어지지 않게

  add("searchType", { no: 32, kind: "content", group: "타이핑", name: "검색창에 입력", src: "SELFISH 타이프라이터 응용", desc: "검색창에 질문이 한 자씩 입력되고 돋보기 버튼이 눌려요. 「이거 검색해 본 적 있죠?」 같은 첫 장면에.",
    run(C, L, s, t) { const cy = s.y || 900, text = textOf(C, s).replace(/\n/g, " ");
      const size = Math.min(s.size || 70, Math.floor(70 * 700 / Math.max(lineW(text, 70), 1)));
      const bar = el("div", "mb-search", L, { top: (cy - 95) + "px", borderColor: s.color || C.pal.accent });
      const btn = el("div", "mb-mag", bar); el("i", "", btn);
      const box = el("div", "mb-tbox", bar);
      const T = typeBox(box, text, size, "#1d1d1f"); const carets = addCarets(T.rows, "#1d1d1f");
      C.tl.fromTo(bar, { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }, t);
      const te = typeOn(C, T.chars, carets, T.rowOf, t + 0.3, speed(T.chars.length, 0.075, 1.5));
      C.tl.set(btn, { backgroundColor: "#e9e9ee" }, 0); C.tl.set(btn, { backgroundColor: s.color || C.pal.accent }, te + 0.15);
      C.tl.fromTo(bar, { scale: 1 }, { scale: 0.95, duration: 0.07, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, te + 0.15);
      return { dur: te + 0.35 - t, land: te + 0.15 - t }; } });

  add("chatType", { no: 33, kind: "content", group: "타이핑", name: "말풍선으로 입력", src: "레시피 응용 · 메신저 화면", desc: "「입력 중…」 점 세 개가 통통 뛰다가 말풍선에 문장이 차올라요. 고객 질문 · 후기를 보여 줄 때. side: \"right\"면 내 말풍선.",
    run(C, L, s, t) { const cy = s.y || 900, right = s.side === "right";
      const f = fitText(textOf(C, s), s.size || 78, 760);
      const wrap = el("div", "mb-chat" + (right ? " mb-right" : ""), L, { top: cy + "px" });
      const fill = right ? (s.color || C.pal.accent) : "#ffffff", ink = right ? "#ffffff" : "#1d1d1f";
      const dots = el("div", "mb-bubble mb-dots", wrap, { background: fill }); const ds = [0, 1, 2].map(() => el("i", "", dots, { background: ink }));
      const bub = el("div", "mb-bubble", wrap, { background: fill });
      const T = typeBox(bub, f.text, f.size, ink);
      C.tl.fromTo(dots, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: "back.out(2.4)" }, t);
      C.tl.fromTo(ds, { y: 0 }, { y: -16, duration: 0.16, yoyo: true, repeat: 3, ease: "sine.inOut", stagger: 0.08, immediateRender: false }, t + 0.15);
      C.tl.set(dots, { display: "none" }, t + 0.85); C.tl.set(bub, { display: "none" }, 0); C.tl.set(bub, { display: "inline-block" }, t + 0.85);
      C.tl.fromTo(bub, { scale: 0.7 }, { scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, t + 0.85);
      const te = typeOn(C, T.chars, [], T.rowOf, t + 0.85, speed(T.chars.length, 0.04, 1.0), { blink: false });
      return { dur: te - t + 0.1, land: 0.9 }; } });

  add("retype", { no: 34, kind: "content", group: "타이핑", name: "지우고 다시 쓰기", src: "SELFISH 타이프라이터 응용", desc: "먼저 쓴 말을 한 자씩 지우고 진짜 하고 싶은 말을 다시 써요. before에 지울 말(없으면 짧은 단어).",
    run(C, L, s, t) { const before = s.before || C.sample.word || "음…";
      const A = TXT(C, L, Object.assign({}, s, { text: before })), B = TXT(C, L, s);
      const ca = addCarets(A.rows, s.color || C.pal.fg), cb = addCarets(B.rows, s.color || C.pal.fg);
      const cps = speed(A.chars.length + B.chars.length, 0.08, 1.8);
      const ta = typeOn(C, A.chars, ca, rowIndex(A), t, cps, { blink: false });
      // 지우기: 뒤에서부터 한 자씩
      const del = Math.min(0.045, 0.5 / A.chars.length); let tt = ta + 0.45;
      A.chars.slice().reverse().forEach((ch) => { tt += del; C.tl.set(ch, { display: "none" }, tt); });
      C.tl.set(ca, { autoAlpha: 0 }, tt + 0.12);
      const tb = typeOn(C, B.chars, cb, rowIndex(B), tt + 0.12, cps);
      return { dur: tb - t, land: tb - t }; } });

  add("slot", { no: 35, kind: "content", group: "타이핑", name: "슬롯처럼 돌아 맞춰지기", src: "레시피 35 숫자 굴리기 응용", desc: "글자 칸마다 다른 글자가 슬롯머신처럼 돌다가 진짜 글자에 탁 멈춰요. 공개 · 반전에.",
    run(C, L, s, t) { const T = TXT(C, L, s); const pool = "가나다라마바사아자차카타파하고노도로모보소오조호구누두루무부수우주후"; const N = 6; let k = 0;
      const strips = [];
      T.chars.forEach((ch, i) => { const c = ch.textContent; const isH = HANGUL.test(c), isD = /[0-9]/.test(c); if (!isH && !isD) return;
        const set = isD ? "0123456789" : pool; let h = "";
        for (let j = 0; j < N; j++) h += `<b>${set[(i * 7 + j * 13 + 3) % set.length]}</b>`;
        ch.classList.add("mb-slot-c"); ch.innerHTML = `<span class="mb-slot">${h}<b>${c}</b></span>`; strips.push(ch.firstChild); k++; });
      C.tl.fromTo(T.ink, { opacity: 0 }, { opacity: 1, duration: 0.1 }, t);
      C.tl.fromTo(strips, { yPercent: 0, filter: "blur(6px)" }, { yPercent: -100 * N / (N + 1), filter: "blur(0px)", duration: 0.75, ease: "power4.out", stagger: 0.06 }, t);
      const d = 0.75 + 0.06 * Math.max(k - 1, 0); return { dur: d, land: d }; } });

  add("promptBox", { no: 36, kind: "content", group: "타이핑", name: "AI 입력창에 쓰기", src: "SELFISH 타이프라이터 응용", desc: "AI 채팅 입력창에 질문이 입력되고 보내기 버튼이 켜져요. AI · 자동화 이야기에.",
    run(C, L, s, t) { const cy = s.y || 900; const f = fitText(textOf(C, s), s.size || 70, 800);
      const box = el("div", "mb-prompt", L, { top: (cy - 170) + "px" });
      const ph = el("div", "mb-ph-text", box); ph.textContent = s.placeholder || "무엇이든 물어보세요";
      const inner = el("div", "mb-tbox mb-ptext", box);
      const T = typeBox(inner, f.text, f.size, "#1d1d1f"); const carets = addCarets(T.rows, "#1d1d1f");
      const send = el("div", "mb-send", box); send.textContent = "↑";
      C.tl.fromTo(box, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, t);
      C.tl.set(ph, { autoAlpha: 1 }, 0); C.tl.set(ph, { autoAlpha: 0 }, t + 0.45);
      const te = typeOn(C, T.chars, carets, T.rowOf, t + 0.45, speed(T.chars.length, 0.06, 1.6));
      C.tl.set(send, { backgroundColor: "#d6d6dc" }, 0); C.tl.set(send, { backgroundColor: s.color || C.pal.accent }, te + 0.1);
      C.tl.fromTo(send, { scale: 1.3 }, { scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, te + 0.1);
      return { dur: te + 0.4 - t, land: te + 0.1 - t }; } });

  add("punchType", { no: 37, kind: "content", group: "타이핑", name: "한 자씩 쾅 타자", src: "SELFISH 타이프라이터 + 키네틱 타이포", desc: "큰 글자가 한 자씩 쾅쾅 찍히며 커서가 따라가요. 음악이 있으면 반 박마다 한 자.",
    run(C, L, s, t) { const T = TXT(C, L, s); const carets = addCarets(T.rows, s.color || C.pal.accent);
      const cps = C.beat ? C.beat / 2 : speed(T.chars.length, 0.11, 1.6);
      const te = typeOn(C, T.chars, carets, rowIndex(T), t, cps, { punch: true });
      return { dur: te - t + 0.15, land: te - t + 0.05 }; } });

  // ────────── 숫자 ──────────
  function numberRow(L, str, o) {
    const lh = o.size * 1.1;
    const box = el("div", "mb-line", L, { top: (o.cy - lh / 2) + "px", fontSize: o.size + "px", color: o.color, lineHeight: lh + "px" });
    const ink = el("span", "mb-ink mb-tab" + (o.skew ? " mb-skew" : ""), box);
    return { box, ink, lh };
  }
  add("roll", { no: 13, kind: "content", group: "숫자", name: "숫자 굴리기", src: "레시피 35 숫자 굴리기", desc: "자리마다 숫자가 굴러가 새 값에 멈춰요. 실제 수치가 있을 때만.",
    run(C, L, s, t) { const from = s.from || C.sample.price.from, to = s.to || C.sample.price.to;
      const R = numberRow(L, to, { cy: s.y || 900, size: s.size || 200, color: s.color || C.pal.fg, skew: C.skew }); let k = 0;
      Array.from(to).forEach((c, i) => {
        if (/\d/.test(c)) { const col = el("span", "mb-col", R.ink, { height: R.lh + "px" }); const strip = el("span", "mb-strip", col);
          for (let d = 0; d < 20; d++) el("span", "mb-dg", strip, { height: R.lh + "px" }).textContent = d % 10;
          const d0 = parseInt(from[i], 10) || 0, d1 = parseInt(c, 10);
          C.tl.fromTo(strip, { y: -d0 * R.lh }, { y: -(10 + d1) * R.lh, duration: 1.0 + k * 0.1, ease: "power3.inOut" }, t); k++;
        } else el("span", "mb-ch", R.ink).textContent = c; });
      if (s.unit !== "") el("span", "mb-unit", R.ink).textContent = s.unit || C.sample.price.unit || "";
      const d = 1.0 + (k - 1) * 0.1; return { dur: d, land: d }; } });

  add("dominoDigits", { no: 14, kind: "content", group: "숫자", name: "숫자 도미노", src: "시뮬레이션 블록 (음식 편 v3)", desc: "옛 숫자가 한 자씩 쓰러지고 새 숫자가 일어서요. 가격 반전에.",
    run(C, L, s, t) { const from = s.from || C.sample.price.from, to = s.to || C.sample.price.to, cy = s.y || 900, size = s.size || 200;
      const mk = (str) => { const R = numberRow(L, str, { cy, size, color: s.color || C.pal.fg, skew: C.skew }); const cs = Array.from(str).map((c) => { const e = el("span", "mb-ch", R.ink); e.textContent = c; return e; });
        if (s.unit !== "") el("span", "mb-unit", R.ink).textContent = s.unit || C.sample.price.unit || ""; return { R, cs }; };
      const A = mk(from), B = mk(to);
      C.tl.set(A.R.box, { autoAlpha: 1 }, t); C.tl.fromTo(B.R.box, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, t + 0.85);
      C.tl.fromTo(A.cs, { rotate: 0, opacity: 1, transformOrigin: "100% 85%" }, { rotate: 90, opacity: 0, duration: 0.24, ease: "power2.in", stagger: 0.08 }, t + 0.45);
      C.tl.fromTo(B.cs, { rotate: -90, opacity: 0, transformOrigin: "0% 85%" }, { rotate: 0, opacity: 1, duration: 0.24, ease: "back.out(1.8)", stagger: 0.07 }, t + 0.85);
      const d = 0.85 + 0.24 + 0.07 * (B.cs.length - 1); return { dur: d, land: d }; } });

  // ────────── 사진·제품 ──────────
  add("pop", { no: 15, kind: "content", group: "사진·제품", name: "톡 튀어나오기", src: "SELFISH 팝 인 · 히어로 리빌", desc: "사진 원이 작게 시작해 톡 튀어나와요.",
    run(C, L, s, t) { const D = disc(C, L, s);
      C.tl.fromTo(D.wrap, { scale: 0, rotate: -30, transformOrigin: "540px 800px" }, { scale: 1, rotate: 0, duration: 0.42, ease: "back.out(2.2)" }, t);
      textIn(C, D.T, s, t + 0.3);
      return { dur: s.textFx ? 0.75 : 0.42, land: 0.3 }; } });

  add("drop", { no: 16, kind: "content", group: "사진·제품", name: "떨어져 눌리기", src: "레시피 67 눌리고 늘어나는 탄성", desc: "위에서 떨어진 사진이 바닥에 닿으며 살짝 눌렸다 펴져요.",
    run(C, L, s, t) { const D = disc(C, L, s);
      C.tl.fromTo(D.wrap, { y: -1400, rotate: -20 }, { y: 0, rotate: 0, duration: 0.42, ease: "power3.in" }, t);
      C.tl.fromTo(D.wrap, { scaleX: 1.12, scaleY: 0.86, transformOrigin: "540px 1230px" }, { scaleX: 1, scaleY: 1, duration: 0.45, ease: "elastic.out(1, 0.45)", immediateRender: false }, t + 0.42);
      textIn(C, D.T, s, t + 0.5);
      return { dur: s.textFx ? 1.0 : 0.8, land: 0.42 }; } });

  add("kenburns", { no: 17, kind: "content", group: "사진·제품", name: "천천히 다가가기", src: "SELFISH 슬로 푸시 인 · 켄 번즈", desc: "사진 속으로 천천히 다가가요. 디테일을 보여 줄 때.",
    run(C, L, s, t) { const D = disc(C, L, s);
      C.tl.fromTo(D.photo, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.2, duration: 2.0, ease: "none" }, t);
      textIn(C, D.T, s, t + 0.15);
      return { dur: 1.6, land: s.textFx ? 0.7 : 0 }; } });

  // ────────── 장면 전환 (앞 장면 → 뒤 장면) ──────────
  // run(C, s, t, prev) → { dur, cut(뒤 장면이 시작되는 시점), hidePrev?, bgDelay?, enter?(layer, t, bg) }
  const overlay = (C, t, dur) => { const o = el("div", "mb-full", C.over); C.tl.set(o, { autoAlpha: 0 }, 0); C.tl.set(o, { autoAlpha: 1 }, t); C.tl.set(o, { autoAlpha: 0 }, t + dur); return o; };

  add("cascade", { no: 18, kind: "transition", group: "장면 전환", name: "도미노 타일 연쇄", src: "레시피 08 타일 뒤집기 응용", desc: "점 찍힌 타일이 한 장씩 일어섰다 넘어지며 다음 장면을 열어요.",
    run(C, s, t) { const o = overlay(C, t, 0.8); const color = s.color || C.pal.accent; const tiles = [];
      for (let i = 0; i < 9; i++) { const tile = el("div", "mb-tile", o, { left: i * 120 + "px", background: color });
        [760, 1060].forEach((y, k) => { if ((i + k) % 2 === 0) el("i", "", tile, { top: y + "px" }); }); tiles.push(tile); }
      C.tl.fromTo(tiles, { rotateY: -95, opacity: 1, transformPerspective: 900, transformOrigin: "0% 50%" }, { rotateY: 0, duration: 0.16, ease: "power2.in", stagger: 0.025 }, t);
      C.tl.to(tiles, { rotateY: 95, opacity: 0, transformOrigin: "100% 50%", duration: 0.16, ease: "power2.out", stagger: 0.02 }, t + 0.38);
      return { dur: 0.8, cut: 0.37 }; } });

  add("wipe", { no: 19, kind: "transition", group: "장면 전환", name: "색면 와이프", src: "SELFISH 와이프 전환", desc: "색 면이 화면을 쓸고 지나가며 다음 장면을 열어요.",
    run(C, s, t) { const o = overlay(C, t, 0.52); const r = el("div", "mb-full", o, { background: s.color || C.pal.accent });
      C.tl.fromTo(r, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.25, ease: "power3.in" }, t);
      C.tl.to(r, { scaleX: 0, transformOrigin: "100% 50%", duration: 0.25, ease: "power3.out" }, t + 0.26);
      return { dur: 0.52, cut: 0.25 }; } });

  add("iris", { no: 20, kind: "transition", group: "장면 전환", name: "원으로 열기", src: "SELFISH 아이리스", desc: "작은 원이 커지며 새 화면이 드러나요.",
    run(C, s, t) { return { dur: 0.5, cut: 0, hidePrev: 0.5, bgDelay: 0.5,
      enter: (layer, tt, bg) => { C.tl.set(layer, { backgroundColor: bg }, tt);
        C.tl.fromTo(layer, { clipPath: "circle(0px at 540px 900px)" }, { clipPath: "circle(1300px at 540px 900px)", duration: 0.5, ease: "power2.in" }, tt);
        C.tl.set(layer, { clipPath: "none", backgroundColor: "transparent" }, tt + 0.5); } }; } });

  add("zoomThrough", { no: 21, kind: "transition", group: "장면 전환", name: "글자 속으로 줌", src: "레시피 01 글자 관통 줌 · SELFISH 줌 트랜지션", desc: "앞 글자가 화면 밖까지 커지며 지나가고, 다음 장면이 멀리서 다가와요.",
    run(C, s, t, prev) { if (prev) C.tl.to(prev, { scale: 9, opacity: 0, duration: 0.4, ease: "power3.in", transformOrigin: "540px 900px" }, t);
      return { dur: 0.85, cut: 0.38, enter: (layer, tt) => C.tl.fromTo(layer, { scale: 0.55, opacity: 0, transformOrigin: "540px 900px" }, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, tt) }; } });

  add("crash", { no: 22, kind: "transition", group: "장면 전환", name: "돌진 줌", src: "cut-the-curve 줌 관통 (음식 편 v4)", desc: "카메라가 앞 장면으로 돌진하고, 다음 장면은 작게 시작해 커지며 이어져요.",
    run(C, s, t, prev) { if (prev) C.tl.to(prev, { scale: 1.8, rotate: 6, duration: 0.25, ease: "power3.in", transformOrigin: "540px 900px" }, t);
      return { dur: 0.7, cut: 0.25, enter: (layer, tt) => C.tl.fromTo(layer, { scale: 0.62, rotate: -10, transformOrigin: "540px 900px" }, { scale: 1, rotate: 0, duration: 0.45, ease: "power3.out" }, tt) }; } });

  add("whip", { no: 23, kind: "transition", group: "장면 전환", name: "휙 넘기기", src: "SELFISH 휩 팬", desc: "화면이 흐려지며 휙 밀려나고 다음 장면이 반대쪽에서 들어와요.",
    run(C, s, t, prev) { if (prev) C.tl.to(prev, { x: -1300, filter: "blur(30px)", duration: 0.2, ease: "power3.in" }, t);
      return { dur: 0.5, cut: 0.2, enter: (layer, tt) => C.tl.fromTo(layer, { x: 1300, filter: "blur(30px)" }, { x: 0, filter: "blur(0px)", duration: 0.28, ease: "power3.out" }, tt) }; } });

  add("flip", { no: 24, kind: "transition", group: "장면 전환", name: "카드 뒤집기", src: "레시피 36 뒤집기 응용", desc: "화면이 카드처럼 돌아가고 뒷면에 다음 장면이 있어요.",
    run(C, s, t, prev) { if (prev) C.tl.to(prev, { rotateY: 90, transformPerspective: 1600, transformOrigin: "540px 900px", duration: 0.17, ease: "power2.in" }, t);
      return { dur: 0.4, cut: 0.17, enter: (layer, tt) => C.tl.fromTo(layer, { rotateY: -90, transformPerspective: 1600, transformOrigin: "540px 900px" }, { rotateY: 0, duration: 0.22, ease: "power2.out" }, tt) }; } });

  add("slices", { no: 25, kind: "transition", group: "장면 전환", name: "조각으로 터지기", src: "레시피 21 조각으로 깨지기", desc: "사진 원이 8조각으로 갈라져 사방으로 날아가요. 앞 장면에 사진 원이 있을 때.",
    run(C, s, t) { const o = overlay(C, t, 0.45); const ws = [];
      for (let i = 0; i < 8; i++) { const a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180, R = 720;
        const p = (a) => `${540 + R * Math.cos(a)}px ${800 + R * Math.sin(a)}px`;
        const w = el("div", "mb-full", o, { clipPath: `polygon(540px 800px, ${p(a0)}, ${p((a0 + a1) / 2)}, ${p(a1)})` }); w.innerHTML = discHTML(C);
        const m = (a0 + a1) / 2; ws.push(w);
        C.tl.fromTo(w, { x: 0, y: 0, rotate: 0 }, { x: Math.cos(m) * 1300, y: Math.sin(m) * 1300, rotate: (i % 2 ? 1 : -1) * 40, duration: 0.35, ease: "power3.in", transformOrigin: "540px 800px" }, t + (i % 3) * 0.015); }
      return { dur: 0.45, cut: 0.28, hidePrev: 0.01 }; } });


  // 뒤 장면 층에 잠깐 자기 배경색을 깔아 앞 장면 위로 들어오게 한다(배경 코드 효과가 깔려 있으면 색을 깔지 않는다)
  const carry = (C, layer, tt, bg, until) => { if (C.backdrop) return; C.tl.set(layer, { backgroundColor: bg }, tt); C.tl.set(layer, { backgroundColor: "transparent" }, until); };

  add("pushUp", { no: 38, kind: "transition", group: "장면 전환", name: "위로 밀어내기", src: "SELFISH 푸시 전환", desc: "다음 장면이 아래에서 올라오며 앞 장면을 위로 밀어내요. 순서 · 단계 설명에.",
    run(C, s, t, prev) { const d = 0.45; if (prev) C.tl.to(prev, { y: -1920, duration: d, ease: "power3.inOut" }, t);
      return { dur: d, cut: 0, hidePrev: d, bgDelay: d, enter: (layer, tt, bg) => { carry(C, layer, tt, bg, tt + d);
        C.tl.fromTo(layer, { y: 1920 }, { y: 0, duration: d, ease: "power3.inOut" }, tt); } }; } });

  add("crossfade", { no: 39, kind: "transition", group: "장면 전환", name: "부드럽게 겹치기", src: "SELFISH 크로스페이드", desc: "두 장면이 부드럽게 겹치며 바뀌어요. 차분한 이야기 · 감성 장면에.",
    run(C, s, t, prev) { const d = 0.55; if (prev) C.tl.to(prev, { opacity: 0, duration: d, ease: "sine.inOut" }, t);
      return { dur: d, cut: 0, hidePrev: d, bgDelay: d, enter: (layer, tt, bg) => { carry(C, layer, tt, bg, tt + d);
        C.tl.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: d, ease: "sine.inOut" }, tt); } }; } });

  add("blinds", { no: 40, kind: "transition", group: "장면 전환", name: "블라인드", src: "SELFISH 와이프 전환 응용", desc: "가로 띠가 위에서부터 차례로 닫혔다가 열리며 다음 장면이 나와요.",
    run(C, s, t) { const o = overlay(C, t, 0.8); const bars = [];
      for (let i = 0; i < 10; i++) bars.push(el("div", "", o, { position: "absolute", left: 0, top: i * 192 + "px", width: "1080px", height: "193px", background: i % 2 ? (s.color2 || C.pal.alt) : (s.color || C.pal.accent) }));
      C.tl.fromTo(bars, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.2, ease: "power2.in", stagger: 0.02 }, t);
      C.tl.to(bars, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.2, ease: "power2.out", stagger: 0.02 }, t + 0.42);
      return { dur: 0.8, cut: 0.4 }; } });

  add("glitch", { no: 41, kind: "transition", group: "장면 전환", name: "글리치로 끊기", src: "레시피 응용 · 디지털 노이즈", desc: "화면이 지직거리며 색 띠가 번쩍이고 다음 장면으로 툭 끊겨요. AI · 디지털 느낌.",
    run(C, s, t, prev) { const o = overlay(C, t, 0.36); const cols = [s.color || C.pal.accent, C.pal.alt, C.pal.light];
      const bands = [[240, 90], [610, 40], [880, 160], [1180, 60], [1500, 110]].map(([y, h], i) =>
        el("div", "", o, { position: "absolute", left: (i % 2 ? 120 : -60) + "px", top: y + "px", width: "1100px", height: h + "px", background: cols[i % 3], mixBlendMode: "difference" }));
      bands.forEach((b, i) => { C.tl.set(b, { autoAlpha: 0 }, 0); [0, 0.08, 0.16, 0.24].forEach((k, j) => { C.tl.set(b, { autoAlpha: (i + j) % 2 ? 1 : 0, x: ((i * 37 + j * 53) % 120) - 60 }, t + k); }); C.tl.set(b, { autoAlpha: 0 }, t + 0.32); });
      if (prev) [[-40, 4], [36, -3], [-70, 6], [0, 0]].forEach(([x, sk], j) => C.tl.set(prev, { x, skewX: sk }, t + j * 0.05));
      return { dur: 0.36, cut: 0.2, enter: (layer, tt) => [[50, -4], [-28, 2], [0, 0]].forEach(([x, sk], j) => C.tl.set(layer, { x, skewX: sk }, tt + j * 0.05)) }; } });

  add("shutter", { no: 42, kind: "transition", group: "장면 전환", name: "위아래 셔터", src: "SELFISH 와이프 전환 응용", desc: "위아래 판이 가운데로 탁 닫혔다 열리며 다음 장면이 나와요. 반전 · 공개 직전에.",
    run(C, s, t) { const o = overlay(C, t, 0.52); const c = s.color || C.pal.alt;
      const top = el("div", "", o, { position: "absolute", left: 0, top: 0, width: "1080px", height: "961px", background: c });
      const bot = el("div", "", o, { position: "absolute", left: 0, top: "960px", width: "1080px", height: "960px", background: c });
      C.tl.fromTo(top, { yPercent: -100 }, { yPercent: 0, duration: 0.2, ease: "power3.in" }, t);
      C.tl.fromTo(bot, { yPercent: 100 }, { yPercent: 0, duration: 0.2, ease: "power3.in" }, t);
      C.tl.to(top, { yPercent: -100, duration: 0.26, ease: "power3.out" }, t + 0.25);
      C.tl.to(bot, { yPercent: 100, duration: 0.26, ease: "power3.out" }, t + 0.25);
      return { dur: 0.52, cut: 0.22 }; } });

  add("pixels", { no: 43, kind: "transition", group: "장면 전환", name: "칸칸이 바뀌기", src: "레시피 08 타일 뒤집기 응용", desc: "화면이 네모 칸으로 쪼개져 여기저기서 칠해졌다가 다음 장면으로 바뀌어요.",
    run(C, s, t) { const o = overlay(C, t, 0.8); const cells = []; const cols = 6, rows = 10, w = 180, h = 192;
      for (let i = 0; i < cols * rows; i++) cells.push(el("div", "", o, { position: "absolute", left: (i % cols) * w + "px", top: Math.floor(i / cols) * h + "px", width: w + 1 + "px", height: h + 1 + "px", background: (i * 7) % 5 === 0 ? C.pal.alt : (s.color || C.pal.accent) }));
      const order = cells.map((c, i) => [(i * 37) % 61, c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      C.tl.fromTo(order, { scale: 0 }, { scale: 1, duration: 0.09, ease: "power2.out", stagger: 0.004 }, t);
      C.tl.to(order, { scale: 0, duration: 0.09, ease: "power2.in", stagger: 0.004 }, t + 0.42);
      return { dur: 0.8, cut: 0.36 }; } });

  add("stripes", { no: 44, kind: "transition", group: "장면 전환", name: "대각선 줄무늬 쓸기", src: "SELFISH 와이프 전환 응용", desc: "기울어진 색 줄무늬가 차례로 내려와 화면을 덮었다가 빠져나가요.",
    run(C, s, t) { const o = overlay(C, t, 0.85); const box = el("div", "", o, { position: "absolute", left: "-700px", top: "-400px", width: "2480px", height: "2720px", transform: "rotate(18deg)", transformOrigin: "50% 50%" });
      const st = []; for (let i = 0; i < 7; i++) st.push(el("div", "", box, { position: "absolute", left: i * 355 + "px", top: 0, width: "357px", height: "2720px", background: i % 2 ? (s.color2 || C.pal.alt) : (s.color || C.pal.accent) }));
      C.tl.fromTo(st, { yPercent: -100 }, { yPercent: 0, duration: 0.24, ease: "power3.in", stagger: 0.03 }, t);
      C.tl.to(st, { yPercent: 100, duration: 0.24, ease: "power3.out", stagger: 0.03 }, t + 0.44);
      return { dur: 0.85, cut: 0.42 }; } });

  add("stack", { no: 45, kind: "transition", group: "장면 전환", name: "카드처럼 쌓기", src: "레시피 응용 · 카드 스택", desc: "앞 장면이 살짝 작아지며 뒤로 물러나고, 다음 장면이 둥근 카드로 올라와 덮어요.",
    run(C, s, t, prev) { const d = 0.5; if (prev) C.tl.to(prev, { scale: 0.86, opacity: 0.35, duration: d, ease: "power3.out", transformOrigin: "540px 900px" }, t);
      return { dur: d, cut: 0, hidePrev: d, bgDelay: d, enter: (layer, tt, bg) => { carry(C, layer, tt, bg, tt + d);
        C.tl.fromTo(layer, { y: 1920, borderRadius: 80 }, { y: 0, borderRadius: 0, duration: d, ease: "power3.out" }, tt); } }; } });

  add("colorFlip", { no: 26, kind: "content", group: "장면 전환", name: "박마다 색 뒤집기", src: "SELFISH 비트 싱크 · 전면 색 반전", desc: "같은 문구가 박마다 배경색을 바꾸며 세 번 꽝꽝꽝 찍혀요.",
    run(C, L, s, t) { const T = TXT(C, L, s, { size: s.size || 150 }); const seq = [C.pal.accent, C.pal.light, C.pal.bg];
      const bt = C.beat || 0.32; // 음악이 있으면 그 노래의 한 박, 없으면 0.32초
      seq.forEach((c, k) => { const tk = t + k * bt; C.tl.set(C.bg, { backgroundColor: c }, tk);
        C.tl.set(T.box, { color: c === C.pal.light ? C.pal.bg : C.pal.fg }, tk);
        C.tl.fromTo(T.ink, { scale: 1.35 }, { scale: 1, duration: 0.18, ease: "power3.out", immediateRender: false }, tk); });
      return { dur: bt * 3, land: 0 }; } });

  // ────────── 코드 효과 (미리 렌더한 영상) ──────────
  // library/code-effects/<id>/preview.mp4 를 board/clips/<id>.mp4 로 복사해 두고(sync_clips.sh), code-effects.js 의 window.CODE_FX 로 이름·길이를 읽는다.
  // 장면 { fx: "code", code: "depth-text", text?: "참가자 문구(위에 얹기)", dur?: 초, from?: 영상 시작 초 }
  add("code", { kind: "content", group: "코드 효과", name: "코드 효과", src: "library/code-effects", desc: "Three.js·셰이더·CSS 3D 효과를 장면에 넣어요. 실제 효과가 내 장면 문구 · 고른 색으로 움직여요(C7 · C8 · C9는 예시 영상).",
    run(C, L, s, t) {
      const info = (window.CODE_FX || {})[s.code] || {};
      // 라이브: 모션 모음판 폴더에 fx/<id>/ 가 있으면 실제 효과를 내 장면 문구 · 색으로 돌린다(예시 영상이 아니라)
      const liveCfg = window.CODE_FX_READY && window.CODE_FX_LIVE && (s.sceneText || s.text) ? window.CODE_FX_LIVE(s.code, s.sceneText || s.text, C.pal || {}) : null;
      if (liveCfg) {
        const f = el("iframe", "mb-full", L, { width: W + "px", height: H + "px", border: "0", pointerEvents: "none", background: (C.pal || {}).bg || "#000" });
        f.setAttribute("scrolling", "no"); f.setAttribute("tabindex", "-1");
        f.src = "fx/" + s.code + "/index.html#" + encodeURIComponent(JSON.stringify(Object.assign({ play: 1 }, liveCfg)));
        C.tl.call(() => { try { f.contentWindow.__mbRestart && f.contentWindow.__mbRestart(); } catch (e) {} }, null, t);
        return { dur: s.dur || info.dur || 3, land: 0.3 };
      }
      const v = el("video", "mb-full", L, { objectFit: "cover", width: W + "px", height: H + "px" });
      v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = info.src || ("clips/" + s.code + ".mp4");
      if (info.poster) v.poster = info.poster;
      if (s.text && info.bgCss) Object.assign(v.style, info.bgCss);   // 위에 문구를 얹을 때 영상 속 예시 글자 가리기
      // 장면 사이용 코드 효과(셰이더 전환)는 영상에서 바뀌는 구간(clipFrom · clipDur)만 잘라 쓴다
      const from = s.from != null ? s.from : (info.clipFrom || 0);
      C.tl.call(() => { try { v.currentTime = from; v.play(); } catch (e) {} }, null, t);
      const dur = s.dur || info.clipDur || info.dur || 3;
      if (s.text) { const T = TXT(C, L, s, { size: s.size || 120, cy: s.y || 1500 });
        T.box.style.textShadow = "0 4px 24px rgba(0,0,0,.45)";
        C.tl.fromTo(T.ink, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, t + 0.3); }
      return { dur, land: 0.3 }; } });

  // ────────── 카메라 (다른 효과에 얹어 쓰는 것) ──────────
  const CAM = {
    punch: { no: 27, name: "박 타격 줌", src: "음식 편 v4 카메라 ②", desc: "글자가 박히는 순간 화면이 한 번 '쿵' 당겨졌다 돌아와요." },
    shake: { no: 28, name: "화면 흔들림", src: "레시피 40 글자 착지 충격", desc: "착지 순간 화면이 짧게 흔들려요. 한 장면에 한 번만." },
    pullback: { no: 29, name: "확 빠지며 시작", src: "음식 편 v4 카메라 ①", desc: "바짝 붙어 있던 카메라가 확 빠지며 장면이 시작돼요." },
    push: { no: 30, name: "천천히 밀고 들어가기", src: "SELFISH 슬로 푸시 인", desc: "읽는 동안 카메라가 천천히 다가가 긴장을 만들어요." },
  };
  function shake(C, t, amp, n) {
    for (let k = 0; k < n; k++) C.tl.to(C.cam, { x: (k % 2 ? -1 : 1) * amp * (1 - k / n), y: (k % 3 - 1) * amp * 0.5 * (1 - k / n), duration: 0.033, ease: "none" }, t + k * 0.033);
    C.tl.to(C.cam, { x: 0, y: 0, duration: 0.05 }, t + n * 0.033);
  }
  // land: 글자가 박히는 시각(초). 박 타격 줌 · 흔들림은 이때 맞춘다.
  function applyCam(C, cam, t, land, end) {
    const list = [].concat(cam || []);
    if (!list.includes("pullback") && !list.includes("push")) C.tl.set(C.dolly, { scale: 1, rotate: 0 }, t);
    list.forEach((c) => {
      if (c === "pullback") C.tl.fromTo(C.dolly, { scale: 1.8, rotate: -6, transformOrigin: "540px 900px" }, { scale: 1, rotate: 0, duration: 0.9, ease: "power3.inOut", immediateRender: false }, t);
      if (c === "push") C.tl.fromTo(C.dolly, { scale: 1, rotate: 0, transformOrigin: "540px 900px" }, { scale: 1.15, rotate: 0, duration: Math.max(0.3, end - land), ease: "power2.in", immediateRender: false }, land);
      if (c === "punch") C.tl.fromTo(C.punch, { scale: 1.14, rotate: -2, transformOrigin: "540px 900px" }, { scale: 1, rotate: 0, duration: 0.3, ease: "expo.out", immediateRender: false }, land);
      if (c === "shake") shake(C, land, 18, 6);
    });
  }

  // 번호 붙은 이름: 「2 글자 슬램」, 「C1 입체 적층 글자」, 「27 박 타격 줌」
  const numName = (o, fallback) => o ? ((o.no != null ? o.no + " " : "") + o.name) : fallback;
  function stepName(s) {
    if (s.fx === "code") return numName((window.CODE_FX || {})[s.code], "코드 효과 " + s.code);
    return numName(FX[s.fx], s.fx);
  }

  // 전환이 뒤 장면을 몇 초 뒤에 시작하는지(cut) 미리 알아보기 — 버리는 타임라인에 한 번 돌려 본다
  function cutOf(f, s, C) {
    const dry = gsap.timeline({ paused: true });
    const r = f.run(Object.assign({}, C, { tl: dry, over: document.createElement("div") }), s, 0, null);
    dry.kill();
    return r.cut;
  }

  // ── 실행기: steps(장면 목록)을 한 무대에 이어 붙여 반복 재생 타임라인을 만든다 ──
  // ctx.beat(초)가 있으면 박자에 맞춘다: 장면이 바뀌는 순간(전환의 cut 포함)과 박 타격 줌 · 흔들림이 박 위에 온다.
  // ctx.beat가 없으면 예전과 똑같이 움직인다.
  // ctx.backdrop(코드 효과 id)이 있으면 그 영상을 영상 전체 배경으로 깐다(예: mesh-gradient, point-wave).
  function build(stage, steps, ctx, opts) {
    opts = opts || {};
    stage.innerHTML = "";
    const bg = el("div", "mb-bg", stage);
    let backdrop = null;
    if (ctx.backdrop) {
      const info = (window.CODE_FX || {})[ctx.backdrop] || {};
      backdrop = el("video", "mb-full", stage, { objectFit: "cover" });
      backdrop.muted = true; backdrop.loop = true; backdrop.playsInline = true; backdrop.preload = "auto";
      backdrop.src = info.src || ("clips/" + ctx.backdrop + ".mp4");
      if (info.bgCss) Object.assign(backdrop.style, info.bgCss);   // 미리보기 영상 속 예시 글자 가리기
      stage.classList.add("mb-has-bd");
    }
    const cam = el("div", "mb-full", stage), dolly = el("div", "mb-full", cam), punch = el("div", "mb-full", dolly), over = el("div", "mb-full mb-over", cam);
    // 모션 모음판은 반복 재생, 본편(HyperFrames)은 loop:false로 한 번만
    const tl = opts.loop === false ? gsap.timeline({ paused: true }) : gsap.timeline({ repeat: -1, repeatDelay: 0.7, paused: true });
    const C = Object.assign({}, ctx, { bg, cam, dolly, punch, over, tl });
    const beat = ctx.beat > 0 ? ctx.beat : 0;
    const onBeat = (x) => beat ? Math.ceil(x / beat - 1e-6) * beat : x;   // x 이후 가장 가까운 박
    tl.set([dolly, punch], { scale: 1, rotate: 0, transformOrigin: "540px 900px" }, 0);
    tl.set(cam, { x: 0, y: 0 }, 0);
    if (backdrop) tl.call(() => { try { backdrop.currentTime = 0; backdrop.play(); } catch (e) {} }, null, 0);
    let t = 0, prev = null, enter = null, prevHandled = false, bgDelay = 0, afterTransition = false;
    const marks = [];
    steps.forEach((s) => {
      const f = FX[s.fx];
      if (!f) throw new Error("모르는 효과: " + s.fx);
      if (f.kind === "transition") {
        // 박자 모드: 뒤 장면이 시작되는 순간(cut)이 박 위에 오도록 전환 시작을 늦춘다(앞 장면이 그만큼 더 머문다)
        if (beat) { const cut0 = cutOf(f, s, C); t = onBeat(t + cut0) - cut0; }
        const r = f.run(C, s, t, prev);
        if (prev) { tl.set(prev, { autoAlpha: 0 }, t + (r.hidePrev != null ? r.hidePrev : r.cut)); prevHandled = true; }
        enter = r.enter || null; bgDelay = r.bgDelay || 0;
        marks.push({ t, label: s.label || "", fx: numName(f, s.fx), kind: "전환" });
        t += r.cut; afterTransition = true;
      } else {
        if (beat && !afterTransition) t = onBeat(t);   // 장면 → 장면으로 바로 넘어갈 때도 박 위에서 바뀐다
        const layer = el("div", "mb-full mb-layer", punch);
        tl.set(layer, { autoAlpha: 0 }, 0); tl.set(layer, { autoAlpha: 1 }, t);
        if (prev && !prevHandled) tl.set(prev, { autoAlpha: 0 }, t);
        const bgc = s.bg || C.pal.bg;
        if (!backdrop) tl.set(bg, { backgroundColor: bgc }, t + bgDelay);
        if (enter) enter(layer, t, bgc);
        const before = new Set(tl.getChildren(false, true, true));
        const r = f.run(C, layer, s, t);
        // 박자 모드 + 박 타격 줌 · 흔들림: 글자가 박히는 순간이 박 위에 오도록 효과 전체를 조금 늦춘다
        let shift = 0;
        const cams = [].concat(s.cam || []);
        if (beat && r.land > 0 && (cams.includes("punch") || cams.includes("shake"))) {
          shift = onBeat(t + r.land) - (t + r.land);
          if (shift > 1e-4) tl.getChildren(false, true, true).forEach((ch) => { if (!before.has(ch)) ch.startTime(ch.startTime() + shift); });
        }
        // sub: 가격 조건처럼 반드시 같이 보여야 하는 작은 문구 (움직임이 끝나면 나타남)
        if (s.sub) { const sb = textBox(layer, s.sub, { cy: s.subY || (s.y || 900) + 230, size: s.subSize || 40, color: s.subColor || s.color || C.pal.fg });
          sb.box.style.fontWeight = 800; sb.box.style.letterSpacing = "-0.01em";
          C.tl.fromTo(sb.ink, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, t + shift + r.dur); }
        const codeTr = s.fx === "code" && ((window.CODE_FX || {})[s.code] || {}).use === "transition";
        const end = t + shift + r.dur + (s.hold != null ? s.hold : codeTr ? 0 : 0.7);
        applyCam(C, s.cam, t, t + shift + r.land, end);
        const camNames = cams.map((c) => CAM[c] && numName(CAM[c])).filter(Boolean);
        marks.push({ t, label: s.label || "", fx: stepName(s) + (camNames.length ? " + " + camNames.join(" + ") : ""), kind: codeTr ? "전환" : "장면", land: t + shift + r.land });
        t = end; prev = layer; enter = null; prevHandled = false; bgDelay = 0; afterTransition = false;
      }
    });
    if (beat) t = onBeat(t);
    if (opts.loop !== false) tl.set({}, {}, t);
    return { tl, marks, total: t, C, beat };
  }

  // 효과 하나만 보여 줄 때 쓰는 기본 장면
  function demoSteps(key, sample, pal) {
    if (key.startsWith("cam-")) {
      const c = key.slice(4);
      if (c === "pullback") return [{ fx: "hold", text: sample.hook, cam: ["pullback"], hold: 0.9 }];
      if (c === "push") return [{ fx: "slam", text: sample.hook, cam: ["push"], hold: 1.6 }];
      return [{ fx: "slam", text: sample.hook, cam: [c], hold: 0.9 }];
    }
    const f = FX[key];
    if (f.kind === "transition") {
      const first = key === "slices" ? { fx: "pop", hold: 0.5 } : { fx: "hold", text: sample.hook, hold: 0.5 };
      return [first, { fx: key }, { fx: "slam", text: sample.word, bg: pal.accent, hold: 0.8 }];
    }
    if (key === "roll" || key === "dominoDigits") return [{ fx: key, hold: 1.0 }];
    if (key === "swap") return [{ fx: "swap", words: sample.swap, before: sample.swapBefore }];
    if (key === "colorFlip") return [{ fx: "colorFlip", text: sample.cta, hold: 0.3 }];
    if (f.group === "사진·제품") return [{ fx: key, text: sample.word, hold: 0.9 }];
    return [{ fx: key, text: sample.hook, hold: 1.0 }];
  }

  window.MotionBoard = { FX, CAM, build, demoSteps, textBox, disc, textIn, shake, add, fitText, typeOn, typeBox, addCarets, stepName, numName, W, H };
})();
