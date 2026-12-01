/* TrustSAS study page: the pilot with participants of sas_v6 (protocol section 16.5), short version, third version of the page.
   One page in two looks that the participant chooses: the night shift (dark) and the coffee break (light). The questions are the same.
   A static page. Answers stay in this browser and leave it only as the results file the participant sends.
   The items come from items_public.js, which holds no answer key; only the three practice items below are scored here.
   What is shown as a rule or an alarm is the item's text, set the same way for every form. The readings carry plain names,
   which s12a_short.py puts into every form alike; the page changes no text. */
(function () {
  "use strict";
  var IT = window.STUDY_ITEMS, FORMS = IT.forms, PAGE = "3", KEY = "sas_v6_s12a_" + IT.version + "_page" + PAGE;
  var QS = location.search;
  var REVIEW = /[?&]review=1/.test(QS);
  var PNUM = (function () { var m = /[?&]p=(\d{1,2})(?=&|$)/.exec(QS), n = m ? parseInt(m[1], 10) : 0; return n >= 1 && n <= 99 ? n : null; })();
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var KEYS_OK = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  var main = document.getElementById("main");
  // ---------------------------------------------------------------- the two looks
  var TKEY = "sas_v6_s12a_look", ROOT = document.documentElement, cheered = false;
  var LOOKS = {
    dark: { name: "Night shift", icon: "moon", h1: ["Take the ", "night shift", "."], lead: "Tonight it sends you ", fact: "one sitting", start: "Start the shift", done: "Shift complete. Thank you!" },
    light: { name: "Coffee break", icon: "cup", h1: ["Take a ", "coffee break", "."], lead: "Over one coffee it shows you ", fact: "one coffee", start: "Start the break", done: "Break over. Thank you!" }
  };
  function look() { return ROOT.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function paint(t) {
    if (t === "light") ROOT.setAttribute("data-theme", "light"); else ROOT.removeAttribute("data-theme");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#f6efe6" : "#070b18");
    Array.prototype.forEach.call(document.querySelectorAll("[data-look]"), function (b) {
      var on = b.getAttribute("data-look") === t; b.className = on ? "on" : ""; b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  // The look at the start: the one in the link, else the one this person chose before, else by the clock of the device
  // (6:00 to 17:59 the coffee break, 18:00 to 5:59 the night shift).
  var LOOK_FROM = (function () {
    var m = /[?&]theme=(light|dark)(?=&|$)/.exec(QS), t = m ? m[1] : null, from = "link", h;
    if (!t) { try { t = localStorage.getItem(TKEY); } catch (e) { t = null; } from = "choice"; }
    if (t !== "light" && t !== "dark") { h = new Date().getHours(); t = h >= 6 && h < 18 ? "light" : "dark"; from = "clock"; }
    paint(t);
    return from;
  })();
  var STEPS = ["welcome", "system", "brief", "practice", "introA", "A", "introB", "B", "introC", "C", "D", "about", "finish"];
  var PARTS = [["A", "Rules"], ["B", "Alarms"], ["C", "Your call"]];
  var TOTAL = IT.A.length + IT.B.length + IT.C.length;
  var LEVELS = [["mild", "slightly"], ["moderate", "moderately"], ["elevated", "strongly"], ["extreme", "extremely"]];
  var LIDX = { mild: 1, moderate: 2, elevated: 3, extreme: 4 }, ADV = { mild: "slightly", moderate: "moderately", elevated: "strongly", extreme: "extremely" };
  var t0 = 0, hidden = 0, timers = [], keys = {};
  var S = load() || fresh();
  if (!S.at) S.at = {};
  if (!S.help) S.help = {};
  if (!S.bq) S.bq = 1;
  S.theme = look();
  if (S.step > 0 && S.step < STEPS.length - 1) { S.resumed += 1; save(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) hidden += 1; });
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    var t = e.target && e.target.tagName;
    if (t === "TEXTAREA" || t === "INPUT") return;
    var f = keys[e.key.toLowerCase()];
    if (f) { e.preventDefault(); f(); }
  });

  // ---------------------------------------------------------------- state
  function fresh() {
    return { study: IT.study, items_version: IT.version, page: PAGE, dev: !!IT.dev, review: REVIEW, participant: null, seed: null, row: null, rotation: null,
             order: null, started_at: null, finished_at: null, step: 0, tut: 0, resumed: 0, screen: null, background: {}, practice: [], A: [], B: [], C: [],
             at: {}, bq: 1, theme: look(), theme_from: LOOK_FROM, theme_switches: 0, help: {}, comments: {}, D: {} };
  }
  function load() { try { var t = localStorage.getItem(KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* the page works without storage */ } }
  function next() { S.step += 1; save(); render(); }
  // Nobody types a number: the moment of the start, to the millisecond, names the participant and seeds the order of the items.
  // The row of the rotation comes from the link (?p=2) when the author wants the three rows used equally, otherwise from the seed.
  function enrol() {
    var now = new Date(), iso = now.toISOString(), n;
    S.started_at = iso; S.participant = iso.replace(/[-:.Z]/g, "").replace("T", "-");
    S.seed = n = now.getTime() % 100000000;
    S.row = PNUM ? (PNUM - 1) % FORMS.length : n % FORMS.length; S.rotation = PNUM ? "link" : "time";
    S.screen = { w: window.innerWidth, h: window.innerHeight, touch: "ontouchstart" in window };
    S.order = { A: shuffled(IT.A.length, n * 10 + 1), B: shuffled(IT.B.length, n * 10 + 2), C: shuffled(IT.C.length, n * 10 + 3) };
  }
  // ---------------------------------------------------------------- stepping back inside a part
  // S.at[part] is the question on the screen (none: the first one not answered). An answer seen again can be kept or changed;
  // the file keeps the first answer, the time of the first answer, the number of looks and the number of changes.
  function cur(part) { var a = S.at[part]; return a == null ? S[part].length : Math.min(a, S[part].length); }
  function goTo(part, k, q) { S.at[part] = k; S.bq = q || 1; save(); render(); }
  function backTo(part) {
    return function () { S.step = STEPS.indexOf(part); S.at[part] = Math.max(0, S[part].length - 1); S.bq = part === "B" ? 2 : 1; save(); render(); };
  }
  function commit(part, k, base, field, value) {             // value undefined: the answer is kept as it was
    var e = S[part][k], t = ms();
    if (!e) { base[field] = value; base.ms = t; base.hidden = hidden; base.visits = 1; base.changes = 0; S[part][k] = base; }
    else {
      e.visits += 1; e.ms_again = (e.ms_again || 0) + t;
      if (value !== undefined && e[field] !== value) { if (!("first" in e)) e.first = e[field]; e.changes += 1; e[field] = value; }
    }
    goTo(part, k + 1);
  }
  function nav(back, keep) {
    var b = null, f = null;
    if (back) { keys.arrowleft = back; b = go("Previous question", back, "ghost", "arrowL", true); b.setAttribute("data-back", "1"); }
    if (keep) { keys.enter = keep; keys.arrowright = keep; f = go("Keep my answer", keep, "ghost keep", "arrowR"); f.setAttribute("data-keep", "1"); }
    return b || f ? el("div", { "class": "qnav" }, b || el("span"), f) : null;
  }
  function setLook(t) {
    if (t === look()) return;
    paint(t);
    try { localStorage.setItem(TKEY, t); } catch (e) { /* the look is not remembered */ }
    S.theme = t; S.theme_from = "choice"; S.theme_switches = (S.theme_switches || 0) + 1; save();
    if (STEPS[S.step] === "welcome" || STEPS[S.step] === "finish") render();
  }
  function lookButtons(cls) {
    return el("div", { "class": cls, role: "group", "aria-label": "Look of the page" }, ["dark", "light"].map(function (t) {
      var on = look() === t;
      return el("button", { type: "button", "data-look": t, "class": on ? "on" : "", "aria-pressed": on ? "true" : "false", title: LOOKS[t].name, onclick: function () { setLook(t); } },
        ic(LOOKS[t].icon), el("span", { text: LOOKS[t].name }));
    }));
  }
  function again(e) { return e ? el("span", { "class": "note again", text: "Your answer is marked. Keep it or change it." }) : null; }

  // ---------------------------------------------------------------- helpers
  function el(tag, attrs) {
    var e = document.createElement(tag), i;
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] == null) return;
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    for (i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(e, x); });
    else e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  function p(text, cls) { return el("p", { text: text, "class": cls }); }
  function panel(cls) { return el("div", { "class": "panel " + (cls || "") }, Array.prototype.slice.call(arguments, 1)); }
  function later(fn, t) { var id = setTimeout(fn, t); timers.push(id); return id; }
  function show() {
    main.textContent = "";
    main.appendChild(el("div", { "class": "enter" }, Array.prototype.slice.call(arguments)));
    window.scrollTo(0, 0); t0 = performance.now(); hidden = 0;
  }
  function ms() { return Math.round(performance.now() - t0); }
  function rnd(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffled(n, seed) { var a = [], r = rnd(seed), i, j, x; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function formOf(item) { return FORMS[(item.index + S.row) % FORMS.length]; }

  var ICONS = {
    moon: '<path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"/>',
    cup: '<path d="M5 9h11v4.500a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.500a2.500 2.500 0 0 1 0 5H16"/><path d="M8.500 3c0 1 1 1.200 1 2.200s-1 1.200-1 2.200M12.500 3c0 1 1 1.200 1 2.200s-1 1.200-1 2.200"/>',
    net: '<circle cx="12" cy="5" r="2.500"/><circle cx="5" cy="19" r="2.500"/><circle cx="19" cy="19" r="2.500"/><path d="M12 7.500v4M12 11.500l-5.300 5.400M12 11.500l5.300 5.400"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><path d="M12 12l6.300-6.300"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    pencil: '<path d="M4 20l1-4L16.500 4.500l3 3L8 19z"/><path d="M14 7l3 3"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>', arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    bellOff: '<path d="M6 16v-5a6 6 0 0 1 9.5-4.9M18 11v5l1.5 2H8"/><path d="M10 20.5a2 2 0 0 0 4 0"/><path d="M4 3l16 18"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.5 6.2A9.6 9.6 0 0 1 12 6c5 0 8.5 4 9.5 6-.4.9-1.2 2-2.3 3.1"/><path d="M6.6 7.7C4.6 9 3.2 10.8 2.5 12c1 2 4.500 6 9.500 6 1.300 0 2.500-.3 3.500-.7"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a1 1 0 0 1 1-1h9"/>',
    cursor: '<path d="M6 3l12 9-5.2 1 3 6-2.4 1.2-3-6L6 18z"/>', send: '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.100 1-1.100 1.700M12 17h.01"/>',
    alert: '<path d="M12 3.5l9.500 16.500h-19z"/><path d="M12 10v4.500M12 17.500h.01"/>',
    shield: '<path d="M12 3l7 3v5c0 4.500-3 8.200-7 10-4-1.800-7-5.500-7-10V6z"/>', shieldOk: '<path d="M12 3l7 3v5c0 4.500-3 8.200-7 10-4-1.800-7-5.500-7-10V6z"/><path d="M8.800 12l2.300 2.400 4.200-4.600"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>', bolt: '<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>', layers: '<path d="M12 4l9 4.500-9 4.500-9-4.500z"/><path d="M3 13l9 4.500 9-4.500"/>'
  };
  function ic(name, cls) {
    var s = el("span", { "class": "ic " + (cls || ""), "aria-hidden": "true" });
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + "</svg>";
    return s;
  }
  function kbd(k) { return KEYS_OK ? el("kbd", { text: k }) : null; }
  function go(label, fn, cls, icon, iconFirst) {
    return el("button", { "class": cls || "go", type: "button", onclick: fn }, iconFirst && icon ? ic(icon) : null, el("span", { text: label }), !iconFirst && icon ? ic(icon) : null);
  }
  function ans(label, icon, cls, key, fn, sub) {
    if (key) keys[key] = fn;
    return el("button", { "class": "ans " + (cls || ""), type: "button", "data-ans": "1", onclick: fn }, icon ? ic(icon) : null,
      el("span", { "class": "al" }, el("b", { text: label }), sub ? el("small", { text: sub }) : null), key ? kbd(key.toUpperCase()) : null);
  }
  function bars(n, cls) { var b = el("span", { "class": "bars " + (cls || ""), "aria-hidden": "true" }), i; for (i = 1; i <= 4; i++) b.appendChild(el("i", { "class": i <= n ? "on" : "" })); return b; }
  function gauge(level, dir, cls) {
    var g = el("div", { "class": "gauge " + (cls || ""), "aria-hidden": "true" }), n = LIDX[level] || 0, i;
    function c(side, mine, k) { return el("i", { "class": "c " + side + (mine && k <= n ? (k === n ? " end" : " on") : ""), style: "--d:" + k }); }
    for (i = 4; i >= 1; i--) g.appendChild(c("lo", dir === "low", i));
    g.appendChild(el("i", { "class": "mid" }));
    for (i = 1; i <= 4; i++) g.appendChild(c("hi", dir === "high", i));
    return g;
  }
  function header(where) {
    var pr = document.getElementById("prog"), name = STEPS[S.step], past = S.step > STEPS.indexOf("C");
    pr.textContent = "";
    PARTS.forEach(function (g) {
      var n = IT[g[0]].length, d = past ? n : Math.min(n, S[g[0]].length), now = name === g[0] || name === "intro" + g[0], row = el("span", { "class": "ps" }), i,
          c = name === g[0] ? cur(g[0]) : d;
      for (i = 0; i < n; i++) row.appendChild(el("i", { "class": now && i === c ? "cur" : i < d ? "on" : "" }));
      pr.appendChild(el("div", { "class": "pg" + (now ? " now" : d >= n ? " done" : "") }, el("span", { "class": "pl", text: g[1] }), row));
    });
    document.getElementById("where").textContent = where || "";
  }
  function confetti() {
    if (RM) return;
    var box = el("div", { "class": "confetti", "aria-hidden": "true" }), cols = ["#22d3ee", "#a78bfa", "#f472b6", "#fbbf24", "#34d399"], i, r = rnd(Date.now() & 0xffff);
    for (i = 0; i < 60; i++) box.appendChild(el("i", { style: "left:" + Math.round(r() * 100) + "%;background:" + cols[i % cols.length] + ";animation-delay:" + (r() * 0.6).toFixed(2) + "s;animation-duration:" + (1.8 + r() * 1.4).toFixed(2) + "s;width:" + (6 + Math.round(r() * 6)) + "px;height:" + (10 + Math.round(r() * 10)) + "px" }));
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3800);
  }
  function countUp(node, n) {
    var txt = function (v) { return Math.round(v).toLocaleString("en-US"); }, start = performance.now(), dur = 520;
    if (RM || n === 0) { node.textContent = txt(n); return; }
    node.textContent = "0";
    (function step(now) {
      var k = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - k, 3);
      node.textContent = txt(n * e);
      if (k < 1 && node.isConnected) requestAnimationFrame(step); else node.textContent = txt(n);
    })(start);
    later(function () { node.textContent = txt(n); }, dur + 400);
  }

  // ---------------------------------------------------------------- shared pieces of a question
  function stim(tag, text, form, icon) {
    return panel("stim", el("div", { "class": "ph" }, ic(icon || "bolt"), el("span", { text: tag })), el("p", { "class": "text" + (form === "logic" ? " logic" : ""), text: text }));
  }
  function recordCard(rec, mark) {
    var rows = rec.statements.map(function (s, k) {
      return el("div", { "class": "rd " + s[2] + (mark === s[0] ? " mark" : ""), style: "--k:" + k },
        el("div", { "class": "nm" }, el("b", { text: s[0] })),
        gauge(s[1], s[2]),
        el("div", { "class": "val" }, el("b", { text: ADV[s[1]] + " " + s[2] }), el("code", { text: s[1] })));
    });
    var chips = rec.violated.length ? rec.violated.map(function (g) { return el("span", { "class": "chip", text: g }); }) : el("span", { "class": "chip none", text: "none" });
    var sub = rec.n_fields && rec.n_fields > rec.statements.length ? rec.statements.length + " of its " + rec.n_fields + " readings" : "its readings";
    return panel("record", el("div", { "class": "ph" }, ic("layers"), el("span", { text: "The flagged record" }), el("em", { text: sub })),
      el("div", { "class": "rd axis" }, el("span"), el("div", { "class": "axl" }, el("span", { "class": "lo", text: "lower" }), el("span"), el("span", { "class": "hi", text: "higher" })), el("span")),
      el("div", { "class": "rds" }, rows),
      el("div", { "class": "gline" + (mark === "groups" ? " mark" : "") }, el("span", { text: "Groups this record violates" }), el("span", { "class": "chips" }, chips)));
  }
  function skip() { return REVIEW ? el("p", { "class": "rv" }, go("Skip this part (review only)", next, "small")) : null; }
  function ruleAnswer(onanswer, chosen, foot) {
    return panel("answer", el("p", { "class": "ask", text: "Does this rule raise the alarm for this record?" }),
      el("div", { "class": "two" }, ans("Alarm", "bell", "yes" + (chosen === true ? " chosen" : ""), "y", function () { onanswer(true); }),
        ans("No alarm", "bellOff", "calm" + (chosen === false ? " chosen" : ""), "n", function () { onanswer(false); })), foot);
  }
  function ruleLayout(kick, rule, form, record, answer, mark) {
    return [el("div", { "class": "kick" }, kick), el("div", { "class": "qgrid" }, el("div", { "class": "qa" }, stim("The system's rule", rule, form), answer, reminder()), el("div", { "class": "qb" }, recordCard(record, mark)))];
  }
  function scale(n, left, right, value, onpick) {
    var row = el("div", { "class": "srow", "data-group": "1" }), i;
    function make(k) {
      return el("button", { type: "button", text: String(k), "class": value === k ? "on" : "", "aria-label": k + " of " + n, onclick: function () {
        onpick(k); Array.prototype.forEach.call(row.querySelectorAll("button"), function (b) { b.className = b.textContent === String(k) ? "on" : ""; });
      } });
    }
    for (i = 1; i <= n; i++) row.appendChild(make(i));
    return el("div", { "class": "scale s" + n }, row, el("div", { "class": "ends" }, el("span", { text: left }), el("span", { text: right })));
  }
  function pick(options, value, onpick, cls) {
    var box = el("div", { "class": "pills " + (cls || ""), "data-group": "1" });
    options.forEach(function (o) {
      var label = Array.isArray(o) ? o[0] : o, v = Array.isArray(o) ? o[1] : o;
      box.appendChild(el("button", { type: "button", text: label, "class": value === v ? "on" : "", onclick: function (e) {
        onpick(v); Array.prototype.forEach.call(box.querySelectorAll("button"), function (b) { b.className = b === e.currentTarget ? "on" : ""; });
      } }));
    });
    return box;
  }

  // ---------------------------------------------------------------- the picture of the first screen: traffic flows to the guard, one packet is flagged
  function scene() {
    var cv = el("canvas"), toast = el("div", { "class": "toast" }, el("div", { "class": "ti" }, el("i"), el("b", { text: "All normal" })),
      el("div", { "class": "th" }, ic("alert"), el("b", { text: "Flagged" }), el("span", { text: "ROBOT-2" })),
      el("div", { "class": "tr" }, el("code", { text: "connection_time" }), gauge("extreme", "low", "tiny"), el("span", { text: "extremely low" })),
      el("div", { "class": "tr" }, el("code", { text: "packets_sent" }), gauge("elevated", "high", "tiny"), el("span", { text: "strongly high" })),
      el("div", { "class": "tr" }, el("code", { text: "bytes_received" }), gauge("mild", "high", "tiny"), el("span", { text: "slightly high" })));
    var box = el("div", { "class": "scene", "aria-hidden": "true" }, cv, toast);
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1), parts = [], last = 0, tick = 0, pulse = 0, spawn = 0, bad = 2.2, r = rnd(7);
    var NODES = [["PLC-1", 0.15], ["ROBOT-2", 0.385], ["SENSOR-3", 0.615], ["PUMP-4", 0.85]];
    var PAL = {
      dark: { link: "rgba(132,145,190,.28)", ok: "34,211,238", okGlow: "#22d3ee", bad: "251,113,133", badGlow: "#fb7185", box: "rgba(16,25,54,.95)", boxLine: "rgba(96,165,250,.55)", glyph: "#bcc6ea",
              label: "rgba(135,147,192,.95)", halo: "rgba(167,139,250,.30)", haloEnd: "rgba(10,16,36,0)", arcs: ["rgba(34,211,238,.75)", "rgba(167,139,250,.6)", "rgba(244,114,182,.5)"],
              shield: ["#22d3ee", "#a78bfa", "#f472b6"], shieldGlow: "#a78bfa", tick: "#060a17" },
      light: { link: "rgba(120,90,65,.4)", ok: "79,70,229", okGlow: "#4f46e5", bad: "225,29,72", badGlow: "#e11d48", box: "rgba(255,253,249,.97)", boxLine: "rgba(124,58,237,.5)", glyph: "#5a4636",
               label: "rgba(110,88,70,.95)", halo: "rgba(124,58,237,.20)", haloEnd: "rgba(246,239,230,0)", arcs: ["rgba(79,70,229,.75)", "rgba(124,58,237,.6)", "rgba(219,39,119,.5)"],
               shield: ["#4f46e5", "#7c3aed", "#db2777"], shieldGlow: "#7c3aed", tick: "#ffffff" }
    };
    function size() { W = box.clientWidth; H = box.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function hub() { return [W * (W < 520 ? 0.5 : 0.47), H * (W < 520 ? 0.4 : 0.5)]; }
    function pt(i, t) {
      var h = hub(), x0 = W * 0.09 + 26, y0 = H * NODES[i][1], x1 = x0 + (h[0] - x0) * 0.55, x2 = x0 + (h[0] - x0) * 0.5, u = 1 - t;
      return [u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * h[0], u * u * u * y0 + 3 * u * u * t * y0 + 3 * u * t * t * h[1] + t * t * t * h[1]];
    }
    function rr(x, y, w, h, q) { ctx.beginPath(); ctx.moveTo(x + q, y); ctx.arcTo(x + w, y, x + w, y + h, q); ctx.arcTo(x + w, y + h, x, y + h, q); ctx.arcTo(x, y + h, x, y, q); ctx.arcTo(x, y, x + w, y, q); ctx.closePath(); }
    function glyph(k, x, y) {
      ctx.beginPath();
      if (k === 0) { ctx.rect(x - 9, y - 7, 18, 14); ctx.moveTo(x - 5, y - 2); ctx.lineTo(x + 5, y - 2); ctx.moveTo(x - 5, y + 3); ctx.lineTo(x + 2, y + 3); }
      else if (k === 1) { ctx.moveTo(x - 9, y + 8); ctx.lineTo(x - 3, y - 4); ctx.lineTo(x + 6, y - 7); ctx.moveTo(x + 6, y - 7); ctx.lineTo(x + 10, y - 2); ctx.moveTo(x + 6, y - 7); ctx.lineTo(x + 3, y - 1); ctx.moveTo(x - 12, y + 8); ctx.lineTo(x - 5, y + 8); }
      else if (k === 2) { ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.moveTo(x, y); ctx.lineTo(x + 5, y - 5); }
      else { ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.moveTo(x - 13, y); ctx.lineTo(x - 8, y); ctx.moveTo(x + 8, y); ctx.lineTo(x + 13, y); ctx.moveTo(x - 3, y - 3); ctx.lineTo(x + 3, y + 3); ctx.moveTo(x + 3, y - 3); ctx.lineTo(x - 3, y + 3); }
      ctx.stroke();
    }
    function draw(dt) {
      var h = hub(), i, k, q, a, C = PAL[look()];
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1.4;
      for (i = 0; i < NODES.length; i++) {                                    // the links
        ctx.beginPath(); q = pt(i, 0); ctx.moveTo(q[0], q[1]);
        for (k = 1; k <= 24; k++) { q = pt(i, k / 24); ctx.lineTo(q[0], q[1]); }
        ctx.strokeStyle = C.link; ctx.setLineDash([3, 7]); ctx.lineDashOffset = -tick * 14; ctx.stroke(); ctx.setLineDash([]);
      }
      parts.forEach(function (o) {                                           // the packets, each with a short tail
        for (k = 5; k >= 0; k--) {
          var t = o.t - k * 0.022; if (t < 0) continue;
          q = pt(o.i, t);
          ctx.beginPath(); ctx.arc(q[0], q[1], (o.bad ? 5.5 : 3.6) * (1 - k * 0.13), 0, Math.PI * 2);
          ctx.fillStyle = o.bad ? "rgba(" + C.bad + "," + (0.95 - k * 0.16) + ")" : "rgba(" + C.ok + "," + (0.9 - k * 0.16) + ")";
          if (k === 0) { ctx.shadowColor = o.bad ? C.badGlow : C.okGlow; ctx.shadowBlur = 14; }
          ctx.fill(); ctx.shadowBlur = 0;
        }
      });
      for (i = 0; i < NODES.length; i++) {                                    // the machines
        q = pt(i, 0); var x = W * 0.09, y = q[1];
        rr(x - 26, y - 24, 52, 48, 13); ctx.fillStyle = C.box; ctx.fill(); ctx.strokeStyle = C.boxLine; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.strokeStyle = C.glyph; ctx.lineWidth = 1.7; ctx.lineCap = "round"; ctx.lineJoin = "round"; glyph(i, x, y - 3);
        ctx.fillStyle = C.label; ctx.font = "600 9px ui-monospace, Consolas, monospace"; ctx.textAlign = "center"; ctx.fillText(NODES[i][0], x, y + 17);
      }
      var hot = Math.min(1, pulse), R = Math.min(W, H) * 0.17;
      a = ctx.createRadialGradient(h[0], h[1], R * 0.2, h[0], h[1], R * 2.1);    // the guard
      a.addColorStop(0, hot > 0.02 ? "rgba(" + C.bad + "," + (0.34 * hot + 0.1) + ")" : C.halo); a.addColorStop(1, C.haloEnd);
      ctx.fillStyle = a; ctx.beginPath(); ctx.arc(h[0], h[1], R * 2.1, 0, Math.PI * 2); ctx.fill();
      for (k = 0; k < 3; k++) {
        ctx.beginPath(); ctx.arc(h[0], h[1], R * (1.12 + k * 0.2), tick * (0.5 + k * 0.25) * (k % 2 ? -1 : 1), tick * (0.5 + k * 0.25) * (k % 2 ? -1 : 1) + Math.PI * (1.1 - k * 0.25));
        ctx.strokeStyle = C.arcs[k]; ctx.lineWidth = 2 - k * 0.4; ctx.stroke();
      }
      if (hot > 0.02) { ctx.beginPath(); ctx.arc(h[0], h[1], R * (1 + (1 - hot) * 1.6), 0, Math.PI * 2); ctx.strokeStyle = "rgba(" + C.bad + "," + hot * 0.8 + ")"; ctx.lineWidth = 2; ctx.stroke(); }
      var s = R * 0.82;
      ctx.beginPath(); ctx.moveTo(h[0], h[1] - s); ctx.lineTo(h[0] + s * 0.8, h[1] - s * 0.62); ctx.lineTo(h[0] + s * 0.8, h[1] - s * 0.02);
      ctx.bezierCurveTo(h[0] + s * 0.8, h[1] + s * 0.55, h[0] + s * 0.36, h[1] + s * 0.86, h[0], h[1] + s * 1.04);
      ctx.bezierCurveTo(h[0] - s * 0.36, h[1] + s * 0.86, h[0] - s * 0.8, h[1] + s * 0.55, h[0] - s * 0.8, h[1] - s * 0.02); ctx.lineTo(h[0] - s * 0.8, h[1] - s * 0.62); ctx.closePath();
      a = ctx.createLinearGradient(h[0] - s, h[1] - s, h[0] + s, h[1] + s); a.addColorStop(0, C.shield[0]); a.addColorStop(0.55, C.shield[1]); a.addColorStop(1, C.shield[2]);
      ctx.fillStyle = a; ctx.shadowColor = hot > 0.02 ? C.badGlow : C.shieldGlow; ctx.shadowBlur = 26; ctx.fill(); ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.moveTo(h[0] - s * 0.34, h[1] + s * 0.02); ctx.lineTo(h[0] - s * 0.06, h[1] + s * 0.3); ctx.lineTo(h[0] + s * 0.4, h[1] - s * 0.24);
      ctx.strokeStyle = C.tick; ctx.lineWidth = Math.max(3, s * 0.13); ctx.stroke();
      if (toast.className.indexOf("show") >= 0 && W >= 520) {                 // from the guard to the alarm it writes
        ctx.beginPath(); ctx.moveTo(h[0] + R * 1.2, h[1]); ctx.lineTo(W * 0.66, h[1]); ctx.strokeStyle = "rgba(" + C.bad + ",.7)"; ctx.setLineDash([4, 6]); ctx.lineDashOffset = -tick * 30; ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
      }
      if (dt === null) return;
      tick += dt; pulse = Math.max(0, pulse - dt * 0.55); spawn -= dt; bad -= dt;
      if (spawn <= 0) { parts.push({ i: Math.floor(r() * NODES.length), t: 0, v: 0.26 + r() * 0.16, bad: false }); spawn = 0.3 + r() * 0.3; }
      if (bad <= 0) { parts.push({ i: 1, t: 0, v: 0.3, bad: true }); bad = 6.5; }
      parts = parts.filter(function (o) {
        o.t += o.v * dt;
        if (o.t >= 1 && o.bad) { pulse = 1; toast.className = "toast show"; setTimeout(function () { toast.className = "toast"; }, 4300); }
        return o.t < 1;
      });
    }
    function frame(ts) {
      if (!cv.isConnected) return;
      if (box.clientWidth !== W || box.clientHeight !== H) size();
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      if (W) draw(dt);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(function (ts) {
      if (!cv.isConnected) return;
      size();
      if (RM) { parts = [{ i: 0, t: 0.35, bad: false }, { i: 2, t: 0.6, bad: false }, { i: 3, t: 0.2, bad: false }, { i: 1, t: 0.8, bad: true }]; pulse = 0.8; toast.className = "toast show"; draw(null); }
      else { parts = [{ i: 0, t: 0.55, v: 0.3, bad: false }, { i: 2, t: 0.3, v: 0.34, bad: false }, { i: 3, t: 0.7, v: 0.28, bad: false }, { i: 0, t: 0.1, v: 0.36, bad: false }, { i: 1, t: 0.45, v: 0.3, bad: true }]; bad = 8.3; frame(ts); }
    });
    return box;
  }

  // ---------------------------------------------------------------- welcome
  var EX = {
    logic: "attack :- obs(packets_sent,elevated,high), violated(g2).",
    "fixed wording": "Raise an attack alarm for a flagged record when the count \"packets_sent\" is strongly high and some field of requirement group g2 (\"receive_jitter\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record if the count \"packets_sent\" is strongly high and requirement group g2 is violated."
  };
  var WAYS = { logic: "Logic", "fixed wording": "Sentence", "language model": "Freer sentence" };
  var PRACTICE = [
    { id: "P1", form: "fixed wording", rule: EX["fixed wording"], mark: "groups",
      record: { statements: [["packets_sent", "elevated", "high"], ["total_bytes", "mild", "high"], ["receive_jitter", "moderate", "high"], ["connection_time", "mild", "low"]], violated: ["g1", "g2"] }, fires: true,
      why: "“packets_sent” is strongly high, and g2 is among the groups this record violates. Both conditions are true, so the rule raises the alarm." },
    { id: "P2", form: "logic", rule: "attack :- obs(connection_time,moderate,low).", mark: "connection_time",
      record: { statements: [["packets_sent", "mild", "high"], ["receive_jitter", "mild", "low"], ["connection_time", "extreme", "low"]], violated: ["g3"] }, fires: false,
      why: "The rule asks for connection_time at exactly moderate, that is moderately low. The record shows extreme, that is extremely low. The level must match exactly, so there is no alarm." },
    { id: "P3", form: "language model", rule: "An attack alarm is raised for a flagged record if the jitter \"receive_jitter\" is moderately high and requirement group g1 is violated.", mark: "groups",
      record: { statements: [["receive_jitter", "moderate", "high"], ["packets_sent", "mild", "high"], ["total_bytes", "mild", "low"], ["connection_time", "elevated", "low"]], violated: ["g2", "g3"] }, fires: false,
      why: "“receive_jitter” is moderately high, so the first condition is true. But g1 is not among the groups this record violates. One condition is false, so there is no alarm." }
  ];

  function welcome() {
    header("");
    function begin() { enrol(); next(); }
    var L = LOOKS[look()], start = go(L.start, begin, "go xl", "arrowR");
    keys.enter = begin;
    function fact(icon, a, b) { return el("div", { "class": "fact" }, ic(icon), el("b", { text: a }), el("span", { text: b })); }
    show(IT.dev ? el("div", { "class": "dev", text: "Test version with stand-in items. Not for participants." }) : null,
      el("section", { "class": "hero" },
        el("div", { "class": "htext" },
          el("span", { "class": "eyebrow" }, el("i"), "A short study · about 15 minutes"),
          el("h1", null, L.h1[0], el("em", { text: L.h1[1] }), L.h1[2]),
          p("A security system guards a factory network. " + L.lead + TOTAL + " alarms and rules. Can you read them?", "lead"),
          el("div", { "class": "facts" }, fact("clock", "15 minutes", L.fact), fact("cursor", "Only clicks", "no typing, no test of you"), fact("eyeOff", "Anonymous", "no name, nothing to fill in")),
          el("div", { "class": "lookrow" }, el("span", { text: "Pick your look" }), lookButtons("look")),
          el("div", { "class": "startrow" }, start),
          el("p", { "class": "consent" }, "Starting means you agree to take part. Your answers are used for academic research only. Your clicks and their timing are recorded. They stay in this browser until you send a small file at the end. Close the page to stop at any time. Results are reported as counts in a research paper, and a comment may be quoted without a name.")),
        scene()));
  }

  // ---------------------------------------------------------------- a small stage that plays a few steps in a loop
  // Inside the box, an element with data-at="k" is shown from step k on (until data-to, if it has one), and an element with
  // data-hot="j k" is lit at the steps j and k. The line under the stage says what the step shows; a mark jumps to a step.
  function play(box, caps, ms) {
    var n = caps.length, k = 0, hold = 0, cap = el("p", { "class": "scap" }), dots = el("div", { "class": "sdots" });
    function set(i) {
      k = i; box.setAttribute("data-step", String(i));
      Array.prototype.forEach.call(box.querySelectorAll("[data-at]"), function (e) {
        var a = +e.getAttribute("data-at"), to = e.hasAttribute("data-to") ? +e.getAttribute("data-to") : n;
        e.classList.toggle("in", i >= a && i <= to);
      });
      Array.prototype.forEach.call(box.querySelectorAll("[data-hot]"), function (e) { e.classList.toggle("hot", (" " + e.getAttribute("data-hot") + " ").indexOf(" " + i + " ") >= 0); });
      Array.prototype.forEach.call(dots.children, function (b, j) { b.className = j === i ? "on" : j < i ? "was" : ""; });
      cap.textContent = ""; add(cap, [el("b", { text: String(i + 1) }), el("span", { text: caps[i] })]);
    }
    caps.forEach(function (c, j) { dots.appendChild(el("button", { type: "button", "aria-label": "Step " + (j + 1), title: "Step " + (j + 1), onclick: function () { hold = performance.now() + 7000; set(j); } })); });
    function tick() { if (!box.isConnected) return; if (performance.now() >= hold) set((k + 1) % n); later(tick, k === n - 1 ? ms * 1.7 : ms); }
    if (RM) {
      set(n - 1); cap.textContent = ""; cap.className = "scap all"; dots.hidden = true;
      add(cap, el("ol", null, caps.map(function (c) { return el("li", { text: c }); })));
    } else { set(0); later(tick, ms); }
    return el("div", { "class": "sfoot" }, cap, dots);
  }

  // ---------------------------------------------------------------- boxes that start open: Important, Reminder
  var OPENED = {};
  function fold(id, title, icon, body, cls) {
    var sum = el("summary", null, ic(icon), el("span", { text: title }), el("small", { "class": "tap", "aria-hidden": "true" }), el("i", { "class": "chev", "aria-hidden": "true" }));
    var d = el("details", { "class": "remind " + (cls || ""), "data-fold": id }, sum, body);
    d.open = !!OPENED[id];
    sum.addEventListener("click", function () { if (!d.open) { S.help[id] = (S.help[id] || 0) + 1; save(); } });
    d.addEventListener("toggle", function () { OPENED[id] = d.open; });
    return d;
  }
  function names() { return p("In a name: rate = per second · gap = time between two packets · jitter = how uneven the timing is · loss = packets that did not arrive · data = the content carried.", "hint"); }
  function qa(pairs) { return el("dl", { "class": "qa2" }, pairs.map(function (x) { return el("div", null, el("dt", { text: x[0] }), el("dd", { text: x[1] })); })); }
  function how(list) { return el("ol", { "class": "how" }, list.map(function (t) { return el("li", { text: t }); })); }
  function words() { return el("div", { "class": "words" }, LEVELS.map(function (lv, i) { return el("span", null, bars(i + 1), el("code", { text: lv[0] }), el("i", { text: "= " + lv[1] })); })); }
  function reminder() {
    return fold("rA", "Reminder", "question", [
      how(["Read the rule. Which reading does it name, and which level?", "Find that reading in the flagged record.", "Everything matches exactly: Alarm. Anything does not match: No alarm."]),
      p("If the rule names a group, such as g2, look at “Groups this record violates”.", "hint"), words(), names()]);
  }
  function reminderB() {
    return fold("rB", "Reminder", "question", [
      how(["The alarm is the system's description of one flagged record.", "Question 1: find the reading named in the question inside the alarm. Choose the level the alarm gives for it. If the alarm gives none, choose “The alarm does not say”.",
           "Question 2: judge from the alarm alone. “I cannot tell” is a fair answer."]), words(), names()]);
  }
  function reminderC() {
    return fold("rC", "Reminder", "question", [
      how(["Accept means: from now on the rule handles the records it matches alone. Nobody looks at them.", "Red number: normal records the rule would stop by mistake. Lower is better.",
           "Green number: of 100 later records of its attack, how many the rule catches. Higher is better.", "There is no right or wrong answer. Decide as you would on the job."])]);
  }

  // ---------------------------------------------------------------- how the system works, and what the study asks
  function system() {
    header("How it works");
    keys.enter = next;
    var N = [["net", "Factory network", "machines send data"], ["radar", "Detector", "flags what is unusual"], ["chat", "Alarm", "the record in words"],
             ["user", "Operator", "confirms or rejects"], ["pencil", "New rule", "learned from confirmed cases"], ["bolt", "Rule works alone", "after it passed a test"]];
    var flow = el("div", { "class": "flow" }, el("div", { "class": "loop", "data-hot": "5" }, el("span", { text: "next time the rule answers the alarm, no person needed" })),
      N.map(function (x, i) {
        return el("div", { "class": "fnode" + (i === 3 ? " me" : ""), "data-at": String(i), "data-hot": String(i) }, i === 3 ? el("em", { text: "you" }) : null, ic(x[0]), el("b", { text: x[1] }), el("small", { text: x[2] }),
          i < N.length - 1 ? el("i", { "class": "wire", "data-hot": String(i + 1) }, el("i")) : null);
      }));
    var box = el("div", { "class": "sys" });
    box.appendChild(flow);
    box.insertBefore(play(box, ["Machines in a factory send data all day.", "A detector watches the data. What looks unusual is flagged.",
      "The system describes the flagged record in words. That text is an alarm.", "A person, the operator, reads the alarm and decides: attack or not.",
      "When the operator has confirmed the same kind of attack several times, the system writes a rule for it.",
      "The rule is tested. If it passes, it handles such records alone, and the operator has less to do."], 3000), flow);
    function card(x) {
      return el("div", { "class": "pcard" }, el("div", { "class": "mi", "aria-hidden": "true" }, ic(x[2]), el("i", { "class": "arr" }), el("span", { "class": "end " + x[4] }, ic(x[3]))),
        el("span", { "class": "eyebrow" }, el("i"), "Part " + x[0] + " · " + x[1]), el("b", { text: x[5] }), el("small", { text: x[6] }));
    }
    show(el("div", { "class": "kick" }, el("span", { "class": "eyebrow" }, el("i"), "Before you start")),
      el("h2", { text: "How the system works" }), p("A security system guards a factory network. This is its loop, in six steps.", "lead"),
      el("div", { "class": "sysw" }, box,
        el("div", { "class": "you" }, el("i", { "class": "tail", "aria-hidden": "true" }),
          el("div", { "class": "yhead" }, el("span", { "class": "yic" }, ic("user")),
            el("div", null, el("h3", { text: "In this study, you are the operator." }), p("We want to find out one thing: can a person read what the system writes? There are three short parts."))),
          el("div", { "class": "parts3" }, [
            ["1", "Rules", "list", "bell", "ring", "Does the rule raise the alarm?", "You see a rule and a flagged record. We learn if people can tell when a rule applies."],
            ["2", "Alarms", "chat", "question", "float", "What does the alarm say?", "You read an alarm. We learn if people read it the way the system meant it."],
            ["3", "Your call", "pencil", "check", "beat", "Accept a new rule, or reject it?", "The system shows a rule it learned. We learn which rules people would trust."]].map(card)),
          p("Rules and alarms are written in three different ways. We compare which way is easiest to read. This is not a test of you.", "hint"))),
      el("div", { "class": "navrow end" }, go("Continue", next, "go xl", "arrowR")));
  }

  // ---------------------------------------------------------------- the briefing: three pictures to try
  function slideLevels() {
    var cap = el("p", { "class": "cap" }), g = el("div", { "class": "gauge big" }), cells = [], touched = false, k = 2;
    var seq = [["high", 1], ["high", 2], ["high", 3], ["high", 4], ["low", 1], ["low", 2], ["low", 3], ["low", 4]];
    var wd = el("div", { "class": "words big" }, LEVELS.map(function (lv, j) { return el("span", { "data-n": String(j + 1) }, bars(j + 1), el("code", { text: lv[0] }), el("i", { text: "= " + lv[1] })); }));
    function set(dir, n) {
      cells.forEach(function (c) { c.b.className = "c " + (c.dir === "low" ? "lo" : "hi") + (c.dir === dir && c.n <= n ? (c.n === n ? " end" : " on") : ""); });
      cap.textContent = "";
      add(cap, [el("code", { text: "packets_sent" }), " is ", el("b", { "class": dir, text: LEVELS[n - 1][1] + " " + dir }), ". The system's own word for this step is ", el("code", { text: LEVELS[n - 1][0] }), "."]);
      Array.prototype.forEach.call(wd.children, function (w, j) { w.className = j === n - 1 ? "on" : ""; });
    }
    function cell(dir, n) {
      var b = el("button", { type: "button", "class": "c", style: "--d:" + n, "aria-label": LEVELS[n - 1][1] + " " + dir, onclick: function () { touched = true; set(dir, n); } });
      cells.push({ b: b, dir: dir, n: n }); return b;
    }
    var i; for (i = 4; i >= 1; i--) g.appendChild(cell("low", i));
    g.appendChild(el("i", { "class": "mid" }));
    for (i = 1; i <= 4; i++) g.appendChild(cell("high", i));
    set("high", 3);
    function tick() { if (touched) return; k = (k + 1) % seq.length; set(seq[k][0], seq[k][1]); later(tick, 1000); }
    if (!RM) later(tick, 1500);
    return { title: "A reading is compared with normal",
      text: ["A record is one conversation between two machines. The system sums it up in a few readings, such as packets_sent (the number of packets sent).",
             "For every reading it shows one thing: is it lower or higher than normal, and how far. There are four steps."],
      important: [["What is a record?", "One conversation between two machines on the network, summed up in a few numbers."],
                  ["What is a reading?", "One of these numbers, for example packets_sent, the number of packets a machine sent."],
                  ["How are the names written?", "As plain words joined by underscores, like packets_sent or connection_time. A name is written the same way everywhere."],
                  ["Lower or higher than what?", "Than what is normal for this machine. The line in the middle is normal."],
                  ["Why two words for one step?", "The system has its own word for each step: mild = slightly, moderate = moderately, elevated = strongly, extreme = extremely. You will meet both."]],
      body: [el("div", { "class": "rd demo" }, el("div", { "class": "nm" }, el("b", { text: "packets_sent" }), el("small", { text: "one reading of a record" }))),
        el("div", { "class": "axl wide" }, el("span", { "class": "lo", text: "← lower than normal" }), el("span", { "class": "no", text: "normal" }), el("span", { "class": "hi", text: "higher than normal →" })), g, cap, wd,
        el("p", { "class": "try" }, ic("cursor"), "Tap a block to try it")] };
  }
  function slideGroups() {
    var cap = el("p", { "class": "cap" }), row, touched = false, chipsBox = el("span", { "class": "chips" }), box2, badge2;
    var picks = el("div", { "class": "pills sm" });
    function frow(name, level, dir) { return el("div", { "class": "rd mini " + dir }, el("div", { "class": "nm" }, el("b", { text: name })), gauge(level, dir, "tiny"), el("div", { "class": "val" }, el("code", { text: level }))); }
    function grp(name, rows, violated) {
      var bd = el("span", { "class": "badge", text: violated ? "violated" : "fine" });
      return { box: el("div", { "class": "grp" + (violated ? " bad" : "") }, el("div", { "class": "gh" }, el("b", { text: name }), bd), rows), badge: bd };
    }
    function set(n) {
      var f = frow("receive_jitter", LEVELS[n - 1][0], "high"); f.className += " me"; row.parentNode.replaceChild(f, row); row = f;
      box2.className = "grp" + (n >= 2 ? " bad" : ""); badge2.textContent = n >= 2 ? "violated" : "fine";
      Array.prototype.forEach.call(picks.children, function (b, j) { b.className = j === n - 1 ? "on" : ""; });
      chipsBox.textContent = ""; add(chipsBox, (n >= 2 ? ["g2", "g3"] : ["g3"]).map(function (x) { return el("span", { "class": "chip", text: x }); }));
      cap.textContent = n >= 2 ? "The reading is " + LEVELS[n - 1][1] + " high. That is moderately or more, so the record violates g2." : "The reading is only slightly high. Nothing in g2 is moderately off or more, so g2 is fine.";
    }
    LEVELS.forEach(function (l, j) { picks.appendChild(el("button", { type: "button", text: l[1], onclick: function () { touched = true; set(j + 1); } })); });
    var g1 = grp("g1", [frow("packets_sent", "mild", "high"), frow("total_bytes", "mild", "low")], false);
    row = frow("receive_jitter", "mild", "high");
    var g2 = grp("g2", [row], false), g3 = grp("g3", [frow("connection_time", "extreme", "low")], true);
    box2 = g2.box; badge2 = g2.badge; set(1);
    if (!RM) { later(function () { if (!touched) set(3); }, 1700); later(function () { if (!touched) set(1); }, 3600); later(function () { if (!touched) set(2); }, 5200); }
    return { title: "Readings that move together form a group",
      text: ["The system sorted the readings into groups and called them g1, g2, g3. These are only labels.",
             "When one reading of a group is moderately off or more, the record violates that group. You never work this out. Every record lists the groups it violates."],
      important: [["What is a group?", "A few readings that normally rise and fall together. The system made the groups by itself."],
                  ["What do g1, g2, g3 mean?", "Nothing more than group 1, group 2, group 3. They have no other names."],
                  ["What is jitter?", "How uneven the timing of the packets is. receive_jitter is the jitter on the receiving side."],
                  ["What does “violates” mean?", "One reading of the group is moderately, strongly or extremely off, so the usual pattern of the group is broken."],
                  ["Do I have to work this out?", "No. Every record shows the line “Groups this record violates”. You only read it."]],
      body: [el("div", { "class": "grps" }, g1.box, g2.box, g3.box), el("div", { "class": "ctl" }, el("span", { text: "Set “receive_jitter” to … high" }), picks), cap,
        el("div", { "class": "gline" }, el("span", { text: "Groups this record violates" }), chipsBox)] };
  }
  function slideRule() {
    var lv = 3, g = true, form = "fixed wording", c1 = el("li"), c2 = el("li"), out = el("div", { "class": "out" }), text = el("p", { "class": "text" }), touched = false;
    var picks = el("div", { "class": "pills sm" }), tog = el("div", { "class": "pills sm" }), tabs = el("div", { "class": "tabs" });
    function line(li, ok, t) { li.textContent = ""; li.className = ok ? "ok" : "no"; add(li, [ic(ok ? "check" : "x"), el("span", { text: t })]); }
    function set() {
      Array.prototype.forEach.call(picks.children, function (b, j) { b.className = j === lv - 1 ? "on" : ""; });
      Array.prototype.forEach.call(tog.children, function (b, j) { b.className = (j === 0) === g ? "on" : ""; });
      Array.prototype.forEach.call(tabs.children, function (b, j) { b.className = FORMS[j] === form ? "on" : ""; });
      text.textContent = EX[form]; text.className = "text" + (form === "logic" ? " logic" : "");
      line(c1, lv === 3, "packets_sent is strongly high"); line(c2, g, "the record violates g2");
      var fire = lv === 3 && g;
      out.className = "out " + (fire ? "fire" : "calm"); out.textContent = "";
      add(out, [ic(fire ? "bell" : "bellOff"), el("span", { text: fire ? "Every condition is true. Alarm." : lv !== 3 && g ? "packets_sent is " + LEVELS[lv - 1][1] + " high, not strongly high. No alarm." : "One condition is false. No alarm." })]);
    }
    FORMS.forEach(function (f) { tabs.appendChild(el("button", { type: "button", text: WAYS[f], onclick: function () { touched = true; form = f; set(); } })); });
    LEVELS.forEach(function (l, j) { picks.appendChild(el("button", { type: "button", text: l[1], onclick: function () { touched = true; lv = j + 1; set(); } })); });
    ["yes", "no"].forEach(function (t, j) { tog.appendChild(el("button", { type: "button", text: t, onclick: function () { touched = true; g = j === 0; set(); } })); });
    set();
    if (!RM) { later(function () { if (!touched) { form = "logic"; set(); } }, 2000); later(function () { if (!touched) { form = "language model"; set(); } }, 4000);
               later(function () { if (!touched) { lv = 4; set(); } }, 6000); later(function () { if (!touched) { lv = 3; form = "fixed wording"; set(); } }, 8200); }
    return { title: "A rule is an if-then",
      text: ["IF every condition is true for a record, THEN the rule raises the alarm. If one condition is false, there is no alarm.",
             "A level must match exactly. Extremely high is not strongly high."],
      important: [["What is a rule?", "An if-then that the system wrote: if a record looks like this, raise an attack alarm."],
                  ["When does a rule raise the alarm?", "Only when every one of its conditions is true for the record. One false condition means no alarm."],
                  ["Is extremely high also strongly high?", "No. The level must be exactly the one the rule names."],
                  ["Why three ways of writing?", "The system can write a rule as logic, as a fixed sentence, or as a freer sentence. Always answer from the text in front of you."]],
      body: [el("div", { "class": "rulebox" }, tabs, text),
        el("div", { "class": "twocol" },
          el("div", { "class": "ctls" }, el("span", { "class": "lbl", text: "Change the record" }), el("div", { "class": "ctl" }, el("span", { text: "packets_sent is … high" }), picks), el("div", { "class": "ctl" }, el("span", { text: "It violates g2" }), tog)),
          el("div", { "class": "chk" }, el("ul", { "class": "checks" }, c1, c2), out))] };
  }
  var SLIDES = [slideLevels, slideGroups, slideRule];
  function brief() {
    var k = Math.min(S.tut || 0, SLIDES.length - 1), s = SLIDES[k](), last = k === SLIDES.length - 1;
    header("Briefing");
    function fwd() { if (last) { S.tut = SLIDES.length; next(); } else { S.tut = k + 1; save(); render(); } }
    keys.enter = fwd; keys.arrowright = fwd;
    if (k > 0) keys.arrowleft = function () { S.tut = k - 1; save(); render(); };
    show(el("div", { "class": "slide" },
      el("div", { "class": "stext" }, el("span", { "class": "eyebrow" }, el("i"), "Briefing · " + (k + 1) + " of " + SLIDES.length), el("h2", { text: s.title }), s.text.map(function (t) { return p(t); }),
        fold("imp" + k, "Important", "alert", qa(s.important), "imp"),
        el("div", { "class": "navrow" },
          k > 0 ? go("Back", keys.arrowleft, "ghost", "arrowL", true) : null,
          go(last ? "Try three examples" : "Next", fwd, "go", "arrowR"),
          el("div", { "class": "dots" }, SLIDES.map(function (x, j) { return el("i", { "class": j === k ? "on" : j < k ? "was" : "" }); })))),
      panel("sbody", s.body)));
  }

  // ---------------------------------------------------------------- practice
  function practice() {
    var k = S.practice.length, it = PRACTICE[k];
    if (!it) return next();
    header("Practice");
    var kick = [el("span", { "class": "eyebrow" }, el("i"), "Practice · " + (k + 1) + " of " + PRACTICE.length), el("span", { "class": "note", text: "the right answer is shown" })];
    var answer = ruleAnswer(function (a) {
      var t = ms(), ok = a === it.fires;
      S.practice.push({ id: it.id, answer: a, correct: ok, ms: t }); save();
      keys = {}; keys.enter = render;
      var fb = panel("answer fb " + (ok ? "good" : "bad"), el("p", { "class": "verdict" }, ic(ok ? "check" : "x"), el("span", { text: ok ? "Right." : "Not quite." })),
        p("The answer is " + (it.fires ? "Alarm." : "No alarm.") + " " + it.why), go("Continue", render, "go", "arrowR"));
      show(ruleLayout(kick, it.rule, it.form, it.record, fb, it.mark));
    });
    show(ruleLayout(kick, it.rule, it.form, it.record, answer));
  }

  // ---------------------------------------------------------------- before each part: a short animation of what is coming
  function mrow(name, level, dir, hot) {
    return el("div", { "class": "rd mini " + dir, "data-hot": hot || null }, el("div", { "class": "nm" }, el("b", { text: name })), gauge(level, dir, "tiny"), el("div", { "class": "val" }, el("b", { text: ADV[level] + " " + dir })));
  }
  function mtitle(icon, text, cls) { return el("span", { "class": "mt " + (cls || "") }, ic(icon), text); }
  function mrec(rows, groups, ghot, at, to) {
    return el("div", { "class": "mcard mrec", "data-at": at, "data-to": to == null ? null : to }, mtitle("layers", "flagged record"), rows,
      groups ? el("div", { "class": "mg", "data-hot": ghot || null }, el("span", { text: "violates" }), groups.map(function (g) { return el("span", { "class": "chip", text: g }); })) : null);
  }
  function tk(ok, at, to) { var s = ic(ok ? "check" : "x", "tk " + (ok ? "ok" : "no")); s.setAttribute("data-at", at); if (to != null) s.setAttribute("data-to", to); return s; }
  function cond(text, marks, cls) { return el("div", { "class": "cond " + (cls || "") }, el("span", { text: text }), marks ? el("span", { "class": "tks" }, marks) : null); }
  function fake(label, icon, cls) { return el("span", { "class": "fbtn " + (cls || "") }, icon ? ic(icon) : null, el("b", { text: label })); }
  function storyBox(stage, caps) {
    var box = el("div", { "class": "story" }, mtitle("bolt", "What is coming"), stage);
    box.appendChild(play(box, caps, 2700));
    return box;
  }
  function sceneRule() {
    return storyBox(el("div", { "class": "sstage" },
      el("div", { "class": "sgrid" },
        el("div", { "class": "slot" },
          mrec([mrow("packets_sent", "elevated", "high", "1 2"), mrow("connection_time", "mild", "low")], ["g1", "g2"], "1 2", "0", "2"),
          mrec([mrow("packets_sent", "extreme", "high", "3"), mrow("connection_time", "mild", "low")], ["g1", "g2"], null, "3")),
        el("div", { "class": "mcard mrule", "data-at": "1" }, mtitle("bolt", "the rule"),
          cond("IF packets_sent is strongly high", [tk(true, "1", "2"), tk(false, "3")]),
          cond("AND the record violates g2", [tk(true, "1")]),
          cond("THEN raise the alarm", null, "then"))),
      el("div", { "class": "slot c" },
        el("div", { "class": "verd fire", "data-at": "2", "data-to": "2" }, ic("bell"), el("b", { text: "Alarm" })),
        el("div", { "class": "verd calm", "data-at": "3", "data-to": "3" }, ic("bellOff"), el("b", { text: "No alarm" })),
        el("div", { "class": "choice", "data-at": "4" }, fake("Alarm", "bell"), fake("No alarm", "bellOff")))),
      ["A flagged record arrives.", "A rule checks it. Is every condition true?", "Both are true. The rule raises the alarm.",
       "Another record. Here one condition is false. No alarm.", "Your turn. For each rule and record you choose: Alarm or No alarm."]);
  }
  function sceneAlarm() {
    return storyBox(el("div", { "class": "sstage" },
      el("div", { "class": "sgrid" },
        mrec([mrow("packets_sent", "elevated", "high", "2 3"), mrow("connection_time", "mild", "low"), mrow("bytes_received", "moderate", "high")], null, null, "0"),
        el("div", { "class": "mcard malarm", "data-at": "1" }, mtitle("alert", "the alarm"),
          el("p", { "class": "mtext" }, "This flagged record deviates from normal: the count ", el("mark", { "data-hot": "2 3" }, "\"packets_sent\" is strongly high"),
            "; the duration \"connection_time\" is slightly low; the volume \"bytes_received\" is moderately high."))),
      el("div", { "class": "slot c" },
        el("div", { "class": "mq", "data-at": "2", "data-to": "3" }, el("span", null, "What does the alarm say about ", el("code", { text: "packets_sent" }), "?"),
          el("div", { "class": "mtiles" }, LEVELS.map(function (l, j) { return el("span", { "class": "mtile", "data-hot": j === 2 ? "3" : null, text: l[1] }); }), el("i", { text: "high" }))),
        el("div", { "class": "choice", "data-at": "4" }, fake("an attack", "alert"), fake("not an attack", "shieldOk"), fake("I cannot tell", "question")))),
      ["A flagged record arrives.", "The system describes it in words. This text is the alarm.", "Question 1 asks about one reading of the record.",
       "You find it in the alarm and choose what the alarm says about it.", "Question 2: from the alarm alone, would you call the record an attack?"]);
  }
  function sceneCall() {
    function meter(cls, n, label, w) { return el("div", { "class": "meter " + cls }, el("b", { text: n }), el("span", { text: label }), el("i", { style: "--w:" + w + "%" })); }
    return storyBox(el("div", { "class": "sstage" },
      el("div", { "class": "confs", "data-at": "0" }, [0, 1, 2].map(function () { return el("span", { "class": "conf" }, ic("layers"), ic("check", "ok")); }), el("small", { text: "confirmed by the operator" })),
      el("div", { "class": "mcard mrule", "data-at": "1" }, mtitle("pencil", "a new rule"), cond("IF packets_sent is strongly high", null), cond("THEN raise the alarm", null, "then")),
      el("div", { "class": "mtest", "data-at": "2" }, meter("bad", "120", "of 100,000 normal records stopped by mistake", 12), meter("good", "80", "of 100 attack records caught", 80)),
      el("div", { "class": "slot c" },
        el("div", { "class": "choice", "data-at": "3", "data-to": "3" }, fake("Accept", "check"), fake("Reject", "x")),
        el("div", { "class": "verd auto", "data-at": "4" }, ic("bolt"), el("b", { text: "an accepted rule works alone" })))),
      ["The operator confirmed the same kind of attack several times.", "From these cases the system learns a new rule.", "The rule is tried on old traffic. Two numbers show how it did.",
       "You decide: accept the rule, or reject it.", "An accepted rule works alone. Nobody checks what it stops."]);
  }
  function intro(no, title, lead, points, art, before) {
    return function () {
      var back = before && S[before].length ? go("Back", backTo(before), "ghost", "arrowL", true) : null;
      header("");
      keys.enter = next;
      if (back) { keys.arrowleft = backTo(before); back.setAttribute("data-back", "1"); }
      show(el("div", { "class": "intro" }, el("div", { "class": "bigno", "aria-hidden": "true", text: "0" + no }),
        el("div", { "class": "ihead" }, el("span", { "class": "eyebrow" }, el("i"), "Part " + no + " of 3"), el("h2", { text: title }), p(lead, "lead")),
        art(),
        el("div", { "class": "ibody" }, el("ul", { "class": "pts" }, points.map(function (x) { return el("li", null, ic(x[0]), el("span", { text: x[1] })); })),
          el("div", { "class": "navrow" }, back, go("Begin", next, "go xl", "arrowR")))));
    };
  }

  function partA() {
    var k = cur("A");
    if (k >= IT.A.length) return next();
    var it = IT.A[S.order.A[k]], form = formOf(it), e = S.A[k];
    function put(a) { commit("A", k, { id: it.id, form: form, order: k + 1 }, "answer", a); }
    header("Rule " + (k + 1) + " of " + IT.A.length);
    var foot = nav(k > 0 ? function () { goTo("A", k - 1); } : null, e ? function () { put(undefined); } : null);
    show(ruleLayout([el("span", { "class": "eyebrow" }, el("i"), "Part 1 · rule " + (k + 1) + " of " + IT.A.length), again(e)], it.forms[form], form, it.record,
      ruleAnswer(put, e ? e.answer : null, foot)), skip());
  }

  function partB() {
    var k = cur("B");
    if (k >= IT.B.length) return next();
    var it = IT.B[S.order.B[k]], form = formOf(it), e = S.B[k], box = panel("answer bq"), q1 = null, v0 = performance.now();
    var first = e ? { level: e.level, direction: e.direction, not_said: e.not_said, ms: e.ms_read } : null;
    header("Alarm " + (k + 1) + " of " + IT.B.length);
    function same(a, b) { return a.level === b.level && a.direction === b.direction && a.not_said === b.not_said; }
    function leave(judgement) {                               // judgement undefined: the answers are kept as they were
      var t = ms(), j;
      if (!e) {
        S.B[k] = { id: it.id, form: form, order: k + 1, level: first.level, direction: first.direction, not_said: first.not_said, ms_read: first.ms,
                   judgement: judgement, ms_judgement: t, hidden: hidden, visits: 1, changes: 0 };
        if (q1 && !same(q1, first)) { S.B[k].first = { level: q1.level, direction: q1.direction, not_said: q1.not_said }; S.B[k].changes = 1; }
      } else {
        e.visits += 1; e.ms_again = (e.ms_again || 0) + Math.round(performance.now() - v0);
        j = judgement === undefined ? e.judgement : judgement;
        if (!same(e, first) || j !== e.judgement) {
          if (!e.first) e.first = { level: e.level, direction: e.direction, not_said: e.not_said };
          if (!("judgement" in e.first)) e.first.judgement = e.judgement;
          e.changes += 1; e.level = first.level; e.direction = first.direction; e.not_said = first.not_said; e.judgement = j;
        }
      }
      goTo("B", k + 1);
    }
    function answer(level, direction) {
      var a = { level: level, direction: direction, not_said: level === null, ms: first ? first.ms : ms() };
      if (!e && !q1) q1 = a;
      first = a; second();
    }
    function side(d) {
      var order = d === "low" ? [3, 2, 1, 0] : [0, 1, 2, 3];
      return el("div", { "class": "side " + d }, el("span", { "class": "sl", text: d === "low" ? "lower than normal" : "higher than normal" }),
        el("div", { "class": "tiles" }, order.map(function (i) {
          var on = first && !first.not_said && first.level === LEVELS[i][0] && first.direction === d;
          return el("button", { type: "button", "class": "lv" + (on ? " chosen" : ""), "data-ans": "1", style: "--h:" + (i + 1), onclick: function () { answer(LEVELS[i][0], d); } }, el("i"), el("b", { text: LEVELS[i][1] }), el("code", { text: LEVELS[i][0] }));
        })));
    }
    function one() {
      keys = {}; box.textContent = ""; box.className = "panel answer bq"; t0 = performance.now();
      add(box, [el("span", { "class": "qno", text: "Question 1 of 2" }),
        el("p", { "class": "ask" }, "What does this alarm say about ", el("code", { "class": "tg", text: it.target }), "?"),
        el("div", { "class": "lvpick" }, side("low"), el("span", { "class": "nrm", "aria-hidden": "true" }), side("high")),
        el("button", { type: "button", "class": "ans slim" + (first && first.not_said ? " chosen" : ""), "data-ans": "1", onclick: function () { answer(null, null); } }, ic("question"), el("span", { "class": "al" }, el("b", { text: "The alarm does not say" }))),
        nav(k > 0 ? function () { goTo("B", k - 1, 2); } : null, first ? second : null)]);
    }
    function second() {
      keys = {}; box.textContent = ""; t0 = performance.now();
      var said = first.not_said ? "the alarm does not say" : ADV[first.level] + " " + first.direction;
      add(box, [el("div", { "class": "locked" }, ic("check"), el("code", { text: it.target }), el("span", { text: said })),
        el("span", { "class": "qno", text: "Question 2 of 2" }), el("p", { "class": "ask", text: "From this alarm alone, would you say the record is" }),
        el("div", { "class": "three" }, [["an attack", "attack", "alert", "bad", "1"], ["not an attack", "benign", "shieldOk", "ok", "2"], ["I cannot tell", "cannot tell", "question", "", "3"]].map(function (o) {
          return ans(o[0], o[2], o[3] + (e && e.judgement === o[1] ? " chosen" : ""), o[4], function () { leave(o[1]); });
        })),
        nav(one, e ? function () { leave(undefined); } : null)]);
      box.className = "panel answer bq pop";
    }
    if (e && S.bq === 2) second(); else one();
    show(el("div", { "class": "kick" }, el("span", { "class": "eyebrow" }, el("i"), "Part 2 · alarm " + (k + 1) + " of " + IT.B.length), again(e)),
      el("div", { "class": "qgrid b" }, el("div", { "class": "qa" }, stim("The alarm", it.forms[form], form, "alert")), el("div", { "class": "qb" }, box, reminderB())), skip());
  }

  function partC() {
    var k = cur("C");
    if (k >= IT.C.length) return next();
    var it = IT.C[S.order.C[k]], n1 = el("b"), n2 = el("b"), e = S.C[k];
    header("Decision " + (k + 1) + " of " + IT.C.length);
    function answer(a) { return function () { commit("C", k, { id: it.id, order: k + 1 }, "accept", a); }; }
    function mine(a) { return e && e.accept === a ? " chosen" : ""; }
    var ring = el("div", { "class": "ring", style: "--v:" + it.recall_percent, "aria-hidden": "true" });
    ring.innerHTML = '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" class="tr"/><circle cx="60" cy="60" r="50" class="fg" pathLength="100"/></svg>';
    var mark = Math.min(100, it.benign_per_100000 / 10);
    show(el("div", { "class": "kick" }, el("span", { "class": "eyebrow" }, el("i"), "Part 3 · decision " + (k + 1) + " of " + IT.C.length), again(e)),
      el("div", { "class": "narrow" }, stim("A rule the system learned", it.sentence),
        el("div", { "class": "tiles2" },
          panel("tile bad", el("span", { "class": "tl", text: "On normal traffic it fired on" }), el("div", { "class": "tn" }, n1, el("span", { text: "of 100,000 normal records" })),
            el("div", { "class": "track", "aria-hidden": "true" }, el("i", { style: "--w:" + mark + "%" }), el("span", { text: "0" }), el("span", { text: "1,000" }))),
          panel("tile good", el("span", { "class": "tl", text: "Of later records of its attack it caught" }), el("div", { "class": "tn" }, n2, el("span", { text: "of 100" })), ring)),
        panel("answer", el("p", { "class": "ask", text: "Would you accept this rule?" }),
          el("div", { "class": "two" }, ans("Accept", "check", "ok" + mine(true), "a", answer(true)), ans("Reject", "x", "bad" + mine(false), "r", answer(false))),
          nav(k > 0 ? function () { goTo("C", k - 1); } : null, e ? answer(undefined) : null)), reminderC()), skip());
    countUp(n1, it.benign_per_100000); countUp(n2, it.recall_percent);
  }

  // ---------------------------------------------------------------- last questions and the results file
  function partD() {
    header("Debrief");
    var d = S.D, cont = go("Continue", next, "go xl", "arrowR"), back = go("Back", backTo("C"), "ghost", "arrowL", true);
    back.setAttribute("data-back", "1");
    d.easy = d.easy || {};
    function check() { cont.disabled = !(FORMS.every(function (f) { return d.easy[f]; }) && d.preferred && d.demand); save(); }
    var cards = FORMS.map(function (f, i) {
      return panel("way", el("div", { "class": "ph" }, el("span", { "class": "wn", text: String(i + 1) }), el("span", { text: WAYS[f] })), el("p", { "class": "text ex" + (f === "logic" ? " logic" : ""), text: EX[f] }),
        el("p", { "class": "q", text: "Easy to understand?" }), scale(5, "not at all", "very", d.easy[f], function (v) { d.easy[f] = v; check(); }));
    });
    show(el("div", { "class": "kick" }, el("span", { "class": "eyebrow" }, el("i"), "Debrief · 1 of 2")),
      el("h2", { text: "Which way read best?" }), p("You saw rules and alarms written in three ways. Here is one rule in each.", "lead"),
      el("div", { "class": "ways" }, cards),
      el("div", { "class": "duo" },
        panel("", el("p", { "class": "q", text: "Which one would you want to work with?" }),
          pick([["1 · Logic", "Way 1"], ["2 · Sentence", "Way 2"], ["3 · Freer sentence", "Way 3"], ["No preference", "No preference"]], d.preferred, function (o) { d.preferred = o; check(); })),
        panel("", el("p", { "class": "q", text: "How mentally demanding was the task?" }), scale(7, "very low", "very high", d.demand, function (v) { d.demand = v; check(); }))),
      el("div", { "class": "navrow end" }, S.C.length ? back : null, cont));
    check();
  }

  function about() {
    header("Debrief");
    var b = S.background, last = el("textarea", { id: "c", placeholder: "Optional. Was anything unclear or hard?" });
    var fin = go("Finish", function () { S.comments.final = last.value.trim(); S.finished_at = new Date().toISOString(); next(); }, "go xl", "check");
    last.value = S.comments.final || "";
    function check() { fin.disabled = !(b.security_experience && b.alarm_familiarity && b.logic_familiarity); save(); }
    show(el("div", { "class": "kick" }, el("span", { "class": "eyebrow" }, el("i"), "Debrief · 2 of 2")),
      el("div", { "class": "narrow" }, el("h2", { text: "Three taps about you" }),
        el("div", { "class": "note2" }, ic("shieldOk"), el("span", { text: "These answers are used for academic research only. No name is stored, and nothing is used for any other purpose." })),
        panel("", el("p", { "class": "q", text: "Have you studied or worked with network or computer security?" }),
          pick(["Not at all", "Less than 1 year", "1 to 3 years", "More than 3 years"], b.security_experience, function (o) { b.security_experience = o; check(); })),
        panel("", el("p", { "class": "q", text: "How familiar are you with the alarms of an intrusion detection system?" }),
          scale(5, "not at all", "very", b.alarm_familiarity, function (v) { b.alarm_familiarity = v; check(); })),
        panel("", el("p", { "class": "q", text: "How familiar are you with logic rules or programming?" }),
          scale(5, "not at all", "very", b.logic_familiarity, function (v) { b.logic_familiarity = v; check(); })),
        panel("", el("label", { "class": "q", "for": "c" }, "Anything you want to tell us?"), last),
        el("div", { "class": "navrow end" }, go("Back", function () { S.comments.final = last.value.trim(); S.step = STEPS.indexOf("D"); save(); render(); }, "ghost", "arrowL", true), fin)));
    check();
  }

  function finish() {
    header("");
    var out = JSON.parse(JSON.stringify(S));
    delete out.step; delete out.tut;
    var text = JSON.stringify(out, null, 1), name = "s12a_" + S.participant + ".json";
    var area = el("textarea", { readonly: "readonly", "class": "raw" }), saved = el("span", { "class": "saved" });
    area.value = text;
    var mins = S.started_at && S.finished_at ? Math.max(1, Math.round((new Date(S.finished_at) - new Date(S.started_at)) / 60000)) : null;
    function download() {
      var a = el("a", { href: URL.createObjectURL(new Blob([text], { type: "application/json" })), download: name });
      document.body.appendChild(a); a.click(); a.remove();
      saved.textContent = "Saved as " + name + ". Look in your downloads.";
    }
    show(el("div", { "class": "narrow center fin" },
      el("div", { "class": "medal", "aria-hidden": "true" }, ic("shieldOk")), el("h2", { text: LOOKS[look()].done }),
      el("div", { "class": "stats" }, el("div", null, el("b", { text: String(TOTAL) }), el("span", { text: "alarms and rules handled" })), mins ? el("div", null, el("b", { text: String(mins) }), el("span", { text: mins === 1 ? "minute" : "minutes" })) : null),
      panel("steps2",
        el("div", { "class": "st" }, el("span", { "class": "stno", text: "1" }), el("div", null, el("b", { text: "Save your answers" }), el("span", { "class": "muted", text: "They are still only in this browser." }), go("Save the results file", download, "go", "download", true), saved)),
        el("div", { "class": "st" }, el("span", { "class": "stno", text: "2" }), el("div", null, el("b", { text: "Send the file to the person who invited you" }), el("span", { "class": "muted", text: name })))),
      el("details", { "class": "remind plain" }, el("summary", null, el("span", { text: "Saving does not work?" })), p("Copy all of the text below and send it instead."), area,
        go("Copy the text", function () { area.select(); try { document.execCommand("copy"); } catch (e) { /* the text stays selected */ } }, "ghost", "copy", true)),
      el("p", { "class": "rv" }, go("Another person takes part on this computer", function () {
        if (!window.confirm("Has the results file been saved? Starting again removes these answers from this browser.")) return;
        try { localStorage.removeItem(KEY); } catch (e) { /* nothing was stored */ }
        S = fresh(); render();
      }, "small"))));
    if (!cheered) confetti();
    cheered = true;
  }

  var SCREENS = {
    welcome: welcome, system: system, brief: brief, practice: practice,
    introA: intro(1, "Does the rule raise the alarm?", "You get " + IT.A.length + " rules. Each comes with one flagged record.",
      [["list", "Read the rule, then look at the record."], ["bell", "Every condition true: Alarm. One condition false: No alarm."],
       ["cursor", "One click answers. You can step back one question at a time."], ["eyeOff", "The right answer is no longer shown."]], sceneRule),
    A: partA,
    introB: intro(2, "What does the alarm say?", "You get " + IT.B.length + " alarms. Each describes one flagged record in full, so the texts are longer.",
      [["alert", "Question 1: what does the alarm say about one reading?"], ["question", "Question 2: would you call the record an attack? “I cannot tell” is a fair answer."]], sceneAlarm, "A"),
    B: partB,
    introC: intro(3, "Accept the rule, or reject it?", "The system learned " + IT.C.length + " new rules and asks for your approval.",
      [["check", "An accepted rule handles its records alone. That saves the operator work."], ["x", "But every normal record it stops is stopped by mistake, and nobody looks."],
       ["question", "There is no right or wrong answer here."]], sceneCall, "B"),
    C: partC, D: partD, about: about, finish: finish
  };
  function render() { timers.forEach(clearTimeout); timers = []; keys = {}; SCREENS[STEPS[S.step]](); }

  // ---------------------------------------------------------------- review only: jump to any screen (a review run is never counted)
  if (REVIEW) {
    var menu = el("details", { "class": "review" }, el("summary", { text: "Review mode · not counted" }),
      el("div", null, STEPS.map(function (s, i) {
        return el("button", { type: "button", text: s, onclick: function () {
          if (!S.participant) enrol();
          if (Array.isArray(S[s])) { S[s] = []; delete S.at[s]; }
          if (s === "brief") S.tut = 0;
          if (s === "finish" && !S.finished_at) S.finished_at = new Date().toISOString();
          S.step = i; save(); menu.open = false; render();
        } });
      }), el("button", { type: "button", text: "start over", onclick: function () { try { localStorage.removeItem(KEY); } catch (e) { /* nothing */ } S = fresh(); render(); } })));
    document.body.appendChild(menu);
    S.review = true;
  }
  (function () { var slot = document.getElementById("look"); if (slot) slot.appendChild(lookButtons("tsw")); })();
  render();
})();
