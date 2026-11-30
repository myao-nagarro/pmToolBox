"use strict";
/* ---------- Language support (English / 简体中文) ----------
   LANG is chosen in index.html (saved choice, else the browser language).
   Interface text goes through tr(); topic and glossary content is translated by overlaying
   the Chinese data files (js/i18n/*.js) onto the English data in i18n-apply.js. */
const LANG = window.LANG === "zh" ? "zh" : "en";
const ZH_UI = {};
/** Translate an interface string. Placeholders like {n} are filled from `vars`. */
function tr(key, vars) {
  let s = LANG === "zh" && ZH_UI[key] != null ? ZH_UI[key] : key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return s;
}
