"use strict";
/* ---------- Interactive labs: Influence–impact matrix and Stakeholder register ----------
   Texts and example data live in js/data/stakeholder-labs.js; definitions come from the page data, so they follow the language. */
const SL = (k, v) => {
  const p = SLAB[k], s = p[LANG === "zh" ? 1 : 0];
  return v && typeof s === "string" ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s;
};
const sp = p => p[LANG === "zh" ? 1 : 0];
const slBand = n => (n <= 2 ? 0 : n <= 5 ? 1 : n <= 8 ? 2 : 3);
const slSec = (id, ty, n) => TOPICS[id].sections.filter(s => s.t === ty)[n || 0];
const slLab = (s, id, cls, body) => `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="${id}" class="${cls}"><p class="sec-sub">${body.hint}</p>${body.html}</div></section>`;

/* ===== Influence–impact lab ===== */
const iiQuad = (inf, imp) => (inf > 5 ? (imp > 5 ? 0 : 1) : imp > 5 ? 2 : 3);
function iiHTML(s) {
  const rows = slSec("influence-impact", "table").rows;
  const place = [["HH", "right", "top"], ["HL", "left", "top"], ["LH", "right", "bottom"], ["LL", "left", "bottom"]];
  const quads = rows.map((r, i) => `<div class="pil-q ii-q ii-q${i}" data-iiq="${i}"><b>${esc(r[0])}</b></div>`).join("");
  const html = `<div class="pil ii" data-ii>
    <div class="pil-plot" role="group" aria-label="${esc(sp(SLAB["ii.infl"]))} / ${esc(sp(SLAB["ii.imp"]))}">${quads}<span id="ii-dots"></span>
      <span class="pil-ax pil-ay">${esc(SL("ii.axy"))}</span><span class="pil-ax pil-ax2">${esc(SL("ii.axx"))}</span></div>
    <div class="pil-side">
      <div class="pil-sliders"><b class="ii-sel"></b>
        <label class="pil-sl">${esc(SL("ii.infl"))} <output></output><input type="range" min="0" max="10" step="1" data-ii-sl="i" aria-label="${esc(SL("ii.infl"))}"></label>
        <label class="pil-sl">${esc(SL("ii.imp"))} <output></output><input type="range" min="0" max="10" step="1" data-ii-sl="m" aria-label="${esc(SL("ii.imp"))}"></label>
        <button type="button" class="btn-t sl-reset" data-ii-reset>${esc(SL("ii.reset"))}</button></div>
      <div class="pil-panel" aria-live="polite"></div>
    </div></div><p class="sec-sub sl-note">${esc(SL("ii.note"))}</p>`;
  return slLab(s, "influence-impact", "sl sl-ii", { hint: esc(SL("ii.hint")), html });
}
function iiInit(box) {
  const dots = II_DOTS.map(d => ({ n: d[0], i: d[1], m: d[2], i0: d[1], m0: d[2] }));
  dots.push({ n: SLAB["ii.you"], i: 5, m: 5, i0: 5, m0: 5 });
  box.__s = { dots, sel: dots.length - 1 };
  iiDraw(box);
}
function iiDraw(box) {
  const S = box.__s, rows = slSec("influence-impact", "table").rows, d = S.dots[S.sel];
  box.querySelector("#ii-dots").outerHTML = `<span id="ii-dots">${S.dots.map((x, k) => `<button type="button" class="pil-dot ii-dot${k === S.sel ? " on" : ""}${k === S.dots.length - 1 ? " you" : ""}" data-ii-dot="${k}" style="left:${x.m * 10}%;bottom:${x.i * 10}%" aria-pressed="${k === S.sel}"><span>${esc(sp(x.n))}</span></button>`).join("")}</span>`;
  const q = iiQuad(d.i, d.m);
  box.querySelectorAll(".ii-q").forEach(el => el.classList.toggle("on", +el.dataset.iiq === q));
  box.querySelector(".ii-sel").textContent = sp(d.n);
  const si = box.querySelector('[data-ii-sl="i"]'), sm = box.querySelector('[data-ii-sl="m"]');
  si.value = d.i; sm.value = d.m; si.parentNode.querySelector("output").textContent = d.i; sm.parentNode.querySelector("output").textContent = d.m;
  const r = rows[q], q0 = iiQuad(d.i0, d.m0);
  box.querySelector(".pil-panel").innerHTML = `<h3>${esc(sp(d.n))}</h3><p class="pil-meta">${esc(SL("ii.infl"))}: ${d.i} · ${esc(SL("ii.imp"))}: ${d.m}</p>
    <p class="pil-quad"><b>${esc(r[0])}</b>: ${esc(r[2])}</p><p><b>${esc(SL("ii.resp"))}</b><br>${esc(r[3])}</p>
    ${q !== q0 ? `<p class="pil-meta">${esc(SL("ii.moved", { q: rows[q0][0] }))}</p>` : ""}
    <details class="sl-scale"><summary>${esc(SL("ii.scale"))}</summary><p><b>${esc(SL("ii.infl"))} ${d.i}:</b> ${esc(SL("ii.i" + slBand(d.i)))}</p><p><b>${esc(SL("ii.imp"))} ${d.m}:</b> ${esc(SL("ii.m" + slBand(d.m)))}</p></details>`;
}

/* ===== Stakeholder register lab ===== */
function regHTML(s) {
  const fields = slSec("stakeholder-register", "list", 0).i, lv = slSec("stakeholder-register", "list", 1).i;
  const html = `<div class="reg" data-reg>
    <div class="reg-main"><div class="reg-tbl"></div><div class="reg-detail" aria-live="polite"></div><div class="reg-checks" aria-live="polite"></div></div>
    <div class="reg-side"><h3>${esc(SL("reg.guide"))}</h3><ol class="reg-fields">${fields.map((f, i) => `<li><button type="button" class="reg-f" data-reg-f="${i}" aria-expanded="false"><b>${i + 1}</b>${esc(f[0])}</button><p class="reg-ft" hidden>${esc(f[1])}</p></li>`).join("")}</ol>
      <h3>${esc(SL("reg.levels"))}</h3><dl class="reg-lv">${lv.map((l, i) => `<div><dt><span class="reg-l reg-l${i}">${esc(l[0])}</span></dt><dd>${esc(l[1])}</dd></div>`).join("")}</dl></div>
  </div><p class="sec-sub sl-note">${esc(SL("reg.noteL"))}</p>`;
  return slLab(s, "stakeholder-register", "sl sl-reg", { hint: esc(SL("reg.hint")), html });
}
function regInit(box) {
  box.__s = { rows: REG_ROWS.map(r => ({ r, infl: r[4], cur: r[5], des: r[6], own: r[7] })), sel: 0 };
  regDraw(box);
}
function regDraw(box) {
  const S = box.__s, lv = slSec("stakeholder-register", "list", 1).i, cols = SL("reg.cols"), lvn = i => lv[i][0];
  const gapTxt = g => (g > 0 ? SL("reg.gapN", { n: g }) : g === 0 ? SL("reg.gap0") : SL("reg.gapA"));
  box.querySelector(".reg-tbl").innerHTML = `<table class="reg-t"><thead><tr>${cols.map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${S.rows.map((x, k) => {
    const g = x.des - x.cur;
    return `<tr${k === S.sel ? ' class="on"' : ""}><th scope="row"><button type="button" class="reg-n" data-reg-row="${k}" aria-pressed="${k === S.sel}">${esc(sp(x.r[0]))}</button></th>
      <td><button type="button" class="reg-c reg-i${x.infl}" data-reg-i="${k}">${esc(sp(REG_INFL[x.infl]))}</button></td>
      <td><button type="button" class="reg-c reg-l reg-l${x.cur}" data-reg-cur="${k}">${esc(lvn(x.cur))}</button></td>
      <td><button type="button" class="reg-c reg-l reg-l${x.des}" data-reg-des="${k}">${esc(lvn(x.des))}</button></td>
      <td class="reg-gap${g > 0 ? " open" : ""}">${esc(gapTxt(g))}</td>
      <td><button type="button" class="reg-c reg-o${x.own ? "" : " none"}" data-reg-own="${k}">${esc(x.own ? sp(REG_OWNERS[x.own - 1]) : SL("reg.noOwnerLabel"))}</button></td></tr>`;
  }).join("")}</tbody></table>`;
  const x = S.rows[S.sel];
  box.querySelector(".reg-detail").innerHTML = `<h3>${esc(SL("reg.record"))}: ${esc(sp(x.r[0]))}</h3><dl><div><dt>${esc(SL("reg.role"))}</dt><dd>${esc(sp(x.r[1]))}</dd></div><div><dt>${esc(SL("reg.exp"))}</dt><dd>${esc(sp(x.r[2]))}</dd></div><div><dt>${esc(SL("reg.cls"))}</dt><dd>${esc(sp(x.r[3]))}</dd></div><div><dt>${esc(SL("reg.act"))}</dt><dd>${esc(sp(x.r[8]))}</dd></div><div><dt>${esc(SL("reg.rev"))}</dt><dd>${esc(sp(x.r[9]))}</dd></div></dl>`;
  const issues = [];
  S.rows.forEach(y => {
    const nm = sp(y.r[0]);
    if (y.des > y.cur && !y.own) issues.push(SL("reg.noOwner", { r: nm }));
    if (y.infl === 2 && y.cur <= 1) issues.push(SL("reg.risky", { r: nm, l: lvn(y.cur) }));
  });
  const gaps = S.rows.filter(y => y.des > y.cur).length;
  box.querySelector(".reg-checks").innerHTML = `<p class="reg-sum">${esc(SL("reg.sum", { g: gaps, n: S.rows.length }))}</p>` + (issues.length
    ? `<p class="raci-bad"><b>${esc(SL("reg.todo", { n: issues.length }))}</b></p><ul>${issues.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`
    : `<p class="raci-ok">✓ ${esc(SL("reg.ok"))}</p>`);
}
function regFocus(box, sel) { const b = box.querySelector(sel); if (b && b.focus) b.focus(); }

/* ===== wiring ===== */
function labs3Init(root) {
  root.querySelectorAll(".sl-ii").forEach(b => { if (!b.__i) { b.__i = 1; iiInit(b); } });
  root.querySelectorAll(".sl-reg").forEach(b => { if (!b.__i) { b.__i = 1; regInit(b); } });
}
document.addEventListener("click", e => {
  const t = e.target.closest && e.target.closest("button, .net-n"); if (!t) return;
  const ii = t.closest(".sl-ii");
  if (ii) {
    const S = ii.__s;
    if (t.dataset.iiDot != null) { S.sel = +t.dataset.iiDot; iiDraw(ii); const b = ii.querySelector(`[data-ii-dot="${S.sel}"]`); if (b && b.focus) b.focus(); }
    else if (t.dataset.iiReset != null) { S.dots.forEach(d => { d.i = d.i0; d.m = d.m0; }); iiDraw(ii); }
    return;
  }
  const reg = t.closest(".sl-reg");
  if (reg) {
    const S = reg.__s, d = t.dataset;
    if (d.regF != null) {
      const open = t.getAttribute("aria-expanded") !== "true";
      reg.querySelectorAll(".reg-f").forEach(b => { b.setAttribute("aria-expanded", "false"); b.parentNode.querySelector(".reg-ft").hidden = true; });
      if (open) { t.setAttribute("aria-expanded", "true"); t.parentNode.querySelector(".reg-ft").hidden = false; }
      return;
    }
    let sel = null;
    if (d.regRow != null) { S.sel = +d.regRow; sel = `[data-reg-row="${S.sel}"]`; }
    else if (d.regCur != null) { const r = S.rows[+d.regCur]; r.cur = (r.cur + 1) % REG_LEVELS_ORDER; S.sel = +d.regCur; sel = `[data-reg-cur="${S.sel}"]`; }
    else if (d.regDes != null) { const r = S.rows[+d.regDes]; r.des = (r.des + 1) % REG_LEVELS_ORDER; S.sel = +d.regDes; sel = `[data-reg-des="${S.sel}"]`; }
    else if (d.regI != null) { const r = S.rows[+d.regI]; r.infl = (r.infl + 1) % 3; S.sel = +d.regI; sel = `[data-reg-i="${S.sel}"]`; }
    else if (d.regOwn != null) { const r = S.rows[+d.regOwn]; r.own = (r.own + 1) % (REG_OWNERS.length + 1); S.sel = +d.regOwn; sel = `[data-reg-own="${S.sel}"]`; }
    if (sel) { regDraw(reg); regFocus(reg, sel); }
    return;
  }
});
document.addEventListener("input", e => {
  const s = e.target.closest && e.target.closest("[data-ii-sl]"); if (!s) return;
  const box = s.closest(".sl-ii"), d = box.__s.dots[box.__s.sel];
  d[s.dataset.iiSl] = +s.value; iiDraw(box);
  const again = box.querySelector(`[data-ii-sl="${s.dataset.iiSl}"]`); if (again && again.focus) again.focus();
});
