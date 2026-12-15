"use strict";
/* ---------- Landing page: "Fig. 1, factors acting on a project" ----------
   An orbital model: the project sits in the middle and six factors orbit it (Philosophy, Frameworks, Stakeholders, Methods and tools,
   Best practices, Related concepts). Inner orbits are faster, as in Kepler’s third law (period grows with radius to the power 1.5);
   this is a drawing device only and says nothing about the real strength of a factor. Each factor sends a pulse to the project.
   The ring around the project cycles through Initiate, Plan, Execute, Monitor, Close. Select a factor (planet or list) to read what it is
   and open its pages. The animation starts paused when the user prefers reduced motion, and stops when the page is left. */
const LAND_F = [
  { id: "philosophy", r: 96, d: "The beliefs and principles behind every decision." },
  { id: "frameworks", r: 138, d: "Structures that organize how work is planned and governed." },
  { id: "people", r: 180, d: "The people who decide, deliver and are affected." },
  { id: "tools", r: 222, d: "Techniques and artifacts that turn plans into action." },
  { id: "bestpractices", r: 264, d: "How leading organizations apply it in practice." },
  { id: "concepts", r: 306, d: "Strategy, value and architecture the project connects to." }
];
const LAND_PH = ["Initiate", "Plan", "Execute", "Monitor", "Close"];
const LAND_C = 360, LAND_CORE = 56, LAND_RING = 70, LAND_T = 2.6;
const landPages = gid => Object.keys(TOPICS).filter(k => topGroup(TOPICS[k].group) === gid).sort((a, b) => byNameAsc(TOPICS[a].title, TOPICS[b].title));
const landArc = (r, a0, a1) => { const p = a => [LAND_C + r * Math.cos(a), LAND_C + r * Math.sin(a)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };

function landHTML() {
  const G = id => GROUPS.find(g => g.id === id);
  const ticks = Array.from({ length: 72 }, (_, i) => { const a = i * 5 * Math.PI / 180, big = i % 6 === 0, r0 = 338, r1 = big ? 350 : 345;
    return `<path d="M${(LAND_C + r0 * Math.cos(a)).toFixed(1)} ${(LAND_C + r0 * Math.sin(a)).toFixed(1)}L${(LAND_C + r1 * Math.cos(a)).toFixed(1)} ${(LAND_C + r1 * Math.sin(a)).toFixed(1)}" class="ld-tick${big ? " big" : ""}"/>`; }).join("");
  const svg = `<svg class="ld-svg" viewBox="0 0 720 720" role="group" aria-label="${esc(tr("Six factors orbit a project. Select a factor to read about it."))}">
    <defs><pattern id="ldGrid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" class="ld-gl"/></pattern></defs>
    <rect width="720" height="720" fill="url(#ldGrid)" class="ld-gr"/>
    <path d="M0 360H720M360 0V720" class="ld-axis"/>
    <circle cx="360" cy="360" r="338" class="ld-edge"/>${ticks}
    ${LAND_F.map((f, i) => `<circle cx="360" cy="360" r="${f.r}" class="ld-orbit" data-lo="${f.id}" style="--gc:var(--c-${f.id})"/>`).join("")}
    ${LAND_F.map(f => `<line class="ld-link" data-ll="${f.id}" style="--gc:var(--c-${f.id})"/><circle class="ld-pulse" data-lp="${f.id}" r="3.5" style="--gc:var(--c-${f.id})"/><circle class="ld-pulse b" data-lq="${f.id}" r="3.5" style="--gc:var(--c-${f.id})"/>`).join("")}
    ${LAND_PH.map((p, i) => `<path class="ld-ph" data-lh="${i}" d="${landArc(LAND_RING, -Math.PI / 2 + i * 2 * Math.PI / 5 + 0.07, -Math.PI / 2 + (i + 1) * 2 * Math.PI / 5 - 0.07)}"/>`).join("")}
    <circle cx="360" cy="360" r="${LAND_CORE}" class="ld-core"/>
    <text x="360" y="355" class="ld-ct" text-anchor="middle">${esc(tr("PROJECT"))}</text><text x="360" y="375" class="ld-cp" text-anchor="middle" data-lphase></text>
    ${LAND_F.map((f, i) => `<g class="ld-pl" data-lf="${f.id}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc("F" + (i + 1) + ": " + G(f.id).name)}" style="--gc:var(--c-${f.id})"><circle r="17" class="ld-halo"/><circle r="14" class="ld-dot"/><text class="ld-fn" text-anchor="middle" dy="4">F${i + 1}</text><text class="ld-nm" dy="-24" text-anchor="middle">${esc(G(f.id).name)}</text></g>`).join("")}
    <text x="14" y="26" class="ld-ro" data-lt>t = 0.0 s</text><text x="706" y="26" class="ld-ro" text-anchor="end">N = 6</text>
    <text x="14" y="710" class="ld-ro">θ</text>
  </svg>`;
  const list = LAND_F.map((f, i) => `<button type="button" class="ld-f" data-lf="${f.id}" aria-pressed="false" style="--gc:var(--c-${f.id})"><span class="ld-fc">F${i + 1}</span><span class="ld-fnm">${esc(G(f.id).name)}</span><b>${landPages(f.id).length}</b></button>`).join("");
  return `<div class="wrap home land">
  <header class="land-head"><p class="land-k">${esc(tr("PM Toolbox"))}</p><h1>${esc(tr("Six factors that shape every project"))}</h1><p class="intro">${esc(tr("A research-backed reference to project management frameworks, tools and practice."))}</p></header>
  <div class="land-grid">
    <figure class="land-fig"><div class="land-svgw">${svg}</div>
      <figcaption><span><b>${esc(tr("Fig. 1"))}</b> ${esc(tr("Factors acting on a project. Select one."))}</span><button type="button" class="btn small outlined" data-land-play aria-pressed="true">${esc(tr("Pause"))}</button></figcaption></figure>
    <aside class="land-panel"><p class="land-k">${esc(tr("Factors"))}</p><div class="ld-list" role="group" aria-label="${esc(tr("Factors"))}">${list}</div><div class="ld-read" aria-live="polite"></div></aside>
  </div>
  <p class="foot">${tr("PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners. Summaries are paraphrased; check the official publications for full detail.")} <a href="#about">${tr("How it is built")}</a></p>
  </div>`;
}

function landInit(root) {
  const box = root.querySelector(".land"); if (!box || box.__i) return; box.__i = 1;
  const svg = box.querySelector(".ld-svg"), q = s => svg.querySelector(s), qa = s => [...svg.querySelectorAll(s)];
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const S = { t: 0, sel: "philosophy", play: !reduce && !!window.matchMedia && !!window.requestAnimationFrame, last: 0 };
  const A0 = LAND_F.map((f, i) => i * Math.PI / 3 + 0.35), W = LAND_F.map(f => 0.5 * Math.pow(f.r / 96, -1.5));
  const pos = (i, t) => { const a = A0[i] + W[i] * t; return [LAND_C + LAND_F[i].r * Math.cos(a), LAND_C + LAND_F[i].r * Math.sin(a)]; };
  const planets = Object.fromEntries(qa(".ld-pl").map(g => [g.dataset.lf, g]));
  const frame = () => {
    const t = S.t;
    LAND_F.forEach((f, i) => {
      const [x, y] = pos(i, t), sel = S.sel === f.id, dx = LAND_C - x, dy = LAND_C - y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      planets[f.id].setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const ln = q(`[data-ll="${f.id}"]`); ln.setAttribute("x1", (x + ux * 18).toFixed(1)); ln.setAttribute("y1", (y + uy * 18).toFixed(1)); ln.setAttribute("x2", (LAND_C - ux * LAND_CORE).toFixed(1)); ln.setAttribute("y2", (LAND_C - uy * LAND_CORE).toFixed(1));
      [["p", 0], ["q", 0.5]].forEach(([k, off]) => { const c = q(`[data-l${k}="${f.id}"]`), u = S.play || t > 0 ? (((t * 0.3 + i * 0.17 + off) % 1) + 1) % 1 : 0.5 + off / 2;
        const sx = x + ux * 18, sy = y + uy * 18, ex = LAND_C - ux * LAND_CORE, ey = LAND_C - uy * LAND_CORE;
        c.setAttribute("cx", (sx + (ex - sx) * u).toFixed(1)); c.setAttribute("cy", (sy + (ey - sy) * u).toFixed(1)); c.style.opacity = String(Math.sin(Math.PI * u) * (k === "q" && !sel ? 0 : 1)); });
    });
    const ph = Math.floor(t / LAND_T) % 5; qa("[data-lh]").forEach(p => p.classList.toggle("on", +p.dataset.lh <= ph)); qa("[data-lh]").forEach(p => p.classList.toggle("now", +p.dataset.lh === ph));
    q("[data-lphase]").textContent = tr(LAND_PH[ph]); q("[data-lt]").textContent = "t = " + t.toFixed(1) + " s";
  };
  const read = box.querySelector(".ld-read");
  const select = id => {
    S.sel = id; const f = LAND_F.find(x => x.id === id), i = LAND_F.indexOf(f), g = GROUPS.find(x => x.id === id), pages = landPages(id), shown = id === "bestpractices" ? pages.slice(0, 8) : pages;
    box.querySelectorAll("[data-lf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lf === id)));
    qa(".ld-orbit,.ld-link").forEach(e => e.classList.toggle("on", (e.dataset.lo || e.dataset.ll) === id));
    qa(".ld-pl").forEach(e => e.classList.toggle("on", e.dataset.lf === id));
    const all = id === "bestpractices" ? `<a class="chip tonal" href="#practices">${esc(tr("All {n}", { n: pages.length }))}</a>` : "";
    read.style.setProperty("--gc", `var(--c-${id})`);
    read.innerHTML = `<h2><span class="ld-fc">F${i + 1}</span> ${esc(g.name)}</h2><p>${esc(tr(f.d))}</p><p class="land-n">${esc(tr("{n} pages", { n: pages.length }))}</p><div class="ld-chips">${shown.map(p => `<a class="chip tonal" href="#${p}">${esc(TOPICS[p].title)}</a>`).join("")}${all}</div>`;
    if (!S.play) frame();
  };
  const tick = ts => {
    if (!document.body.contains(svg)) return;
    if (S.play) { if (S.last) S.t += Math.min(0.05, (ts - S.last) / 1000); S.last = ts; frame(); requestAnimationFrame(tick); } else S.last = 0;
  };
  const setPlay = on => {
    S.play = on; const b = box.querySelector("[data-land-play]"); b.setAttribute("aria-pressed", String(on)); b.textContent = tr(on ? "Pause" : "Play");
    if (on) { S.last = 0; requestAnimationFrame(tick); } else frame();
  };
  box.addEventListener("click", e => {
    const t = e.target.closest("[data-lf],[data-land-play]"); if (!t) return;
    if (t.dataset.lf) select(t.dataset.lf);
    else setPlay(!S.play);
  });
  svg.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.dataset && e.target.dataset.lf) { e.preventDefault(); select(e.target.dataset.lf); } });
  box.querySelector("[data-land-play]").textContent = tr(S.play ? "Pause" : "Play"); box.querySelector("[data-land-play]").setAttribute("aria-pressed", String(S.play));
  select(S.sel); frame(); if (S.play) requestAnimationFrame(tick);
  box.__land = S;
}
