"use strict";
/* ---------- Interactive organization chart for "Roles across frameworks" ----------
   The role map's twelve role archetypes (rows) are drawn as an organization chart in three arrangements:
   chain of command, functional teams and work breakdown. A framework switch shows that framework's role names in the boxes;
   selecting a box explains it and lists its equivalents in every framework. The original table stays available as a fourth view.
   Archetypes are addressed by row index of the role map: 0 investment owner, 1 governing body, 2 voice of the user,
   3 supplier representative, 4 delivery coordinator, 5 process coach, 6 team lead, 7 delivery team, 8 assurance,
   9 support and tooling, 10 change authority, 11 design authority. Layout units: 1000 wide; boxes are centred on (x, y). */
const OC_W = 1000, OC_K = 1.25; /* OC_K stretches the chart vertically so boxes have room for three lines of text */
const OC_VIEWS = [
  { id: "chain", name: "Chain of command", h: 585, w: 200, bh: 68, hint: "Solid lines show the chain of command; dashed lines show advisory or support links." },
  { id: "func", name: "Functional teams", h: 600, w: 200, bh: 68, hint: "Roles are grouped by the function they serve under the delivery coordinator.",
    groups: [["Business", [2, 10]], ["Technical", [11, 3]], ["Delivery", [6, 7]], ["Control and support", [8, 5]]] },
  { id: "wbs", name: "Work breakdown", h: 585, w: 190, bh: 70, root: true, hint: "The project’s work of governing, defining, delivering and assuring is broken down into the roles that do it.",
    groups: [["Direct", [0, 1, 10]], ["Define and design", [2, 11, 3]], ["Deliver", [4, 6, 7, 5]], ["Assure and support", [8, 9]]] }
];
/* ---------- Icons: one person or a group (from the role's wording), plus a small badge for what the role is for ---------- */
const OC_ONE = "M12 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM5 19c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5v1H5z";
const OC_MANY = "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.02.74 1.97 1.74 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z";
/* badges (12 x 12), one per role archetype: owner crown, governing shield, user speech bubble, supplier box, coordinator flag, coach spark,
   team lead arrow, team bolt, assurance check, support cog, change swap arrows, design set square */
const OC_BADGE = [
  "M1 10l-.5-6 3 2L6 2l2.5 4 3-2L11 10z",
  "M6 1l5 2v4c0 2.8-2 4.2-5 4.8C3 11.2 1 9.800 1 7V3z",
  "M1 1h10v7H6l-3 3V8H1z",
  "M6 1l5 2.200v5.600L6 11 1 8.800V3.200zM6 3.500L3 4.800 6 6.100 9 4.800z",
  "M2 1h1.200v10H2zM3.200 1H10L8 3.500 10 6H3.200z",
  "M6 0l1.500 4.500L12 6 7.500 7.500 6 12 4.500 7.500 0 6l4.500-1.500z",
  "M6 1l5 6H7.500v4h-3V7H1z",
  "M7 0L2 7h3l-1 5 6-7H7z",
  "M6 0a6 6 0 1 0 0 12A6 6 0 0 0 6 0zM5 9L2.500 6.500l1-1L5 7l3.500-3.500 1 1z",
  "M6 2.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm0 2a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3zM5.300 0h1.400v2H5.300zM5.300 10h1.400v2H5.300zM0 5.300h2v1.400H0zM10 5.300h2v1.400h-2z",
  "M1 4l3-3v2h7v2H4v2zM11 8l-3 3V9H1V7h7V5z",
  "M1 1h10v10H1zM3 3v6h6z"
];
const OC_GROUP = /committee|board|\bteams?\b|members|developers|agents|administrators|architects|stakeholders|managers and|\bowners\b|collectively|meeting|cadence|practice\b|PMO and|\bCAB\b|body|Portfolio Management|Product Management \(|System Team/i;
/** true when the cell names a group (a board, team, committee or practice) rather than one person */
const ocGroup = c => OC_GROUP.test(ocShort(c).replace(/team (lead|manager|coach)/ig, "")) || OC_GROUP.test(c.replace(/^[≈–]\s*/, "").replace(/team (lead|manager|coach)/ig, "").replace(/[;(].*$/, ""));
/** Group or one person is decided from the English role map, so both languages show the same icon. */
function ocIsGroup(i, fw, cell) {
  const en = typeof TOPICS_EN !== "undefined" && TOPICS_EN ? TOPICS_EN["role-map"].sections.find(x => x.t === "rolemap") : null;
  return ocGroup(en && en.rows[i] ? en.rows[i][2 + fw] : cell);
}
function ocIcon(i, fw, cell, big) {
  const g = ocIsGroup(i, fw, cell);
  return `<span class="oc-ic${g ? " grp" : ""}${big ? " big" : ""}" aria-hidden="true"><svg viewBox="0 0 24 24" class="oc-pe"><path d="${g ? OC_MANY : OC_ONE}"/></svg><svg viewBox="0 0 12 12" class="oc-bd"><path fill-rule="evenodd" d="${OC_BADGE[i] || OC_BADGE[0]}"/></svg></span>`;
}
/* Official role names per framework: rows follow the role map, columns follow OC_FW. null = the framework has no such role. */
const OC_FW = ["v-model", "pmbok", "prince2", "scrum", "safe", "kanban", "itil"];
const OC_NAMES = [
  [["Sponsor", "发起人"], ["Sponsor", "发起人"], ["Executive", "执行者"], ["Product Owner", "产品负责人"], ["Business Owners", "业务负责人"], null, ["Service owner", "服务负责人"]],
  [["Steering committee", "指导委员会"], ["Steering committee", "指导委员会"], ["Project Board", "项目委员会"], null, ["Lean Portfolio Management", "精益组合管理"], ["Strategy review", "战略评审"], ["Governing body", "治理机构"]],
  [["Business analyst", "业务分析师"], ["Customer", "客户"], ["Senior User", "高级用户"], ["Product Owner", "产品负责人"], ["Product Management", "产品管理"], ["Service Request Manager", "服务请求经理"], ["Business relationship manager", "业务关系经理"]],
  [["Vendor project lead", "供应商项目负责人"], ["Functional manager", "职能经理"], ["Senior Supplier", "高级供应商"], ["Developers", "开发人员"], ["System Architect", "系统架构师"], null, ["Supplier manager", "供应商经理"]],
  [["Project manager", "项目经理"], ["Project manager", "项目经理"], ["Project Manager", "项目经理"], null, ["Release Train Engineer", "发布火车工程师"], ["Service Delivery Manager", "服务交付经理"], ["Practice manager", "实践经理"]],
  [null, ["Agile coach", "敏捷教练"], null, ["Scrum Master", "Scrum Master"], ["Scrum Master / Team Coach", "Scrum Master / 团队教练"], ["Flow manager", "流动经理"], ["Continual improvement lead", "持续改进负责人"]],
  [["Level lead", "层级负责人"], ["Team lead", "团队负责人"], ["Team Manager", "团队经理"], null, null, null, ["Support team lead", "支持团队负责人"]],
  [["Development and test teams", "开发与测试团队"], ["Project team", "项目团队"], ["Team members", "团队成员"], ["Developers", "开发人员"], ["Agile Teams", "敏捷团队"], ["Team members", "团队成员"], ["Technical and support teams", "技术与支持团队"]],
  [["Verification and validation", "验证与确认"], ["Quality assurance", "质量保证"], ["Project Assurance", "项目保证"], null, ["System Team", "系统团队"], null, ["Internal audit", "内部审计"]],
  [["Project office / configuration manager", "项目办公室 / 配置管理员"], ["PMO", "PMO"], ["Project Support", "项目支持"], null, ["LACE", "LACE"], null, ["Tool administrators", "工具管理员"]],
  [["Change control board", "变更控制委员会"], ["Change control board", "变更控制委员会"], ["Change Authority", "变更授权人"], ["Product Owner", "产品负责人"], ["Product Management", "产品管理"], ["Replenishment meeting", "补充会议"], ["Change authority", "变更授权人"]],
  [["Systems engineer / chief architect", "系统工程师 / 首席架构师"], ["Subject matter experts", "领域专家"], ["Design authority", "设计权威"], ["Developers", "开发人员"], ["System Architect", "系统架构师"], null, ["Architecture management", "架构管理"]]
];
/** The role's own name in the framework (falls back to the first words of the role-map cell). */
function ocName(i, fw, cell) {
  const k = OC_FW.indexOf(ocSec().links[fw]), n = k < 0 ? null : OC_NAMES[i] && OC_NAMES[i][k];
  return n ? (typeof pick === "function" ? pick(n) : n[0]) : ocShort(cell);
}
const ocShort = c => {
  const t = c.replace(/^[≈–]\s*/, "");
  return t.split(/\s*[;(]/)[0].trim();
};
const ocNone = c => c.startsWith("–");
const ocPart = c => c.startsWith("≈");

function orgHTML(s) {
  const fw = s.cols.findIndex((_, i) => s.links[i] === "prince2");
  const seg = (items, attr, cur) => items.map(([id, label]) => `<button type="button" aria-pressed="${id === cur}" ${attr}="${id}">${esc(label)}</button>`).join("");
  const views = OC_VIEWS.map(v => [v.id, tr(v.name)]).concat([["table", tr("Table")]]);
  return `<section class="block"><h2>${esc(s.h)}</h2><div class="oc" data-view="chain" data-fw="${fw < 0 ? 0 : fw}">
    <div class="oc-bar"><div class="oc-ctl"><span class="oc-lab" id="oc-lv">${tr("View")}</span><div class="seg" role="group" aria-labelledby="oc-lv">${seg(views, "data-oc-view", "chain")}</div></div>
    <div class="oc-ctl oc-fwc"><span class="oc-lab" id="oc-lf">${tr("Framework")}</span><div class="seg" role="group" aria-labelledby="oc-lf">${seg(s.cols.map((c, i) => [String(i), c]), "data-oc-fw", String(fw < 0 ? 0 : fw))}</div></div></div>
    <div class="oc-chartwrap"><p class="oc-hint"></p><div class="oc-scroll"><div class="oc-chart"></div></div>
      <p class="legend oc-legend"><span><i class="oc-k s"></i>${tr("Line of command")}</span><span><i class="oc-k d"></i>${tr("Advisory or support link")}</span><span><b>≈</b> ${tr("partial match")}</span><span><svg viewBox="0 0 24 24" class="oc-lg"><path d="${OC_ONE}"/></svg>${tr("One person")}</span><span><svg viewBox="0 0 24 24" class="oc-lg"><path d="${OC_MANY}"/></svg>${tr("A group of people")}</span><span>${tr("The small badge shows what the role is for")}</span></p><p class="oc-foot" hidden></p>
      <div class="oc-pop" role="dialog" aria-live="polite" hidden></div></div>
    <div class="oc-tablewrap" hidden>${rolemapTableHTML(s)}</div>
  </div></section>`;
}
function rolemapTableHTML(s) {
  return `<div class="seg" role="group" aria-label="${tr("Frameworks to show")}">${s.cols.map((c, i) => `<button aria-pressed="true" data-act="rm-col" data-col="${i}">${esc(c)}</button>`).join("")}</div><p class="legend"><span>${tr("Select frameworks to show or hide them.")}</span><span><b>≈</b> ${tr("partial match")}</span><span><b>–</b> ${tr("no direct equivalent")}</span></p><div class="tbl-wrap"><table class="rolemap"><thead><tr><th scope="col">${esc(tr(s.corner || "Role archetype"))}</th>${s.cols.map((c, i) => `<th scope="col" data-col="${i}"><a href="#${s.links[i]}">${esc(c)}</a></th>`).join("")}</tr></thead><tbody>${s.rows.map(r => `<tr><th scope="row">${esc(r[0])}<small>${esc(r[1])}</small></th>${r.slice(2).map((c, i) => `<td data-col="${i}"${lab(s.cols[i])}>${rmCell(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function ocSec() { return TOPICS["role-map"].sections.find(s => s.t === "rolemap"); }
/** Build the chart (boxes as buttons over an SVG layer of connectors) for the current view and framework. */
function ocDraw(box) {
  const s = ocSec(), view = OC_VIEWS.find(v => v.id === box.dataset.view), fw = +box.dataset.fw;
  const bh = view.bh, pos = {}, lines = [], grp = [];
  let H = view.h;
  const vis = i => !ocNone(s.rows[i][2 + fw]);
  const ln = (x1, y1, x2, y2, k) => lines.push([x1, y1, x2, y2, k || "s"]);
  const put = (i, x, y, w, k) => { pos[i] = { x, y, w, k }; };
  const even = n => Array.from({ length: n }, (_, k) => (k + 0.5) * OC_W / n);
  /* only rows that hold a visible role take up space: y advances by one step per occupied row */
  let y = 45 - 95;
  const next = (occupied, step) => { if (!occupied) return null; y += step || 95; return y; };
  /* the vertical spine at x = 500 runs over every y that must connect to it; boxes hide the parts behind them */
  const spine = ys => { if (ys.length > 1) ln(500, Math.min(...ys), 500, Math.max(...ys)); };
  if (view.id === "chain") {
    const w = view.w, ys = [];
    const top = next(vis(0)); if (top != null) { put(0, 500, top, w); ys.push(top); }
    const r1 = next(vis(1) || vis(2) || vis(3)); if (r1 != null) { if (vis(1)) put(1, 500, r1, w); ys.push(r1); [[2, 190], [3, 810]].forEach(([i, x]) => { if (vis(i)) { put(i, x, r1, w); ln(x, r1, 500, r1); } }); }
    const r2 = next(vis(8) || vis(9)); if (r2 != null) { ys.push(r2); [[8, 190], [9, 810]].forEach(([i, x]) => { if (vis(i)) { put(i, x, r2, w); ln(x, r2, 500, r2, "d"); } }); }
    const r3 = next(vis(4)); if (r3 != null) { put(4, 500, r3, w); ys.push(r3); }
    const row = [5, 10, 11, 6].filter(vis);
    if (vis(7) && !vis(6)) row.push(7);
    if (row.length) {
      const ry = next(true, 110), bus = ry - 50, xs = row.length === 1 ? [500] : row.map((_, k) => 130 + k * 740 / (row.length - 1));
      row.forEach((i, k) => { put(i, xs[k], ry, w); ln(xs[k], bus, xs[k], ry, i === 5 || i === 11 ? "d" : "s"); });
      if (xs.length > 1) ln(xs[0], bus, xs[xs.length - 1], bus);
      ys.push(bus);
      if (vis(7) && vis(6)) { const y7 = next(true, 90); put(7, pos[6].x, y7, w); ln(pos[6].x, ry, pos[6].x, y7); }
    }
    spine(ys);
    H = y + bh / 2 + 25;
  } else {
    const w = view.w, wbs = view.id === "wbs", groups = view.groups.map(([n, ids], k) => [n, ids.filter(vis), k]).filter(g => g[1].length);
    const cw = wbs ? 190 : 170, gw = wbs ? 220 : 200, ys = [];
    if (wbs) { grp.push({ root: true, x: 500, y: 45, w: 240 }); ys.push(45); y = 45; }
    else {
      const t0 = next(vis(0)); if (t0 != null) { put(0, 500, t0, w); ys.push(t0); }
      const t1 = next(vis(1)); if (t1 != null) { put(1, 500, t1, w); ys.push(t1); }
      const t2 = next(vis(4) || vis(9)); if (t2 != null) { if (vis(4)) put(4, 500, t2, w); ys.push(t2); if (vis(9)) { put(9, 810, t2, w); ln(810, t2, 500, t2, "d"); } }
    }
    if (groups.length) {
      const busY = y + (wbs ? 65 : 70), gy = busY + 55, y0 = gy + 90, xs = even(groups.length);
      groups.forEach(([name, ids, k], gi) => {
        const gx = xs[gi];
        grp.push({ name, x: gx, y: gy, w: gw, k });
        ln(gx, busY, gx, gy);
        ln(gx - 95, gy, gx - 95, y0 + (ids.length - 1) * 90);
        ids.forEach((i, r) => { put(i, gx + 15, y0 + r * 90, cw, k); ln(gx - 95, y0 + r * 90, gx + 15, y0 + r * 90); });
      });
      if (xs.length > 1) ln(xs[0], busY, xs[xs.length - 1], busY);
      ys.push(busY);
      H = y0 + (Math.max(...groups.map(g => g[1].length)) - 1) * 90 + bh / 2 + 25;
    } else H = y + bh / 2 + 25;
    spine(ys);
  }
  const pct = (x, y) => `left:${(x / OC_W * 100).toFixed(2)}%;top:${(y / H * 100).toFixed(2)}%`;
  const svg = `<svg class="oc-svg" viewBox="0 0 ${OC_W} ${H}" preserveAspectRatio="none" aria-hidden="true">${lines.map(l => `<line class="oc-l ${l[4] === "d" ? "d" : ""}" x1="${l[0].toFixed(1)}" y1="${l[1].toFixed(1)}" x2="${l[2].toFixed(1)}" y2="${l[3].toFixed(1)}"/>`).join("")}</svg>`;
  const gHTML = grp.map(g => `<div class="oc-g ${g.root ? "oc-root" : "oc-b" + g.k}" style="${pct(g.x, g.y)};width:${(g.w / OC_W * 100).toFixed(2)}%;height:${(56 / H * 100).toFixed(2)}%"><b>${esc(tr(g.root ? "Project" : g.name))}</b></div>`).join("");
  const nHTML = Object.entries(pos).map(([i, p]) => {
    i = +i;
    const cell = s.rows[i][2 + fw], part = ocPart(cell);
    return `<button type="button" class="oc-n${part ? " part" : ""}${p.k != null ? " oc-b" + p.k : ""}" data-oc-n="${i}" aria-pressed="false" aria-label="${esc(ocName(i, fw, cell) + ", " + s.rows[i][0] + ", " + tr(ocIsGroup(i, fw, cell) ? "A group of people" : "One person"))}" style="${pct(p.x, p.y)};width:${(p.w / OC_W * 100).toFixed(2)}%;height:${(bh / H * 100).toFixed(2)}%">${ocIcon(i, fw, cell)}<span class="oc-nm">${part ? "<b title=\"" + esc(tr("Partial match")) + "\">≈</b> " : ""}${esc(ocName(i, fw, cell))}</span></button>`;
  }).join("");
  const ch = box.querySelector(".oc-chart");
  ch.style.setProperty("--oc-ratio", (H * OC_K / OC_W * 100).toFixed(3) + "%");
  ch.innerHTML = svg + gHTML + nHTML;
  box.querySelector(".oc-hint").textContent = tr(view.hint);
  const hidden = s.rows.map((r, i) => (vis(i) ? null : r[0])).filter(Boolean), note = box.querySelector(".oc-foot");
  note.hidden = !hidden.length;
  note.textContent = hidden.length ? tr(hidden.length === 1 ? "Not shown: {r}. {f} has no direct equivalent for this role." : "Not shown: {r}. {f} has no direct equivalent for these roles.", { r: hidden.join(tr(", ")), f: s.cols[fw] }) : "";
  const sel = box.dataset.sel === "" || box.dataset.sel == null ? -1 : +box.dataset.sel;
  ocShow(box, sel >= 0 && vis(sel) ? sel : -1);
}
function ocShow(box, i) {
  const s = ocSec(), fw = +box.dataset.fw, pop = box.querySelector(".oc-pop");
  box.dataset.sel = i < 0 ? "" : String(i);
  box.querySelectorAll(".oc-n").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.ocN === i)));
  if (i < 0) { pop.hidden = true; pop.innerHTML = ""; return; }
  const r = s.rows[i], cell = r[2 + fw];
  pop.innerHTML = `<button type="button" class="oc-x" data-oc-close aria-label="${esc(tr("Close"))}">×</button><h3>${ocIcon(i, fw, cell, 1)}${esc(ocName(i, fw, cell))}<small class="oc-who">${esc(tr(ocIsGroup(i, fw, cell) ? "A group of people" : "One person"))}</small></h3><p class="oc-gen"><b>${esc(tr("Generic term"))}:</b> ${esc(r[0])}</p><p>${esc(r[1])}</p><p class="oc-cur"><b><a href="#${s.links[fw]}">${esc(s.cols[fw])}</a>:</b> ${rmCell(cell)}${ocPart(cell) ? ` <span class="oc-pm">(${esc(tr("Partial match"))})</span>` : ""}</p>`;
  pop.hidden = false;
  ocPlace(box);
}
/** Put the pop-up beside the selected box where it covers the fewest other boxes: below, above, right or left (first wins a tie). */
function ocPlace(box) {
  const pop = box.querySelector(".oc-pop"), n = box.querySelector(`.oc-n[data-oc-n="${box.dataset.sel}"]`);
  if (!n || pop.hidden) return;
  const wrap = box.querySelector(".oc-chartwrap"), wr = wrap.getBoundingClientRect(), nr = n.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  const R = e => { const r = e.getBoundingClientRect(); return { l: r.left - wr.left, t: r.top - wr.top, r: r.right - wr.left, b: r.bottom - wr.top }; };
  const me = R(n), others = [...box.querySelectorAll(".oc-n")].filter(x => x !== n).map(R);
  const cx = Math.max(0, Math.min(me.l + (me.r - me.l) / 2 - pw / 2, wr.width - pw));
  const cy = Math.max(0, Math.min(me.t + (me.b - me.t) / 2 - ph / 2, wr.height - ph));
  const cands = [[cx, me.b + 8], [cx, me.t - ph - 8], [me.r + 8, cy], [me.l - pw - 8, cy]]
    .filter(([x, y]) => x >= 0 && x + pw <= wr.width + 1 && y >= 0);
  const hit = ([x, y]) => others.reduce((a, o) => a + Math.max(0, Math.min(x + pw, o.r) - Math.max(x, o.l)) * Math.max(0, Math.min(y + ph, o.b) - Math.max(y, o.t)), 0);
  let best = cands[0] || [cx, me.b + 8], bh = cands.length ? hit(best) : 0;
  for (const c of cands) { const h = hit(c); if (h < bh) { best = c; bh = h; } }
  pop.style.left = best[0] + "px"; pop.style.top = Math.max(0, best[1]) + "px";
}
function ocInit(root) {
  root.querySelectorAll(".oc").forEach(box => { if (!box.__i) { box.__i = 1; box.dataset.sel = ""; ocDraw(box); } });
}
document.addEventListener("click", e => {
  const t = e.target.closest && e.target.closest(".oc button"); if (!t) return;
  const box = t.closest(".oc");
  if (t.dataset.ocView) {
    box.querySelectorAll("[data-oc-view]").forEach(b => b.setAttribute("aria-pressed", String(b === t)));
    const table = t.dataset.ocView === "table";
    box.querySelector(".oc-chartwrap").hidden = table; box.querySelector(".oc-tablewrap").hidden = !table;
    box.querySelector(".oc-fwc").hidden = table;
    if (!table) { box.dataset.view = t.dataset.ocView; ocDraw(box); }
    return;
  }
  if (t.dataset.ocFw != null) {
    box.querySelectorAll("[data-oc-fw]").forEach(b => b.setAttribute("aria-pressed", String(b === t)));
    box.dataset.fw = t.dataset.ocFw; ocDraw(box); return;
  }
  if (t.dataset.ocClose != null) { const n = box.querySelector(`.oc-n[data-oc-n="${box.dataset.sel}"]`); ocShow(box, -1); if (n) n.focus(); return; }
  if (t.dataset.ocN != null) {
    const i = +t.dataset.ocN; ocShow(box, box.dataset.sel === String(i) ? -1 : i);
  }
});
document.addEventListener("click", e => {
  if (e.target.closest(".oc-n, .oc-pop, .oc-bar")) return;
  document.querySelectorAll(".oc").forEach(b => { if (b.dataset.sel) ocShow(b, -1); });
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".oc").forEach(b => { if (b.dataset.sel) { const n = b.querySelector(`.oc-n[data-oc-n="${b.dataset.sel}"]`); ocShow(b, -1); if (n) n.focus(); } });
});
window.addEventListener("resize", () => document.querySelectorAll(".oc").forEach(ocPlace));
