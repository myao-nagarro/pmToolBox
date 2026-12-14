"use strict";
/* ---------- Hover explanations for jargon ----------
   Abbreviations such as RTE, WSJF or RACI, and a few jargon phrases such as "ART backlog", get a dotted underline and a pop-up
   that gives the full name and the glossary definition in the current language. Every explained term is a glossary term
   (js/data/glossary*.js, js/data/glossary-extra.js), so the Glossary page lists it too. A term is marked once per section. */
let TT_MAP = null, TT_RE = null;
const ttEn = () => { try { return GLOSSARY_EN || GLOSSARY; } catch (_) { return GLOSSARY; } };
const TT_SKIP_ABBR = new Set(["CI", "IT", "ID"]);
function ttBuild() {
  if (TT_MAP) return;
  TT_MAP = new Map();
  const en = ttEn(), add = (key, fw, i) => { if (key && !TT_MAP.has(key)) TT_MAP.set(key, [fw, i]); };
  GL_ORDER.forEach(fw => (en[fw] ? en[fw].terms : []).forEach((t, i) => {
    const m = t[0].match(/^(.*?)\s*\(([^()]+)\)\s*$/);
    if (m && /^(?=.*[A-Z])[A-Za-z0-9&\/\-]{2,8}$/.test(m[2]) && !TT_SKIP_ABBR.has(m[2])) add(m[2], fw, i);
    if (!m && /^[A-Z][A-Z0-9&\/]{1,7}$/.test(t[0])) add(t[0], fw, i);   /* a term that is itself an acronym, such as RACI */
    const phrase = m ? m[1] : t[0];
    if (GL_PHRASES.includes(phrase)) { add(phrase, fw, i); add(phrase[0].toLowerCase() + phrase.slice(1), fw, i); }
  }));
  Object.entries(GL_ALIAS).forEach(([k, name]) => {
    for (const fw of GL_ORDER) { const i = (en[fw] ? en[fw].terms : []).findIndex(t => t[0] === name); if (i >= 0) { add(k, fw, i); break; } }
  });
  const keys = [...TT_MAP.keys()].sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"));
  TT_RE = new RegExp("(?<![A-Za-z0-9&])(" + keys.join("|") + ")(s?)(?![A-Za-z0-9&])", "g");
}
function ttLookup(k) { ttBuild(); return TT_MAP.get(k) || (k.endsWith("s") ? TT_MAP.get(k.slice(0, -1)) : null); }
const TT_NOSCAN = "button, svg, script, style, textarea, input, select, abbr, h1, nav, thead th, .gl, .gl-h, .oc, .st, .st-emblem, .chip, .tab, .toc, .related, .pager, .path-tag, .tt-pop, [contenteditable]";
function ttAnnotate(root) {
  if (!root || !root.querySelectorAll) return;
  ttBuild();
  const seenBy = new Map(), seenOf = box => {
    if (!seenBy.has(box)) seenBy.set(box, new Set([...box.querySelectorAll("abbr.tt[data-tt]")].map(a => a.dataset.tt)));
    return seenBy.get(box);
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim().length < 2 || n.parentElement.closest(TT_NOSCAN) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const text = n.nodeValue; TT_RE.lastIndex = 0;
    if (!TT_RE.test(text)) return;
    const box = n.parentElement.closest("details.fold, section.block, .bp-card") || root, seen = seenOf(box);
    TT_RE.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, hit = false, m;
    while ((m = TT_RE.exec(text))) {
      const key = m[1] + m[2], ref = ttLookup(key) || ttLookup(m[1]); if (!ref) continue;
      const id = ref[0] + ":" + ref[1]; if (seen.has(id)) continue;
      seen.add(id); hit = true;
      frag.append(text.slice(last, m.index));
      const a = document.createElement("abbr"); a.className = "tt"; a.dataset.tt = id; a.textContent = m[0]; frag.append(a);
      last = m.index + m[0].length;
    }
    if (!hit) return;
    frag.append(text.slice(last)); n.replaceWith(frag);
  });
}
/* the floating explanation */
let ttPop = null, ttFor = null;
function ttShow(a) {
  const [fw, i] = a.dataset.tt.split(":"), t = GLOSSARY[fw].terms[+i], e = ttEn()[fw].terms[+i];
  if (!ttPop) { ttPop = document.createElement("div"); ttPop.className = "tt-pop"; ttPop.id = "tt-pop"; ttPop.setAttribute("role", "tooltip"); document.body.appendChild(ttPop); }
  const en = e[0] !== t[0] ? `<small>${esc(e[0])}</small>` : "";
  ttPop.innerHTML = `<b>${esc(t[0])}</b>${en}<span>${esc(t[1])}</span><em>${esc(tr("Glossary"))}: ${esc(TOPICS[fw].title.replace(/®/g, ""))}</em>`;
  ttPop.hidden = false; ttFor = a; a.setAttribute("aria-describedby", "tt-pop");
  const r = a.getBoundingClientRect(), w = Math.min(340, innerWidth - 16);
  ttPop.style.width = w + "px";
  let left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)), top = r.bottom + 8;
  if (top + ttPop.offsetHeight > innerHeight - 8 && r.top - ttPop.offsetHeight - 8 > 8) top = r.top - ttPop.offsetHeight - 8;
  ttPop.style.left = left + "px"; ttPop.style.top = top + "px";
}
function ttHide() { if (ttPop) ttPop.hidden = true; if (ttFor) ttFor.removeAttribute("aria-describedby"); ttFor = null; }
document.addEventListener("mouseover", e => { const a = e.target.closest && e.target.closest("abbr.tt"); if (a && a !== ttFor) ttShow(a); });
document.addEventListener("mouseout", e => { const a = e.target.closest && e.target.closest("abbr.tt"); if (a && !(e.relatedTarget && a.contains(e.relatedTarget))) ttHide(); });
document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("abbr.tt"); if (a) { if (a === ttFor && ttPop && !ttPop.hidden) ttHide(); else ttShow(a); } else ttHide(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") ttHide(); });
window.addEventListener("scroll", ttHide, { passive: true });
/* annotate whatever the page renders, now and after later redraws (labs, tabs) */
let ttTimer = 0;
const ttObs = new MutationObserver(() => { clearTimeout(ttTimer); ttTimer = setTimeout(ttRun, 30); });
function ttRun() { ttObs.disconnect(); try { ttAnnotate(main); } finally { ttObs.observe(main, { childList: true, subtree: true }); } }
ttRun();
