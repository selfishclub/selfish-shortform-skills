/* 모션 모음판 라이브 미리보기 — 코드 효과를 참가자 문구 · 색으로 바로 돌린다.
   효과 index.html 에서 window.FX 를 정한 바로 뒤에 읽는다.
   주소 # 뒤에 JSON 이 있을 때만 움직인다(없으면 아무것도 안 함 → HyperFrames 렌더에는 영향 없음).
     { "fx": { TEXT_LINES: [...] },   window.FX 에 덮어쓸 값
       "vars": { "--bg": "#111" },     :root CSS 변수 덮어쓰기
       "play": 1 }                     불러온 뒤 메인 타임라인을 재생(모션 모음판이 __mbRestart 로 다시 처음부터) */
(function () {
  var raw = location.hash.slice(1);
  if (!raw) return;
  var o;
  try { o = JSON.parse(decodeURIComponent(raw)); } catch (e) { return; }
  if (o.fx && window.FX) Object.assign(window.FX, o.fx);
  else if (o.fx) {
    // FX 를 정하는 스크립트보다 먼저 읽힌 경우(FX 와 메인 코드가 한 블록인 효과): 정해지는 순간 덮어쓴다
    var box;
    Object.defineProperty(window, "FX", { configurable: true, get: function () { return box; },
      set: function (v) { box = v && typeof v === "object" ? Object.assign(v, o.fx) : v; } });
  }
  if (o.vars) {
    var css = Object.keys(o.vars).map(function (k) { return k + ":" + o.vars[k] + " !important"; }).join(";");
    var st = document.createElement("style");
    st.textContent = ":root{" + css + "}";
    (document.head || document.documentElement).appendChild(st);
  }
  window.__mbLive = o;
  // HyperFrames 밖(브라우저에서 바로 열 때)에는 타임라인 보관함이 없어서 만들어 둔다
  window.__timelines = window.__timelines || {};
  if (!o.play) return;
  var want = false, ready = false;
  function tl() { var T = window.__timelines || {}; return T.main || T[Object.keys(T)[0]]; }
  function go() { var t = tl(); if (!t) return; t.pause(0); t.play(0); }
  // 모션 모음판이 장면이 시작될 때마다 부른다
  window.__mbRestart = function () { want = true; if (ready) go(); };
  window.addEventListener("load", function () {
    var start = function () {
      ready = true;
      var t = tl();
      if (t) t.pause(0);
      if (want || o.play === "auto") go();
      if (o.play === "auto" && t) t.eventCallback("onComplete", function () { setTimeout(go, 600); });
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(start, 60); });
  });
})();
