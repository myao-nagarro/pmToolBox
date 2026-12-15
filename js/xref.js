"use strict";
/* ---------- Internal references ----------
   The first mention of another page's name in a section (PRINCE2, Scrum, V-Model, Waterfall, Stakeholder register…) becomes a link to
   that page, in both languages. A page never links to itself, and names are not linked inside headings, buttons, tables of terms,
   charts, labs or links. The explicit "Related" lists on each page remain the main way to browse between pages. */
const XR_NAMES = {
  waterfall: ["Waterfall model", "waterfall model", "Waterfall"], "v-model": ["V-Model", "V-model"], "stage-gate": ["Stage-Gate"], "ai-native": ["AI native", "AI-native"], devops: ["DevOps"], llmops: ["LLMOps", "GenAIOps"], pmbok: ["PMBOK Guide", "PMBOK"], prince2: ["PRINCE2"],
  scrum: ["Scrum"], kanban: ["Kanban"], safe: ["SAFe"], itil: ["ITIL"], togaf: ["TOGAF"], "modern-agile": ["Modern Agile"], agile: ["Agile Manifesto", "Agile"], "raid-log": ["RAID log"], raci: ["RACI matrix", "RACI"], rapid: ["RAPID matrix", "RAPID"], "pmo-governance": ["PMO governance", "PMO"],
  "power-interest": ["power–interest matrix", "Power–interest matrix"], "stakeholder-salience": ["Stakeholder Salience Model", "Salience Model"],
  "influence-impact": ["influence–impact matrix", "Influence–impact matrix"], "stakeholder-register": ["stakeholder register", "Stakeholder register"]
};
const XR_ZH = { waterfall: ["瀑布模型"], "v-model": ["V 模型"], kanban: ["看板"], "modern-agile": ["现代敏捷"], agile: ["敏捷宣言"], pmbok: ["PMBOK 指南"] };
let XR_MAP = null, XR_RE = null;
function xrBuild() {
  if (XR_MAP) return;
  XR_MAP = new Map();
  const add = (n, id) => { if (n && !XR_MAP.has(n) && TOPICS[id]) XR_MAP.set(n, id); };
  Object.entries(XR_NAMES).forEach(([id, ns]) => ns.forEach(n => add(n, id)));
  if (LANG === "zh") Object.entries(XR_ZH).forEach(([id, ns]) => ns.forEach(n => add(n, id)));
  const keys = [...XR_MAP.keys()].sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"));
  XR_RE = new RegExp("(?<![A-Za-z0-9\\-–])(?<!Portfolio )(?<!Water-)(?<!Scaled )(" + keys.join("|") + ")(?![A-Za-z0-9\\-])(?! Alliance| Release| Practice| Business| Coach)", "g");
}
const XR_SKIP = "a, button, svg, script, style, textarea, input, select, abbr, h1, h2, h3, h4, summary, th, thead, nav, .gl, .oc, .st, .pl, .tt-pop, .related, .pager, .chip, .tab, .toc, .path-tag, .takeaways h2, [contenteditable]";
function xrAnnotate(root) {
  if (!root || !root.querySelectorAll) return;
  xrBuild();
  const self = location.hash.replace(/^#/, "").split(":")[0];
  const seenBy = new Map(), seenOf = box => {
    if (!seenBy.has(box)) seenBy.set(box, new Set([...box.querySelectorAll("a.xref")].map(a => a.dataset.xref)));
    return seenBy.get(box);
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim().length < 3 || n.parentElement.closest(XR_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const text = n.nodeValue; XR_RE.lastIndex = 0;
    if (!XR_RE.test(text)) return;
    const box = n.parentElement.closest("details.fold, section.block, .bp-card") || root, seen = seenOf(box);
    XR_RE.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, hit = false, m;
    while ((m = XR_RE.exec(text))) {
      const id = XR_MAP.get(m[1]); if (!id || id === self || seen.has(id)) continue;
      seen.add(id); hit = true;
      frag.append(text.slice(last, m.index));
      const a = document.createElement("a"); a.className = "xref"; a.href = "#" + id; a.dataset.xref = id; a.textContent = m[0]; frag.append(a);
      last = m.index + m[0].length;
    }
    if (!hit) return;
    frag.append(text.slice(last)); n.replaceWith(frag);
  });
}
let xrTimer = 0;
const xrObs = new MutationObserver(() => { clearTimeout(xrTimer); xrTimer = setTimeout(xrRun, 40); });
function xrRun() { xrObs.disconnect(); try { xrAnnotate(main); } finally { xrObs.observe(main, { childList: true, subtree: true }); } }
xrRun();
