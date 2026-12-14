"use strict";
/* ---------- Learn: a build tree per role ----------
   The reader picks a class (a project role) and sees its build: three panels of topics joined by lines, like a game skill tree.
   A topic opens once the topics it follows are learned; "learned" is marked by the reader and kept in this browser
   (localStorage "pm-skills"). Class ids match PATHS in js/data/guide.js. Each skill is [topic id, column 0-2, row 0-2, prerequisite ids]. */
const SKILL_TREES = {
  pm: [[["Concepts and frameworks", "概念与框架"], [["waterfall", 0, 0, []], ["pmbok", 2, 0, []], ["v-model", 0, 1, ["waterfall"]], ["prince2", 1, 1, ["waterfall", "pmbok"]], ["compare", 1, 2, ["prince2"]]]],
       [["Tools and methods", "工具与方法"], [["raid-log", 0, 0, []], ["power-interest", 1, 0, []], ["raci", 0, 1, ["raid-log"]], ["stakeholder-salience", 1, 1, ["power-interest"]], ["influence-impact", 2, 1, ["power-interest"]], ["rapid", 0, 2, ["raci"]], ["stakeholder-register", 1, 2, ["stakeholder-salience", "influence-impact"]]]],
       [["Best practices", "最佳实践"], [["practices", 1, 0, []], ["bp-nasa", 0, 1, ["practices"]], ["bp-atlassian", 2, 1, ["practices"]]]]],
  pmo: [[["Concepts and frameworks", "概念与框架"], [["pmo-governance", 1, 0, []], ["business-justification", 0, 1, ["pmo-governance"]], ["strategic-cascade", 2, 1, ["pmo-governance"]], ["role-map", 1, 2, ["business-justification", "strategic-cascade"]]]],
       [["Tools and methods", "工具与方法"], [["raid-log", 0, 0, []], ["kpi", 2, 0, []], ["raci", 0, 1, ["raid-log"]], ["okr", 2, 1, ["kpi"]]]],
       [["Best practices", "最佳实践"], [["practices", 1, 0, []], ["bp-nasa", 0, 1, ["practices"]], ["bp-ibm", 2, 1, ["practices"]]]]],
  agile: [[["Concepts and frameworks", "概念与框架"], [["agile", 0, 0, []], ["lean", 2, 0, []], ["modern-agile", 1, 1, ["agile"]], ["scrum", 0, 1, ["agile"]], ["kanban", 2, 1, ["lean"]], ["safe", 1, 2, ["scrum", "kanban"]]]],
       [["Tools and methods", "工具与方法"], [["okr", 0, 0, []], ["raid-log", 2, 0, []], ["kpi", 0, 1, ["okr"]], ["rapid", 2, 1, ["raid-log"]]]],
       [["Best practices", "最佳实践"], [["practices", 1, 0, []], ["bp-atlassian", 0, 1, ["practices"]], ["bp-microsoft", 2, 1, ["practices"]], ["bp-toyota", 1, 2, ["bp-atlassian", "bp-microsoft"]]]]],
  program: [[["Concepts and frameworks", "概念与框架"], [["safe", 1, 0, []], ["pmo-governance", 1, 1, ["safe"]], ["strategic-cascade", 1, 2, ["pmo-governance"]]]],
       [["Tools and methods", "工具与方法"], [["raid-log", 1, 0, []], ["rapid", 0, 1, ["raid-log"]], ["raci", 2, 1, ["raid-log"]], ["power-interest", 1, 2, ["rapid", "raci"]]]],
       [["Best practices", "最佳实践"], [["practices", 1, 0, []], ["bp-accenture", 0, 1, ["practices"]], ["bp-amazon", 2, 1, ["practices"]]]]],
  exec: [[["Concepts and frameworks", "概念与框架"], [["strategic-cascade", 1, 0, []], ["business-justification", 0, 1, ["strategic-cascade"]], ["pmo-governance", 2, 1, ["strategic-cascade"]]]],
       [["Tools and methods", "工具与方法"], [["okr", 0, 0, []], ["power-interest", 1, 0, []], ["kpi", 2, 0, []], ["stakeholder-salience", 1, 1, ["power-interest"]]]],
       [["Best practices", "最佳实践"], [["practices", 1, 0, []], ["bp-alphabet", 0, 1, ["practices"]], ["bp-amazon", 2, 1, ["practices"]]]]]
};
const SKILL_ABBR = { waterfall: "WF", agile: "AGL", "v-model": "V", "modern-agile": "MA", lean: "LEAN", pmbok: "PMI", prince2: "P2", scrum: "SC", kanban: "KB", safe: "SAFe", "raid-log": "RAID", raci: "RACI", rapid: "RAPID", "power-interest": "P·I", "stakeholder-salience": "SAL", "influence-impact": "I·I", "stakeholder-register": "REG", "pmo-governance": "GOV", "business-justification": "BC", "strategic-cascade": "STR", kpi: "KPI", okr: "OKR", "role-map": "ROLE", practices: "BP", compare: "VS", "bp-nasa": "NASA", "bp-atlassian": "ATL", "bp-ibm": "IBM", "bp-microsoft": "MS", "bp-toyota": "TPS", "bp-accenture": "ACN", "bp-amazon": "AMZ", "bp-alphabet": "GOOG" };
const SKILL_GLYPH = { pm: "PM", pmo: "PMO", agile: "SM", program: "PgM", exec: "EX" };
const SKILL_RANKS = ["Novice", "Apprentice", "Practitioner", "Expert", "Master"];
const SKILL_W = 300, SKILL_H = 390, SKILL_R = 31;
const skillX = col => 55 + col * 95, skillY = row => 60 + row * 125;

let SKILL_STORE = null;
function skillLoad() {
  if (SKILL_STORE) return SKILL_STORE;
  try { SKILL_STORE = JSON.parse(localStorage.getItem("pm-skills") || "{}"); } catch (_) { SKILL_STORE = {}; }
  if (!SKILL_STORE || typeof SKILL_STORE !== "object") SKILL_STORE = {};
  return SKILL_STORE;
}
function skillSave() { try { localStorage.setItem("pm-skills", JSON.stringify(SKILL_STORE)); } catch (_) {} }
const skillAll = cls => SKILL_TREES[cls].flatMap(b => b[1]);
function skillState(cls) {
  const st = skillLoad(), ids = skillAll(cls).map(s => s[0]);
  const c = st[cls] || (st[cls] = { l: [] });
  c.l = (c.l || []).filter(id => ids.includes(id));
  return c;
}
const skillTotal = cls => skillAll(cls).length;
const skillRank = (c, total) => SKILL_RANKS[Math.min(SKILL_RANKS.length - 1, Math.floor(c.l.length / total * SKILL_RANKS.length))];
const skillDef = (cls, id) => skillAll(cls).find(s => s[0] === id);
/** learned, available (its prerequisites are learned) or locked */
function skillStatus(c, s) { return c.l.includes(s[0]) ? "learned" : s[3].every(p => c.l.includes(p)) ? "available" : "locked"; }
const skillInfo = id => (typeof stepInfo === "function" ? stepInfo(id) : { title: id, href: "#" + id, tag: "" });
function skillBlurb(id) {
  if (TOPICS[id]) return TOPICS[id].tagline;
  return tr(id === "practices" ? "How well-known organizations manage projects, and how they adopt and blend frameworks." : "Frameworks side by side.");
}
function skillWhy(cls, id) {
  const p = PATHS.find(x => x.id === cls), s = p && p.steps.find(x => x[0] === id);
  return s ? pick(s[1]) : "";
}
const LOCK = '<svg viewBox="0 0 24 24" class="st-lock" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0zm3 4a1.6 1.6 0 0 0-.8 3v2h1.6v-2a1.6 1.6 0 0 0-.8-3z"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" class="st-chk" aria-hidden="true"><path d="M9.5 16.2 5.8 12.5l-1.4 1.4 5.1 5.1 10.1-10.1-1.4-1.4z"/></svg>';

function skillClassesHTML() {
  return `<div class="st-pick"><h2>${tr("Choose your class")}</h2><p class="st-lead">${tr("Pick the role that matches yours. Each class has its own build tree: follow the lines from the first topics to the last, and mark each topic learned as you go.")}</p>
  <div class="st-classes" role="list">${PATHS.map(p => {
    const c = skillState(p.id), total = skillTotal(p.id), pct = Math.round(c.l.length / total * 100);
    return `<a class="st-class" role="listitem" href="#paths:${p.id}" data-st-class="${p.id}"><span class="st-emblem" aria-hidden="true">${esc(SKILL_GLYPH[p.id] || p.id.slice(0, 2).toUpperCase())}</span>
      <span class="st-cname">${esc(pick(p.name))}</span><span class="st-cblurb">${esc(pick(p.blurb))}</span>
      <span class="st-cprog"><span class="st-cbar"><i style="width:${pct}%"></i></span>${esc(c.l.length ? tr("{a} of {b} topics learned", { a: c.l.length, b: total }) : tr("New: nothing learned yet"))}</span></a>`;
  }).join("")}</div><p class="st-note">${tr("Progress is saved in this browser only.")}</p></div>`;
}
/** One panel: nodes at grid positions joined by elbow lines from each prerequisite; a line is lit when its prerequisite is learned. */
function skillPanelHTML(cls, c, [bn, skills]) {
  const pos = id => { const s = skills.find(x => x[0] === id); return [skillX(s[1]), skillY(s[2])]; };
  const shown = skills.filter(s => skillStatus(c, s) !== "locked");   /* locked topics stay out of sight until they open */
  const lines = shown.flatMap(s => s[3].map(pr => {
    const [x1, y1] = pos(pr), [x2, y2] = pos(s[0]), my = (y1 + y2) / 2 + 4, y1b = y1 + SKILL_R, y2t = y2 - SKILL_R;
    const d = x1 === x2 ? `M${x1} ${y1b}V${y2t}` : `M${x1} ${y1b}V${my}H${x2}V${y2t}`;
    return `<path class="st-ln${c.l.includes(pr) ? " on" : ""}" d="${d}"/>`;
  })).join("");
  const nodes = shown.map(s => {
    const st = skillStatus(c, s), info = skillInfo(s[0]), label = tr(st === "locked" ? "Locked" : st === "available" ? "Available" : "Learned");
    return `<div class="st-nw" style="left:${(skillX(s[1]) / SKILL_W * 100).toFixed(2)}%;top:${(skillY(s[2]) / SKILL_H * 100).toFixed(2)}%"><button type="button" class="st-n st-${st}" data-st-n="${s[0]}" aria-pressed="false" aria-label="${esc(info.title)}: ${esc(label)}"><span class="st-ab">${esc(SKILL_ABBR[s[0]] || s[0].slice(0, 3).toUpperCase())}</span><span class="st-t">${esc(info.title)}</span>${st === "learned" ? `<span class="st-g">${CHECK}</span>` : ""}</button></div>`;
  }).join("");
  return `<section class="st-br" aria-label="${esc(pick(bn))}"><h3>${esc(pick(bn))}</h3><div class="st-grid" style="--st-ratio:${(SKILL_H / SKILL_W * 100).toFixed(2)}%"><svg class="st-svg" viewBox="0 0 ${SKILL_W} ${SKILL_H}" aria-hidden="true">${lines}</svg>${nodes}</div></section>`;
}
function skillTreeHTML(cls) {
  const p = PATHS.find(x => x.id === cls), c = skillState(cls), total = skillTotal(cls), pct = Math.round(c.l.length / total * 100);
  const done = c.l.length === total;
  return `<div class="st" data-cls="${cls}">
  <div class="st-hud"><div class="st-who"><span class="st-emblem big" aria-hidden="true">${esc(SKILL_GLYPH[cls] || cls.slice(0, 2).toUpperCase())}</span><div><b class="st-name">${esc(pick(p.name))}</b><span class="st-rank">${esc(tr(done ? "Build complete" : skillRank(c, total)))}</span></div></div>
    <div class="st-lvl"><span class="st-bar" role="img" aria-label="${esc(tr("{a} of {b} topics learned", { a: c.l.length, b: total }))}"><i style="width:${pct}%"></i></span><small>${esc(tr("{a} of {b} topics learned", { a: c.l.length, b: total }))}</small></div>
    <div class="st-tools"><a class="btn small outlined" href="#paths">${esc(tr("Change class"))}</a><button type="button" class="btn small outlined" data-st-reset>${esc(tr("Reset progress"))}</button></div></div>
  <div class="st-branches">${SKILL_TREES[cls].map(b => skillPanelHTML(cls, c, b)).join("")}</div>
  <aside class="st-panel" aria-live="polite"></aside>
  <p class="st-legend"><span class="st-k"></span>${tr("Available")} <span class="st-k st-learned"></span>${tr("Learned")} ${tr("More topics appear as you learn")}</p></div>`;
}
function skillPanel(box, id) {
  const cls = box.dataset.cls, c = skillState(cls), panel = box.querySelector(".st-panel");
  box.dataset.sel = id || "";
  box.querySelectorAll(".st-n").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.stN === id)));
  if (!id) { panel.innerHTML = `<p class="venn-hint">${esc(tr("Select a topic to see what it teaches and why it matters for your class."))}</p>`; return; }
  const s = skillDef(cls, id), st = skillStatus(c, s), info = skillInfo(id), why = skillWhy(cls, id);
  const missing = s[3].filter(p => !c.l.includes(p)).map(p => skillInfo(p).title);
  const dependants = skillAll(cls).filter(x => x[3].includes(id) && c.l.includes(x[0]));
  let act = `<a class="btn small${st === "learned" ? " outlined" : ""}" href="${esc(info.href)}">${esc(tr("Open topic"))}</a>`;
  if (st === "available") act += ` <button type="button" class="btn small tonal" data-st-act="learn">${esc(tr("Mark as learned"))}</button> <span class="st-hint">${esc(tr("Click the topic again, or double-click it, to learn it."))}</span>`;
  else if (st === "locked") act += ` <span class="st-hint">${esc(tr("Learn first: {s}", { s: missing.join(", ") }))}</span>`;
  else if (!dependants.length) act += ` <button type="button" class="btn small outlined" data-st-act="unlearn">${esc(tr("Unlearn"))}</button>`;
  panel.innerHTML = `<h3>${esc(info.title)}</h3><p class="st-meta"><span class="path-tag">${esc(info.tag)}</span> <b class="st-s st-${st}">${esc(tr(st === "locked" ? "Locked" : st === "available" ? "Available" : "Learned"))}</b></p>
    <p>${esc(skillBlurb(id))}</p>${why ? `<p class="st-why"><b>${esc(tr("Why it matters for your class"))}</b><br>${esc(why)}</p>` : ""}<div class="st-act">${act}</div>`;
}
function skillRedraw(box, sel) {
  const host = box.parentNode;
  host.innerHTML = skillTreeHTML(box.dataset.cls);
  const nb = host.querySelector(".st");
  skillPanel(nb, sel);
  const b = sel && nb.querySelector(`[data-st-n="${sel}"]`); if (b && b.focus) b.focus();
}
document.addEventListener("click", e => {
  const box = e.target.closest && e.target.closest(".st"); if (!box) return;
  const n = e.target.closest("[data-st-n]"), act = e.target.closest("[data-st-act]"), reset = e.target.closest("[data-st-reset]");
  const cls = box.dataset.cls;
  if (n) {
    const id = n.dataset.stN, c = skillState(cls);
    if (box.dataset.sel === id && n.classList.contains("st-available")) { c.l.push(id); skillSave(); skillRedraw(box, id); return; }   /* a second click (or a double click) on the selected topic learns it */
    skillPanel(box, box.dataset.sel === id ? "" : id); return;
  }
  if (reset) {
    if (reset.dataset.armed !== "1") { reset.dataset.armed = "1"; reset.textContent = tr("Click again to reset"); return; }
    SKILL_STORE[cls] = { l: [] }; skillSave(); skillRedraw(box, ""); return;
  }
  if (!act) return;
  const id = box.dataset.sel, c = skillState(cls), s = id && skillDef(cls, id);
  if (!s) return;
  if (act.dataset.stAct === "learn" && skillStatus(c, s) === "available") c.l.push(id);
  else if (act.dataset.stAct === "unlearn" && !skillAll(cls).some(x => x[3].includes(id) && c.l.includes(x[0]))) c.l = c.l.filter(x => x !== id);
  skillSave(); skillRedraw(box, id);
});
