/* CyberAware (4 pages). Each HTML file sets <body data-page="...">; this file draws that page.
   Content lives in js/data.js. */
const app = document.getElementById("app");
const page = document.body.dataset.page;

function el(tag, attrs = {}, ...kids) {                 // safe element builder (no innerHTML)
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  kids.flat().forEach((c) => n.append(c));
  return n;
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Storage (this browser only) ---------- */
const KEY = "cyberaware-v2", PASS = 70;
const fresh = () => ({ read: [], best: {}, board: [], name: "", xp: 0, phish: 0 });
function load() { try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY))); } catch (e) { return fresh(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } }
let state = load();
const addXP = (n) => { state.xp += n; save(); };
const level = () => Math.min(Math.floor(state.xp / 100), LEVELS.length - 1);
const passed = () => QUIZZES.filter((q) => (state.best[q.id] ?? -1) >= PASS).length;
const BADGES = [
  { n: "First Lesson", d: "Read one article", ok: () => state.read.length >= 1 },
  { n: "Bookworm", d: "Read every article", ok: () => state.read.length >= ARTICLES.length },
  { n: "Quiz Rookie", d: "Pass a quiz", ok: () => passed() >= 1 },
  { n: "Perfect Score", d: "Get 100% on a quiz", ok: () => Object.values(state.best).includes(100) },
  { n: "Phish Spotter", d: "Score 80+ in Phish or Legit", ok: () => state.phish >= 80 },
  { n: "Cyber Ninja", d: "Reach 400 XP", ok: () => state.xp >= 400 }
];

/* ---------- Shared pieces ---------- */
const bar = (pct) => el("div", { class: "bar", role: "progressbar", "aria-valuenow": pct, "aria-valuemin": 0, "aria-valuemax": 100 }, el("i", { style: "width:" + pct + "%" }));
const btn = (text, onclick, cls = "") => el("button", { class: "btn " + cls, text, onclick });
const link = (text, href, cls = "") => el("a", { class: "btn " + cls, text, href });
const stat = (n, label) => el("div", { class: "panel stat" }, el("strong", { text: n }), el("span", { text: label }));
const cardLink = (title, text, href, cta) => el("article", { class: "panel" }, el("h3", { text: title }), el("p", { text }), link(cta, href, "primary"));

/* Name field + "save to leaderboard" (used after every game) */
function savePanel(game, points) {
  const name = el("input", { id: "pname", maxlength: "20", value: state.name, autocomplete: "nickname" });
  const msg = el("p", { class: "feedback", "aria-live": "polite" });
  const b = btn("Save to leaderboard", () => {
    state.name = name.value.trim() || "Anonymous";
    state.board.push({ name: state.name, game, score: points, date: new Date().toISOString().slice(0, 10) });
    state.board.sort((a, c) => c.score - a.score).splice(25); save();
    b.disabled = true; msg.textContent = "Saved. Check the Scores page.";
  });
  return el("div", {}, el("label", { for: "pname", text: "Name for the leaderboard" }), name, b, msg);
}

/* ---------- Pages ---------- */
function home() {
  return el("section", {},
    el("div", { class: "hero" },
      el("h1", { text: "Don't get hacked. Don't be that person." }),
      el("p", { class: "lead", text: "Quick lessons, a phishing game and quizzes. Earn XP, collect badges and level up from Easily Phished to Unhackable (almost)." }),
      el("div", { class: "row" }, link("Play now", "play.html", "primary"), link("Read first", "learn.html"))),
    el("div", { class: "grid stats" }, stat(LEVELS[level()], state.xp + " XP"), stat(state.read.length + " / " + ARTICLES.length, "Articles read"), stat(state.phish + " / 100", "Best Phish or Legit")),
    el("div", { class: "grid" },
      cardLink("Learn", "Four short articles. Each takes about three minutes and contains at least one joke.", "learn.html", "Open articles"),
      cardLink("Play", "Spot the scam in Phish or Legit, then beat the topic quizzes.", "play.html", "Start playing"),
      cardLink("Scores", "See your level, badges, progress and the leaderboard.", "scores.html", "View scores")));
}

function learn() {
  return el("section", {}, el("h2", { text: "Learn the basics" }),
    ARTICLES.map((a) => {
      const done = () => state.read.includes(a.id);
      const mark = btn("", () => { if (!done()) { state.read.push(a.id); addXP(20); } label(); });
      const label = () => { mark.textContent = done() ? "Read (+20 XP earned)" : "Mark as read (+20 XP)"; mark.disabled = done(); };
      label();
      return el("details", { class: "panel prose" },
        el("summary", { text: a.title + " (" + a.minutes + " min)" }),
        el("p", { class: "joke", text: JOKES[a.id] || "" }),
        a.body.map((p) => el("p", { text: p })),
        el("h3", { text: "Quick tips" }), el("ul", {}, a.tips.map((t) => el("li", { text: t }))),
        el("div", { class: "row" }, mark, link("Quiz me", "play.html#" + a.id, "primary")));
    }));
}

function play() {
  const menu = el("section", {}, el("h2", { text: "Pick a game" }),
    el("article", { class: "panel" }, el("h3", { text: "Phish or Legit?" }),
      el("p", { text: PHISH.length + " messages. Decide fast: scam or real? Streaks make it spicy." }), btn("Start game", phishGame, "primary")),
    el("h2", { text: "Topic quizzes" }),
    el("div", { class: "grid" }, QUIZZES.map((q) => el("article", { class: "panel" }, el("h3", { text: q.title }),
      el("p", { class: "meta", text: state.best[q.id] === undefined ? "Not attempted" : "Best: " + state.best[q.id] + "%" }),
      btn("Play quiz", () => quizGame(q), "primary")))));
  app.replaceChildren(menu);
  const q = QUIZZES.find((x) => "#" + x.id === location.hash); if (q) quizGame(q);
}
const show = (node) => { app.replaceChildren(node); window.scrollTo(0, 0); };
const backBtn = () => btn("Back to games", play, "ghost");

function phishGame() {
  const deck = shuffle(PHISH.slice()); let i = 0, right = 0, streak = 0;
  const box = el("section", { class: "panel" });
  const draw = () => {
    box.replaceChildren();
    if (i >= deck.length) return box.append(finish());
    const m = deck[i], fb = el("p", { class: "feedback", "aria-live": "polite" });
    const next = btn(i === deck.length - 1 ? "See results" : "Next message", () => { i++; draw(); }, "primary"); next.hidden = true;
    const answer = (guess) => {
      both.forEach((b) => (b.disabled = true));
      const ok = guess === m.phish; ok ? (right++, streak++) : (streak = 0);
      card.classList.add(ok ? "pop" : "shake");
      fb.textContent = (ok ? pick(GOOD) : pick(BAD)) + " It was " + (m.phish ? "phishing" : "legit") + ". " + m.why + (streak > 1 ? " Streak: " + streak + "!" : "");
      next.hidden = false; next.focus();
    };
    const both = [btn("Phishing", () => answer(true), "bad-btn"), btn("Legit", () => answer(false), "good-btn")];
    const card = el("div", { class: "msg" }, el("p", { class: "meta", text: "From: " + m.from }), el("p", { class: "big", text: m.text }));
    box.append(el("p", { class: "meta", text: "Message " + (i + 1) + " of " + deck.length + " · Correct: " + right }), bar(Math.round((i / deck.length) * 100)),
      card, el("div", { class: "row" }, both), fb, next);
  };
  const finish = () => {
    const pts = Math.round((right / deck.length) * 100);
    state.phish = Math.max(state.phish, pts); addXP(right * 5);
    return el("div", {}, el("h2", { text: pts >= 80 ? "Scam detective!" : pts >= 50 ? "Not bad, rookie." : "The scammers say thanks." }),
      el("p", { class: "big", text: right + " / " + deck.length + " correct · +" + right * 5 + " XP" }), bar(pts), savePanel("Phish or Legit", pts),
      el("div", { class: "row" }, btn("Play again", phishGame), backBtn()));
  };
  show(box); draw();
}

function quizGame(q) {
  let i = 0, right = 0;
  const box = el("section", { class: "panel" });
  const draw = () => {
    box.replaceChildren();
    if (i >= q.questions.length) return box.append(finish());
    const cur = q.questions[i], fb = el("p", { class: "feedback", "aria-live": "polite" });
    const next = btn(i === q.questions.length - 1 ? "See results" : "Next question", () => { i++; draw(); }, "primary"); next.hidden = true;
    const opts = cur.options.map((o, n) => {
      const b = btn(o, () => {
        opts.forEach((x) => (x.disabled = true));
        const ok = n === cur.answer; if (ok) { right++; addXP(10); }
        b.classList.add(ok ? "good" : "bad", ok ? "pop" : "shake"); if (!ok) opts[cur.answer].classList.add("good");
        fb.textContent = (ok ? pick(GOOD) : pick(BAD)) + " " + cur.why; next.hidden = false; next.focus();
      }, "opt");
      return b;
    });
    box.append(el("p", { class: "meta", text: q.title + " · Question " + (i + 1) + " of " + q.questions.length }), bar(Math.round((i / q.questions.length) * 100)),
      el("h2", { text: cur.q }), el("div", { class: "opts" }, opts), fb, next);
  };
  const finish = () => {
    const pct = Math.round((right / q.questions.length) * 100);
    state.best[q.id] = Math.max(state.best[q.id] ?? 0, pct); save();
    return el("div", {}, el("h2", { text: pct >= PASS ? "Passed. Hackers are sad." : "Almost. Read the article and retry." }),
      el("p", { class: "big", text: right + " / " + q.questions.length + " correct (" + pct + "%) · +" + right * 10 + " XP" }), bar(pct),
      savePanel(q.title, pct), el("div", { class: "row" }, btn("Retry", () => quizGame(q)), backBtn()));
  };
  show(box); draw();
}

function scores() {
  const need = (level() + 1) * 100, last = level() === LEVELS.length - 1;
  const rows = state.board.slice(0, 10);
  return el("section", {},
    el("div", { class: "panel" }, el("h2", { text: "Level " + (level() + 1) + ": " + LEVELS[level()] }),
      el("p", { class: "big", text: state.xp + " XP" + (last ? " (max title reached)" : " · next level at " + need) }), bar(last ? 100 : Math.round(((state.xp % 100) / 100) * 100))),
    el("h2", { text: "Badges" }),
    el("div", { class: "grid" }, BADGES.map((b) => el("div", { class: "panel badge" + (b.ok() ? " on" : "") }, el("strong", { text: (b.ok() ? "Unlocked: " : "Locked: ") + b.n }), el("span", { class: "meta", text: b.d })))),
    el("h2", { text: "Progress" }),
    el("div", { class: "panel" }, el("p", { text: "Articles read: " + state.read.length + " / " + ARTICLES.length }), el("p", { text: "Quizzes passed: " + passed() + " / " + QUIZZES.length }), el("p", { text: "Best Phish or Legit: " + state.phish + " / 100" })),
    el("h2", { text: "Leaderboard" }),
    el("p", { class: "meta", text: "Saved in this browser only. A shared leaderboard needs a back end." }),
    rows.length === 0 ? el("p", { text: "No scores yet. Play a game and save your score." }) :
      el("div", { class: "scroll" }, el("table", {}, el("thead", {}, el("tr", {}, ["Rank", "Name", "Game", "Score", "Date"].map((h) => el("th", { scope: "col", text: h })))),
        el("tbody", {}, rows.map((r, n) => el("tr", {}, [n + 1, r.name, r.game, r.score, r.date].map((c) => el("td", { text: String(c) }))))))),
    el("div", { class: "row" }, btn("Reset everything", () => { if (confirm("Delete all XP, progress and scores?")) { state = fresh(); save(); app.replaceChildren(scores()); } }, "ghost")));
}

document.querySelectorAll("nav a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.p === page));
if (page === "play") play(); else app.replaceChildren({ home, learn, scores }[page]());
