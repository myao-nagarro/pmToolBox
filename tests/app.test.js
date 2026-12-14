// Smoke and content-integrity tests. Run with: npm test
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { JSDOM, ResourceLoader, VirtualConsole } = require("jsdom");

const INDEX = path.join(__dirname, "..", "index.html");

/** Only load local files; skip Google Fonts and other network resources. */
class LocalOnly extends ResourceLoader {
  fetch(url, options) {
    return url.startsWith("file:") ? super.fetch(url, options) : null;
  }
}

async function loadApp(hash = "", lang = "") {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", e => { if (!/Not implemented/.test(e.message)) errors.push(e); });
  const dom = await JSDOM.fromFile(INDEX, {
    runScripts: "dangerously", resources: new LocalOnly(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) { w.scrollTo = () => {}; if (lang) Object.defineProperty(w.navigator, "language", { value: lang }); if (hash) w.location.hash = hash; }
  });
  await new Promise(r => dom.window.addEventListener("load", r));
  return { w: dom.window, d: dom.window.document, errors, data: name => dom.window.eval(name) };
}
const go = (w, hash) => new Promise(r => { w.location.hash = hash; setTimeout(r, 20); });

test("every topic page renders without errors", async () => {
  const { w, d, errors, data } = await loadApp();
  for (const id of Object.keys(data("TOPICS"))) {
    await go(w, id);
    assert.ok(d.querySelector("main h1"), `no heading on #${id}`);
  }
  assert.deepEqual(errors, []);
});

test("topic cross-links and comparison table point to existing topics", async () => {
  const { data } = await loadApp();
  const topics = data("TOPICS");
  for (const [id, t] of Object.entries(topics)) {
    for (const r of t.related || []) assert.ok(topics[r], `${id} links to missing topic ${r}`);
    assert.ok(data("GN")[t.group], `${id} has unknown group ${t.group}`);
  }
  for (const row of data("COMPARE")) assert.ok(topics[row[1]], `comparison row ${row[0]} has no topic`);
});

test("every glossary term has a definition, a valid source and an example", async () => {
  const { data } = await loadApp();
  const G = data("GLOSSARY");
  let count = 0;
  for (const fw of data("GL_ORDER")) {
    assert.ok(G[fw], `missing glossary ${fw}`);
    const names = new Set();
    for (const [term, def, ref, ex] of G[fw].terms) {
      count++;
      assert.ok(def && def.length > 10, `${fw}/${term}: definition missing`);
      assert.ok(G[fw].sources[ref.split(":")[0]], `${fw}/${term}: unknown source ${ref}`);
      assert.ok(ex && ex.length > 10, `${fw}/${term}: example missing`);
      assert.ok(!names.has(term), `${fw}/${term}: duplicate term`);
      names.add(term);
    }
  }
  assert.ok(count > 250, `expected 250+ terms, found ${count}`);
});

test("glossary page filters by text and framework", async () => {
  const { w, d } = await loadApp("glossary");
  const rows = () => d.querySelectorAll(".gl tbody tr").length;
  const all = rows();
  const q = d.querySelector("#glq");
  q.value = "backlog"; q.dispatchEvent(new w.Event("input", { bubbles: true }));
  assert.ok(rows() > 0 && rows() < all);
  q.value = ""; q.dispatchEvent(new w.Event("input", { bubbles: true }));
  d.querySelector('[data-glf="scrum"]').click();
  assert.equal(rows(), 25);
});

test("search suggests topics and terms as you type; Enter searches all text and highlights the match", async () => {
  const { w, d } = await loadApp();
  const q = d.querySelector("#q");
  q.value = "tolerance"; q.dispatchEvent(new w.Event("input", { bubbles: true }));
  const opts = [...d.querySelectorAll("#suggest [role=option]")];
  assert.ok(opts.length >= 2, "suggestions shown");
  assert.equal(q.getAttribute("aria-expanded"), "true");
  assert.ok(opts.some(o => /Tolerance/.test(o.textContent)), "glossary term suggested");
  q.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  assert.ok(d.querySelectorAll(".results li").length >= 2);
  assert.ok(d.querySelector(".results mark"));
  assert.equal(d.querySelector("#suggest").hidden, true);
});

test("search suggestions: arrow keys choose, Enter opens a topic", async () => {
  const { w, d } = await loadApp();
  const q = d.querySelector("#q");
  q.value = "raci"; q.dispatchEvent(new w.Event("input", { bubbles: true }));
  q.dispatchEvent(new w.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
  assert.equal(d.querySelector('#suggest [aria-selected="true"]').id, "sg-0");
  assert.equal(q.getAttribute("aria-activedescendant"), "sg-0");
  q.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  await new Promise(r => setTimeout(r, 30));
  assert.equal(w.location.hash, "#raci");
});

test("mind map: collapsed overview, hover expands one branch, examples and cross-references", async () => {
  const { w, d, data } = await loadApp("map");
  const count = () => d.querySelectorAll(".mm-node").length;
  const groups = data("GROUPS").filter(g => !g.parent);
  assert.equal(count(), 1 + groups.length, "collapsed: the root and its top-level categories only");
  const nodes = data("NODES");
  /* hovering a group opens it; hovering another group collapses the first */
  const hover = async id => { d.querySelector(`[data-node="${id}"]`).dispatchEvent(new w.MouseEvent("mouseover", { bubbles: true })); await new Promise(r => setTimeout(r, 220)); };
  await hover("g:frameworks");
  const kidsOf = id => nodes.get(id).children.length;
  assert.equal(count(), 1 + groups.length + kidsOf("g:frameworks"));
  /* the node that just opened is centred on the stage */
  await new Promise(r => setTimeout(r, 400));
  const p = data("mmPos").get("g:frameworks"), pan = data("mmPan"), z = data("mmZoom");
  assert.ok(Math.abs(pan.x + z * (p.x + p.w / 2)) < 1 && Math.abs(pan.y + z * (p.y + p.h / 2)) < 1, "hovered node centred");
  await hover("g:people");
  assert.equal(count(), 1 + groups.length + kidsOf("g:people"));
  assert.ok(!d.querySelector('[data-node="t:pmbok"]'), "first branch collapsed again");
  /* a glossary term opens its whole path, with its example */
  const term = [...nodes.values()].find(n => n.gloss && n.fw === "prince2" && n.label === "Tolerance");
  data("setFocus")(term.id);
  assert.ok(d.querySelector(".mm-node.k-example"), "example node shown");
  assert.equal(d.querySelector(".mm-node.sel").textContent.replace(/\d+$/, ""), "Tolerance");
  assert.match(d.querySelector("#mmPanel").textContent, /Source:/);
  assert.ok(d.querySelectorAll("#mmPanel .mm-list button").length > 0, "cross-references listed in the panel");
  /* collapse all */
  d.querySelector('[data-mmz="collapse"]').click();
  assert.equal(count(), 1 + groups.length);
});

test("mind map: no two visible nodes ever overlap", async () => {
  const { d, data } = await loadApp("map");
  const nodes = data("NODES");
  const ids = [...nodes.keys()];
  const overlaps = () => {
    const P = data("Array.from(mmPos.entries())");
    const bad = [];
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const [a, p] = P[i], [b, q] = P[j];
      if (p.x < q.x + q.w && q.x < p.x + p.w && p.y < q.y + q.h && q.y < p.y + p.h) bad.push(a + " / " + b);
    }
    return bad;
  };
  assert.deepEqual(overlaps(), []);
  const pick = ids.filter((_, i) => i % 7 === 0).concat(["root", "t:waterfall", "t:role-map", "g:bestpractices"]);
  for (const id of pick) {
    data("setFocus")(id);
    const bad = overlaps();
    assert.deepEqual(bad, [], `overlap after opening ${id}`);
    const P = data("Array.from(mmPos.entries())");
    P.forEach(([k, p]) => assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y) && p.w > 0 && p.h > 0, "finite layout for " + k));
  }
  assert.ok(d.querySelector(".mm-svg path"), "connectors drawn");
});

test("cross-references are symmetric", async () => {
  const { data } = await loadApp();
  const X = data("XREF");
  for (const [id, x] of X) {
    for (const o of x.out) assert.ok(X.get(o).in.includes(id), `${id} -> ${o} has no back-link`);
    for (const s of x.same) assert.ok(X.get(s).same.includes(id), `${id} same-name link not mutual`);
  }
});

test("best practices: ten organizations, filterable overview, sourced pages, TOGAF title", async () => {
  const { w, d, data, errors } = await loadApp("practices");
  const ids = Object.keys(data("TOPICS")).filter(k => data("TOPICS")[k].group === "bestpractices");
  assert.equal(ids.length, 17);
  assert.ok(!ids.includes("bp-pmalliance"));
  assert.equal(d.querySelectorAll(".bp-card").length, 17);
  assert.ok(d.querySelectorAll(".bp-card .org-mark svg").length >= 9, "logos shown");
  for (const gone of ["bp-deloitte", "bp-capgemini", "bp-amd", "bp-bytedance", "bp-nvidia", "bp-palantir", "bp-spacex", "bp-tesla", "bp-micron"]) assert.ok(!ids.includes(gone));
  for (const added of ["bp-tencent", "bp-alibaba", "bp-oracle", "bp-meta", "bp-anthropic", "bp-samsung", "bp-cisco", "bp-sap"]) assert.ok(ids.includes(added));
  d.querySelector('.theme[data-theme="SAFe / scaling"]').click();
  const n = d.querySelectorAll(".bp-card").length;
  assert.ok(n > 0 && n < 17);
  for (const id of ids) {
    await go(w, id);
    const t = data("TOPICS")[id];
    assert.ok(t.sections.some(s => s.t === "links" && s.i.length), `${id} has no sources`);
    assert.ok(d.querySelector(".src-list a, .note"), `${id} renders`);
    assert.ok(t.sections.some(s => s.t === "dd" && s.dos.length >= 3 && s.donts.length >= 3), `${id} lacks dos and don'ts`);
    assert.ok(t.sections.some(s => s.h === "Adoption strategy"), `${id} lacks strategy`);
  }
  assert.equal(data("TOPICS").togaf.title, "TOGAF®");
  assert.deepEqual(errors, []);
});

test("landing page is a compact hub; topic sections are collapsible; compare has its own page", async () => {
  const { w, d, errors } = await loadApp();
  assert.ok(d.querySelectorAll(".index .card").length >= 5);
  assert.ok(d.querySelectorAll(".tiles a").length >= 30, "topic links on the hub");
  assert.ok(!d.querySelector(".hero, .quick"), "no hero or duplicated quick links");
  assert.ok(!d.querySelector("main table"), "no tables on the landing page");
  assert.ok(d.querySelector("main").textContent.length < 3000, "landing page text is short");
  await go(w, "compare");
  assert.ok(d.querySelectorAll("main tbody tr").length >= 5);
  await go(w, "pmbok");
  const folds = [...d.querySelectorAll("details.fold")];
  assert.ok(folds.length >= 3);
  assert.equal(folds.filter(f => f.open).length, 2);
  assert.ok(!d.querySelector('[data-act="fold-all"]'), "no expand-all button; sections open as the reader navigates");
  assert.deepEqual(errors, []);
});

test("best practices organizations are listed alphabetically", async () => {
  const { d, data } = await loadApp("practices");
  const T = data("TOPICS");
  const titles = Object.keys(T).filter(k => T[k].group === "bestpractices").map(k => T[k].title);
  assert.deepEqual(titles, [...titles].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })));
  const shown = [...d.querySelectorAll(".bp-card h2")].map(h => h.textContent);
  assert.deepEqual(shown, titles);
});

/* ---------- Chinese ---------- */
const fs = require("node:fs");
const CJK = /[㐀-鿿]/;
const jsonOf = (data, name) => JSON.parse(data("JSON.stringify(" + name + ")"));

test("Chinese: every interface string used with tr() has a translation", async () => {
  const { data } = await loadApp("", "zh-CN");
  const ui = data("ZH_UI");
  const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  const js = ["core", "views", "glossary", "mindmap", "router", "glossary-init", "ui-extras"].map(f => read("js/" + f + ".js")).join("\n");
  const keys = new Set();
  const lit = /\btr\(\s*(?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)/g;
  for (const m of js.matchAll(lit)) keys.add(m[1] ?? m[2]);
  const cond = /\btr\([^"`()]*\?\s*"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
  for (const m of js.matchAll(cond)) { keys.add(m[1]); keys.add(m[2]); }
  const html = read("index.html");
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) keys.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attrs="([^"]+)"/g)) m[1].split(";").forEach(p => keys.add(p.split("|")[1]));
  ["Scrum / Agile", "SAFe / scaling", "Kanban / flow", "Stage-gate / predictive", "Hybrid", "OKRs", "DevOps / SRE",
    "Overview", "Group", "Topic", "Section", "Glossary term", "Concept", "Example", "Research", "Government", "Company source", "Standard or professional body", "Press, blog or wiki", "Web", "Page"].forEach(k => keys.add(k));
  const missing = [...keys].filter(k => k && !(k in ui));
  assert.deepEqual(missing, []);
});

test("Chinese: site loads in Chinese and every page renders", async () => {
  const { w, d, data, errors } = await loadApp("", "zh-CN");
  assert.equal(d.documentElement.lang, "zh-CN");
  assert.equal(data("LANG"), "zh");
  assert.match(d.querySelector(".top-nav").textContent, /资料库/);
  assert.equal(d.querySelector("#langBtn").textContent, "EN");
  assert.ok(CJK.test(d.querySelector(".index").textContent), "home cards in Chinese");
  for (const id of Object.keys(data("TOPICS"))) {
    await go(w, id);
    assert.ok(CJK.test(d.querySelector("main").textContent), `#${id} page not in Chinese`);
  }
  for (const v of ["map", "glossary", "practices", "compare"]) {
    await go(w, v);
    assert.ok(CJK.test(d.querySelector("main").textContent), `${v} not in Chinese`);
  }
  assert.deepEqual(errors, []);
});

test("Chinese: content is translated and keeps the English structure", async () => {
  const { data } = await loadApp("", "zh-CN");
  const zh = jsonOf(data, "TOPICS"), en = jsonOf(data, "TOPICS_EN");
  const shape = (a, b, p) => {
    assert.equal(typeof a, typeof b, p);
    if (Array.isArray(a)) { assert.equal(a.length, b.length, p); a.forEach((x, i) => shape(x, b[i], p + "[" + i + "]")); }
    else if (a && typeof a === "object") { assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort(), p); Object.keys(a).forEach(k => shape(a[k], b[k], p + "." + k)); }
  };
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort());
  Object.keys(en).forEach(id => shape(en[id], zh[id], id));
  const leaks = [];
  const walk = (v, p) => {
    if (typeof v === "string") { if (v.length > 24 && / /.test(v) && !CJK.test(v) && !/^https?:/.test(v)) leaks.push(p + ": " + v.slice(0, 40)); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, p + "[" + i + "]"));
    else if (v && typeof v === "object" && v.t === "links") { walk(v.h, p + ".h"); v.i.forEach((r, n) => walk(r[1], p + ".i[" + n + "][1]")); }
    else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => { if (k !== "fw" && k !== "sources") walk(x, p + "." + k); });
  };
  Object.entries(zh).forEach(([id, t]) => walk(t, id));
  assert.ok(leaks.length <= 12, "untranslated text: " + leaks.slice(0, 15).join(" | "));
  const gz = jsonOf(data, "GLOSSARY"), ge = jsonOf(data, "GLOSSARY_EN");
  for (const fw of Object.keys(ge)) {
    assert.equal(gz[fw].terms.length, ge[fw].terms.length);
    gz[fw].terms.forEach((t, i) => {
      assert.ok(CJK.test(t[0] + t[1]), fw + " term " + i);
      assert.equal(t[2], ge[fw].terms[i][2], "source reference kept");
    });
  }
});

test("Chinese: mind map keeps cross-references; glossary filter and pinyin order work", async () => {
  const { w, d, data } = await loadApp("map", "zh-CN");
  const nodes = data("NODES");
  const term = [...nodes.values()].find(n => n.gloss && n.fw === "prince2" && /容差/.test(n.label));
  assert.ok(term, "Chinese tolerance term found");
  data("setFocus")(term.id);
  assert.ok(CJK.test(d.querySelector("#mmPanel").textContent));
  assert.ok(d.querySelectorAll("#mmPanel .mm-list button").length > 0, "cross-references listed in the panel");
  await go(w, "glossary");
  const q = d.querySelector("#glq");
  q.value = "冲刺"; q.dispatchEvent(new w.Event("input", { bubbles: true }));
  assert.ok(d.querySelectorAll(".gl tbody tr").length > 0, "Chinese term filter");
  await go(w, "practices");
  const titles = [...d.querySelectorAll(".bp-card h2")].map(h => h.textContent);
  assert.deepEqual(titles, [...titles].sort((a, b) => a.localeCompare(b, "zh-Hans-CN")));
});

test("fonts: Source Sans for English, Source Han Sans for Chinese", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "css", "styles.css"), "utf8");
  const stack = css.match(/--sans:([^;]+);/)[1];
  assert.ok(stack.indexOf("Source Sans") < stack.indexOf("Source Han Sans"), "Latin font listed before the Chinese sans");
  assert.match(stack, /Source Han Sans SC/);
  assert.match(stack, /Noto Sans SC/);
  assert.match(css, /\.mm-node\{[^}]*width:max-content/, "mind map nodes size to their text, so Chinese labels do not break per character");
  assert.ok(!/Serif/.test(stack), "no serif font left in the stack");
  assert.match(fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8"), /Noto\+Sans\+SC/);
});

test("best practices: every organization lists scholarly references (or says none were found) and a dos/don'ts block", async () => {
  const { w, d, data } = await loadApp("practices");
  const T = data("TOPICS");
  const ids = Object.keys(T).filter(k => T[k].group === "bestpractices");
  assert.equal(ids.length, 17);
  for (const id of ids) {
    const refs = T[id].sections.find(s => s.t === "links" && s.h === "Scholarly references");
    assert.ok(refs && refs.i.length >= 1, `${id} has no Scholarly references section`);
    refs.i.forEach(r => { assert.equal(r.length, 3, id); assert.ok(r[2] === "" || /^https?:\/\//.test(r[2]), `${id}: bad reference link`); });
  }
  await go(w, "bp-ibm");
  assert.ok([...d.querySelectorAll("details.fold summary")].some(s => /Scholarly references/.test(s.textContent)));
});

test("Waterfall model: page, glossary, comparison columns and every organization's row", async () => {
  const { w, d, data, errors } = await loadApp("waterfall");
  const T = data("TOPICS");
  assert.equal(Object.keys(T).find(k => T[k].group === "frameworks"), "waterfall");
  assert.equal(T.waterfall.title, "Waterfall model");
  assert.ok(d.querySelectorAll("details.fold").length >= 10, "page sections");
  assert.ok(T.waterfall.sections.some(s => s.t === "gloss"), "glossary section");
  assert.ok(data("GLOSSARY").waterfall.terms.length >= 16);
  assert.ok(data("GL_ORDER").includes("waterfall"));
  assert.equal(data("COMPARE")[0][1], "waterfall");
  for (const id of ["role-map"]) {
    const rm = T[id].sections.find(s => s.t === "rolemap");
    assert.equal(rm.cols[0], "Waterfall");
    assert.equal(rm.cols.length, 7);
    rm.rows.forEach(r => assert.equal(r.length, 2 + rm.cols.length, id + " row width"));
  }
  for (const id of ["raci", "rapid"]) assert.equal(T[id].sections.filter(s => s.t === "table").pop().rows[0][0], "Waterfall model");
  for (const id of ["pmbok", "prince2", "scrum"]) assert.ok(T[id].related.includes("waterfall"), id + " links to waterfall");
  const bp = Object.keys(T).filter(k => T[k].group === "bestpractices");
  for (const id of bp) {
    const rows = T[id].sections.find(s => s.t === "table").rows;
    assert.ok(rows.some(r => r[0] === "Waterfall model"), `${id} lacks a waterfall row`);
    const v = T[id].bp.fw.Waterfall;
    assert.ok(v === undefined || v === 1 || v === 2, id);
  }
  await go(w, "practices");
  assert.ok([...d.querySelectorAll(".matrix thead th")].some(th => /Waterfall/.test(th.textContent)), "matrix column");
  d.querySelector('.theme[data-theme="Waterfall"]').click();
  const n = d.querySelectorAll(".bp-card").length;
  assert.ok(n >= 8 && n < 17, "waterfall filter " + n);
  const nodes = data("NODES");
  assert.ok(nodes.has("t:waterfall"));
  assert.deepEqual(errors, []);
});

test("Chinese: Waterfall model is translated everywhere", async () => {
  const { w, d, data } = await loadApp("waterfall", "zh-CN");
  assert.match(d.querySelector("main h1").textContent, /瀑布模型/);
  const T = data("TOPICS");
  assert.equal(T["role-map"].sections.find(s => s.t === "rolemap").cols[0], "瀑布模型");
  assert.match(T.raci.sections.filter(s => s.t === "table").pop().rows[0][1], /阶段/);
  assert.match(data("COMPARE")[0][2], /需求/);
  const g = data("GLOSSARY").waterfall.terms;
  g.forEach(t => assert.ok(/[㐀-鿿]/.test(t[0] + t[1]), t[0]));
  await go(w, "practices");
  assert.ok([...d.querySelectorAll(".matrix thead th")].some(th => /瀑布式/.test(th.textContent)));
});

test("every organization shows its logo in its own colours on a white tile", async () => {
  const { w, d, data } = await loadApp("practices");
  const T = data("TOPICS");
  const ids = Object.keys(T).filter(k => T[k].group === "bestpractices");
  const WM = data("BP_WORDMARK");
  for (const id of ids) {
    assert.ok(WM[id] && WM[id].a > 0 && /<svg[\s\S]*<\/svg>$/.test(WM[id].s), id + " has a logo");
    const card = d.querySelector(`.bp-card[href="#${id}"] .org-mark`);
    assert.ok(card.classList.contains("wide") && card.querySelector(".wm svg"), id + " logo on the card");
    assert.ok(/fill="#|fill:#|stop-color/.test(WM[id].s), id + " keeps its own colours");
  }
  assert.equal(d.querySelectorAll(".matrix .org-mark.wide").length, ids.length);
  for (const id of ["bp-tencent", "bp-toyota", "bp-nasa"]) {
    await go(w, id);
    assert.ok(d.querySelector(".topic-head .org-mark.lg.wide .wm svg"), id + " logo in the page header");
  }
  const sheet = Object.values(WM).map(x => x.s).join("");
  assert.ok(!/<script|onload=|javascript:/i.test(sheet), "logos are plain SVG");
  const idsInSvg = [...sheet.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(idsInSvg).size, idsInSvg.length, "SVG ids are unique across logos");
});

test("PM Tools: RAID log and the RACI, RAPID and Power–interest matrices sit directly under PM Tools; the RAID pages are gone", async () => {
  const { d, data } = await loadApp();
  const T = data("TOPICS");
  assert.equal(T.raci.title, "RACI matrix");
  assert.equal(T.rapid.title, "RAPID matrix");
  assert.equal(T["power-interest"].title, "Power–interest matrix");
  assert.equal(Object.keys(T).filter(k => T[k].group === "tools").join(), "raid-log,raci,rapid,power-interest,stakeholder-salience");
  assert.equal(data("GROUPS").map(x => x.id).join(), "frameworks,people,tools,concepts,bestpractices");
  assert.equal(Object.keys(T).filter(k => T[k].group === "people").join(), "role-map");
  for (const gone of ["risk", "assumptions", "issues", "dependencies", "raid-map"]) assert.ok(!T[gone], gone + " removed");
  /* no page links to a removed page */
  Object.entries(T).forEach(([id, x]) => (x.related || []).forEach(r => assert.ok(T[r], `${id} links to missing ${r}`)));
  const tools = d.querySelector("#grp-tools");
  assert.ok(!tools.querySelector("li.sub"), "no nested RAID group");
  assert.equal([...tools.querySelectorAll(":scope > li > a")].map(a => a.textContent).join(), "RAID log,RACI matrix,RAPID matrix,Power–interest matrix,Stakeholder Salience Model");
  const card = [...d.querySelectorAll(".index .card")].find(c => /PM Tools/.test(c.querySelector("h2").textContent));
  assert.equal(card.querySelectorAll(".tiles a").length, 5);
  assert.ok(!card.querySelector(".subcard"));
});
test("RAID log page: why, what and how, with sources and scholarly references, first in RAID", async () => {
  const { w, d, data, errors } = await loadApp("raid-log");
  const T = data("TOPICS");
  assert.equal(T["raid-log"].group, "tools");
  assert.equal(Object.keys(T).filter(k => T[k].group === "tools")[0], "raid-log");
  assert.equal(T["raid-log"].title, "RAID log");
  const heads = T["raid-log"].sections.map(s => s.h).filter(Boolean);
  for (const h of ["Why keep a RAID log", "What goes in it", "How to create one", "Example entries", "Sources", "Scholarly references"]) assert.ok(heads.includes(h), h);
  const refs = T["raid-log"].sections.find(s => s.h === "Scholarly references").i;
  assert.ok(refs.length >= 8 && refs.every(r => r.length === 3 && (r[2] === "" || /^https?:/.test(r[2]))));
  assert.match(d.querySelector(".topic-head .tab").textContent, /^\s*PM Tools\s*$/);
  assert.deepEqual(errors, []);
});

test("the updated date is in the footer and on pages, not next to the title", async () => {
  const en = await loadApp();
  assert.equal(en.d.querySelector("#brandDate"), null, "no date next to the title");
  assert.ok(!en.d.querySelector(".brand + .brand-date"));
  assert.match(en.d.querySelector("#siteFoot .foot-date").textContent, /^Updated \d{1,2} \w{3} \d{4}$/);
  assert.match(en.data("APP_UPDATED"), /^\d{4}-\d{2}-\d{2}$/);
  const zh = await loadApp("", "zh-CN");
  assert.match(zh.d.querySelector("#siteFoot .foot-date").textContent, /^更新于 \d{4}年\d{1,2}月\d{1,2}日$/);
});

test("Best practices: the sidebar group and the home card open the overview page; organization chips still open their pages", async () => {
  const { w, d } = await loadApp();
  const wait = () => new Promise(r => setTimeout(r, 30));
  /* sidebar group */
  const sec = d.querySelector('#side .grp[data-view="practices"]');
  assert.ok(sec, "group knows its overview page");
  sec.querySelector(".grp-btn").click(); await wait();
  assert.equal(w.location.hash, "#practices");
  assert.ok(d.querySelector(".bp-grid"), "overview page shown");
  assert.equal(sec.querySelector(".grp-btn").getAttribute("aria-expanded"), "true", "group opened");
  /* the other groups still just expand */
  d.querySelector('#side .grp:not([data-view]) .grp-btn').click(); await wait();
  assert.equal(w.location.hash, "#practices");
  /* home card */
  w.location.hash = "home"; await wait();
  const card = d.querySelector('.index .card[data-href="#practices"]');
  assert.ok(card && card.querySelector("a.card-title[href='#practices']"), "card title is a real link");
  card.querySelector("h2 small").click(); await wait();
  assert.equal(w.location.hash, "#practices");
  w.location.hash = "home"; await wait();
  d.querySelector('.index .card[data-href="#practices"] .tiles a[href="#bp-adobe"]').click(); await wait();
  assert.equal(w.location.hash, "#bp-adobe", "an organization chip opens its own page");
  w.location.hash = "home"; await wait();
  assert.ok(!d.querySelector('.index .card:not([data-href]) .card-title'), "other cards are unchanged");
});
test("Chinese: Meta is listed as plain Meta", async () => {
  const { data } = await loadApp("", "zh-CN");
  assert.equal(data("TOPICS")["bp-meta"].title, "Meta");
});

test("orientation and trust: purpose line, role paths, About page, footer, skip link", async () => {
  const { w, d, data, errors } = await loadApp();
  assert.ok(d.querySelector(".intro .roles a"), "role entry points on the landing page");
  assert.equal(d.querySelectorAll(".roles a").length, data("PATHS").length);
  assert.ok(d.querySelector("#siteFoot a[href='#about']") && d.querySelector("#siteFoot a[href$='issues']"), "footer links");
  assert.ok(d.querySelector("#siteFoot .foot-date"), "updated date in the footer");
  assert.ok(d.querySelector("a.skip"), "skip link");
  assert.ok(d.querySelector(".top-nav a[href='#paths']"), "Learn in the main navigation");
  await go(w, "about");
  assert.match(d.querySelector("main h1").textContent, /About PM Toolbox/);
  assert.ok(d.querySelectorAll(".about .ev").length >= 6, "evidence legend");
  await go(w, "paths:agile");
  const paths = d.querySelectorAll(".path");
  assert.equal(paths.length, 5);
  assert.ok(d.querySelector("#path-agile.sel"), "selected path highlighted");
  const T = data("TOPICS");
  for (const p of data("PATHS")) for (const [id] of p.steps) assert.ok(T[id] || ["compare", "practices"].includes(id), `${p.id}: unknown step ${id}`);
  assert.deepEqual(errors, []);
});

test("topic pages show reading time, last update, source count, key takeaways and cite actions", async () => {
  const { w, d, data } = await loadApp("raid-log");
  assert.match(d.querySelector(".topic-head .meta").textContent, /\d+ min read.*Updated .*\d+ sources \(\d+ scholarly\)/);
  assert.equal(d.querySelectorAll(".takeaways li").length, 3);
  assert.ok(d.querySelector('[data-act="cite"]') && d.querySelector('[data-act="copy-link"]'));
  const T = data("TOPICS");
  for (const id of Object.keys(data("TAKEAWAYS"))) { assert.ok(T[id], id); assert.equal(data("TAKEAWAYS")[id].length, 3); }
  /* copy link uses the clipboard and shows a confirmation */
  let copied = "";
  Object.defineProperty(w.navigator, "clipboard", { value: { writeText: s => { copied = s; return Promise.resolve(); } }, configurable: true });
  d.querySelector('[data-act="cite"]').click();
  await new Promise(r => setTimeout(r, 20));
  assert.match(copied, /^PM Toolbox\. \(\d{4}\)\. RAID log\. .*#raid-log \(last updated \d{4}-\d{2}-\d{2}\)\.$/);
  assert.equal(d.querySelector("#toast").textContent, "Citation copied");
});

test("source links carry an evidence label and warn that they open a new tab", async () => {
  const { w, d, data } = await loadApp("raid-log");
  const ev = data("evidenceOf");
  const e = (u, f) => data(`evidenceOf(${JSON.stringify(u)}, ${JSON.stringify(f || null)})`);
  assert.equal(e("https://doi.org/10.1000/x"), "research");
  assert.equal(e("https://www.gov.uk/government/publications/x"), "gov");
  assert.equal(e("https://www.pmi.org/learning/x"), "standard");
  assert.equal(e("https://aws.amazon.com/executive-insights/x"), "company");
  assert.equal(e("https://en.wikipedia.org/wiki/Waterfall"), "press");
  assert.equal(e("https://example.org/x"), "web");
  assert.equal(e("https://example.org/x", "research"), "research");
  const items = [...d.querySelectorAll(".src-list li")].filter(li => li.querySelector("a"));
  assert.ok(items.length >= 15 && items.every(li => li.querySelector(".ev")), "every linked source has a label");
  assert.ok(items.every(li => /opens in a new tab/.test(li.querySelector("a .sr").textContent)));
  assert.ok(d.querySelectorAll(".ev-research").length >= 8, "scholarly references labelled as research");
});

test("Chinese: new pages and interface text are translated", async () => {
  const { w, d, data, errors } = await loadApp("", "zh-CN");
  assert.match(d.querySelector(".intro").textContent, /有研究依据/);
  assert.match(d.querySelector("#siteFoot").textContent, /关于与方法/);
  await go(w, "paths");
  assert.match(d.querySelector("main h1").textContent, /学习路径/);
  assert.ok(/[㐀-鿿]/.test(d.querySelector(".path-steps p").textContent));
  await go(w, "about");
  assert.match(d.querySelector("main h1").textContent, /关于 PM 工具箱/);
  await go(w, "scrum");
  assert.match(d.querySelector(".takeaways h2").textContent, /要点/);
  assert.match(d.querySelector(".meta").textContent, /阅读约 \d+ 分钟/);
  assert.deepEqual(errors, []);
});

test("contact details are in the footer and on the About page", async () => {
  const { w, d, data } = await loadApp();
  const c = data("CONTACT");
  assert.equal(c.name, "Monan Yao");
  assert.equal(c.linkedin, "https://www.linkedin.com/in/monanyao/");
  assert.equal(c.email, "monan.yao01@nagarro.com");
  const foot = d.querySelector("#siteFoot .foot-contact");
  assert.match(foot.textContent, /Monan Yao/);
  assert.equal(foot.querySelector('a[href^="https://www.linkedin.com/in/monanyao"]').target, "_blank");
  assert.equal(foot.querySelector('a[href^="mailto:"]').getAttribute("href"), "mailto:monan.yao01@nagarro.com");
  await go(w, "about");
  const box = d.querySelector(".about .contact");
  assert.match(box.textContent, /Monan Yao/);
  assert.ok(box.querySelector('a[href="https://www.linkedin.com/in/monanyao/"]'));
  assert.ok(box.querySelector('a[href="mailto:monan.yao01@nagarro.com"]'));
  const zh = await loadApp("about", "zh-CN");
  assert.match(zh.d.querySelector(".about .contact").closest("section").querySelector("h2").textContent, /联系方式/);
  assert.match(zh.d.querySelector("#siteFoot .foot-contact").textContent, /联系方式/);
});

test("Stakeholder Salience Model: what, why, how, examples, dos and don'ts, with sources", async () => {
  const { w, d, data, errors } = await loadApp("stakeholder-salience");
  const T = data("TOPICS");
  const t = T["stakeholder-salience"];
  assert.equal(t.title, "Stakeholder Salience Model");
  assert.equal(t.group, "tools");
  const heads = t.sections.map(s => s.h).filter(Boolean);
  for (const h of ["The three attributes", "The seven classes", "Why use it", "How to use it", "Worked example", "Dos and don’ts", "Sources", "Scholarly references"]) assert.ok(heads.includes(h), h);
  const classes = t.sections.find(s => s.h === "The seven classes").rows.map(r => r[0]).join();
  assert.equal(classes, "Dormant,Discretionary,Demanding,Dominant,Dangerous,Dependent,Definitive");
  const dd = t.sections.find(s => s.t === "dd");
  assert.ok(dd.dos.length >= 4 && dd.donts.length >= 4);
  assert.ok(t.sections.find(s => s.h === "Worked example").rows.length >= 7);
  assert.ok(t.sections.find(s => s.h === "Scholarly references").i.length >= 5);
  assert.ok(d.querySelectorAll(".takeaways li").length === 3, "key takeaways");
  assert.ok(T["power-interest"].related.includes("stakeholder-salience"), "linked from the power-interest page");
  assert.ok(data("PATHS").find(p => p.id === "pm").steps.some(s => s[0] === "stakeholder-salience"), "in the project manager path");
  assert.deepEqual(errors, []);
});

test("Power–interest matrix: expanded page keeps the grid and adds why, how, example and dos/don'ts", async () => {
  const { d, data, errors } = await loadApp("power-interest");
  const t = data("TOPICS")["power-interest"];
  assert.ok(t.sections.some(s => s.t === "pi"), "grid kept");
  const heads = t.sections.map(s => s.h).filter(Boolean);
  for (const h of ["Why use it", "How to use it", "Worked example", "What to do in each quadrant", "Going further", "Dos and don’ts", "Sources", "Scholarly references"]) assert.ok(heads.includes(h), h);
  assert.ok(t.sections.find(s => s.h === "How to use it").i.length >= 7);
  const quads = new Set(t.sections.find(s => s.h === "Worked example").rows.map(r => r[3]));
  assert.equal([...quads].sort().join(), "Keep informed,Keep satisfied,Manage closely,Monitor");
  assert.ok(d.querySelector(".pi"), "grid rendered");
  assert.ok(d.querySelectorAll(".ev-research").length >= 5, "scholarly references labelled");
  assert.deepEqual(errors, []);
});

test("Stakeholder Salience: interactive diagram shows definitions on hover, click, keyboard and circle selection", async () => {
  const { w, d, data, errors } = await loadApp("stakeholder-salience");
  const venn = d.querySelector(".venn");
  assert.ok(venn, "diagram rendered");
  assert.equal(venn.querySelectorAll(".vn-r").length, 8, "eight regions");
  assert.equal(venn.querySelectorAll(".vn-leg").length, 8, "eight legend buttons");
  assert.equal(venn.querySelectorAll(".vn-attr").length, 3, "three attribute chips");
  const t = data("TOPICS")["stakeholder-salience"];
  const rows = t.sections.find(s => s.h === "The seven classes").rows;
  const panel = venn.querySelector(".venn-panel");
  assert.match(panel.textContent, /Hover over or select/);
  const ev = (el, type) => el.dispatchEvent(new w.MouseEvent(type, { bubbles: true }));
  /* hover previews, leaving restores */
  const r7 = venn.querySelector('.vn-r[data-n="7"]');
  ev(r7, "mouseover");
  assert.match(panel.textContent, /Definitive/);
  assert.ok(panel.textContent.includes(rows[6][2]) && panel.textContent.includes(rows[6][3]), "definition and response from the classes table");
  assert.match(panel.textContent, /Salience: high/);
  assert.equal(panel.querySelectorAll(".vn-b.on").length, 3, "all three attributes held");
  ev(r7, "mouseout");
  assert.match(panel.textContent, /Hover over or select/);
  /* click selects and keeps the definition */
  const r5 = venn.querySelector('.vn-r[data-n="5"]');
  r5.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  assert.match(panel.textContent, /Dangerous/);
  assert.equal(r5.getAttribute("aria-pressed"), "true");
  assert.ok(r5.classList.contains("on"));
  assert.equal(panel.querySelectorAll(".vn-b.on").length, 2, "power and urgency");
  assert.match(panel.textContent, /Salience: moderate/);
  ev(venn.querySelector('.vn-r[data-n="2"]'), "mouseover");
  assert.match(panel.textContent, /Discretionary/);
  ev(venn.querySelector('.vn-r[data-n="2"]'), "mouseout");
  assert.match(panel.textContent, /Dangerous/, "selection returns after the preview");
  /* keyboard: Enter selects, Enter again clears */
  const r1 = venn.querySelector('.vn-r[data-n="1"]');
  r1.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  assert.match(panel.textContent, /Dormant/);
  assert.match(panel.textContent, /Salience: low/);
  r1.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  assert.match(panel.textContent, /Hover over or select/);
  /* the non-stakeholder region and the legend */
  venn.querySelector('.vn-leg[data-n="8"]').click();
  assert.match(panel.textContent, /Non-stakeholder/);
  assert.match(panel.textContent, /Salience: none/);
  /* a circle (attribute) shows its definition and highlights the circle */
  const attrs = t.sections.find(s => s.t === "list").i;
  venn.querySelector('.vn-attr[data-attr="U"]').click();
  assert.match(panel.textContent, new RegExp(attrs[2][0]));
  assert.ok(panel.textContent.includes(attrs[2][1]));
  assert.equal(venn.dataset.attrOn, "U");
  /* every region has an accessible name */
  venn.querySelectorAll(".vn-r").forEach(g => assert.ok(g.getAttribute("aria-label").length > 6 && g.getAttribute("role") === "button" && g.getAttribute("tabindex") === "0"));
  assert.deepEqual(errors, []);
});

test("Chinese: the salience diagram uses the Chinese class names and definitions", async () => {
  const { w, d } = await loadApp("stakeholder-salience", "zh-CN");
  const venn = d.querySelector(".venn");
  assert.ok(venn);
  assert.match(venn.querySelector('.vn-leg[data-n="7"]').textContent, /确定型/);
  assert.match(d.querySelector(".venn .venn-hint").textContent, /把鼠标移到/);
  venn.querySelector('.vn-r[data-n="4"]').dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  assert.match(venn.querySelector(".venn-panel").textContent, /支配型/);
  assert.match(venn.querySelector(".venn-panel").textContent, /显著性：中/);
  venn.querySelector('.vn-leg[data-n="8"]').click();
  assert.match(venn.querySelector(".venn-panel").textContent, /非干系人/);
});

test("salience diagram: set names are outside the circles in their own colours, every label sits inside its region", async () => {
  const { d, data } = await loadApp("stakeholder-salience");
  const C = data("VENN_C"), R = data("VENN_REGIONS");
  const inside = (x, y, c) => Math.hypot(x - c.x, y - c.y) < c.r;
  const key = (x, y) => (inside(x, y, C.P) ? "P" : "") + (inside(x, y, C.L) ? "L" : "") + (inside(x, y, C.U) ? "U" : "");
  /* the label centre of every region lies in that region, with a margin to the circle borders */
  for (const r of R.filter(r => r.n !== 8)) {
    assert.equal(key(r.x, r.y), r.a, `label ${r.n} is in the right region`);
    const margin = Math.min(...Object.values(C).map(c => Math.abs(Math.hypot(r.x - c.x, r.y - c.y) - c.r)));
    assert.ok(margin >= 40, `label ${r.n} keeps ${margin.toFixed(0)}px from the borders`);
  }
  assert.equal(key(R[7].x, R[7].y), "", "non-stakeholder label is outside all circles");
  /* set names: outside every circle (text box corners), and coloured like the set */
  const svg = d.querySelector(".venn-svg");
  for (const k of ["P", "L", "U"]) {
    const t = svg.querySelector(`.vn-ct-${k}`);
    assert.ok(t, k + " name");
    const x = +t.getAttribute("x"), y = +t.getAttribute("y"), anchor = t.getAttribute("text-anchor");
    const w = t.textContent.length * 9.6, x0 = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x, x1 = x0 + w;
    for (const px of [x0, x1]) for (const py of [y - 14, y]) for (const c of Object.values(C)) assert.ok(!inside(px, py, c), `${k} name is outside the circles`);
  }
  const css = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "css", "styles.css"), "utf8");
  assert.match(css, /\.vn-ct-P\{fill:var\(--vn-pt\)\}/);
  assert.match(css, /--vn-pt:#2E7D32/);
});

test("open sections keep padding at the bottom so content never touches the panel edge", () => {
  const css = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "css", "styles.css"), "utf8");
  assert.match(css, /details\.fold\[open\]\{padding-bottom:\d+px\}/, "padding stops the last child's margin collapsing out of the panel");
  assert.match(css, /details\.fold>:last-child\{margin-bottom:0\}/);
});

test("Stakeholder Salience: the classes table is merged into the interactive diagram section", async () => {
  const { d } = await loadApp("stakeholder-salience");
  const heads = [...d.querySelectorAll(".topic summary")].map(s => s.textContent.trim());
  assert.equal(heads.filter(h => h === "The seven classes").length, 1, "one section for the seven classes");
  assert.ok(!heads.includes("Interactive diagram"), "no separate diagram section");
  assert.equal(d.querySelectorAll(".topic table").length, 1, "only the worked example table remains (no duplicate classes table)");
  assert.ok(d.querySelector(".topic details .venn"), "diagram is inside the classes section");
});

test("PM Tools labs: power-interest, RACI, RAPID and RAID log are interactive", async () => {
  const click = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  /* power-interest */
  let { w, d, errors } = await loadApp("power-interest");
  const pil = d.querySelector(".pil");
  assert.ok(pil, "power-interest lab");
  click(w, pil.querySelector('.pil-dot[data-pil-dot="1"]'));
  assert.match(pil.querySelector(".pil-panel").textContent, /Regulator/);
  assert.match(pil.querySelector(".pil-panel").textContent, /Keep satisfied/);
  const sl = pil.querySelector('[data-pil-sl="p"]'); sl.value = "2";
  sl.dispatchEvent(new w.Event("input", { bubbles: true }));
  const si = pil.querySelector('[data-pil-sl="i"]'); si.value = "9";
  si.dispatchEvent(new w.Event("input", { bubbles: true }));
  assert.match(pil.querySelector(".pil-panel").textContent, /Keep informed/);
  assert.equal(errors.length, 0, errors.join("\n"));
  /* RACI */
  ({ w, d, errors } = await loadApp("raci"));
  const lab = d.querySelector(".raci-lab");
  assert.ok(lab, "RACI lab");
  assert.match(lab.querySelector(".raci-checks").textContent, /checks pass/);
  assert.ok(!lab.querySelector("[data-raci]"), "no reset / mistakes / clear buttons");
  const cell = lab.querySelector('.rc[data-r="0"][data-c="1"]'), was = cell.textContent;
  click(w, cell);
  assert.notEqual(lab.querySelector('.rc[data-r="0"][data-c="1"]').textContent, was, "click cycles the letter");
  assert.match(lab.querySelector(".raci-checks").textContent, /no Accountable/, "removing the only A is reported");
  assert.equal(errors.length, 0, errors.join("\n"));
  /* RAPID */
  ({ w, d, errors } = await loadApp("rapid"));
  const rx = d.querySelector(".rx");
  assert.ok(rx, "RAPID lab");
  assert.equal(rx.querySelectorAll(".rx-key li").length, 5, "five roles in the key");
  assert.ok(rx.querySelectorAll("tr.rx-grp").length >= 3, "decisions are grouped by work area");
  assert.match(rx.querySelector(".rx-checks").textContent, /All checks pass/);
  assert.match(rx.querySelector(".rx-flow").textContent, /Set the cut-over date/);
  click(w, rx.querySelector('[data-xrow="6"]'));
  assert.match(rx.querySelector(".rx-flow").textContent, /Go-live decision/);
  assert.match(rx.querySelector(".rx-flow").textContent, /Decide.*Sponsor/);
  const dCell = [...rx.querySelectorAll(".rc[data-xr='6']")].find(c => c.textContent === "D");
  click(w, dCell);
  assert.match(rx.querySelector(".rx-checks").textContent, /no Decide/, "removing the only D is reported");
  let dc = rx.querySelector(".rc[data-xr='6'][data-xc='1']");
  for (let i = 0; i < 6 && dc.textContent !== "D"; i++) { click(w, dc); dc = rx.querySelector(".rc[data-xr='6'][data-xc='1']"); }
  assert.equal(dc.textContent, "D");
  assert.match(rx.querySelector(".rx-checks").textContent, /checks pass/, "moving the D to someone else is fine");
  let sp = rx.querySelector(".rc[data-xr='6'][data-xc='0']");
  for (let i = 0; i < 6 && sp.textContent !== "D"; i++) { click(w, sp); sp = rx.querySelector(".rc[data-xr='6'][data-xc='0']"); }
  assert.match(rx.querySelector(".rx-checks").textContent, /2 Decide/, "two deciders are reported");
  assert.equal(errors.length, 0, errors.join("\n"));
  /* RAID log */
  ({ w, d, errors } = await loadApp("raid-log"));
  const rdl = d.querySelector(".rdl");
  assert.ok(rdl, "RAID lab");
  assert.equal(rdl.querySelectorAll(".rdl-tab").length, 4);
  /* risks: the default tab shows the risk matrix and a risk example */
  assert.match(rdl.querySelector(".rdl-ex").textContent, /R-07/);
  click(w, rdl.querySelector('.rg[data-p="5"][data-i="4"]'));
  assert.match(rdl.querySelector(".rg-out").textContent, /Score 20 \(Very high × High\): Critical/);
  assert.match(rdl.querySelector(".rg-how-in").textContent, /A high score means/);
  assert.match(rdl.querySelector(".rg-how-in").textContent, /A low score means/);
  assert.equal(rdl.querySelectorAll(".rg-bands li").length, 4, "the four bands are explained");
  /* assumptions: their own example and tool (priority rises as confidence falls) */
  click(w, rdl.querySelector('[data-rdl-tab="1"]'));
  assert.match(rdl.querySelector(".rdl-card").textContent, /We assume/);
  assert.match(rdl.querySelector(".rdl-ex").textContent, /A-03/);
  assert.match(rdl.querySelector(".rdl-rate").textContent, /Prioritize an assumption/);
  assert.match(rdl.querySelector(".rdl-rate").textContent, /Confidence it is true/);
  assert.match(rdl.querySelector(".rg-out").textContent, /Select a cell/, "result reset when switching type");
  click(w, rdl.querySelector('.rg[data-p="1"][data-i="5"]'));
  assert.match(rdl.querySelector(".rg-out").textContent, /Validate now/);
  click(w, rdl.querySelector('.rg[data-p="5"][data-i="1"]'));
  assert.match(rdl.querySelector(".rg-out").textContent, /Note/);
  /* issues */
  click(w, rdl.querySelector('[data-rdl-tab="2"]'));
  assert.match(rdl.querySelector(".rdl-ex").textContent, /I-12/);
  assert.match(rdl.querySelector(".rdl-rate").textContent, /Triage an issue/);
  click(w, rdl.querySelector('.rg[data-p="5"][data-i="5"]'));
  assert.match(rdl.querySelector(".rg-out").textContent, /Escalate now/);
  /* dependencies */
  click(w, rdl.querySelector('[data-rdl-tab="3"]'));
  assert.match(rdl.querySelector(".rdl-ex").textContent, /D-05/);
  assert.match(rdl.querySelector(".rdl-rate").textContent, /Check a dependency/);
  assert.match(rdl.querySelector(".rg-how-in").textContent, /uncertainty of delivery × importance/i);
  click(w, rdl.querySelector('.rg[data-p="1"][data-i="2"]'));
  assert.match(rdl.querySelector(".rg-out").textContent, /Monitor/);
  assert.equal(errors.length, 0, errors.join("\n"));
});

test("Chinese: the PM Tools labs are translated", async () => {
  const click = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  let { w, d } = await loadApp("raci", "zh-CN");
  assert.match(d.querySelector(".raci-checks").textContent, /检查均通过/);
  assert.ok([...d.querySelectorAll(".topic summary")].some(s => /字母与变体/.test(s.textContent)));
  ({ w, d } = await loadApp("raid-log", "zh-CN"));
  click(w, d.querySelector('.rg[data-p="5"][data-i="5"]'));
  assert.match(d.querySelector(".rg-out").textContent, /极高/);
  click(w, d.querySelector('[data-rdl-tab="1"]'));
  assert.match(d.querySelector(".rdl-ex").textContent, /假设/);
  click(w, d.querySelector('.rg[data-p="1"][data-i="5"]'));
  assert.match(d.querySelector(".rg-out").textContent, /立即验证/);
  ({ w, d } = await loadApp("power-interest", "zh-CN"));
  click(w, d.querySelector('.pil-dot[data-pil-dot="0"]'));
  assert.match(d.querySelector(".pil-panel").textContent, /执行发起人/);
  ({ w, d } = await loadApp("rapid", "zh-CN"));
  assert.match(d.querySelector(".rx-checks").textContent, /所有检查通过/);
  assert.match(d.querySelector(".rx-t").textContent, /确定切换日期/);
  assert.match(d.querySelector(".rx-flow").textContent, /流程/);
});

test("RACI lab: variants are merged with the letters and can be switched", async () => {
  const click = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  const { w, d, data, errors } = await loadApp("raci");
  const t = data("TOPICS").raci;
  assert.ok(!t.sections.some(s => s.h === "The four letters" || s.h === "Variants"), "old letter and variant sections merged away");
  const sec = t.sections.find(s => s.t === "raci-lab");
  const names = sec.variants.map(v => v.id).join();
  assert.match(names, /^raci,rasci,raci-vs,cairo,paris,daci,draci,praci$/);
  assert.ok(sec.variants.every(v => v.sources.length && v.letters.length >= 4), "every variant has sources and letters");
  const lab = d.querySelector(".raci-lab");
  const sel = lab.querySelector("select[data-raci-sel]");
  assert.equal(sel.options.length, sec.variants.length, "variants are in a drop-down");
  const pick = id => { sel.value = String(sec.variants.findIndex(v => v.id === id)); sel.dispatchEvent(new w.Event("change", { bubbles: true })); };
  assert.equal(lab.querySelectorAll(".raci-letters li").length, 4, "RACI shows four letters");
  const i = sec.variants.findIndex(v => v.id === "rasci");
  pick("rasci");
  assert.equal(lab.querySelectorAll(".raci-letters li").length, 5, "RASCI shows five letters");
  assert.ok(lab.querySelector(".raci-vinfo a[href^=http]"), "variant sources are linked");
  assert.ok([...lab.querySelectorAll(".raci-t .rc")].some(c => c.textContent === "S"), "the example now uses the S of RASCI");
  assert.match(lab.querySelector(".raci-checks").textContent, /checks pass/, "the variant example passes its own checks");
  for (const v of sec.variants) {
    pick(v.id);
    const used = new Set([...lab.querySelectorAll(".raci-t .rc")].map(c => c.textContent).filter(x => x !== "–"));
    assert.ok([...used].every(k => v.letters.some(l => l[0] === k)), v.id + " example only uses its own letters");
    assert.match(lab.querySelector(".raci-checks").textContent, /checks pass/, v.id + " example passes its checks");
  }
  pick("daci");
  assert.match(lab.querySelector(".raci-vinfo").textContent, /Driver/);
  assert.ok([...lab.querySelectorAll(".raci-t .rc")].some(c => c.textContent === "D"), "DACI example shows the Driver");
  const links = t.sections.filter(s => s.t === "links").flatMap(s => s.i.map(x => x[2]));
  assert.ok(links.some(u => /umbrex/.test(u)) && links.some(u => /designingbuildings/.test(u)), "variant sources added to the page lists");
  assert.equal(errors.length, 0, errors.join("\n"));
});

test("On this page: a compact section menu replaces the row of chips, with no Expand all", async () => {
  const { w, d, errors } = await loadApp("raci");
  const toc = d.querySelector(".toc");
  assert.ok(toc, "navigator present");
  assert.ok(!toc.querySelector('[data-act="fold-all"]') && !/Expand all|Collapse all/.test(toc.textContent), "no expand-all button");
  const folds = d.querySelectorAll(".topic details.fold");
  const links = toc.querySelectorAll(".toc-menu a");
  assert.equal(links.length, folds.length, "every section is in the menu");
  const btn = toc.querySelector(".toc-cur"), menu = toc.querySelector(".toc-menu");
  assert.equal(menu.hidden, true, "menu starts closed");
  assert.equal(btn.getAttribute("aria-expanded"), "false");
  btn.click();
  assert.equal(menu.hidden, false);
  assert.equal(btn.getAttribute("aria-expanded"), "true");
  const last = links[links.length - 1], target = d.getElementById(last.dataset.sec);
  assert.equal(target.open, false, "a late section starts closed");
  last.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(target.open, true, "choosing it opens it");
  assert.equal(menu.hidden, true, "menu closes after choosing");
  assert.match(toc.querySelector(".toc-n").textContent, new RegExp("^" + folds.length + " / " + folds.length));
  assert.equal(last.getAttribute("aria-current"), "true");
  assert.equal(errors.length, 0, errors.join("\n"));
});

test("sections animate open and closed smoothly, and fall back to instant changes", async () => {
  const { w, d, errors } = await loadApp("raci");
  const det = [...d.querySelectorAll(".topic details.fold")].find(x => !x.open);
  const calls = [];
  det.animate = (kf, opt) => { const a = { cancel() {}, kf, opt }; calls.push(a); return a; };
  det.querySelector("summary").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
  /* jsdom has no layout, so heights are equal and the section simply opens */
  assert.equal(det.open, true, "section opens on click");
  det.querySelector("summary").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(det.open, false, "and closes on the next click");
  assert.equal(errors.length, 0, errors.join("\n"));
});
