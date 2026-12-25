/* 勇者之路：學測倒數冒險（紀錄只存在這支手機） */
(function () {
  "use strict";
  var KEY = "yongzhe-v1";
  var WD = window.QUEST_WEEKS || {};
  var WEEKS = [
    [1, "2026-11-22", "2026-11-28"], [2, "2026-11-29", "2026-12-05"], [3, "2026-12-06", "2026-12-12"],
    [4, "2026-12-13", "2026-12-19"], [5, "2026-12-20", "2026-12-26"], [6, "2026-12-27", "2027-01-02"],
    [7, "2027-01-03", "2027-01-09"], [8, "2027-01-10", "2027-01-16"], [9, "2027-01-17", "2027-01-21"]
  ];
  var START = "2026-11-22", EXAM = ["2027-01-22", "2027-01-23", "2027-01-24"];
  var TARGET = 600; // 10 分鐘
  var TIERS = [
    { name: "見習生", rar: "N", line: "冒險從拿起筆的那一刻開始。", gem: "#8c96a1" },
    { name: "冒險者", rar: "N+", line: "地圖還很大，但你已經踏出村子了。", gem: "#3fa34d" },
    { name: "劍士", rar: "R", line: "每天十分鐘的揮劍，手會記得。", gem: "#1f6fd1" },
    { name: "騎士", rar: "R+", line: "不是天生強，是每天都上場。", gem: "#13a2ae" },
    { name: "隊長", rar: "SR", line: "你已經能帶著自己往前走了。", gem: "#7b4fd1" },
    { name: "守護者", rar: "SR+", line: "跨年夜也守住了自己的陣地。", gem: "#b8c4d0" },
    { name: "英雄", rar: "SSR", line: "最難的關卡，你沒有逃。", gem: "#f5b100" },
    { name: "傳說", rar: "UR", line: "訂正本裡的每一題，都是打倒過的敵人。", gem: "#ff5ea8" },
    { name: "勇者・出征", rar: "LR", line: "裝備齊了，該你上場了。", gem: "#ffd84d" }
  ];
  var LINES = [
    "今天也來打一關吧！", "十分鐘就好，先開始再說。", "錯題是寶箱，打開才拿得到經驗值。",
    "昨天的你很努力，今天換今天的你上場。", "不用一次打倒魔王，先打倒今天這幾隻。",
    "背包裡多一個單字，考場上多一分底氣。", "累了就休息，但記得回來存檔。", "慢一點沒關係，不要停就好。",
    "訂正過的題目，考場上就不會再錯。", "專心十分鐘，比發呆一小時強。", "勇者不是不怕，是怕了還是出發。",
    "今天的經驗值，明天會變成實力。", "地圖上的路，是一格一格走出來的。", "先做最小的一步，剩下的會跟上來。",
    "錯了不丟臉，錯了不改才可惜。", "今天打完，晚上睡得比較香。", "你比你以為的更能撐。",
    "一個勾，一格經驗值。", "先顧好三顆核心，其他都是加分。", "柯基說：今天也一起加油！"
  ];
  var CHEERS = ["+1 經驗值！", "漂亮！", "又一隻魔物倒下！", "存檔成功！", "穩穩的！", "柯基搖尾巴了！"];
  var SUBJ = ["國文", "英文", "數學", "社會", "自然"];
  var CORE = { cn: { n: "國文 10 分鐘", ch: "國", hint: "字音字形" }, en: { n: "英文 10 分鐘", ch: "英", hint: "讀英文雜誌" } };
  var ACH = [
    { id: "first", n: "第一個勾", d: "完成第一項任務", ic: "b_star", ok: function (t) { return t.items >= 1; } },
    { id: "all1", n: "全勾日", lv: "Lv.1", d: "一天的核心和自排任務全部完成", ic: "b_crown", ok: function (t) { return t.allDays >= 1; } },
    { id: "all2", n: "全勾日", lv: "Lv.2", d: "全勾日累積 7 天", ic: "b_crown", ok: function (t) { return t.allDays >= 7; } },
    { id: "all3", n: "全勾日", lv: "Lv.3", d: "全勾日累積 21 天", ic: "b_crown", ok: function (t) { return t.allDays >= 21; } },
    { id: "both1", n: "國英雙修", lv: "Lv.1", d: "國文英文都做到，累積 10 天", ic: "b_book", ok: function (t) { return t.both >= 10; } },
    { id: "both2", n: "國英雙修", lv: "Lv.2", d: "國文英文都做到，累積 30 天", ic: "b_book", ok: function (t) { return t.both >= 30; } },
    { id: "both3", n: "國英雙修", lv: "Lv.3", d: "國文英文都做到，累積 25 天", ic: "b_book", ok: function (t) { return t.both >= 55; } },
    { id: "boss1", n: "討伐魔王", lv: "Lv.1", d: "限時寫完 5 回學測考古題", ic: "b_chest", ok: function (t) { return t.exams >= 5; } },
    { id: "boss2", n: "討伐魔王", lv: "Lv.2", d: "限時寫完 10 回學測考古題", ic: "b_chest", ok: function (t) { return t.exams >= 10; } },
    { id: "boss3", n: "討伐魔王", lv: "Lv.3", d: "限時寫完 20 回學測考古題", ic: "b_chest", ok: function (t) { return t.exams >= 20; } },
    { id: "fix10", n: "訂正達人", d: "考古題訂正累積 10 回", ic: "clock", ok: function (t) { return t.fixN >= 10; } },
    { id: "ms5", n: "數自雙修", d: "數學、自然考古題各寫完 5 回", ic: "trophy", ok: function (t) { return t.mathN >= 5 && t.sciN >= 5; } },
    { id: "five", n: "五科都碰到", d: "同一週裡五科都有完成的任務或訂正", ic: "m_chart", ok: function (t) { return t.fiveWeek; } },
    { id: "back", n: "把它追回來", d: "完成 5 項從前一天移過來的任務", ic: "b_shoe", ok: function (t) { return t.movedDone >= 5; } },
    { id: "ny", n: "跨年也在讀", d: "拿到第 6 週（12/27–1/2）的證書", ic: "b_star", ok: function () { return !!S.certs[6]; } },
    { id: "i100", n: "百項里程碑", d: "累積完成 100 項（核心＋自排）", ic: "b_watch", ok: function (t) { return t.items >= 100; } },
    { id: "pen", n: "筆耕不輟", d: "作文累積 4 篇", ic: "b_book", ok: function (t) { return t.essays >= 4; } },
    { id: "pen2", n: "筆耕不輟", lv: "Lv.2", d: "作文累積 8 篇（考前全勤）", ic: "b_book", ok: function (t) { return t.essays >= 8; } },
    { id: "go", n: "出征", d: "拿到最後衝刺的出征證書", ic: "b_crown", ok: function () { return !!S.certs[9]; } }
  ];

  /* ---------- 儲存 ---------- */
  function blank() { return { v: 1, days: {}, timers: {}, certs: {}, ach: {} }; }
  function load() { try { var v = localStorage.getItem(KEY); if (v) { var o = JSON.parse(v); if (o && o.days) return o; } } catch (e) {} return blank(); }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("儲存失敗，手機空間可能不足"); } }
  function lget(k) { try { return localStorage.getItem(KEY + "-" + k); } catch (e) { return null; } }
  function lset(k, v) { try { if (v == null) localStorage.removeItem(KEY + "-" + k); else localStorage.setItem(KEY + "-" + k, v); } catch (e) {} }

  /* ---------- 日期 ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dk(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function pd(k) { var p = k.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function add(k, n) { var d = pd(k); d.setDate(d.getDate() + n); return dk(d); }
  function diff(a, b) { return Math.round((pd(b) - pd(a)) / 864e5); }
  function md(k) { var p = k.split("-"); return (+p[1]) + "/" + (+p[2]); }
  var WDN = ["日", "一", "二", "三", "四", "五", "六"];
  function wdn(k) { return WDN[pd(k).getDay()]; }
  function pvDate() { return lget("pvdate"); }
  // 凌晨 3 點前算前一天（熬夜讀書不會跑到隔天）
  function today() { return pvDate() || dk(new Date(Date.now() - 3 * 3600e3)); }
  function weekOf(k) { for (var i = 0; i < WEEKS.length; i++) if (k >= WEEKS[i][1] && k <= WEEKS[i][2]) return WEEKS[i]; return null; }
  function eachDay(s, e, f) { for (var k = s; k <= e; k = add(k, 1)) f(k); }

  /* ---------- 工具 ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function pick(a, seed) { return a[Math.abs(seed) % a.length]; }
  function seedOf(k) { return diff("2026-01-01", k); }
  function day(k) { return S.days[k] || (S.days[k] = {}); }
  function subjOf(t) {
    t = String(t || "");
    var m = t.match(/^\s*([^｜|:：\s]+)/); var h = m ? m[1] : "";
    if (/^(國文|國語|國|文言|作文|字音|字形|成語|默寫)/.test(h)) return "國文";
    if (/^(英文|英|單字|English)/i.test(h)) return "英文";
    if (/^(數學|數A|數B|數甲|數乙|數)/.test(h)) return "數學";
    if (/^(社會|社|歷史|地理|公民|歷|地|公)/.test(h)) return "社會";
    if (/^(自然|自|物理|化學|生物|地科|理化|物|化|生)/.test(h)) return "自然";
    return "";
  }
  function splitTask(t) {
    var s = subjOf(t); var m = String(t).match(/^\s*[^｜|]+[｜|]\s*(.*)$/);
    return { s: s, label: m ? String(t).split(/[｜|]/)[0].trim() : "", text: m ? m[1] : t };
  }

  /* ---------- 任務資料 ---------- */
  function itemText(it) { return typeof it === "string" ? it : ((it.s ? it.s + "｜" : "") + (it.x || "")); }
  var ESSAY = { at: "", s: "國文", x: "作文練習：國寫一篇，限時 80 分鐘（每週日例行）", routine: "essay" };
  function planOf(k) {
    var w = weekOf(k), p = ((w && WD[w[0]] && WD[w[0]].days && WD[w[0]].days[k]) || []).slice();
    // 每週日：作文練習（例行公事）
    if (w && pd(k).getDay() === 0 && !p.some(function (it) { return it && it.routine === "essay"; })) p.push(ESSAY);
    return p;
  }
  function tasksOf(k) {
    var out = [];
    planOf(k).forEach(function (t, i) { if (typeof t === "string" || ((!t.kind || t.kind === "task") && !t.routine)) out.push({ id: "p" + i, text: itemText(t), t: t.t, at: t.at }); });
    ((S.days[k] && S.days[k].extra) || []).forEach(function (x) { out.push({ id: x.id, text: x.text, from: x.from, added: x.added }); });
    var ts = (S.days[k] && S.days[k].ts) || {};
    out.forEach(function (t) { t.st = ts[t.id] || ""; });
    return out;
  }
  function timeline(k, interactive) {
    var plan = planOf(k), ts = (S.days[k] && S.days[k].ts) || {}, d = S.days[k] || {}, h = "";
    plan.forEach(function (it, i) {
      if (typeof it === "string") it = { x: it, kind: "task" };
      var kind = it.kind || "task", where = '<span class="when">' + esc(it.t || "") + (it.at ? "　📍" + esc(it.at) : "") + "</span>";
      if (it.routine === "essay") { h += '<div class="fixed corei essayi' + (d.essay ? " ok" : "") + '">' + where + '<span class="ftxt">✍️ ' + esc(it.x) + (d.essay ? "　✓" : "　→ 在上面「每週日作文」打勾") + "</span></div>"; return; }
      if (kind === "fixed") h += '<div class="fixed">' + where + '<span class="ftxt">' + esc(it.x) + "</span></div>";
      else if (kind === "core") {
        var ok = it.core === "all" ? (d.cn && d.en && d.err) : it.core === "cnen" ? (d.cn && d.en) : !!d[it.core];
        h += '<div class="fixed corei' + (ok ? " ok" : "") + '">' + where + '<span class="ftxt">⭐ ' + esc(it.x) + (ok ? "　✓" : "") + "</span></div>";
      } else h += taskRow({ id: "p" + i, text: itemText(it), t: it.t, at: it.at, st: ts["p" + i] || "" }, k, interactive);
    });
    ((d.extra) || []).forEach(function (x) { h += taskRow({ id: x.id, text: x.text, from: x.from, added: x.added, st: ts[x.id] || "" }, k, interactive); });
    return h;
  }
  function errN(d) { return d && d.err ? (d.err.nw || 0) + (d.err.old || 0) : 0; }
  function eventOf(k) { var w = weekOf(k); return (w && WD[w[0]] && WD[w[0]].events && WD[w[0]].events[k]) || ""; }

  /* ---------- 考前作戰（12/26–1/21）---------- */
  var BT = window.QUEST_BATTLE || { start: "2026-12-26", end: "2027-01-21", first: "math" };
  var BK = { math: { n: "數學A 學測考古題", s: "數學A", ch: "數", min: 100, col: "#e08a1e" }, sci: { n: "自然 學測考古題", s: "自然", ch: "自", min: 110, col: "#3fa34d" } };
  var BL = { fix: "考古題訂正", cn: "國文 形音義", en: "英文", essayT: "作文（週一老師出題）", essay: "作文・情意題", essayFix: "作文訂正" };
  var BH = { fix: "錯的題目逐題訂正，弄懂為止", cn: "晚上吃宵夜的時候寫，時間不拘", en: "上課的時候寫，時間不拘（沒上課的日子自己找時間）", essayT: "課堂上老師出題寫一篇", essay: "自己補寫一篇國寫情意題", essayFix: "照老師批改或自己重看後修改" };
  function isB(k) { return k >= BT.start && k <= BT.end; }
  function bKind(k) { return ((diff(BT.start, k) % 2) === 0) === (BT.first === "math") ? "math" : "sci"; }
  function isRest(k) { return (BT.rest || []).indexOf(k) >= 0; } // 考前一天：不寫考古題
  function isDouble(k) { return (BT.double || []).indexOf(k) >= 0; } // 雙打日：數學、自然各一份
  // 這天要寫的考古題（依序）：一般一科，雙打日兩科，休息日沒有
  function kindsOf(k) { if (isRest(k)) return []; var b = bKind(k); return isDouble(k) ? [b, b === "math" ? "sci" : "math"] : [b]; }
  var SL = ["exam", "exam2"], FL = ["fix", "fix2"];
  function bRoundK(k, kind) { var c = 0; eachDay(BT.start, k, function (x) { if (kindsOf(x).indexOf(kind) >= 0) c++; }); return c; }
  function bRound(k) { return bRoundK(k, bKind(k)); }
  function bItems(k) { var w = pd(k).getDay(), a = []; kindsOf(k).forEach(function (x, i) { a.push(SL[i], FL[i]); }); a.push("cn", "en"); if (w === 1) a.push("essayT", "essayFix"); if (w === 0) a.push("essay", "essayFix"); return a; }
  function bDone(d, it) { return it.indexOf("exam") === 0 ? !!(d[it] && d[it].done) : !!d[it]; }
  function bCount(k) { var d = S.days[k] || {}, a = bItems(k), n = 0; a.forEach(function (it) { if (bDone(d, it)) n++; }); return [n, a.length]; }
  // 第 n 回 → 111～115 依序輪流，每輪一「刷」
  function bYearK(k, kind) { var n = bRoundK(k, kind), y = (BT.years || [])[(n - 1) % ((BT.years || []).length || 1)]; return y ? { y: y, pass: Math.ceil(n / BT.years.length) } : null; }
  function bLabelK(k, kind) { var Y = bYearK(k, kind); return Y ? Y.y + " 學測（第 " + Y.pass + " 刷）" : "第 " + bRoundK(k, kind) + " 回"; }
  function bLabel(k) { return bLabelK(k, bKind(k)); }
  function simpleMode() { var t = today(); return t >= BT.start; } // 考前作戰起：介面簡化，不再累積證書與徽章
  function bTarget(k, slot) { var ks = kindsOf(k); return BK[ks[slot || 0] || bKind(k)].min * 60; }
  function etel(t, target) { return Math.min(target, t.acc + (t.run ? (Date.now() - t.run) / 1000 : 0)); }

  /* ---------- 週統計、證書 ---------- */
  function wstats(w) {
    var r = { bAll: 0, bDays: 0, exam: 0, math: 0, sci: 0, fix: 0, essReq: 0, ess: 0, essFix: 0, bDone: 0, bTot: 0, essay: 0, cn: 0, en: 0, err: 0, errN: 0, nw: 0, old: 0, by: {}, tDone: 0, tTot: 0, days: 0, sofar: 0, five: {} };
    var t = today();
    eachDay(w[1], w[2], function (k) {
      r.days++; if (k <= t) r.sofar++;
      var d = S.days[k] || {};
      if (d.cn) r.cn++; if (d.en) r.en++; if (d.essay) r.essay++;
      if (d.cn) r.five["國文"] = 1; if (d.en) r.five["英文"] = 1;
      if (d.err) { r.err++; r.nw += d.err.nw || 0; r.old += d.err.old || 0; (d.err.subj || []).forEach(function (s) { r.by[s] = (r.by[s] || 0) + 1; r.five[s] = 1; }); }
      if (isB(k)) {
        r.bDays++; kindsOf(k).forEach(function (kd, i) { if (d[SL[i]] && d[SL[i]].done) { r.exam++; r[kd]++; } if (d[FL[i]]) r.fix++; });
        var wd = pd(k).getDay(); if (wd === 1 || wd === 0) { r.essReq++; if (d.essayT || d.essay) r.ess++; if (d.essayFix) r.essFix++; }
        var bc = bCount(k); r.bDone += bc[0]; r.bTot += bc[1]; if (bc[0] === bc[1]) r.bAll++;
      }
      tasksOf(k).forEach(function (x) { if (x.st !== "moved") { r.tTot++; if (x.st === "done") { r.tDone++; var s = subjOf(x.text); if (s) r.five[s] = 1; } } });
    });
    r.errN = r.nw + r.old;
    return r;
  }
  // 考前作戰週（第 6 週起）：國文、英文各 6 天，考古題與訂正各 3 回；最後衝刺 5 天：國英各 4 天，考古題與訂正各 2 回
  function isBW(w) { return w[1] >= BT.start; }
  function need(w) {
    if (isBW(w)) return w[0] === 9 ? { cn: 4, en: 4, exam: 2, fix: 2 } : { cn: 6, en: 6, exam: 3, fix: 3 };
    return w[0] === 9 ? { cn: 4, en: 4, err: 4 } : { cn: 6, en: 6, err: 5 };
  }
  var NL = { cn: "國文", en: "英文", err: "錯題訂正", exam: "考古題", fix: "考古題訂正" };
  var NC = { cn: "#e0483e", en: "#1f6fd1", err: "#7b4fd1", exam: "#e08a1e", fix: "#7b4fd1" };
  var NU = { cn: "天", en: "天", err: "天", exam: "回", fix: "回" };
  function meets(w, r) { var n = need(w); for (var x in n) if ((r[x] || 0) < n[x]) return false; return true; }
  function needSum(w, r) { var n = need(w), g = 0, t = 0; for (var x in n) { g += Math.min(r[x] || 0, n[x]); t += n[x]; } return [g, t]; }
  function rankTier() { var m = 0; for (var n in S.certs) m = Math.max(m, S.certs[n].tier); return m; }
  function checkCerts() {
    var got = [], t = today();
    WEEKS.forEach(function (w) {
      if (S.certs[w[0]] || t < w[1]) return;
      if (!meets(w, wstats(w))) return;
      var tier;
      if (w[0] === 9) tier = 9;
      else { tier = 1; for (var n in S.certs) if (+n <= 8) tier++; }
      S.certs[w[0]] = { tier: tier, at: t };
      got.push(w[0]);
    });
    return got;
  }

  /* ---------- 成就 ---------- */
  function totals() {
    var r = { exams: 0, mathN: 0, sciN: 0, fixN: 0, essays: 0, items: 0, allDays: 0, both: 0, errN: 0, old: 0, errSubj: 0, movedDone: 0, fiveWeek: false }, es = {};
    Object.keys(S.days).forEach(function (k) {
      var d = S.days[k];
      if (d.cn) r.items++; if (d.en) r.items++; if (d.err) r.items++;
      if (d.cn && d.en) r.both++; if (d.essay) { r.essays++; r.items++; } if (d.essayT) { r.essays++; r.items++; } if (d.essayFix) r.items++;
      if (isB(k)) kindsOf(k).forEach(function (kd, i) { if (d[SL[i]] && d[SL[i]].done) { r.exams++; r.items++; r[kd + "N"]++; } if (d[FL[i]]) { r.fixN++; r.items++; } });
      if (isB(k)) { var bc = bCount(k); if (bc[0] === bc[1]) r.allDays++; }
      if (d.err) { r.errN += errN(d); r.old += d.err.old || 0; (d.err.subj || []).forEach(function (s) { es[s] = 1; }); }
      var ts = tasksOf(k), allT = true;
      ts.forEach(function (x) { if (x.st === "done") { r.items++; if (x.from) r.movedDone++; } if (x.st !== "done" && x.st !== "moved") allT = false; });
      if (!isB(k) && d.cn && d.en && d.err && allT) r.allDays++;
    });
    r.errSubj = Object.keys(es).length;
    WEEKS.forEach(function (w) { if (Object.keys(wstats(w).five).length >= 5) r.fiveWeek = true; });
    return r;
  }
  function checkAch() {
    var t = totals(), got = [];
    ACH.forEach(function (a) { if (!S.ach[a.id] && a.ok(t)) { S.ach[a.id] = today(); got.push(a); } });
    return got;
  }

  /* 每次動作後：存檔、檢查證書與成就 */
  var pending = [];
  function after() {
    var sm = simpleMode(), c = sm ? [] : checkCerts(), a = sm ? [] : checkAch();
    save();
    a.forEach(function (x) { pending.push({ type: "ach", a: x }); });
    c.forEach(function (n) { pending.push({ type: "cert", n: n }); });
    render();
    flush();
  }
  function flush() {
    if (!$("modal").hidden || $("party") || !pending.length) return;
    var p = pending.shift();
    if (p.type === "cert") showCert(p.n, true);
    else if (p.type === "allcore") showAllCore();
    else if (p.type === "party") showParty();
    else { toast("解鎖成就：" + p.a.n + (p.a.lv ? " " + p.a.lv : "")); setTimeout(flush, 1600); }
  }

  /* ---------- 計時器 ---------- */
  function tget(k) { var t = S.timers[k]; if (!t || t.day !== today()) return { day: today(), acc: 0, run: null }; return t; }
  function tel(t) { return Math.min(TARGET, t.acc + (t.run ? (Date.now() - t.run) / 1000 : 0)); }
  function fmt(sec) { sec = Math.max(0, Math.ceil(sec)); return pad(Math.floor(sec / 60)) + ":" + pad(sec % 60); }
  var ticker = null;
  function tick() {
    var any = false;
    ["cn", "en"].forEach(function (k) {
      var t = tget(k); if (!t.run) return; any = true;
      var e = tel(t), el = $("t-" + k), bar = $("b-" + k);
      if (el) el.textContent = fmt(TARGET - e);
      if (bar) bar.style.width = (e / TARGET * 100) + "%";
      if (e >= TARGET) { t.acc = TARGET; t.run = null; S.timers[k] = t; save(); render(); toast("時間到！按「打勾」收下經驗值"); }
    });
    SL.forEach(function (key, slot) {
      var et = S.timers[key];
      if (!(et && et.day === today() && et.run)) return;
      any = true; var tg = bTarget(today(), slot), ee = etel(et, tg), el2 = $("t-" + key), b2 = $("b-" + key);
      if (el2) el2.textContent = fmt(tg - ee); if (b2) b2.style.width = (ee / tg * 100) + "%";
      if (ee >= tg) { et.acc = tg; et.run = null; save(); render(); toast("時間到！請交卷"); }
    });
    if (!any && ticker) { clearInterval(ticker); ticker = null; }
  }
  function ensureTicker() { if (!ticker) ticker = setInterval(tick, 1000); }

  /* ---------- 畫面 ---------- */
  var view = "today", viewWeek = null, achTab = "cert";
  function render() {
    var pv = pvDate(); $("pvbar").hidden = !pv; document.body.classList.toggle("pv", !!pv); if (pv) $("pvbar").textContent = "預覽模式：日期設定為 " + pv + "（設定裡可以取消）";
    var h = "";
    if (view === "today") h = vToday(); else if (view === "week") h = vWeek(); else if (view === "map") h = vMap(); else h = vAch();
    $("app").innerHTML = h;
    var tabs = simpleMode() ? [["today", "m_task", "今日任務"], ["map", "castle", "行事曆"]] : [["today", "m_task", "今日"], ["week", "m_chart", "本週"], ["map", "castle", "地圖"], ["ach", "m_chest", "成就"]];
    if (simpleMode() && (view === "week" || view === "ach")) { view = "today"; h = vToday(); $("app").innerHTML = h; }
    $("nav").innerHTML = tabs.map(function (b) {
      return '<button data-act="nav" data-v="' + b[0] + '" class="' + (view === b[0] ? "on" : "") + '"><img src="img/' + b[1] + (b[1] === "castle" ? ".jpg" : ".png") + '" alt="">' + b[2] + "</button>";
    }).join("");
    if (tget("cn").run || tget("en").run || SL.some(function (key) { var x = S.timers[key]; return x && x.day === today() && x.run; })) ensureTicker();
  }

  function topBar() {
    var t = today(), w = weekOf(t), rk = rankTier(), pct = 0, lab = "";
    if (w) {
      var r = wstats(w), ns = needSum(w, r), got = ns[0], tot = ns[1];
      if (isB(t) && !isBW(w)) { got = 0; tot = 1; }
      pct = got / tot * 100; lab = (S.certs[w[0]] ? "本週證書已到手 ✓" : isB(t) && !isBW(w) ? "明天 12/27 起累積證書" : "本週證書 " + got + " / " + tot);
    } else lab = t < START ? "11/22 正式出發" : "冒險完成";
    return '<div class="top"><img class="crown" src="img/crownS.png" alt=""><div class="rk"><b>段位：' + (rk ? TIERS[rk - 1].name : "新手勇者") + '</b>' +
      '<div class="xp"><i style="width:' + pct + '%"></i><span>' + lab + '</span></div></div>' +
      '<button class="gear" data-act="settings" aria-label="設定">⚙</button></div>';
  }

  function vToday() {
    var t = today(), h = simpleMode() ? '<div class="top"><span style="flex:1"></span><button class="gear" data-act="settings" aria-label="設定">⚙</button></div>' : topBar();
    var left = diff(t, EXAM[0]);
    if (EXAM.indexOf(t) >= 0) return h + examView(EXAM.indexOf(t) + 1);
    if (t > EXAM[2]) return h + '<div class="exam-hero"><img src="img/back.jpg" alt=""></div><div class="panel"><div class="big-msg">冒險完成！</div><p class="empty">考完了！這段日子的每一個勾都算數，好好休息。</p></div>';
    h += '<div class="sign" data-act="pvtap"><img class="castle" src="img/castle.jpg" alt=""><small>學測倒數</small><span class="num">' + left + '</span><small>天</small></div>';
    var line = pick(LINES, seedOf(t));
    h += '<div class="scene"><img src="img/hero.jpg" alt=""><div class="bubble"><img src="img/avatar.jpg" alt=""><p><b>加油！</b><br>' + esc(line) + "</p></div></div>";
    var w = weekOf(t);
    if (isB(t)) return h + battleToday(t);
    if (!w) h += '<div class="note">冒險從 11/22 正式開始。</div>';
    else if (w[0] === 9) h += '<div class="note">🔥 最後衝刺！這 5 天三顆核心各做到 4 天以上，就拿「勇者・出征」證書。</div>';
    // 三顆核心
    var d = S.days[t] || {};
    h += '<section class="panel"><h2 class="ribbon">每天必做</h2>' + coreRow("cn", d) + coreRow("en", d) + errRow(d) + (w && pd(t).getDay() === 0 ? essayRow(d) : "") + "</section>";
    // 自排任務
    var ts = tasksOf(t);
    h += '<section class="panel"><h2 class="ribbon">今天的行程<button class="btn sm add" data-act="addtask" aria-label="加一項">＋</button></h2>';
    if (!planOf(t).length && !ts.length) {
      var hasWeek = w && WD[w[0]] && WD[w[0]].days && Object.keys(WD[w[0]].days).length;
      h += '<p class="empty">' + (hasWeek ? "今天沒有排任務，顧好三顆核心就好。" : "這週的任務還沒上傳。<br>先把三顆核心完成！也可以按 ＋ 自己加一項。") + "</p>";
    } else h += timeline(t, true);
    var ev = eventOf(t); if (ev) h += '<div class="note">📌 今天：' + esc(ev) + "</div>";
    h += "</section>";
    return h;
  }
  /* 考前作戰：今日清單 */
  function battleToday(t) {
    var d = S.days[t] || {}, K = BK[bKind(t)], c = bCount(t), dayN = diff(BT.start, t) + 1, totN = diff(BT.start, BT.end) + 1;
    var h = isRest(t) ? '<div class="note">⚔️ 考前作戰第 ' + dayN + " / " + totN + " 天：明天就上場了，今天不寫考古題。完成國文、英文就好，早點休息，把准考證和文具準備好。</div>"
      : isDouble(t) ? '<div class="note">⚔️ 考前作戰第 ' + dayN + " / " + totN + " 天：🔥 今天是<b>雙打日</b>，數學A、自然各寫一份（" + kindsOf(t).map(function (x) { return BK[x].s + " " + BK[x].min + " 分"; }).join("＋") + "）</div>"
      : '<div class="note">⚔️ 考前作戰第 ' + dayN + " / " + totN + " 天：今天輪到 <b>" + K.s + " " + bLabel(t) + "</b>，限時 " + K.min + " 分鐘</div>";
    h += '<section class="panel"><h2 class="ribbon">今日作戰清單</h2><div class="bprog"><span>今天完成</span><b>' + c[0] + " / " + c[1] + '</b><span class="bbar"><i style="width:' + (c[0] / c[1] * 100) + '%"></i></span></div>';
    kindsOf(t).forEach(function (kd, i) { h += examCard(t, d, i); h += checkRow(FL[i], d, t); });
    bItems(t).forEach(function (it) { if (it.indexOf("exam") !== 0 && it.indexOf("fix") !== 0) h += checkRow(it, d, t); });
    if (c[0] === c[1]) h += '<div class="status ok">今天的任務全部完成！🎉<br><button class="btn" data-act="party" style="margin-top:8px">🎆 再放一次煙火</button></div>';
    return h + "</section>";
  }
  function examCard(t, d, slot) {
    slot = slot || 0; var key = SL[slot], kind = kindsOf(t)[slot], ex0 = d[key];
    var K = BK[kind], tg = bTarget(t, slot), tm = S.timers[key] && S.timers[key].day === t ? S.timers[key] : { acc: 0, run: null }, e = etel(tm, tg), act, info = "";
    if (ex0 && ex0.done) {
      act = '<div class="stamp' + (lastStamp === key ? " pop" : "") + '">交卷<small>' + md(t) + "</small></div>" + '<button class="linkbtn" data-act="exammod" data-slot="' + slot + '">修改</button>';
      var bits = []; if (ex0.year) bits.push(ex0.year); if (ex0.score !== "" && ex0.score != null) bits.push(ex0.score + " 分"); if (ex0.used >= 60) bits.push("用時 " + Math.round(ex0.used / 60) + " 分");
      info = '<small>' + (bits.length ? esc(bits.join("・")) : "已交卷") + "</small>";
    } else {
      if (e >= tg) act = '<button class="btn green pulse" data-act="examsubmit" data-slot="' + slot + '">時間到<br>交卷</button>';
      else if (tm.run) act = '<button class="btn gray" data-act="exampause" data-slot="' + slot + '">暫停</button><button class="linkbtn" data-act="examsubmit" data-slot="' + slot + '">提早交卷</button>';
      else if (tm.acc > 0) act = '<button class="btn blue" data-act="examstart" data-slot="' + slot + '">繼續 ▶</button><button class="linkbtn" data-act="examsubmit" data-slot="' + slot + '">交卷</button>';
      else act = '<button class="btn" data-act="examstart" data-slot="' + slot + '">開始計時 ▶</button>';
      info = '<small>今天寫：<b>' + esc(bLabelK(t, kind)) + '</b>，照考試時間寫完</small><div class="clock big"><img src="img/clock.png" alt=""><span id="t-' + key + '">' + fmt(tg - e) + '</span></div><div class="tbar"><i id="b-' + key + '" style="width:' + (e / tg * 100) + '%"></i></div>';
    }
    return '<div class="core exam' + (ex0 && ex0.done ? " done" : "") + '"><div class="cico" style="background:' + K.col + '">' + K.ch + '</div><div class="cmain"><b>' + K.n + "（" + K.min + " 分）</b>" + info + '</div><div class="cact">' + act + "</div></div>";
  }
  function checkRow(it, d, t) {
    var ok = !!d[it], ch = { fix: "訂", fix2: "訂", cn: "國", en: "英", essayT: "作", essay: "作", essayFix: "改" }[it], cls = { fix: "err", fix2: "err", cn: "cn", en: "en", essayT: "essay", essay: "essay", essayFix: "essay" }[it];
    var lab = BL[it] || BL.fix, hint = BH[it] || BH.fix;
    if (it.indexOf("fix") === 0 && t) { var kd = kindsOf(t)[FL.indexOf(it)]; if (kd) lab = BK[kd].s + " 考古題訂正"; }
    var act = ok ? '<button class="stamp' + (lastStamp === it ? " pop" : "") + '" data-act="bundo" data-it="' + it + '" aria-label="改回還沒做">完成<small>' + md(today()) + "</small></button>"
      : '<button class="btn" data-act="bcheck" data-it="' + it + '">完成 ✓</button>';
    return '<div class="core' + (ok ? " done" : "") + '"><div class="cico ' + cls + '">' + ch + '</div><div class="cmain"><b>' + lab + "</b><small>" + hint + '</small></div><div class="cact">' + act + "</div></div>";
  }
  function dayAll(k) { if (!isB(k)) return false; var c = bCount(k); return c[0] === c[1]; }

  /* ---------- 今日完成：整頁煙火 ---------- */
  var PARTY = ["今天的任務，全部打倒！", "完美的一天！", "勇者今天又贏了！", "這就是考前的你！", "全部完成，太猛了！", "今天的你，無敵！"];
  function showParty() {
    if ($("party")) return;
    var t = today(), left = diff(t, EXAM[0]);
    var el = document.createElement("div"); el.id = "party"; el.className = "party";
    el.innerHTML = '<canvas id="fw"></canvas><div class="pc">' +
      '<div class="p1">PERFECT!!</div><div class="p2">' + esc(pick(PARTY, seedOf(t))) + "</div>" +
      '<img class="pimg" src="img/hero.jpg" alt="">' +
      '<div class="p3">' + md(t) + " 的任務 全部完成 ✓</div>" +
      (left > 0 ? '<div class="p4">離學測還有 ' + left + " 天，你又贏了一天</div>" : "") +
      '<button class="btn big" data-act="partyclose">太爽了！收下 🎉</button></div>';
    document.body.appendChild(el);
    fireworks($("fw"));
  }
  var fwStop = null;
  function fireworks(cv) {
    var ctx = cv.getContext("2d"), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), parts = [], rockets = [], conf = [], alive = true, last = 0;
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); window.addEventListener("resize", size);
    var COLS = ["#ffd23f", "#ff5e5e", "#4db8ff", "#5fe07a", "#ff8fe0", "#ffffff", "#ffb84d", "#a77bff"];
    function rocket() { rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H, vy: -(H * 0.012 + Math.random() * H * 0.006), ty: H * (0.12 + Math.random() * 0.35), c: COLS[(Math.random() * COLS.length) | 0] }); }
    function boom(x, y, c) { var n = 70 + (Math.random() * 40 | 0); for (var i = 0; i < n; i++) { var a = Math.PI * 2 * i / n, v = 2 + Math.random() * 4.5; parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c: Math.random() < 0.25 ? "#fff" : c }); } }
    for (var i = 0; i < 140; i++) conf.push({ x: Math.random() * W, y: -Math.random() * H, w: 6 + Math.random() * 6, h: 10 + Math.random() * 8, vy: 1.5 + Math.random() * 3, vx: -1 + Math.random() * 2, r: Math.random() * 6, vr: -0.2 + Math.random() * 0.4, c: COLS[(Math.random() * COLS.length) | 0] });
    for (var j = 0; j < 4; j++) setTimeout(rocket, j * 180);
    function frame(ts) {
      if (!alive) return;
      if (ts - last > 380) { rocket(); if (Math.random() < 0.5) rocket(); last = ts; }
      ctx.fillStyle = "rgba(8,12,40,0.28)"; ctx.fillRect(0, 0, W, H);
      rockets = rockets.filter(function (r) { r.y += r.vy; ctx.fillStyle = r.c; ctx.fillRect(r.x - 2, r.y, 4, 10); if (r.y <= r.ty) { boom(r.x, r.y, r.c); return false; } return true; });
      ctx.globalCompositeOperation = "lighter";
      parts = parts.filter(function (p) { p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.012; if (p.life <= 0) return false; ctx.globalAlpha = p.life; ctx.fillStyle = p.c; ctx.fillRect(p.x - 2, p.y - 2, 4, 4); return true; });
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
      conf.forEach(function (q) { q.y += q.vy; q.x += q.vx; q.r += q.vr; if (q.y > H + 20) { q.y = -20; q.x = Math.random() * W; } ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.r); ctx.fillStyle = q.c; ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h * Math.abs(Math.cos(q.r * 2))); ctx.restore(); });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    fwStop = function () { alive = false; window.removeEventListener("resize", size); };
  }
  function closeParty() { if (fwStop) fwStop(); var p = $("party"); if (p) p.remove(); setTimeout(flush, 200); }

  var examDraft = null;
  var subSlot = 0;
  function openSubmit(edit, slot) {
    subSlot = slot; var key = SL[slot], kind = kindsOf(today())[slot];
    var t = today(), d = S.days[t] || {}, tg = bTarget(t, slot), tm = S.timers[key] && S.timers[key].day === t ? S.timers[key] : { acc: 0, run: null }, e = etel(tm, tg);
    var ex = d[key] || {}, Y = bYearK(t, kind);
    modal("<h3>" + (edit ? "修改交卷紀錄" : "交卷！") + "（" + BK[kind].s + "）</h3>" + (!edit && e < tg ? '<p style="text-align:center">還剩 <b>' + fmt(tg - e) + "</b>，確定提早交卷？</p>" : "") +
      '<p style="margin:8px 0 0;font-size:15px">寫的是哪一份？（例如 114 學測）</p><input class="inp" id="exy" maxlength="20" value="' + esc(ex.year || (Y ? Y.y + " 學測" : "")) + '">' +
      '<p style="margin:10px 0 0;font-size:15px">分數（對完答案再填也可以）</p><input class="inp" id="exs" inputmode="numeric" maxlength="5" value="' + esc(ex.score == null ? "" : ex.score) + '">' +
      '<button class="btn big green" data-act="examsave">' + (edit ? "儲存" : "確認交卷") + "</button>");
  }

  function examView(n) {
    var lines = ["第一天，照平常的節奏寫就好。", "第二天，昨天的都放下，專心眼前這一科。", "最後一天，把練過的全部帶上場。"];
    return '<div class="sign"><small>學測第</small><span class="num">' + n + '</span><small>天</small></div>' +
      '<div class="exam-hero"><img src="img/back.jpg" alt=""></div><div class="panel"><div class="big-msg">勇者，出征！</div><p class="empty">' + lines[n - 1] +
      '<br>准考證、文具、手錶、水，出門前再看一眼。<br>今天沒有任務，只有上場。</p></div>';
  }
  function coreRow(k, d) {
    var c = CORE[k], t = tget(k), e = tel(t), done = !!d[k], act;
    if (done) act = '<div class="stamp' + (lastStamp === k ? " pop" : "") + '">達成<small>' + md(today()) + "</small></div>";
    else if (e >= TARGET) act = '<button class="btn green pulse" data-act="corecheck" data-k="' + k + '">打勾！</button>';
    else if (t.run) act = '<button class="btn gray" data-act="pause" data-k="' + k + '">暫停</button>';
    else if (t.acc > 0) act = '<button class="btn blue" data-act="start" data-k="' + k + '">繼續 ▶</button>';
    else act = '<button class="btn" data-act="start" data-k="' + k + '">開始挑戰 ▶</button>';
    var clock = done ? "" : '<div class="clock"><img src="img/clock.png" alt=""><span id="t-' + k + '">' + fmt(TARGET - e) + '</span></div><div class="tbar"><i id="b-' + k + '" style="width:' + (e / TARGET * 100) + '%"></i></div>';
    return '<div class="core' + (done ? " done" : "") + '"><div class="cico ' + k + '">' + c.ch + '</div><div class="cmain"><b>' + c.n + "</b><small>" + (done ? "今天的 10 分鐘完成了！" : c.hint) + "</small>" + clock + '</div><div class="cact">' + act + "</div></div>";
  }
  function essayRow(d) {
    var act = d.essay ? '<div class="stamp' + (lastStamp === "essay" ? " pop" : "") + '">達成<small>作文</small></div><button class="linkbtn" data-act="essayundo">改回還沒寫</button>'
      : '<button class="btn" data-act="essay">寫完了 ✓</button>';
    return '<div class="core' + (d.essay ? " done" : "") + '"><div class="cico essay">作</div><div class="cmain"><b>每週日作文</b><small>' + (d.essay ? "這週的作文寫完了！" : "國寫一篇，限時 80 分鐘") + '</small></div><div class="cact">' + act + "</div></div>";
  }
  function errRow(d) {
    var act, sub;
    if (d.err) {
      act = '<div class="stamp' + (lastStamp === "err" ? " pop" : "") + '">達成<small>' + errN(d) + " 題</small></div>" + '<button class="linkbtn" data-act="err">修改</button>';
      sub = "新錯題 " + (d.err.nw || 0) + "、舊題重做 " + (d.err.old || 0) + (d.err.subj && d.err.subj.length ? "｜" + d.err.subj.join("、") : "");
    } else { act = '<button class="btn" data-act="err">記錄訂正</button>'; sub = "今天的錯題當天訂正；沒有新錯題就重做一題舊的"; }
    return '<div class="core' + (d.err ? " done" : "") + '"><div class="cico err">訂</div><div class="cmain"><b>錯題訂正</b><small>' + esc(sub) + '</small></div><div class="cact">' + act + "</div></div>";
  }
  function taskRow(x, k, interactive) {
    var p = splitTask(x.text), tag = "";
    if (x.st === "part") tag = '<span class="tag">部分</span>';
    else if (x.st === "moved") tag = '<span class="tag">已移到明天</span>';
    else if (x.from) tag = '<span class="tag from">' + md(x.from) + " 移來</span>";
    var sj = p.s || p.label;
    var when = (x.t || x.at) ? '<span class="when">' + esc(x.t || "") + (x.at ? "　📍" + esc(x.at) : "") + "</span>" : "";
    return '<div class="task st-' + (x.st || "none") + '"' + (interactive === false ? "" : ' data-act="task"') + ' data-id="' + esc(x.id) + '" data-k="' + k + '"><span class="box">' + (x.st === "done" ? "✓" : "") + "</span>" +
      '<span class="tbody">' + when + '<span class="tline">' + (sj ? '<span class="subj s' + esc(p.s) + '">' + esc(p.label || p.s) + "</span>" : "") + '<span class="ttxt">' + esc(p.text) + "</span></span></span>" + tag + "</div>";
  }
  var lastStamp = null;

  function vWeek() {
    var t = today(), w = viewWeek ? WEEKS[viewWeek - 1] : (weekOf(t) || (t < START ? WEEKS[0] : WEEKS[8]));
    viewWeek = w[0];
    var r = wstats(w), n = need(w), cert = S.certs[w[0]], bw = isBW(w);
    var h = '<div class="title"><img src="img/m_chart.png" alt="">' + (w[0] === 9 ? "最後衝刺" : "第 " + w[0] + " 週") + "</div>";
    h += '<div class="wknav"><button class="btn sm" data-act="wk" data-d="-1"' + (w[0] === 1 ? " disabled style=\"opacity:.4\"" : "") + '>◀</button><b>' + md(w[1]) + "（" + wdn(w[1]) + "）– " + md(w[2]) + "（" + wdn(w[2]) + "）</b>" +
      '<button class="btn sm" data-act="wk" data-d="1"' + (w[0] === 9 ? " disabled style=\"opacity:.4\"" : "") + ">▶</button></div>";
    h += '<section class="panel"><h2 class="ribbon">證書進度</h2><div class="prog">';
    for (var x in n) h += bar(NL[x], r[x] || 0, n[x], NC[x]);
    h += "</div>";
    if (bw) {
      if (r.essReq) h += '<div class="essayline' + (r.ess >= r.essReq && r.essFix >= r.essReq ? " ok" : "") + '">✍️ 作文 ' + r.ess + "/" + r.essReq + " 篇・作文訂正 " + r.essFix + "/" + r.essReq + " 篇</div>";
      h += '<div class="essayline">📝 考古題：數學A ' + r.math + " 回、自然 " + r.sci + " 回</div>";
    } else if (w[0] !== 9) h += '<div class="essayline' + (r.essay ? " ok" : "") + '">✍️ 週日作文：' + (r.essay ? "這週寫完了 ✓" : "還沒寫") + "</div>";
    if (cert) h += '<div class="status ok">已取得「' + TIERS[cert.tier - 1].name + "」證書 🎉<br><button class=\"btn sm\" data-act=\"cert\" data-n=\"" + w[0] + '" style="margin-top:6px">看證書</button></div>';
    else {
      var lack = [];
      for (var y in n) if ((r[y] || 0) < n[y]) lack.push(NL[y] + " " + (n[y] - (r[y] || 0)) + " " + NU[y]);
      var remain = t < w[1] ? r.days : Math.max(0, diff(t, w[2]) + 1);
      h += '<div class="status wait">還差：' + lack.join("、") + (t <= w[2] ? "<br><small>這週還剩 " + remain + " 天</small>" : "<br><small>這週已結束，下一週繼續累積，段位不會倒退。</small>") + "</div>";
    }
    h += "</section>";
    h += '<section class="panel"><h2 class="ribbon">這週每一天</h2><p class="empty" style="font-size:13px;padding:0 0 4px">' +
      (bw ? "右邊的「完成 3/6」＝這天的作戰清單有 6 項，已完成 3 項。點一天可以看內容。" : "右邊的「複習 0/2」＝這天排了 2 項要打勾的複習，已完成 0 項（不含上學、補習和三顆核心）。點一天可以看內容。") + "</p>";
    eachDay(w[1], w[2], function (k) {
      var d = S.days[k] || {}, pills, cnt;
      if (isB(k)) {
        var K = BK[bKind(k)], bc = bCount(k), wd = pd(k).getDay();
        pills = '<i class="pill cn' + (d.cn ? " on" : "") + '">國</i><i class="pill en' + (d.en ? " on" : "") + '">英</i>' + (isRest(k) ? "" : '<i class="pill ex' + (d.exam && d.exam.done ? " on" : "") + '" style="--pc:' + K.col + '">' + K.ch + '</i><i class="pill err' + (d.fix ? " on" : "") + '">訂</i>') +
          (wd === 0 || wd === 1 ? '<i class="pill essay' + ((d.essay || d.essayT) && d.essayFix ? " on" : "") + '">作</i>' : "");
        cnt = "完成 " + bc[0] + "/" + bc[1];
      } else {
        var ts = tasksOf(k), tot = 0, dn = 0;
        ts.forEach(function (x) { if (x.st !== "moved") { tot++; if (x.st === "done") dn++; } });
        pills = '<i class="pill cn' + (d.cn ? " on" : "") + '">國</i><i class="pill en' + (d.en ? " on" : "") + '">英</i><i class="pill err' + (d.err ? " on" : "") + '">訂</i>' + (pd(k).getDay() === 0 ? '<i class="pill essay' + (d.essay ? " on" : "") + '">作</i>' : "");
        cnt = tot ? "複習 " + dn + "/" + tot : "";
      }
      h += '<div class="dayrow' + (k === t ? " today" : "") + '" data-act="day" data-k="' + k + '"><span class="d">' + wdn(k) + " " + md(k) + '</span><span class="pills">' + pills + '</span><span class="ev">' + esc(eventOf(k)) + '</span><span class="tcount">' + cnt + "</span></div>";
    });
    h += "</section>";
    h += '<button class="btn big" data-act="share" data-n="' + w[0] + '">📤 傳給媽媽（這週摘要）</button>';
    return h;
  }
  function bar(l, v, n, c) { return '<div class="row"><span class="lab">' + l + '</span><span class="bar"><i style="width:' + Math.min(100, v / n * 100) + "%;background:" + c + '"></i></span><span class="val">' + v + "/" + n + "</span></div>"; }

  function vMap() {
    var t = today(), h = '<div class="title"><img src="img/castle.jpg" alt="" style="border-radius:6px">考前行事曆</div><div class="sub">12/26 考前作戰 → 1/22 學測</div>';
    var sm = simpleMode();
    h += '<section class="panel" style="margin-top:22px"><div class="cal' + (sm ? " simple" : "") + '">';
    ["日", "一", "二", "三", "四", "五", "六"].forEach(function (x) { h += '<div class="h">' + x + "</div>"; }); if (!sm) h += '<div class="h">證書</div>';
    var r0 = Math.max(0, Math.floor(diff(START, BT.start) / 7));
    for (var r = r0; add(START, r * 7) <= EXAM[2]; r++) {
      var s = add(START, r * 7);
      for (var i = 0; i < 7; i++) {
        var k = add(s, i), d = S.days[k] || {}, ex = EXAM.indexOf(k) >= 0, ev = eventOf(k);
        if (k > EXAM[2]) { h += '<div class="cell off"></div>'; continue; }
        var lab = (k === START || pd(k).getDate() === 1) ? md(k) : String(pd(k).getDate());
        h += '<div class="cell' + (k === t ? " today" : "") + (ex ? " exam" : "") + '" data-act="day" data-k="' + k + '"><span class="n">' + lab + "</span>" +
          (ex ? '<span class="e">學測</span>' : isB(k) ? '<span class="bk" style="color:' + (isRest(k) ? "#6b7a99" : BK[bKind(k)].col) + '">' + (isRest(k) ? "休" : kindsOf(k).map(function (x) { return BK[x].ch; }).join("")) + '</span><span class="dots"><i class="' + (d.cn ? "cn" : "") + '"></i><i class="' + (d.en ? "en" : "") + '"></i><i class="' + (d.exam && d.exam.done ? "ex" : "") + '" style="' + (d.exam && d.exam.done ? "background:" + BK[bKind(k)].col : "") + '"></i><i class="' + (d.fix ? "err" : "") + '"></i></span>' : '<span class="dots"><i class="' + (d.cn ? "cn" : "") + '"></i><i class="' + (d.en ? "en" : "") + '"></i><i class="' + (d.err ? "err" : "") + '"></i>' + (pd(k).getDay() === 0 && k >= START ? '<i class="es' + (d.essay ? " on" : "") + '"></i>' : "") + '</span>' + (ev ? '<span class="e">' + esc(ev.slice(0, 4)) + "</span>" : "")) + "</div>";
      }
      var c = S.certs[r + 1];
      if (sm) continue;
      h += c ? '<div class="wkb t' + c.tier + '" data-act="cert" data-n="' + (r + 1) + '" style="background:linear-gradient(var(--c1),var(--c2));border:2px solid var(--c2);color:#fff;text-shadow:0 1px 0 #000">' + TIERS[c.tier - 1].rar + "</div>"
        : r > 8 ? '<div></div>' : '<div class="wkb" style="color:#a99f86;border:2px dashed #d4c8aa">' + (r === 8 ? "衝" : r + 1) + "</div>";
    }
    h += '</div><div class="legend"><span><i style="background:#e0483e"></i>國文</span><span><i style="background:#1f6fd1"></i>英文</span><span><i style="background:#7b4fd1"></i>訂正</span><span><i style="background:#e08a1e"></i>數學A 考古題</span><span><i style="background:#3fa34d"></i>自然 考古題</span></div><p class="empty" style="font-size:13px">12/26 起每格上方的「數」「自」是當天輪到的考古題。</p></section>';
    return h;
  }

  function vAch() {
    var h = '<div class="title"><img src="img/trophy.png" alt="">成就圖鑑</div>';
    h += '<div class="tabs"><button data-act="atab" data-v="cert" class="' + (achTab === "cert" ? "on" : "") + '">證書牆</button><button data-act="atab" data-v="ach" class="' + (achTab === "ach" ? "on" : "") + '">小成就</button></div>';
    h += '<section class="panel">';
    if (achTab === "cert") {
      var byTier = {}; for (var n in S.certs) byTier[S.certs[n].tier] = +n;
      h += '<div class="wall">';
      TIERS.forEach(function (T, i) {
        var tn = i + 1, wn = byTier[tn];
        if (wn) h += '<div class="slot got t' + tn + '" data-act="cert" data-n="' + wn + '"><span class="rr">' + T.rar + '</span><img src="img/' + (tn === 9 ? "back.jpg" : "avatar.jpg") + '" alt=""><b>' + T.name + "</b><small>" + (wn === 9 ? "最後衝刺" : "第 " + wn + " 週") + "</small></div>";
        else h += '<div class="slot lock"><span class="q">?</span><b>第 ' + tn + " 階</b><small>" + (tn === 9 ? "最後衝刺" : "") + "</small></div>";
      });
      h += '</div><p class="empty" style="font-size:13px">每週國文、英文各 6 天，錯題訂正 5 天，就拿到下一階證書。<br>漏掉一週不會退階，下一週拿到的就是下一階。</p>';
    } else {
      h += '<div class="achs">';
      ACH.forEach(function (a) {
        var got = S.ach[a.id];
        h += '<div class="ach' + (got ? "" : " lock") + '"><img src="img/' + a.ic + '.png" alt=""><b>' + a.n + "</b><small>" + (a.lv ? a.lv + "<br>" : "") + (got ? md(got) + " 解鎖" : esc(a.d)) + "</small></div>";
      });
      h += "</div>";
    }
    return h + "</section>";
  }

  /* ---------- 證書 ---------- */
  function certHTML(n, tier, mock) {
    var w = WEEKS[n - 1], T = TIERS[tier - 1], r = mock ? { cn: 7, en: 7, err: 6, errN: 24 } : wstats(w);
    var words = (WD[n] && WD[n].words) || "";
    var count = 0; for (var x in S.certs) count++;
    var gems = ""; for (var i = 1; i <= 9; i++) { var on = mock ? i <= tier : (function () { for (var m in S.certs) if (S.certs[m].tier === i) return true; return false; })(); gems += '<i class="' + (on ? "on" : "") + '" style="--gc:' + TIERS[i - 1].gem + '"></i>'; }
    return '<div class="cert t' + tier + '"><div class="cert-in"><span class="rar">' + T.rar + '</span><div class="head">勇者之路・段位證書</div><div class="tn">' + T.name + '</div>' +
      '<div class="wk">' + (n === 9 ? "最後衝刺" : "第 " + n + " 週") + "　" + md(w[1]) + "–" + md(w[2]) + "</div>" +
      '<img class="pic" src="img/' + (tier === 9 ? "back.jpg" : "hero.jpg") + '" alt="">' +
      '<div class="line">「' + T.line + "」</div>" + (words ? '<div class="words">' + esc(words) + "</div>" : "") +
      '<div class="stats">' + (!mock && isBW(w) ? "國文形音義 " + r.cn + " 天・英文 " + r.en + " 天<br>考古題 " + r.exam + " 回（數學A " + r.math + "、自然 " + r.sci + "）・訂正 " + r.fix + " 回" : "國文 " + r.cn + " 天・英文 " + r.en + " 天<br>錯題訂正 " + r.err + " 天，共 " + r.errN + " 題") + "</div>" +
      '<div class="gems">' + gems + '</div><div class="foot">學測 2027・1・22 ／ 第 ' + (mock ? tier : count) + " 張證書</div></div></div>";
  }
  function showCert(n, isNew) {
    var c = S.certs[n]; if (!c) return;
    modal((isNew ? '<div class="levelup">LEVEL UP!</div>' : "") + certHTML(n, c.tier) + '<button class="btn big" data-act="close">' + (isNew ? "收下證書！" : "關閉") + "</button>", true);
  }
  function showAllCore() {
    modal('<h3>今天的三顆核心全部達成！</h3><img class="hero-c" src="img/hero.jpg" alt=""><p style="text-align:center">' + esc(pick(LINES, seedOf(today()) + 7)) + '</p><button class="btn big" data-act="close">讚！</button>');
  }

  /* ---------- 互動 ---------- */
  function modal(html, bare) {
    var m = $("modal"); m.innerHTML = '<div class="sheet"' + (bare ? ' style="background:transparent;border:0;box-shadow:none;padding:0"' : "") + ">" + (bare ? "" : '<button class="x" data-act="close" aria-label="關閉">×</button>') + html + "</div>"; m.hidden = false;
  }
  function closeModal() { $("modal").hidden = true; $("modal").innerHTML = ""; setTimeout(flush, 200); }
  var toastT = null;
  function toast(s) { var t = $("toast"); t.textContent = s; t.hidden = false; t.classList.remove("show"); void t.offsetWidth; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 1800); }
  function burst(el) {
    try { var r = el.getBoundingClientRect(), b = document.createElement("div"); b.className = "burst"; b.textContent = "+1 EXP"; b.style.left = (r.left + r.width / 2 - 40) + "px"; b.style.top = (r.top - 10) + "px"; document.body.appendChild(b); setTimeout(function () { b.remove(); }, 1000); } catch (e) {}
  }
  function coreAllDone(k0) { var d = S.days[today()] || {}; return d.cn && d.en && d.err; }

  var errDraft = null;
  function openErr() {
    var d = S.days[today()] || {};
    errDraft = d.err ? JSON.parse(JSON.stringify(d.err)) : { nw: 0, old: 0, subj: [] };
    drawErr();
  }
  function drawErr() {
    var e = errDraft;
    modal('<h3>錯題訂正</h3><p style="font-size:14px;margin-top:0">訂正寫在紙本訂正本，這裡記題數就好。想留證據可以拍一頁存在相簿。</p>' +
      '<div class="counter"><span class="lb">今天的新錯題<small>寫進訂正本</small></span><span class="ct"><button data-act="ec" data-f="nw" data-d="-1">−</button><b>' + e.nw + '</b><button data-act="ec" data-f="nw" data-d="1">＋</button></span></div>' +
      '<div class="counter"><span class="lb">舊題重做<small>從訂正本挑舊題再寫一次</small></span><span class="ct"><button data-act="ec" data-f="old" data-d="-1">−</button><b>' + e.old + '</b><button data-act="ec" data-f="old" data-d="1">＋</button></span></div>' +
      '<p style="margin:12px 0 0;font-size:15px">哪幾科？（可複選）</p><div class="chips">' + SUBJ.map(function (s) { return '<button class="chip' + (e.subj.indexOf(s) >= 0 ? " on" : "") + '" data-act="es" data-s="' + s + '">' + s + "</button>"; }).join("") + "</div>" +
      '<button class="btn big green" data-act="errsave"' + (e.nw + e.old > 0 ? "" : ' disabled style="opacity:.45"') + ">打勾！</button>" +
      (e.nw + e.old > 0 ? "" : '<p style="text-align:center;font-size:13px;margin:6px 0 0">至少訂正 1 題才能打勾</p>'));
  }

  function openTask(id, k) {
    var x = tasksOf(k).filter(function (y) { return y.id === id; })[0]; if (!x) return;
    var isToday = k === today();
    if (!isToday) { toast("只能改今天的任務"); return; }
    var p = splitTask(x.text);
    modal("<h3>" + esc((p.label ? p.label + "｜" : "") + p.text) + '</h3><div class="choices">' +
      '<button class="btn green" data-act="tset" data-st="done" data-id="' + esc(id) + '">✓ 完成</button>' +
      '<button class="btn" data-act="tset" data-st="part" data-id="' + esc(id) + '">◐ 做了一部分</button>' +
      (x.st === "moved" ? "" : '<button class="btn blue" data-act="tset" data-st="moved" data-id="' + esc(id) + '">➜ 移到明天</button>') +
      (x.st ? '<button class="btn gray" data-act="tset" data-st="" data-id="' + esc(id) + '">↺ 改回還沒做</button>' : "") +
      (x.added ? '<button class="btn gray" data-act="tdel" data-id="' + esc(id) + '">刪掉這一項</button>' : "") + "</div>");
  }
  function setTask(id, st) {
    var k = today(), d = day(k); d.ts = d.ts || {};
    var x = tasksOf(k).filter(function (y) { return y.id === id; })[0]; if (!x) return;
    var prev = d.ts[id] || "";
    if (prev === "moved" && st !== "moved") {
      var nk = add(k, 1), nd = S.days[nk]; if (nd && nd.extra) nd.extra = nd.extra.filter(function (y) { return y.mv !== k + ":" + id; });
    }
    if (st === "moved" && prev !== "moved") {
      var nk2 = add(k, 1), n2 = day(nk2); n2.extra = n2.extra || [];
      n2.extra.push({ id: "m" + Date.now(), text: x.text, from: x.from || k, mv: k + ":" + id });
    }
    if (st) d.ts[id] = st; else delete d.ts[id];
    closeModal();
    if (st === "done") toast(pick(CHEERS, Date.now()));
    if (st === "moved") toast("已移到明天，明天再打倒它");
    after();
  }

  function shareText(n) {
    var w = WEEKS[n - 1], r = wstats(w), c = S.certs[n], dd = Math.min(r.sofar, r.days) || r.days;
    var by = Object.keys(r.by).map(function (s) { return s + " " + r.by[s] + " 天"; }).join("、");
    if (isBW(w)) {
      var ex = [];
      eachDay(w[1], w[2], function (k) { var d = S.days[k] || {}; if (isB(k)) kindsOf(k).forEach(function (kd, si) { var x = d[SL[si]]; if (x && x.done) ex.push(md(k) + " " + BK[kd].s + (x.year ? "（" + x.year + "）" : "") + (x.score !== "" && x.score != null ? " " + x.score + " 分" : "")); }); });
      return "【勇者之路・考前作戰】" + (n === 9 ? "最後衝刺" : "第 " + n + " 週") + " " + md(w[1]) + "–" + md(w[2]) + "\n" +
        "國文形音義 " + r.cn + "/" + dd + " 天、英文 " + r.en + "/" + dd + " 天\n" +
        "考古題 " + r.exam + " 回（數學A " + r.math + "、自然 " + r.sci + "），訂正 " + r.fix + " 回\n" + (ex.length ? ex.join("\n") + "\n" : "") +
        (r.essReq ? "作文 " + r.ess + "/" + r.essReq + " 篇，作文訂正 " + r.essFix + "/" + r.essReq + " 篇\n" : "") +
        "任務完成 " + r.bDone + "/" + r.bTot + " 項，全部完成的日子 " + r.bAll + " 天";
    }
    var s = "【勇者之路】" + (n === 9 ? "最後衝刺" : "第 " + n + " 週") + " " + md(w[1]) + "–" + md(w[2]) + "\n" +
      "國文 " + r.cn + "/" + dd + " 天、英文 " + r.en + "/" + dd + " 天\n" +
      "錯題訂正 " + r.err + "/" + dd + " 天，共 " + r.errN + " 題（新錯題 " + r.nw + "、舊題重做 " + r.old + "）" + (by ? "\n訂正科目：" + by : "") + "\n" +
      (n === 9 ? "" : "週日作文：" + (r.essay ? "已完成" : "未完成") + "\n") + "自排任務 " + r.tDone + "/" + r.tTot + " 項完成\n" +
      (c ? "本週證書：已取得「" + TIERS[c.tier - 1].name + "」（" + TIERS[c.tier - 1].rar + "）" : "本週證書：還在努力中") + "\n" +
      "目前段位：" + (rankTier() ? TIERS[rankTier() - 1].name : "新手勇者");
    return s;
  }
  function share(text) {
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); return; }
    modal('<h3>複製後貼到 LINE</h3><textarea class="inp" readonly>' + esc(text) + "</textarea>");
  }

  function settings() {
    var pv = lget("pv") === "1";
    var h = '<h3>設定</h3><div class="settings">' +
      '<button class="btn" data-act="share" data-n="' + (weekOf(today()) || WEEKS[0])[0] + '">📤 傳給媽媽（這週摘要）</button>' +
      '<button class="btn blue" data-act="export">💾 備份紀錄</button>' +
      '<button class="btn gray" data-act="import">還原備份</button>' +
      '<p style="font-size:13px;line-height:1.6">紀錄只存在這支手機。換手機或清除 Safari 網站資料前，先按「備份紀錄」，把備份傳給自己。</p>';
    if (pv) {
      h += '<hr><p style="font-weight:900;margin:6px 0">預覽（測試用）</p><input class="inp" type="date" id="pvd" value="' + (pvDate() || today()) + '">' +
        '<button class="btn" data-act="pvset">把日期設成上面這天</button><button class="btn gray" data-act="pvclear">回到真正的今天</button>' +
        '<button class="btn" data-act="pvcerts">看九種證書樣式</button><button class="btn" data-act="pvcore">直接完成今天三顆核心</button>' +
        '<button class="btn gray" data-act="pvwipe">清除全部紀錄</button>';
    }
    modal(h + "</div>");
  }

  var pvTaps = 0, pvTimer = null;
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-act]");
    if (!el) { if (ev.target === $("modal")) closeModal(); return; }
    var a = el.getAttribute("data-act"), k = el.getAttribute("data-k"), t = today();
    if (a === "nav") { view = el.getAttribute("data-v"); viewWeek = null; window.scrollTo(0, 0); render(); return; }
    if (a === "close") { closeModal(); return; }
    if (a === "partyclose") { closeParty(); return; }
    if (a === "start") { var tm = tget(k); tm.run = Date.now(); S.timers[k] = tm; save(); render(); ensureTicker(); return; }
    if (a === "pause") { var tp = tget(k); tp.acc = tel(tp); tp.run = null; S.timers[k] = tp; save(); render(); return; }
    if (a === "corecheck") {
      if (tel(tget(k)) < TARGET) return;
      var was = coreAllDone(); day(t)[k] = true; lastStamp = k; burst(el); toast(pick(CHEERS, Date.now()));
      if (!was && coreAllDone()) pending.push({ type: "allcore" });
      after(); lastStamp = null; return;
    }
    var slot = +(el.getAttribute("data-slot") || 0), skey = SL[slot];
    if (a === "examstart") { var et = S.timers[skey] && S.timers[skey].day === t ? S.timers[skey] : { day: t, acc: 0, run: null }; et.run = Date.now(); S.timers[skey] = et; save(); render(); ensureTicker(); return; }
    if (a === "exampause") { var ep = S.timers[skey]; if (ep && ep.run) { ep.acc = etel(ep, bTarget(t, slot)); ep.run = null; save(); } render(); return; }
    if (a === "examsubmit") { openSubmit(false, slot); return; }
    if (a === "exammod") { openSubmit(true, slot); return; }
    if (a === "examsave") {
      var xk = SL[subSlot], es0 = S.timers[xk] && S.timers[xk].day === t ? S.timers[xk] : { acc: 0, run: null }, used = etel(es0, bTarget(t, subSlot)), prev = (S.days[t] || {})[xk];
      if (es0.run) { es0.acc = used; es0.run = null; }
      var sc = ($("exs").value || "").trim();
      var wasAll2 = dayAll(t);
      day(t)[xk] = { done: true, year: ($("exy").value || "").trim(), score: sc, used: prev && prev.used ? prev.used : Math.round(used) };
      if (!prev) { lastStamp = xk; toast("交卷！記得訂正錯題"); }
      if (!wasAll2 && dayAll(t)) pending.push({ type: "party" });
      closeModal(); after(); lastStamp = null; return;
    }
    if (a === "party") { showParty(); return; }
    if (a === "bcheck") { var wasAll = dayAll(t), it = el.getAttribute("data-it"); day(t)[it] = true; if (!wasAll && dayAll(t)) pending.push({ type: "party" }); lastStamp = it; burst(el); toast(pick(CHEERS, Date.now())); after(); lastStamp = null; return; }
    if (a === "bundo") { delete day(t)[el.getAttribute("data-it")]; after(); return; }
    if (a === "essay") { day(t).essay = true; lastStamp = "essay"; burst(el); toast("作文完成！文筆 +1"); after(); lastStamp = null; return; }
    if (a === "essayundo") { delete day(t).essay; after(); return; }
    if (a === "err") { openErr(); return; }
    if (a === "ec") { var f = el.getAttribute("data-f"); errDraft[f] = Math.max(0, Math.min(99, errDraft[f] + +el.getAttribute("data-d"))); drawErr(); return; }
    if (a === "es") { var s = el.getAttribute("data-s"), i = errDraft.subj.indexOf(s); if (i >= 0) errDraft.subj.splice(i, 1); else errDraft.subj.push(s); drawErr(); return; }
    if (a === "errsave") {
      if (errDraft.nw + errDraft.old < 1) return;
      var was2 = coreAllDone(), first = !(S.days[t] && S.days[t].err);
      day(t).err = errDraft; lastStamp = first ? "err" : null; closeModal();
      if (first) toast("又一隻魔物倒下！");
      if (!was2 && coreAllDone()) pending.push({ type: "allcore" });
      after(); lastStamp = null; return;
    }
    if (a === "task") { openTask(el.getAttribute("data-id"), k); return; }
    if (a === "tset") { setTask(el.getAttribute("data-id"), el.getAttribute("data-st")); return; }
    if (a === "tdel") { var dd = day(t); dd.extra = (dd.extra || []).filter(function (y) { return y.id !== el.getAttribute("data-id"); }); if (dd.ts) delete dd.ts[el.getAttribute("data-id")]; closeModal(); after(); return; }
    if (a === "addtask") {
      addSubj = "";
      modal('<h3>加一項今天的任務</h3><div class="chips">' + SUBJ.map(function (s) { return '<button class="chip" data-act="as" data-s="' + s + '">' + s + "</button>"; }).join("") + '</div><input class="inp" id="newt" placeholder="例如：講義 Ch4 p.10-15" maxlength="60"><button class="btn big" data-act="addsave">加進今天</button>');
      return;
    }
    if (a === "as") { addSubj = addSubj === el.getAttribute("data-s") ? "" : el.getAttribute("data-s"); Array.prototype.forEach.call(document.querySelectorAll('[data-act="as"]'), function (c) { c.classList.toggle("on", c.getAttribute("data-s") === addSubj); }); return; }
    if (a === "addsave") {
      var v = ($("newt").value || "").trim(); if (!v) { toast("先寫要做什麼"); return; }
      var d2 = day(t); d2.extra = d2.extra || []; d2.extra.push({ id: "a" + Date.now(), text: (addSubj ? addSubj + "｜" : "") + v, added: true });
      closeModal(); after(); return;
    }
    if (a === "wk") { viewWeek = Math.max(1, Math.min(9, viewWeek + +el.getAttribute("data-d"))); render(); return; }
    if (a === "day") { dayDetail(k); return; }
    if (a === "cert") { showCert(+el.getAttribute("data-n"), false); return; }
    if (a === "atab") { achTab = el.getAttribute("data-v"); render(); return; }
    if (a === "share") { share(shareText(+el.getAttribute("data-n"))); return; }
    if (a === "settings") { settings(); return; }
    if (a === "export") {
      var data = JSON.stringify(S);
      if (navigator.share) navigator.share({ title: "勇者之路備份 " + t, text: data }).catch(function () {});
      else modal('<h3>備份內容（全部複製保存）</h3><textarea class="inp" readonly>' + esc(data) + "</textarea>");
      return;
    }
    if (a === "import") { modal('<h3>還原備份</h3><p style="font-size:14px">把備份的整段文字貼進來。會取代這支手機上現在的紀錄。</p><textarea class="inp" id="imp"></textarea><button class="btn big" data-act="impgo">還原</button>'); return; }
    if (a === "impgo") { try { var o = JSON.parse($("imp").value); if (!o || !o.days) throw 0; S = o; S.timers = S.timers || {}; S.certs = S.certs || {}; S.ach = S.ach || {}; save(); closeModal(); render(); toast("還原完成"); } catch (e) { toast("這段文字不是正確的備份"); } return; }
    if (a === "pvtap") {
      pvTaps++; clearTimeout(pvTimer); pvTimer = setTimeout(function () { pvTaps = 0; }, 1500);
      if (pvTaps >= 5) { pvTaps = 0; var on = lget("pv") === "1"; lset("pv", on ? null : "1"); toast(on ? "預覽工具已關閉" : "預覽工具已打開（在設定裡）"); if (on) lset("pvdate", null); render(); }
      return;
    }
    if (a === "pvset") { var pvd = $("pvd").value; if (pvd) lset("pvdate", pvd); closeModal(); after(); return; }
    if (a === "pvclear") { lset("pvdate", null); closeModal(); after(); return; }
    if (a === "pvcore") { ["cn", "en"].forEach(function (x) { day(t)[x] = true; }); day(t).err = day(t).err || { nw: 2, old: 1, subj: ["數學"] }; closeModal(); after(); return; }
    if (a === "pvwipe") { modal('<h3>確定清除全部紀錄？</h3><p>所有打勾、證書、成就都會消失，不能復原。</p><button class="btn big gray" data-act="pvwipego">確定清除</button><button class="btn big" data-act="close">取消</button>'); return; }
    if (a === "pvwipego") { S = blank(); save(); closeModal(); render(); toast("已清除"); return; }
    if (a === "pvcerts") {
      var all = ""; for (var q = 1; q <= 9; q++) all += '<div style="margin-bottom:16px">' + certHTML(q, q, true) + "</div>";
      modal(all + '<button class="btn big" data-act="close">關閉</button>', true); return;
    }
  });
  var addSubj = "";

  function dayDetail(k) {
    if (k === today()) { view = "today"; closeModal(); render(); window.scrollTo(0, 0); return; }
    var d = S.days[k] || {}, ts = tasksOf(k), ex = EXAM.indexOf(k) >= 0;
    var h = "<h3>" + md(k) + "（" + wdn(k) + "）" + (ex ? "學測" : "") + "</h3>";
    if (eventOf(k)) h += '<div class="note">📌 ' + esc(eventOf(k)) + "</div>";
    if (isB(k)) {
      var K = BK[bKind(k)], bc = bCount(k);
      h += '<p style="text-align:center">' + (isRest(k) ? "考前一天，不寫考古題" : "考古題：<b>" + kindsOf(k).map(function (x) { return BK[x].s + " " + bLabelK(k, x); }).join("＋") + "</b>") + "<br>完成 " + bc[0] + " / " + bc[1] + " 項</p>";
      bItems(k).forEach(function (it) {
        var si = SL.indexOf(it), fi = FL.indexOf(it), ok = bDone(d, it), lab = si >= 0 ? BK[kindsOf(k)[si]].n + "（" + BK[kindsOf(k)[si]].min + " 分）" : fi >= 0 ? BK[kindsOf(k)[fi]].s + " 考古題訂正" : BL[it], extra = "";
        if (si >= 0 && d[it] && d[it].done) extra = [d[it].year, d[it].score !== "" && d[it].score != null ? d[it].score + " 分" : ""].filter(Boolean).join("・");
        h += '<div class="fixed' + (ok ? " corei ok" : "") + '"><span class="ftxt">' + (ok ? "✅ " : "⬜ ") + esc(lab) + (extra ? "（" + esc(extra) + "）" : "") + "</span></div>";
      });
      modal(h); return;
    }
    if (!ex) {
      h += '<div class="pills" style="justify-content:center;margin:10px 0"><i class="pill cn' + (d.cn ? " on" : "") + '">國</i><i class="pill en' + (d.en ? " on" : "") + '">英</i><i class="pill err' + (d.err ? " on" : "") + '">訂</i></div>';
      if (d.err) h += '<p style="text-align:center;font-size:14px">錯題訂正 ' + errN(d) + " 題</p>";
      if (planOf(k).length || ts.length) h += timeline(k, false);
      else h += '<p class="empty">' + (k > today() ? "這天的任務還沒排" : "這天沒有自排任務") + "</p>";
    }
    modal(h);
  }

  document.addEventListener("visibilitychange", function () { if (!document.hidden) { after(); } });
  setInterval(function () { var t = today(); if (t !== lastDay) { lastDay = t; after(); } }, 60000);
  var lastDay = today();
  after();
})();
