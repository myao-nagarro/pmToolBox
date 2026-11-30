"use strict";
/* Chinese mode: keep an English snapshot (used for cross-reference matching in the mind map),
   then overlay the Chinese text onto the English data structures, in place. */
let TOPICS_EN = null, GLOSSARY_EN = null, GROUPS_EN = null;
(function () {
  if (LANG === "zh" && typeof ZH_TOPICS !== "undefined") {
    const clone = o => JSON.parse(JSON.stringify(o));
    TOPICS_EN = clone(TOPICS); GLOSSARY_EN = clone(GLOSSARY); GROUPS_EN = clone(GROUPS);

    /* Strings that are identifiers, URLs, colours or single letters are never replaced. */
    const KEEP_KEYS = new Set(["t", "group", "related", "logo", "hue", "mark", "fw"]);
    const translatable = s => s !== "" && !/^https?:\/\//.test(s) && !/^#[0-9A-Fa-f]{3,8}$/.test(s) && !/^[a-z0-9][a-z0-9-]*$/.test(s) && !/^[A-Z]$/.test(s);
    function merge(en, zh) {
      if (zh === undefined || zh === null) return en;
      if (typeof en === "string") return typeof zh === "string" && zh && translatable(en) ? zh : en;
      if (Array.isArray(en)) { if (Array.isArray(zh)) en.forEach((x, i) => { en[i] = merge(x, zh[i]); }); return en; }
      if (en && typeof en === "object") { Object.keys(en).forEach(k => { if (!KEEP_KEYS.has(k)) en[k] = merge(en[k], zh[k]); }); return en; }
      return en;
    }
    applyWfPatch(ZH_TOPICS, ZH_COMPARE, 1, WF_ORG);
    Object.values(ZH_TOPICS).forEach(t => { if (t.related) t.related = t.related.filter(r => TOPICS[r]); });
    merge(TOPICS, ZH_TOPICS);
    merge(COMPARE, ZH_COMPARE);
    GROUPS.forEach(g => { if (ZH_GROUPS[g.id]) g.name = ZH_GROUPS[g.id]; GN[g.id] = g.name; });
    Object.keys(ZH_GL).forEach(fw => {
      const terms = GLOSSARY[fw].terms;
      ZH_GL[fw].forEach((z, i) => { if (terms[i] && z) { terms[i][0] = z[0]; terms[i][1] = z[1]; terms[i][3] = z[2]; } });
    });
    /* Best-practice organizations: alphabetical by pinyin. */
    const bp = Object.keys(TOPICS).filter(k => TOPICS[k].group === "bestpractices")
      .sort((a, b) => TOPICS[a].title.localeCompare(TOPICS[b].title, "zh-Hans-CN"));
    const saved = bp.map(k => [k, TOPICS[k]]);
    bp.forEach(k => { delete TOPICS[k]; });
    saved.forEach(([k, t]) => { TOPICS[k] = t; });
  }

  /* Static text in index.html: data-i18n="key" sets the text; data-i18n-attrs="attr|key;attr|key" sets attributes. */
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = tr(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-attrs]").forEach(el => {
    el.dataset.i18nAttrs.split(";").forEach(p => { const [a, k] = p.split("|"); if (a && k) el.setAttribute(a, tr(k)); });
  });
  /* "Updated <date>" next to the title. */
  const bd = document.getElementById("brandDate");
  if (bd && typeof APP_UPDATED !== "undefined") {
    const dt = new Date(APP_UPDATED + "T00:00:00Z");
    if (!isNaN(dt)) {
      bd.textContent = tr("Updated {d}", { d: dt.toLocaleDateString(LANG === "zh" ? "zh-CN" : "en-GB", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }) });
      bd.title = tr("Last updated") + ": " + APP_UPDATED;
    }
  }
  /* Language button: shows the language you can switch to. */
  const btn = document.getElementById("langBtn");
  if (btn) {
    btn.textContent = LANG === "zh" ? "EN" : "中文";
    btn.setAttribute("aria-label", tr(LANG === "zh" ? "Switch to English" : "Switch to Chinese"));
    btn.setAttribute("title", tr(LANG === "zh" ? "Switch to English" : "Switch to Chinese"));
    btn.addEventListener("click", () => {
      try { localStorage.setItem("pm-lang", LANG === "zh" ? "en" : "zh"); } catch (_) {}
      location.reload();
    });
  }
})();
