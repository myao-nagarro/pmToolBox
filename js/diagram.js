"use strict";
/* ---------- Interactive salience diagram (Stakeholder Salience Model page) ----------
   Three overlapping circles (power, legitimacy, urgency) with eight regions. Hovering, focusing or selecting a
   region, or a circle, shows its definition. The definitions come from the page's own data (the attributes list and
   the classes table), so they follow the current language. */
const VENN_REGIONS = [
  { n: 1, row: 0, a: "P", x: 278, y: 128 },   /* dormant: power only */
  { n: 2, row: 1, a: "L", x: 404, y: 344 },   /* discretionary: legitimacy only */
  { n: 3, row: 2, a: "U", x: 156, y: 346 },   /* demanding: urgency only */
  { n: 4, row: 3, a: "PL", x: 362, y: 226 },  /* dominant */
  { n: 5, row: 4, a: "PU", x: 198, y: 226 },  /* dangerous */
  { n: 6, row: 5, a: "LU", x: 280, y: 364 },  /* dependent */
  { n: 7, row: 6, a: "PLU", x: 280, y: 272 }, /* definitive */
  { n: 8, row: -1, a: "", x: 14, y: 38 }      /* non-stakeholder: outside the circles */
];
const VENN_ATTR = { P: 0, L: 1, U: 2 };
/* circle centres and radius: chosen so every region is big enough to hold its label inside its borders */
const VENN_C = { P: { x: 280, y: 190, r: 130 }, L: { x: 350, y: 310, r: 130 }, U: { x: 210, y: 310, r: 130 } };
function vennData() {
  const t = TOPICS["stakeholder-salience"];
  const attrs = t.sections.find(s => s.t === "list").i;
  const tb = t.sections.find(s => s.t === "table"), rows = tb.rows;
  const non = t.sections.find(s => s.t === "venn").non;
  return { attrs, rows, non, title: tb.h };
}
const vennName = (r, D) => (r.row < 0 ? D.non[0] : D.rows[r.row][0]);
function vennHTML() {
  const D = vennData();
  const R = VENN_REGIONS, c = VENN_C;
  const circ = k => `cx="${c[k].x}" cy="${c[k].y}" r="${c[k].r}"`;
  const attrName = k => D.attrs[VENN_ATTR[k]][0];
  const label = r => { const parts = r.a.split("").map(attrName); return `${r.n}. ${vennName(r, D)}${parts.length ? ", " + parts.join(" + ") : ""}`; };
  const region = (r, shape) => `<g class="vn-r vn-${r.n}" data-n="${r.n}" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(label(r))}">${shape}</g>`;
  const shapes = {
    8: `<rect x="0" y="0" width="560" height="470" rx="18" class="vn-hit"/>`,
    1: `<circle ${circ("P")} class="vn-hit"/>`,
    2: `<circle ${circ("L")} class="vn-hit"/>`,
    3: `<circle ${circ("U")} class="vn-hit"/>`,
    4: `<circle ${circ("L")} class="vn-hit" clip-path="url(#vn-clipP)"/>`,
    5: `<circle ${circ("U")} class="vn-hit" clip-path="url(#vn-clipP)"/>`,
    6: `<circle ${circ("U")} class="vn-hit" clip-path="url(#vn-clipL)"/>`,
    7: `<g clip-path="url(#vn-clipP)"><circle ${circ("U")} class="vn-hit" clip-path="url(#vn-clipL)"/></g>`
  };
  const order = [8, 1, 2, 3, 4, 5, 6, 7];
  const text = r => `<text class="vn-t" x="${r.x}" y="${r.y - 2}" text-anchor="${r.n === 8 ? "start" : "middle"}"><tspan class="vn-num" x="${r.x}">${r.n}</tspan><tspan class="vn-nm" x="${r.x}" dy="18">${esc(vennName(r, D))}</tspan></text>`;
  const circleTitle = (k, x, y, anchor) => `<text class="vn-ct vn-ct-${k}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(attrName(k))}</text>`;
  return `<div class="venn" data-sel="">
  <div class="venn-main">
    <div class="venn-attrs" role="group" aria-label="${tr("Attributes")}">${["P", "L", "U"].map(k => `<button type="button" class="vn-attr vn-attr-${k}" data-attr="${k}" aria-pressed="false">${esc(attrName(k))}</button>`).join("")}</div>
    <svg class="venn-svg" viewBox="0 0 560 470" role="group" aria-label="${tr("Stakeholder salience diagram")}">
      <defs><clipPath id="vn-clipP"><circle ${circ("P")}/></clipPath><clipPath id="vn-clipL"><circle ${circ("L")}/></clipPath></defs>
      ${region(R[7], shapes[8])}
      <circle class="vn-c vn-c-P" ${circ("P")}/><circle class="vn-c vn-c-L" ${circ("L")}/><circle class="vn-c vn-c-U" ${circ("U")}/>
      ${order.filter(n => n !== 8).map(n => region(R[n - 1], shapes[n])).join("")}
      ${R.map(text).join("")}
      ${circleTitle("P", 280, 40, "middle")}${circleTitle("L", 548, 222, "end")}${circleTitle("U", 12, 222, "start")}
    </svg>
    <ol class="venn-legend">${R.map(r => `<li><button type="button" class="vn-leg" data-n="${r.n}" aria-pressed="false"><b>${r.n}</b>${esc(vennName(r, D))}</button></li>`).join("")}</ol>
  </div>
  <div class="venn-panel" aria-live="polite"><p class="venn-hint">${tr("Hover over or select a region of the diagram, a circle or a class to see its definition.")}</p></div>
</div>`;
}
(function () {
  const levels = { 0: "none", 1: "low", 2: "moderate", 3: "high" };
  function show(box, n, attr) {
    const panel = box.querySelector(".venn-panel"), D = vennData();
    if (attr) {
      const a = D.attrs[VENN_ATTR[attr]];
      panel.innerHTML = `<h3>${esc(a[0])}</h3><p>${esc(a[1])}</p>`;
      return;
    }
    if (!n) { panel.innerHTML = `<p class="venn-hint">${tr("Hover over or select a region of the diagram, a circle or a class to see its definition.")}</p>`; return; }
    const r = VENN_REGIONS[n - 1], name = vennName(r, D), has = r.a.split("");
    const badges = ["P", "L", "U"].map(k => `<span class="vn-b vn-b-${k}${has.includes(k) ? " on" : ""}">${esc(D.attrs[VENN_ATTR[k]][0])}</span>`).join("");
    if (r.row < 0) {
      panel.innerHTML = `<h3><span class="vn-n">${n}</span>${esc(name)}</h3><p class="vn-badges">${badges}</p><p class="vn-lvl">${tr("Salience: {l}", { l: tr(levels[0]) })}</p><p>${esc(D.non[1])}</p>`;
      return;
    }
    const row = D.rows[r.row];
    panel.innerHTML = `<h3><span class="vn-n">${n}</span>${esc(name)}</h3><p class="vn-badges">${badges}</p><p class="vn-lvl">${tr("Salience: {l}", { l: tr(levels[has.length]) })}</p><dl><dt>${tr("What it means")}</dt><dd>${esc(row[2])}</dd><dt>${tr("Typical response")}</dt><dd>${esc(row[3])}</dd></dl>`;
  }
  function mark(box) {
    const sel = box.dataset.sel, selN = sel && /^\d+$/.test(sel) ? sel : "", selA = sel && !selN ? sel : "";
    box.querySelectorAll(".vn-r").forEach(g => { g.setAttribute("aria-pressed", String(g.dataset.n === selN)); g.classList.toggle("on", g.dataset.n === selN); });
    box.querySelectorAll(".vn-leg").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === selN)));
    box.querySelectorAll(".vn-attr").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.attr === selA)));
    box.classList.toggle("has-sel", !!sel);
    box.dataset.attrOn = selA;
    box.dataset.regOn = selN;
  }
  const boxOf = el => el.closest(".venn");
  function preview(e) {
    const box = boxOf(e.target);if (!box) return;
    const g = e.target.closest(".vn-r,.vn-leg,.vn-attr");if (!g) return;
    box.dataset.hover = g.dataset.n || g.dataset.attr;
    if (g.dataset.attr) show(box, 0, g.dataset.attr); else show(box, +g.dataset.n);
  }
  function restore(e) {
    const box = boxOf(e.target);if (!box) return;
    box.dataset.hover = "";
    const sel = box.dataset.sel;
    if (!sel) show(box, 0); else if (/^\d+$/.test(sel)) show(box, +sel); else show(box, 0, sel);
  }
  document.addEventListener("mouseover", preview);
  document.addEventListener("focusin", preview);
  document.addEventListener("mouseout", e => { if (e.target.closest && e.target.closest(".venn") && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".vn-r,.vn-leg,.vn-attr"))) restore(e); });
  document.addEventListener("focusout", e => { if (e.target.closest && e.target.closest(".venn") && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".vn-r,.vn-leg,.vn-attr"))) restore(e); });
  function choose(g) {
    const box = boxOf(g);if (!box) return;
    const id = g.dataset.n || g.dataset.attr;
    box.dataset.sel = box.dataset.sel === id ? "" : id;
    mark(box);
    if (g.dataset.attr) show(box, 0, box.dataset.sel ? g.dataset.attr : null); else show(box, box.dataset.sel ? +id : 0);
  }
  document.addEventListener("click", e => { const g = e.target.closest(".venn .vn-r,.venn .vn-leg,.venn .vn-attr"); if (g) choose(g); });
  document.addEventListener("keydown", e => {
    const g = e.target.closest && e.target.closest(".venn .vn-r");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); choose(g); }
  });
})();
