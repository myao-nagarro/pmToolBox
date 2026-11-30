"use strict";
/* ---------- Views ---------- */
const nTopics=()=>Object.keys(TOPICS).length;
const nTerms=()=>Object.values(GLOSSARY).reduce((n,g)=>n+g.terms.length,0);
const GTAG={frameworks:"Principles, roles and artefacts",people:"Who does what and who decides",raid:"Risks, assumptions, issues, dependencies",concepts:"Strategy, value and architecture",bestpractices:"How leading organizations work"};
const QUICK=[["#map","Mind map","M12 2a3 3 0 0 0-3 3c0 .5.13.97.35 1.38L7.4 8.5A3 3 0 0 0 5 8a3 3 0 1 0 2.4 4.8l2.35 1.6A3 3 0 1 0 15 14.5l2.35-1.6A3 3 0 1 0 17 8.5l-2-1.1A3 3 0 0 0 12 2z"],["#practices","Best practices",GICON.bestpractices],["#compare","Compare frameworks","M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5v2h2V1h-2v2zm0 15H5l5-6v6zm9-15h-5v2h5v13l-5-6v9h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"],["#role-map","Roles map",GICON.people],["#raid-map","RAID map",GICON.raid],["#glossary","Glossary","M4 6H2v14a2 2 0 0 0 2 2h14v-2H4V6zm16-4H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"]];
function renderHome(){
  main.innerHTML = `<div class="wrap home">
  <section class="hero">
    <div class="hero-text">
      <h1>Find a framework, role, control or practice.</h1>
      <button class="hero-search" type="button" data-act="focus-search"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg><span>Search ${nTopics()} topics and ${nTerms()} glossary terms</span><kbd>/</kbd></button>
      <nav class="quick" aria-label="Quick links">${QUICK.map(([h,l,p])=>`<a href="${h}"${h==="#map"?' data-mm="root"':""}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>${l}</a>`).join("")}</nav>
    </div>
  </section>
  <div class="index">${GROUPS.map(g=>{const ids=Object.keys(TOPICS).filter(k=>TOPICS[k].group===g.id);return `<section class="card" style="--gc:var(--c-${g.id})"><h2>${icon(g.id,"big")}<span>${esc(g.name)}<small>${esc(GTAG[g.id]||"")}</small></span><b>${ids.length}</b></h2><div class="tiles">${ids.map(id=>`<a href="#${id}">${esc(TOPICS[id].title)}</a>`).join("")}</div></section>`;}).join("")}</div>
  <p class="foot">PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners. Summaries are paraphrased; check the official publications for full detail.</p>
  </div>`;
}
document.addEventListener("click",e=>{if(e.target.closest('[data-act="focus-search"]')){e.preventDefault();qIn.focus();}});

function renderCompare(){
  main.innerHTML=`<div class="wrap"><header class="topic-head" style="--gc:var(--c-frameworks)"><span class="tab">${icon("frameworks")}Compare</span><h1>Frameworks side by side</h1><p class="tagline">A quick way to choose, or to combine them in a hybrid approach.</p></header>
  <div class="tbl-wrap"><table><thead><tr><th scope="col">Framework</th><th scope="col">Best for</th><th scope="col">Planning style</th><th scope="col">Key roles</th><th scope="col">Change handled through</th></tr></thead><tbody>${
    COMPARE.map(r=>`<tr><th scope="row"><a href="#${r[1]}">${esc(r[0])}</a></th><td data-label="Best for">${esc(r[2])}</td><td data-label="Planning style">${esc(r[3])}</td><td data-label="Key roles">${esc(r[4])}</td><td data-label="Change handled through">${esc(r[5])}</td></tr>`).join("")
  }</tbody></table></div></div>`;
}

function renderTopic(id){
  const t=TOPICS[id];
  const rel=(t.related||[]).concat(t.group==="frameworks"?["role-map","raid-map"]:[]).filter(r=>TOPICS[r]);
  const peers=Object.keys(TOPICS).filter(k=>TOPICS[k].group===t.group),pi=peers.indexOf(id);
  const prev=peers[pi-1],next=peers[pi+1];
  const hue=t.bp?`--gc:${t.bp.hue};`:`--gc:var(--c-${t.group});`;
  main.innerHTML = `<article class="topic wrap" style="${hue}">
    <header class="topic-head">${t.bp?`${orgMark(t,"lg")}`:""}<span class="tab">${icon(t.group)}${esc(GN[t.group])}</span><h1>${esc(t.title)}</h1><p class="tagline">${esc(t.tagline)}</p>${t.bp?`<p class="chips-row">${bpFw(t).map(x=>`<span class="chip tonal">${esc(x)}</span>`).join("")}</p>`:""}<p class="topic-actions"><a class="btn small tonal" href="#map" data-mm="t:${id}">Show in mind map</a>${t.bp?`<a class="btn small outlined" href="#practices">All best practices</a>`:""}</p></header>
    <nav class="toc" aria-label="On this page"></nav>
    ${t.sections.map(sec).join("")}
    ${rel.length?`<section class="block related-block"><h2>Related topics</h2><div class="related">${rel.map(r=>`<a href="#${r}">${esc(TOPICS[r].title)}</a>`).join("")}</div></section>`:""}
    <nav class="pager" aria-label="More in ${esc(GN[t.group])}">${prev?`<a href="#${prev}"><small>Previous</small>${esc(TOPICS[prev].title)}</a>`:"<span></span>"}${next?`<a class="next" href="#${next}"><small>Next</small>${esc(TOPICS[next].title)}</a>`:"<span></span>"}</nav>
  </article>`;
  collapsify();
  buildToc();
}
/** Turn each content block into a collapsible section: the first two open, the rest closed, with expand/collapse all. */
function collapsify(){
  const blocks=[...main.querySelectorAll(".topic > .block:not(.related-block)")];
  blocks.forEach((sec,i)=>{
    const h=sec.querySelector(":scope > h2");if(!h)return;
    const d=document.createElement("details");d.className="block fold";d.id="sec-"+i;if(i<2)d.open=true;
    const sm=document.createElement("summary");sm.innerHTML=h.innerHTML;h.remove();
    d.append(sm,...sec.childNodes);sec.replaceWith(d);
  });
}
/** "On this page" chips: jump to a section and highlight the one being read. */
function buildToc(){
  const toc=main.querySelector(".toc"),hs=[...main.querySelectorAll(".fold > summary")];
  if(!toc)return;
  if(hs.length<3){toc.remove();return;}
    toc.innerHTML=hs.map((h,i)=>`<a href="#sec-${i}" data-sec="sec-${i}">${esc(h.textContent)}</a>`).join("")+`<button class="toc-all" type="button" data-act="fold-all">Expand all</button>`;
  toc.addEventListener("click",e=>{const a=e.target.closest("a[data-sec]");if(!a)return;e.preventDefault();const el=document.getElementById(a.dataset.sec);el.open=true;el.scrollIntoView({behavior:(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)?"auto":"smooth"});});
  toc.addEventListener("click",e=>{const b=e.target.closest('[data-act="fold-all"]');if(!b)return;const open=b.textContent==="Expand all";main.querySelectorAll(".fold").forEach(d=>{d.open=open;});b.textContent=open?"Collapse all":"Expand all";});
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){toc.querySelectorAll("a").forEach(l=>l.removeAttribute("aria-current"));const l=toc.querySelector(`[data-sec="${en.target.id}"]`);if(l)l.setAttribute("aria-current","true");}}),{rootMargin:"-20% 0px -70% 0px"});
    hs.forEach(h=>io.observe(h.parentElement));
  }
}

/** Organization tile: brand glyph when we have one, otherwise a lettered mark. */
function orgMark(t,cls=""){
  const g=t.bp.logo&&BP_LOGO[t.bp.logo];
  return `<span class="org-mark ${cls}${g?" has-logo":""}" role="img" aria-label="${esc(t.title)} logo">${g?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${g}"/></svg>`:esc(t.bp.mark)}</span>`;
}
/* Best practices overview: who adopts which PM framework, with a filterable card list */
let bpTheme="all";
const bpIds=()=>Object.keys(TOPICS).filter(k=>TOPICS[k].group==="bestpractices");
const bpFw=t=>Object.keys(t.bp.fw).filter(k=>t.bp.fw[k]);
function bpMatrix(ids){
  const dot=v=>v===2?`<span class="dot full" title="Documented as used"><span class="sr">Documented as used</span></span>`:v===1?`<span class="dot half" title="Supported, optional or partly documented"><span class="sr">Supported or partly documented</span></span>`:`<span class="dot none"><span class="sr">No public evidence</span></span>`;
  return `<div class="tbl-wrap"><table class="matrix"><thead><tr><th scope="col">Organization</th>${BP_FW.map(f=>`<th scope="col">${esc(f)}</th>`).join("")}</tr></thead><tbody>${ids.map(i=>{const t=TOPICS[i];return `<tr style="--gc:${t.bp.hue}"><th scope="row"><a href="#${i}">${orgMark(t,"sm")}${esc(t.title)}</a></th>${BP_FW.map(f=>`<td data-label="${esc(f)}">${dot(t.bp.fw[f]||0)}</td>`).join("")}</tr>`;}).join("")}</tbody></table></div>
  <p class="legend"><span><span class="dot full"></span> documented as used</span><span><span class="dot half"></span> supported, optional, tailored or partly documented</span><span><span class="dot none"></span> no public evidence found</span></p>`;
}
function renderPractices(){
  const ids=bpIds();
  main.innerHTML=`<div class="wrap practices"><header class="topic-head" style="--gc:var(--c-bestpractices)"><span class="tab">${icon("bestpractices")}Best Practices</span><h1>How leading organizations manage projects</h1><p class="tagline">Which project management frameworks well-known organizations adopt, how they use them, and what you can copy. Every page lists its sources and says where evidence is thin.</p></header>
  <h2 class="sec">Framework adoption at a glance</h2>
  <p class="sec-sub">Based on public material only. Select a framework below to filter the organizations.</p>
  ${bpMatrix(ids)}
  <div class="themes" role="group" aria-label="Filter by framework">${BP_FW.map(f=>{const n=ids.filter(i=>TOPICS[i].bp.fw[f]).length;return `<button class="theme" data-theme="${esc(f)}" aria-pressed="false"><span>${esc(f)}</span><b>${n}</b></button>`;}).join("")}</div>
  <div class="filter-bar"><button class="chip filter" data-theme="all" aria-pressed="true">All organizations (${ids.length})</button><span id="bpCount" class="muted" aria-live="polite"></span></div>
  <div class="bp-grid" id="bpGrid"></div>
  <p class="foot">Summaries paraphrase public material and are not endorsed by the organizations. Figures that organizations report about themselves are self-reported. Always check the linked sources. Logos belong to their owners and are shown only to identify each organization (glyphs from Simple Icons; Capgemini and Deloitte have none in that set, so they show a letter).</p></div>`;
  bpTheme="all";
  drawPractices();
}
function drawPractices(){
  const ids=bpIds().filter(i=>bpTheme==="all"||TOPICS[i].bp.fw[bpTheme]);
  $("#bpGrid").innerHTML=ids.map(i=>{const t=TOPICS[i];const f=bpFw(t);return `<a class="bp-card" href="#${i}" style="--gc:${t.bp.hue}">${orgMark(t)}<h2>${esc(t.title)}</h2><p class="bp-head">${esc(t.bp.headline)}</p><p>${esc(t.tagline)}</p><span class="chips-row">${f.length?f.map(x=>`<span class="chip tonal${x===bpTheme?" on":""}">${esc(x)}</span>`).join(""):`<span class="chip tonal">Source needed</span>`}</span></a>`;}).join("");
  $("#bpCount").textContent=bpTheme==="all"?"":`Showing ${ids.length} using “${bpTheme}”`;
  main.querySelectorAll("[data-theme]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.theme===bpTheme)));
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-theme]");if(!b||!$("#bpGrid"))return;bpTheme=bpTheme===b.dataset.theme?"all":b.dataset.theme;drawPractices();});

/* Search */
function flat(t){
  const parts=[t.title,t.tagline];
  t.sections.forEach(s=>{if(s.x)parts.push(s.x);if(s.h)parts.push(s.h);if(s.i)s.i.forEach(p=>parts.push(p.join(": ")));if(s.t==="dd")s.dos.concat(s.donts).forEach(p=>parts.push(p.join(": ")));if(s.rows)s.rows.forEach(r=>parts.push(r.join(" ")));if(s.t==="pi")QUADS.forEach(q=>parts.push(q.name+": "+q.desc));if(s.t==="gloss")GLOSSARY[s.fw].terms.forEach(g=>parts.push(g[0]+": "+g[1]+" Example: "+(g[3]||"")));});
  return parts.join(" \n ");
}
let INDEX=null;
const searchIndex=()=>INDEX||(INDEX=Object.entries(TOPICS).map(([id,t])=>({id,t,text:flat(t)})));
function renderSearch(q){
  const ql=q.toLowerCase();
  const hits=searchIndex().map(o=>{const tl=o.text.toLowerCase();const i=tl.indexOf(ql);if(i<0)return null;let n=0,p=tl.indexOf(ql);while(p>=0){n++;p=tl.indexOf(ql,p+ql.length);}const titleHit=o.t.title.toLowerCase().includes(ql);return {o,i,score:n+(titleHit?50:0)};}).filter(Boolean).sort((a,b)=>b.score-a.score);
  const snip=(text,i)=>{const s=Math.max(0,i-70),e=Math.min(text.length,i+q.length+90);const before=esc(text.slice(s,i)),hit=esc(text.slice(i,i+q.length)),after=esc(text.slice(i+q.length,e));return (s>0?"…":"")+before+"<mark>"+hit+"</mark>"+after+(e<text.length?"…":"");};
  main.innerHTML=`<div class="wrap"><h1 class="page-title">Results for “${esc(q)}”</h1><p class="sec-sub">${hits.length} topic${hits.length===1?"":"s"} found.</p>${
    hits.length?`<ul class="results">${hits.map(h=>`<li><a href="#${h.o.id}">${esc(h.o.t.title)}</a> <span class="chip">${esc(GN[h.o.t.group])}</span><p>${snip(h.o.text,h.i)}</p></li>`).join("")}</ul>`
    :`<div class="empty">No topic mentions “${esc(q)}”. Try a shorter word, such as “risk”, “sprint” or “board”.</div>`}</div>`;
}
const qIn=$("#q");
qIn.addEventListener("input",debounce(()=>{const v=qIn.value.trim();if(v.length>=2){renderSearch(v);markActive("");}else if(!v)route();},120));
qIn.addEventListener("keydown",e=>{if(e.key==="Escape"){qIn.value="";route();}});

/* Role map: show or hide framework columns (keeps at least one visible) */
document.addEventListener("click",e=>{
  const c=e.target.closest('[data-act="rm-col"]');if(!c)return;
  const on=c.getAttribute("aria-pressed")==="true";
  const shown=main.querySelectorAll('[data-act="rm-col"][aria-pressed="true"]').length;
  if(on&&shown<=1)return;
  c.setAttribute("aria-pressed",String(!on));
  main.querySelectorAll(`table [data-col="${c.dataset.col}"]`).forEach(el=>{el.hidden=on;});
});

/* Light/dark toggle and keyboard shortcut for search */
(function(){
  const btn=$("#themeBtn");if(!btn)return;
  const root=document.documentElement;
  const dark=()=>root.dataset.theme?root.dataset.theme==="dark":(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);
  try{const t=localStorage.getItem("pm-theme");if(t)root.dataset.theme=t;}catch(_){}
  const sync=()=>{btn.setAttribute("aria-pressed",String(dark()));btn.setAttribute("aria-label",dark()?"Switch to light theme":"Switch to dark theme");};
  btn.addEventListener("click",()=>{const n=dark()?"light":"dark";root.dataset.theme=n;try{localStorage.setItem("pm-theme",n);}catch(_){}sync();});
  sync();
  document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();qIn.focus();}});
})();
