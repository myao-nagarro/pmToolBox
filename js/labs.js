"use strict";
/* ---------- Interactive labs on the PM Tools pages ----------
   Power–interest (place stakeholders), RACI (build and check a matrix), RAPID (walk through a decision) and
   RAID log (templates and a risk grid). The labs read their definitions and examples from the page data, so they
   follow the current language; their own texts live in LAB (js/data/tools-lab.js) as [English, Chinese] pairs. */
const L = (k, v) => {
  const p = LAB[k], s = p[LANG === "zh" ? 1 : 0];
  return v && typeof s === "string" ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s;
};
const labPage = el => TOPICS[el.closest("[data-lab-page]").dataset.labPage];
const labTables = id => TOPICS[id].sections.filter(s => s.t === "table");

/* ----- Power–interest lab ----- */
const PIL_DOTS = [
  [["Executive sponsor", "执行发起人"], 9, 9, "Supporter"], [["Regulator", "监管机构"], 9, 2, "Neutral"],
  [["Key customers", "关键客户"], 4, 9, "Supporter"], [["Support team", "支持团队"], 2, 8, "Neutral"],
  [["Finance partner", "财务伙伴"], 7, 4, "Neutral"], [["Affected department", "受影响部门"], 8, 8, "Resistor"],
  [["Neighbouring team", "相邻团队"], 2, 2, "Neutral"], [["Supplier", "供应商"], 3, 3, "Neutral"]
];
const piQuad = (p, i) => (p > 5 ? "H" : "L") + (i > 5 ? "H" : "L");
function piLabHTML(s) {
  const quad = k => QUADS.find(q => q.k === k);
  const dot = (d, n) => `<button type="button" class="pil-dot ${d[3] === "Supporter" ? "sup" : d[3] === "Resistor" ? "res" : ""}" data-pil-dot="${n}" style="left:${d[2] * 10}%;bottom:${d[1] * 10}%" aria-pressed="false"><span>${esc(d[0][LANG === "zh" ? 1 : 0])}</span></button>`;
  const slider = (k, name, v) => `<label class="pil-sl">${esc(name)} <output>${v}</output><input type="range" min="0" max="10" step="1" value="${v}" data-pil-sl="${k}" aria-label="${esc(name)}"></label>`;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="power-interest"><p class="sec-sub">${L("pil.hint")}</p>
  <div class="pil">
    <div class="pil-plot" role="group" aria-label="${tr("Power–interest matrix")}">
      ${["HL", "HH", "LL", "LH"].map(k => `<button type="button" class="pil-q pil-q-${k}" data-pil-q="${k}" aria-pressed="false"><b>${esc(quad(k).name)}</b></button>`).join("")}
      ${PIL_DOTS.map(dot).join("")}
      <span class="pil-you" style="left:50%;bottom:50%" aria-hidden="true">${esc(L("pil.you"))}</span>
      <span class="pil-ax pil-ay">${tr("Power: low to high")}</span><span class="pil-ax pil-ax2">${tr("Interest: low to high")}</span>
    </div>
    <div class="pil-side">
      <div class="pil-sliders"><b>${esc(L("pil.you"))}</b>${slider("p", L("pil.power"), 5)}${slider("i", L("pil.interest"), 5)}</div>
      <div class="pil-panel" aria-live="polite"></div>
    </div>
  </div></div></section>`;
}
function piLabShow(box, sel) {
  const panel = box.querySelector(".pil-panel");
  const quad = k => QUADS.find(q => q.k === k);
  let k, head, extra = "";
  if (sel && sel[0] === "d") {
    const d = PIL_DOTS[+sel.slice(1)];
    k = piQuad(d[1], d[2]);
    head = `${esc(d[0][LANG === "zh" ? 1 : 0])}`;
    extra = `<p class="pil-meta">${esc(L("pil.power"))}: ${d[1]} · ${esc(L("pil.interest"))}: ${d[2]} · ${esc(L("pil.attitude"))}: ${esc({ Supporter: ["Supporter", "支持者"], Neutral: ["Neutral", "中立者"], Resistor: ["Resistor", "反对者"] }[d[3]][LANG === "zh" ? 1 : 0])}</p>`;
  } else if (sel && sel[0] === "q") { k = sel.slice(1); head = ""; }
  else {
    const p = +box.querySelector('[data-pil-sl="p"]').value, i = +box.querySelector('[data-pil-sl="i"]').value;
    k = piQuad(p, i); head = esc(L("pil.you"));
    extra = `<p class="pil-meta">${esc(L("pil.power"))}: ${p} · ${esc(L("pil.interest"))}: ${i}</p>`;
  }
  panel.innerHTML = `${head ? `<h3>${head}</h3>` : ""}${extra}<p class="pil-quad"><b>${esc(quad(k).name)}</b>: ${esc(quad(k).desc)}</p><p><b>${esc(L("pil.eng"))}</b><br>${esc(L("pil." + k))}</p>`;
  box.querySelectorAll(".pil-q").forEach(b => { const on = sel === "q" + b.dataset.pilQ; b.setAttribute("aria-pressed", String(on)); });
  box.querySelectorAll(".pil-q").forEach(b => b.classList.toggle("on", b.dataset.pilQ === k));
  box.querySelectorAll(".pil-dot").forEach(b => b.setAttribute("aria-pressed", String(sel === "d" + b.dataset.pilDot)));
}
function piLabInit(box) { piLabShow(box, ""); }

/* ----- RACI lab (merged with the letters; switch between RACI and its variants) ----- */
const RACI_RULES = {
  def: { one: ["A"], min: ["R"] },
  daci: { one: ["A"], min: [] },      /* one Approver per decision */
  paris: { one: ["A"], min: [] },     /* its sources state no rule; one Accountable is the common one */
  rapid: { one: ["D"], min: [] }      /* one Decide per decision */
};
const raciLetters = c => c.split(/[^A-Za-z]+/).filter(Boolean);
const raciSec = () => TOPICS.raci.sections.find(s => s.t === "raci-lab");
const raciVars = () => raciSec().variants;
function raciRules(v) {
  const have = v.letters.map(l => l[0]), r = RACI_RULES[v.id] || RACI_RULES.def;
  return { one: r.one.filter(k => have.includes(k)), min: r.min.filter(k => have.includes(k)) };
}
function raciExample(v) {
  const t = labTables("raci")[0];
  return { head: t.head, rows: t.rows.map((r, i) => [r[0]].concat(v.example[i])) };
}
function raciLabHTML(s) {
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="raci"><p class="sec-sub">${L("raci.hint")}</p>
  <div class="raci-lab">
  <label class="raci-sel">${esc(L("raci.variant"))} <select data-raci-sel>${s.variants.map((v, n) => `<option value="${n}">${esc(v.name)}</option>`).join("")}</select></label>
  <div class="raci-vinfo"></div>
  <div class="tbl-wrap"><table class="raci-t"></table></div><div class="raci-checks" aria-live="polite"></div></div></div></section>`;
}
function raciInfo(lab, v) {
  const row = (k, x) => (x ? `<dt>${esc(L(k))}</dt><dd>${esc(x)}</dd>` : "");
  lab.querySelector(".raci-vinfo").innerHTML = `<h3>${esc(v.name)}</h3>
    <ul class="raci-letters">${v.letters.map(([k, n, d]) => `<li><b class="rc rc-${/^[A-Z]$/.test(k) ? k : "o"}">${esc(k)}</b><span><strong>${esc(n)}</strong>: ${esc(d)}</span></li>`).join("")}</ul>
    <dl>${row("raci.rule", v.rule)}${row("raci.changes", v.changes)}${row("raci.useWhen", v.useWhen)}${row("raci.caveat", v.caveat)}</dl>
    ${v.sources && v.sources.length ? `<p class="raci-src"><b>${esc(L("raci.sources"))}</b> ${v.sources.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}${NEWTAB}</a>`).join(" · ")}</p>` : ""}`;
}
function raciDraw(box, m, v) {
  const lab = box.querySelector(".raci-lab"); lab.__m = m; lab.__v = v;
  const keys = v.letters.map(l => l[0]), nameOf = k => (v.letters.find(l => l[0] === k) || [k, k])[1];
  lab.querySelector("[data-raci-sel]").value = String(raciVars().indexOf(v));
  raciInfo(lab, v);
  lab.querySelector(".raci-t").innerHTML = `<thead><tr>${m.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${m.rows.map((r, ri) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c, ci) => `<td data-label="${esc(m.head[ci + 1])}"><button type="button" class="rc rc-${c ? (/^[A-Z]$/.test(c) ? c : "o") : "x"}" data-r="${ri}" data-c="${ci + 1}" aria-label="${esc(L("raci.cell", { r: r[0], c: m.head[ci + 1] }))}: ${c || "–"}">${esc(c || "–")}</button></td>`).join("")}</tr>`).join("")}</tbody>`;
  const rules = raciRules(v), msgs = [], bk = rules.one.includes("A") ? "A" : rules.one[0];
  m.rows.forEach(r => {
    const ls = r.slice(1).flatMap(raciLetters), n = k => ls.filter(x => x === k).length;
    rules.one.forEach(k => { const c = n(k); if (c === 0) msgs.push(L("raci.noOne", { r: r[0], l: nameOf(k), k })); else if (c > 1) msgs.push(L("raci.manyOne", { r: r[0], l: nameOf(k), k, n: c })); });
    rules.min.forEach(k => { if (n(k) === 0) msgs.push(L("raci.noMin", { r: r[0], l: nameOf(k), k })); });
    if (keys.includes("C") && n("C") > 3) msgs.push(L("raci.manyC", { r: r[0], n: n("C") }));
  });
  for (let c = 1; c < m.head.length; c++) {
    const col = m.rows.map(r => raciLetters(r[c])), n = bk ? col.filter(l => l.includes(bk)).length : 0;
    if (!col.some(l => l.length)) msgs.push(L("raci.empty", { c: m.head[c] }));
    else if (bk && m.rows.length >= 3 && n > m.rows.length / 2) msgs.push(L("raci.bottle", { c: m.head[c], n, m: m.rows.length, k: bk }));
  }
  lab.querySelector(".raci-checks").innerHTML = msgs.length
    ? `<p class="rk-bad"><b>${esc(L("raci.todo", { n: msgs.length }))}</b></p><ul>${msgs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`
    : `<p class="rk-ok">${esc(L("raci.ok", { rule: rules.one.concat(rules.min).join(", ") }))}</p>`;
}
function raciInit(box) { const v = raciVars()[0]; raciDraw(box, raciExample(v), v); }
/* ----- RAPID lab ----- */
const RX_CYCLE = ["R", "A", "P", "I", "D", ""];
const rxName = pair => pair[LANG === "zh" ? 1 : 0];
const rxPeople = () => RAPID_X.teams.flatMap(t => t[1]);
const rxRows = () => RAPID_X.groups.flatMap(g => g[1]);
const rxExample = () => rxRows().map(r => r[1].slice());
function rapidLabHTML(s) {
  const roles = TOPICS.rapid.sections.find(x => x.t === "list").i;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="rapid"><p class="sec-sub">${L("rx.hint")}</p>
  <div class="rx">
    <div class="rx-keywrap"><ul class="rx-key">${roles.map(([n, d], i) => `<li><button type="button" class="rx-kb" data-xk="${i}" aria-expanded="false" aria-controls="rx-pop"><b class="rc rc-${n[0]}">${esc(n[0])}</b>${esc(n.replace(/^[A-Z]\s*[–-]\s*/, ""))}</button></li>`).join("")}</ul>
    <div class="rx-pop" id="rx-pop" role="region" aria-live="polite" hidden></div></div>
    <div class="rx-wrap"><table class="rx-t"></table></div>
    <div class="rx-flow" aria-live="polite"></div>
    <div class="rx-checks" aria-live="polite"></div>
  </div></div></section>`;
}
/** Show the definition of one RAPID role in a pop-over under the role chips (i = -1 closes it). */
function rxPop(rx, i) {
  const pop = rx.querySelector(".rx-pop"), roles = TOPICS.rapid.sections.find(x => x.t === "list").i;
  rx.querySelectorAll(".rx-kb").forEach(b => b.setAttribute("aria-expanded", String(+b.dataset.xk === i)));
  if (i < 0) { pop.hidden = true; return; }
  const [n, d] = roles[i];
  pop.innerHTML = `<button type="button" class="rx-x" data-xk-close aria-label="${tr("Close")}">×</button><p><b class="rc rc-${n[0]}">${esc(n[0])}</b> <strong>${esc(n.replace(/^[A-Z]\s*[–-]\s*/, ""))}</strong></p><p>${esc(d)}</p>`;
  pop.hidden = false;
  const k = rx.querySelector(`.rx-kb[data-xk="${i}"]`), box = rx.querySelector(".rx-keywrap");
  pop.style.left = Math.max(0, Math.min(k.offsetLeft, box.clientWidth - pop.offsetWidth)) + "px";
}
document.addEventListener("click", e => {
  const x = e.target.closest && e.target.closest("[data-xk-close]");
  if (x) { const rx = x.closest(".rx"); rxPop(rx, -1); const b = rx.querySelector(".rx-kb"); if (b) b.focus(); return; }
  document.querySelectorAll(".rx-pop:not([hidden])").forEach(p => { if (!p.closest(".rx-keywrap").contains(e.target)) rxPop(p.closest(".rx"), -1); });
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".rx-pop:not([hidden])").forEach(p => { const rx = p.closest(".rx"), b = rx.querySelector('.rx-kb[aria-expanded="true"]'); rxPop(rx, -1); if (b) b.focus(); });
});
function rxDraw(box) {
  const m = box.__x, people = rxPeople(), rows = rxRows(), cols = people.length;
  let ri = -1;
  const head = `<thead><tr><th rowspan="2" scope="col" class="rx-dec">${esc(L("rx.decision"))}</th>${RAPID_X.teams.map(t => `<th scope="colgroup" colspan="${t[1].length}" class="rx-team">${esc(rxName(t[0]))}</th>`).join("")}</tr><tr>${people.map(p => `<th scope="col" class="rx-p"><span>${esc(rxName(p))}</span></th>`).join("")}</tr></thead>`;
  const body = RAPID_X.groups.map(g => `<tr class="rx-grp"><th colspan="${cols + 1}" scope="colgroup">${esc(rxName(g[0]))}</th></tr>` + g[1].map(r => { ri++; const i = ri; return `<tr class="${m.sel === i ? "sel" : ""}"><th scope="row"><button type="button" class="rx-rowbtn" data-xrow="${i}" aria-pressed="${m.sel === i}">${esc(rxName(r[0]))}</button></th>${m.cells[i].map((c, k) => `<td><button type="button" class="rc rc-${c || "x"}" data-xr="${i}" data-xc="${k}" aria-label="${esc(L("rx.cell", { r: rxName(r[0]), c: rxName(people[k]) }))}: ${c || "–"}">${esc(c || "–")}</button></td>`).join("")}</tr>`; }).join("")).join("");
  box.querySelector(".rx-t").innerHTML = head + `<tbody>${body}</tbody>`;
  /* flow of the selected decision */
  const row = m.cells[m.sel], who = k => row.map((c, i) => (c === k ? rxName(people[i]) : null)).filter(Boolean).join(", ") || L("rx.none");
  box.querySelector(".rx-flow").innerHTML = `<h3>${esc(L("rx.flow"))}: <span>${esc(rxName(rows[m.sel][0]))}</span></h3><ol class="rx-steps">${[["I", "rx.in"], ["R", "rx.rec"], ["A", "rx.agree"], ["D", "rx.decide"], ["P", "rx.perform"]].map(([k, key]) => `<li class="${who(k) === L("rx.none") ? "empty" : ""}"><b class="rc rc-${k}">${k}</b><span><strong>${esc(L(key))}</strong>${esc(who(k))}</span></li>`).join("")}</ol>`;
  /* checks */
  const msgs = [], count = (r, k) => r.filter(c => c === k).length;
  m.cells.forEach((r, i) => {
    const nm = rxName(rows[i][0]), d = count(r, "D"), rc = count(r, "R"), a = count(r, "A");
    if (!d) msgs.push(L("rx.noD", { r: nm })); else if (d > 1) msgs.push(L("rx.manyD", { r: nm, n: d }));
    if (!rc) msgs.push(L("rx.noR", { r: nm })); else if (rc > 1) msgs.push(L("rx.manyR", { r: nm, n: rc }));
    if (!count(r, "P")) msgs.push(L("rx.noP", { r: nm }));
    if (a > 2) msgs.push(L("rx.manyA", { r: nm, n: a }));
  });
  people.forEach((p, k) => {
    const col = m.cells.map(r => r[k]), n = col.filter(c => c === "D").length;
    if (!col.some(Boolean)) msgs.push(L("rx.idle", { c: rxName(p) }));
    else if (m.cells.length >= 3 && n > m.cells.length / 2) msgs.push(L("rx.bottle", { c: rxName(p), n, m: m.cells.length }));
  });
  box.querySelector(".rx-checks").innerHTML = msgs.length
    ? `<p class="rk-bad"><b>${esc(L("rx.todo", { n: msgs.length }))}</b></p><ul>${msgs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`
    : `<p class="rk-ok">${esc(L("rx.ok"))}</p>`;
}
function rxInit(box) { box.__x = { cells: rxExample(), sel: 0 }; rxDraw(box); }

/* ----- RAID lab ----- */
const raidBand = sc => (sc >= 16 ? 3 : sc >= 10 ? 2 : sc >= 5 ? 1 : 0);
const raidScore = (n, r, c) => (RAID_T[n].inv ? 6 - r : r) * c;
function raidLabHTML(s) {
  const rows = labTables("raid-log").find(t => t.head.length === 4).rows;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="raid-log"><p class="sec-sub">${L("raid.hint")}</p>
  <div class="rdl">
    <div class="rdl-tabs" role="group">${rows.map((r, n) => `<button type="button" class="rdl-tab" data-rdl-tab="${n}" aria-pressed="${n === 0}">${esc(r[0])}</button>`).join("")}</div>
    <div class="rdl-main">
      <div class="rdl-left"><div class="rdl-card" aria-live="polite"></div><div class="rdl-ex"></div></div>
      <div class="rdl-rate"></div>
    </div>
    <p class="rdl-note">${esc(L("raid.note"))}</p>
  </div></div></section>`;
}
function raidHow(n) {
  const [f, hi, lo] = LR(n, "how"), ranges = ["1–4", "5–9", "10–15", "16–25"];
  return `<div class="rg-how-in"><p>${esc(f)}</p>
    <ul class="rg-hl"><li>${esc(hi)}</li><li>${esc(lo)}</li></ul>
    <h4>${esc(L("raid.bands"))}</h4><ul class="rg-bands">${ranges.map((r, b) => `<li><span class="rg-sw rg-${b}">${r}</span><span><b>${esc(LR(n, "band")[b])}</b>: ${esc(LR(n, "g")[b])}</span></li>`).join("")}</ul></div>`;
}
function raidGridHTML(n) {
  const rl = LR(n, "rowLv"), cl = LR(n, "colLv");
  const cells = [5, 4, 3, 2, 1].map(p => `<tr><th scope="row"><b>${p}</b> ${esc(rl[p - 1])}</th>${[1, 2, 3, 4, 5].map(i => { const sc = raidScore(n, p, i); return `<td><button type="button" class="rg rg-${raidBand(sc)}" data-p="${p}" data-i="${i}" aria-pressed="false" aria-label="${esc(LR(n, "row"))} ${p}, ${esc(LR(n, "col"))} ${i}: ${sc}">${sc}</button></td>`; }).join("")}</tr>`).join("");
  return `<h3>${esc(LR(n, "rate"))}</h3><div class="rg-wrap"><table class="rg-t"><thead><tr><th scope="col"><span class="rg-corner">↑ ${esc(LR(n, "row"))}</span></th>${[1, 2, 3, 4, 5].map(i => `<th scope="col"><b>${i}</b>${esc(cl[i - 1])}</th>`).join("")}</tr></thead><tbody>${cells}</tbody></table>
    <p class="rg-ax">${esc(LR(n, "col"))} →</p></div>
    <div class="rg-out" aria-live="polite"><p class="rg-pick">${esc(L("raid.pick"))}</p></div>
    <details class="rg-how"><summary>${esc(L("raid.how"))}</summary>${raidHow(n)}</details>`;
}
function raidTab(box, n) {
  const tb = labTables("raid-log").find(t => t.head.length === 4), r = tb.rows[n];
  box.querySelectorAll(".rdl-tab").forEach((b, k) => b.setAttribute("aria-pressed", String(k === n)));
  box.dataset.tab = n;
  box.querySelector(".rdl-card").innerHTML = `<dl class="rdl-dl"><dt>${esc(L("raid.records"))}</dt><dd>${esc(r[1])}</dd><dt>${esc(L("raid.fields"))}</dt><dd>${esc(r[2])}</dd><dt>${esc(L("raid.trigger"))}</dt><dd>${esc(r[3])}</dd></dl><div class="rdl-tpl"><b>${esc(L("raid.template"))}</b><q>${esc(L("raid.T" + n))}</q><button type="button" class="btn-t" data-rdl-copy>${esc(L("raid.copy"))}</button></div>`;
  box.querySelector(".rdl-ex").innerHTML = `<h4>${esc(LR(n, "exTitle"))}</h4><dl class="rdl-entry">${LR(n, "ex").map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
  box.querySelector(".rdl-rate").innerHTML = raidGridHTML(n);
}
function raidRate(box, p, i) {
  const n = +box.dataset.tab || 0, sc = raidScore(n, p, i), b = raidBand(sc);
  box.querySelectorAll(".rg").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.p === p && +x.dataset.i === i)));
  box.querySelector(".rg-out").innerHTML = `<p class="rg-score rg-${b}"><b>${esc(L("raid.score", { s: sc, p: LR(n, "rowLv")[p - 1], i: LR(n, "colLv")[i - 1], b: LR(n, "band")[b] }))}</b></p><p>${esc(LR(n, "g")[b])}</p>`;
}

/* ----- wiring ----- */
function labsInit(root) {
  if (typeof labs3Init === "function") labs3Init(root);
  if (typeof philoInit === "function") philoInit(root);
  if (typeof scoInit === "function") scoInit(root);
  root.querySelectorAll(".pil").forEach(el => { const b = el.closest("[data-lab-page]"); if (!b.__i) { b.__i = 1; piLabInit(b); } });
  root.querySelectorAll(".raci-lab").forEach(el => { const b = el.closest("[data-lab-page]"); if (!b.__i) { b.__i = 1; raciInit(b); } });
  root.querySelectorAll(".rx").forEach(el => { if (!el.__i) { el.__i = 1; rxInit(el); } });
  root.querySelectorAll(".rdl").forEach(el => { if (!el.__i) { el.__i = 1; raidTab(el, 0); } });
}
document.addEventListener("click", e => {
  const t = e.target.closest && e.target.closest("button"); if (!t) return;
  const pil = t.closest("[data-lab-page=power-interest]");
  if (pil && (t.dataset.pilDot != null || t.dataset.pilQ)) { piLabShow(pil, t.dataset.pilDot != null ? "d" + t.dataset.pilDot : "q" + t.dataset.pilQ); return; }
  if (t.classList.contains("rc") && t.dataset.r != null) {
    const lab = t.closest(".raci-lab"), m = lab.__m, v = lab.__v, r = +t.dataset.r, c = +t.dataset.c;
    const cycle = v.letters.map(l => l[0]).concat([""]), i = cycle.indexOf(m.rows[r][c]);
    m.rows[r][c] = cycle[(i + 1) % cycle.length];
    raciDraw(lab.closest("[data-lab-page]"), m, v);
    const nb = lab.querySelector(`.rc[data-r="${r}"][data-c="${c}"]`); if (nb && nb.focus) nb.focus();
    return;
  }
  const rx = t.closest(".rx");
  if (rx && t.dataset.xk != null) { rxPop(rx, t.getAttribute("aria-expanded") === "true" ? -1 : +t.dataset.xk); return; }
  if (rx) {
    const m = rx.__x;
    if (t.dataset.xr != null) {
      const r = +t.dataset.xr, c = +t.dataset.xc, i = RX_CYCLE.indexOf(m.cells[r][c]);
      m.cells[r][c] = RX_CYCLE[(i + 1) % RX_CYCLE.length]; m.sel = r; rxDraw(rx);
      const nb = rx.querySelector(`.rc[data-xr="${r}"][data-xc="${c}"]`); if (nb && nb.focus) nb.focus();
    } else if (t.dataset.xrow != null) { m.sel = +t.dataset.xrow; rxDraw(rx); const nb = rx.querySelector(`[data-xrow="${m.sel}"]`); if (nb && nb.focus) nb.focus(); }
    return;
  }
  const rdl = t.closest(".rdl");
  if (rdl) {
    if (t.dataset.rdlTab != null) raidTab(rdl, +t.dataset.rdlTab);
    else if (t.classList.contains("rg")) raidRate(rdl, +t.dataset.p, +t.dataset.i);
    else if (t.dataset.rdlCopy != null) {
      const txt = L("raid.T" + (+rdl.dataset.tab || 0));
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
      t.textContent = L("raid.copied");
    }
  }
});
document.addEventListener("input", e => {
  const s = e.target.closest && e.target.closest("[data-pil-sl]");
  if (s) { s.parentNode.querySelector("output").textContent = s.value; const box = s.closest("[data-lab-page]"); const p = +box.querySelector('[data-pil-sl="p"]').value, i = +box.querySelector('[data-pil-sl="i"]').value; const you = box.querySelector(".pil-you"); you.style.left = i * 10 + "%"; you.style.bottom = p * 10 + "%"; piLabShow(box, ""); }
});
document.addEventListener("change", e => {
  const sv = e.target.closest && e.target.closest("[data-raci-sel]");
  if (sv) { const box = sv.closest("[data-lab-page]"), v = raciVars()[+sv.value]; raciDraw(box, raciExample(v), v); return; } });
