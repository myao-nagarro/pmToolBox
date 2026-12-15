"use strict";
/* ---------- Timeline: when each concept was created or first published ---------- */
let tlOff = new Set();
function renderTimeline(focusId) {
  if (focusId && TOPICS[focusId]) tlOff.delete(topGroup(TOPICS[focusId].group));
  const ids = Object.keys(TOPICS).filter(id => ORIGIN_GROUPS.includes(topGroup(TOPICS[id].group)));
  const dated = ids.filter(id => ORIGIN[id]).sort((a, b) => ORIGIN[a].y - ORIGIN[b].y || byNameAsc(TOPICS[a].title, TOPICS[b].title));
  const undated = ids.filter(id => !ORIGIN[id]).sort((a, b) => byNameAsc(TOPICS[a].title, TOPICS[b].title));
  const groups = ORIGIN_GROUPS.map(g => GROUPS.find(x => x.id === g));
  const item = (id, i) => { const t = TOPICS[id];
    return `<li id="tl-${id}" data-id="${id}" class="tl-item ${i % 2 ? "r" : "l"}" data-g="${topGroup(t.group)}" style="--gc:var(--c-${topGroup(t.group)})"><a class="tl-card" href="#${id}"><b class="tl-year">${esc(originLabel(id))}</b><span class="tl-name">${icon(t.group)}${esc(t.title)}</span><small>${esc(originWhy(id))}</small><span class="tl-cat">${esc(GN[t.group])}</span></a><span class="tl-mark" aria-hidden="true"></span></li>`; };
  const noneBlock = undated.length ? `  <h2 class="sec">${tr("No established origin year")}</h2>
  <p class="sec-sub">${tr("These pages describe common practice or documents whose first use the toolbox could not trace to a year.")}</p>
  <ul class="tl-none">${undated.map(id => { const t = TOPICS[id]; return `<li id="tl-${id}" data-id="${id}" data-g="${topGroup(t.group)}" style="--gc:var(--c-${topGroup(t.group)})"><a href="#${id}"><span class="tl-sw" aria-hidden="true"></span>${esc(t.title)}</a><small>${esc(originWhy(id))}</small></li>`; }).join("")}</ul>` : "";
  main.innerHTML = `<div class="wrap timeline"><header class="topic-head" style="--gc:var(--c-frameworks)"><span class="tab">${tr("Timeline")}</span><h1>${tr("When each concept began")}</h1><p class="tagline">${tr("Philosophies, frameworks, methods and tools in the order they were created or first published. Select a mark to open the page.")}</p></header>
  <div class="tl-legend" role="group" aria-label="${tr("Filter by category")}">${groups.map(g => `<button class="theme tl-f" type="button" data-g="${g.id}" aria-pressed="true" style="--gc:var(--c-${g.id})"><span class="tl-sw" aria-hidden="true"></span>${esc(g.name)}</button>`).join("")}</div>
  <ol class="tl" id="tl">${dated.map(item).join("")}</ol>
${noneBlock}
  <p class="foot">${tr("Years mark when a concept was created or first published, which is not always when it became widely used. Where sources disagree the label says so. Origins are summarized by the toolbox; check the sources on each page.")}</p></div>`;
  const apply = () => { main.querySelectorAll("#tl .tl-item, .tl-none li").forEach(li => li.hidden = tlOff.has(li.dataset.g));
    let n = 0; main.querySelectorAll("#tl .tl-item:not([hidden])").forEach(li => { li.classList.toggle("l", n % 2 === 0); li.classList.toggle("r", n % 2 === 1); n++; }); };
  main.querySelectorAll(".tl-f").forEach(b => { b.setAttribute("aria-pressed", String(!tlOff.has(b.dataset.g)));
    b.addEventListener("click", () => { tlOff.has(b.dataset.g) ? tlOff.delete(b.dataset.g) : tlOff.add(b.dataset.g); b.setAttribute("aria-pressed", String(!tlOff.has(b.dataset.g))); apply(); }); });
  apply();
  const hit = focusId && main.querySelector("#tl-" + focusId);
  if (hit) setTimeout(() => {
    hit.classList.add("tl-hit");
    if (hit.scrollIntoView) hit.scrollIntoView({ block: "center" });
    const a = hit.querySelector("a"); if (a && a.focus) a.focus({ preventScroll: true });
  }, 60);
}
