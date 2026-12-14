"use strict";
/* ---------- Views ---------- */
const nTopics=()=>Object.keys(TOPICS).length;
const nTerms=()=>Object.values(GLOSSARY).reduce((n,g)=>n+g.terms.length,0);
const GTAG={frameworks:tr("Principles, roles and artefacts"),people:tr("Who does what and who decides"),tools:tr("Logs, registers and matrices for running a project"),concepts:tr("Strategy, value and architecture"),bestpractices:tr("How leading organizations work")};
const topicIds=gid=>topicKeys().filter(k=>TOPICS[k].group===gid);
const homeTiles=ids=>`<div class="tiles">${ids.map(id=>`<a href="#${id}">${esc(TOPICS[id].title)}</a>`).join("")}</div>`;
function homeCard(g){
  const own=topicIds(g.id),subs=GROUPS.filter(x=>x.parent===g.id);
  const total=own.length+subs.reduce((n,s)=>n+topicIds(s.id).length,0);
  const view=GROUP_VIEW[g.id];
  const head=`${icon(g.id,"big")}<span>${esc(g.name)}<small>${esc(GTAG[g.id]||"")}</small></span><b>${total}</b>`;
  return `<section class="card${view?" card-link":""}"${view?` data-href="#${view}"`:""} style="--gc:var(--c-${g.id})"><h2>${view?`<a class="card-title" href="#${view}">${head}</a>`:head}</h2>${own.length?homeTiles(own):""}${subs.map(s=>`<div class="subcard" style="--gc:var(--c-${s.id})"><p class="sub-h">${icon(s.id)}${esc(s.name)}<small>${esc(GTAG[s.id]||"")}</small></p>${homeTiles(topicIds(s.id))}</div>`).join("")}</section>`;
}
function renderHome(){
  main.innerHTML = `<div class="wrap home">
  <section class="intro"><p>${tr("A research-backed reference to project management frameworks, tools and practice.")} <a href="#about">${tr("How it is built")}</a></p>
  <div class="roles" role="group" aria-label="${tr("Start here by role")}"><span>${tr("Start here")}</span>${PATHS.map(p=>`<a href="#paths:${p.id}">${esc(pick(p.name))}</a>`).join("")}</div></section>
  <div class="index">${topGroups().map(homeCard).join("")}</div>
  <p class="foot">${tr("PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners. Summaries are paraphrased; check the official publications for full detail.")}</p>
  </div>`;
}

function renderCompare(){
  main.innerHTML=`<div class="wrap"><header class="topic-head" style="--gc:var(--c-frameworks)"><span class="tab">${icon("frameworks")}${tr("Compare")}</span><h1>${tr("Frameworks side by side")}</h1><p class="tagline">${tr("A quick way to choose, or to combine them in a hybrid approach.")}</p></header>
  <div class="tbl-wrap"><table><thead><tr><th scope="col">${tr("Framework")}</th><th scope="col">${tr("Best for")}</th><th scope="col">${tr("Planning style")}</th><th scope="col">${tr("Key roles")}</th><th scope="col">${tr("Change handled through")}</th></tr></thead><tbody>${
    COMPARE.map(r=>`<tr><th scope="row"><a href="#${r[1]}">${esc(r[0])}</a></th><td data-label="${tr("Best for")}">${esc(r[2])}</td><td data-label="${tr("Planning style")}">${esc(r[3])}</td><td data-label="${tr("Key roles")}">${esc(r[4])}</td><td data-label="${tr("Change handled through")}">${esc(r[5])}</td></tr>`).join("")
  }</tbody></table></div></div>`;
}

/** Reading time, last update and number of sources, shown under the page title. */
function topicMeta(id,t){
  const txt=flat(t),words=LANG==="zh"?txt.replace(/\s/g,"").length/420:txt.split(/\s+/).length/200;
  let src=0,sch=0;
  t.sections.forEach(s=>{if(s.t==="links"){const n=s.i.filter(x=>x[2]).length;src+=n;if(/^(Scholarly references|学术参考文献)$/.test(s.h))sch+=n;}});
  const parts=[tr("{n} min read",{n:Math.max(1,Math.round(words))})];
  const u=updatedText();if(u)parts.push(tr("Updated {d}",{d:u}));
  if(src)parts.push(tr("{n} sources",{n:src})+(sch?" ("+tr("{n} scholarly",{n:sch})+")":""));
  return `<p class="meta">${parts.map(x=>`<span>${esc(x)}</span>`).join("")}</p>`;
}
function takeawaysHTML(id){
  const k=TAKEAWAYS[id];if(!k)return "";
  return `<aside class="takeaways" aria-labelledby="kt-h"><h2 id="kt-h">${tr("Key takeaways")}</h2><ul>${k.map(x=>`<li>${esc(pick(x))}</li>`).join("")}</ul></aside>`;
}
function renderTopic(id){
  const t=TOPICS[id];
  const rel=(t.related||[]).concat(t.group==="frameworks"?["role-map"]:[]).filter(r=>TOPICS[r]);
  const peers=groupTopics(t.group),pi=peers.indexOf(id);
  const prev=peers[pi-1],next=peers[pi+1];
  const hue=t.bp?`--gc:${t.bp.hue};`:`--gc:var(--c-${t.group});`;
  main.innerHTML = `<article class="topic wrap" style="${hue}">
    <header class="topic-head">${t.bp?`${orgMark(t,"lg")}`:""}<span class="tab">${icon(t.group)}${esc(groupPath(t.group))}</span><div class="title-row"><h1>${esc(t.title)}</h1>${originCiteLink(id,t)}</div><p class="tagline">${esc(t.tagline)}</p>${t.bp?`<p class="chips-row">${bpFw(t).map(x=>`<span class="chip tonal">${esc(tr(x))}</span>`).join("")}</p>`:""}${topicMeta(id,t)}<p class="topic-actions"><a class="btn small tonal" href="#map" data-mm="t:${id}">${tr("Show in mind map")}</a><button class="btn small outlined" type="button" data-act="copy-link" data-id="${id}">${tr("Copy link")}</button><button class="btn small outlined" type="button" data-act="cite" data-id="${id}">${tr("Cite this page")}</button>${t.bp?`<a class="btn small outlined" href="#practices">${tr("All best practices")}</a>`:""}</p></header>
    ${takeawaysHTML(id)}
    <nav class="toc" aria-label="${tr("On this page")}"></nav>
    ${t.sections.map(sec).join("")}
    ${rel.length?`<section class="block related-block"><h2>${tr("Related topics")}</h2><div class="related">${rel.map(r=>`<a href="#${r}">${esc(TOPICS[r].title)}</a>`).join("")}</div></section>`:""}
    <nav class="pager" aria-label="${tr("More in {g}",{g:esc(GN[t.group])})}">${prev?`<a href="#${prev}"><small>${tr("Previous")}</small>${esc(TOPICS[prev].title)}</a>`:"<span></span>"}${next?`<a class="next" href="#${next}"><small>${tr("Next")}</small>${esc(TOPICS[next].title)}</a>`:"<span></span>"}</nav>
  </article>`;
  collapsify();
  if(typeof labsInit==="function")labsInit(main);
  if(typeof ocInit==="function")ocInit(main);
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
/** Open or close a section with a smooth height animation (instant when the reader prefers reduced motion or the browser cannot animate). */
function foldAnim(d,open){
  if(!d)return;
  const busy=!!d.__a,cur=busy?d.getBoundingClientRect().height:null;
  if(!busy&&d.open===open)return;
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(busy){d.__a.cancel();d.__a=null;d.style.overflow="";d.style.boxSizing="";}
  if(reduce||!d.animate){d.open=open;return;}
  let from=cur!==null?cur:d.offsetHeight,to;
  if(open){d.open=true;to=d.offsetHeight;}
  else{d.open=false;to=d.offsetHeight;d.open=true;}
  if(from===to){d.open=open;return;}
  d.__goal=open;d.dataset.goal=open?"open":"close";
  d.style.overflow="hidden";d.style.boxSizing="border-box";
  const a=d.__a=d.animate([{height:from+"px"},{height:to+"px"}],{duration:260,easing:"cubic-bezier(.2,0,0,1)"});
  const end=()=>{d.style.overflow="";d.style.boxSizing="";delete d.dataset.goal;};
  a.onfinish=()=>{if(d.__a!==a)return;d.__a=null;end();d.open=open;};
  a.oncancel=()=>{if(d.__a===a){d.__a=null;end();}};
}
document.addEventListener("click",e=>{
  const sm=e.target.closest&&e.target.closest("details.fold > summary");
  if(!sm)return;
  e.preventDefault();
  const d=sm.parentElement;
  foldAnim(d,!(d.__a?d.__goal:d.open));
});
/** "On this page": one compact bar showing the section being read, with a menu to jump. Sections open by themselves as you reach them. */
function buildToc(){
  const toc=main.querySelector(".toc"),hs=[...main.querySelectorAll(".fold > summary")];
  if(!toc)return;
  if(hs.length<3){toc.remove();return;}
  const secs=hs.map(h=>h.parentElement),reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  toc.innerHTML=`<button class="toc-cur" type="button" aria-expanded="false" aria-controls="toc-menu" aria-haspopup="true"><span class="toc-lbl">${tr("On this page")}</span><span class="toc-now"></span><span class="toc-n"></span><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg></button><span class="toc-bar" aria-hidden="true"><i></i></span><ol class="toc-menu" id="toc-menu" hidden>${hs.map((h,i)=>`<li><a href="#sec-${i}" data-sec="sec-${i}">${esc(h.textContent)}</a></li>`).join("")}</ol>`;
  const btn=toc.querySelector(".toc-cur"),menu=toc.querySelector(".toc-menu");
  let cur=-1;
  const setCur=i=>{
    if(i===cur)return;cur=i;
    toc.querySelector(".toc-now").textContent=hs[i].textContent;
    toc.querySelector(".toc-n").textContent=(i+1)+" / "+hs.length;
    toc.querySelector(".toc-bar i").style.width=((i+1)/hs.length*100)+"%";
    menu.querySelectorAll("a").forEach((l,k)=>{if(k===i)l.setAttribute("aria-current","true");else l.removeAttribute("aria-current");});
  };
  const close=()=>{menu.hidden=true;btn.setAttribute("aria-expanded","false");};
  btn.addEventListener("click",()=>{const open=menu.hidden;menu.hidden=!open;btn.setAttribute("aria-expanded",String(open));if(open){const c=menu.querySelector('[aria-current="true"]');if(c&&c.scrollIntoView)c.scrollIntoView({block:"nearest"});}});
  menu.addEventListener("click",e=>{
    const a=e.target.closest("a[data-sec]");if(!a)return;
    e.preventDefault();close();
    const el=document.getElementById(a.dataset.sec);foldAnim(el,true);setCur(secs.indexOf(el));
    if(el.scrollIntoView)el.scrollIntoView({behavior:reduce?"auto":"smooth"});
  });
  toc.addEventListener("keydown",e=>{if(e.key==="Escape"&&!menu.hidden){close();btn.focus();}});
  document.addEventListener("click",e=>{if(!toc.isConnected)return;if(!menu.hidden&&!toc.contains(e.target))close();});
  setCur(0);
  if("IntersectionObserver" in window){
    /* the section that reaches the upper part of the screen becomes current and opens if it was closed (nothing is ever closed for you) */
    const io=new IntersectionObserver(es=>{
      const hit=es.filter(en=>en.isIntersecting).map(en=>secs.indexOf(en.target)).sort((a,b)=>a-b);
      if(!hit.length)return;
      const i=hit[hit.length-1];setCur(i);
      hit.forEach(k=>{if(!secs[k].open&&!secs[k].__a&&secs[k].dataset.keepShut!=="1")foldAnim(secs[k],true);});
    },{rootMargin:"-8% 0px -50% 0px"});
    secs.forEach(d=>io.observe(d));
    /* a section the reader closes on purpose stays closed while it is still on screen */
    secs.forEach(d=>d.addEventListener("toggle",()=>{if(!d.open)d.dataset.keepShut="1";else delete d.dataset.keepShut;}));
  }
}

/** Organization tile: the organization’s logo in its own colours on a white tile (a lettered mark if there is none). */
function orgMark(t,cls=""){
  const wm=BP_WORDMARK[Object.keys(TOPICS).find(k=>TOPICS[k]===t)];
  const label=`role="img" aria-label="${esc(tr("{t} logo",{t:t.title}))}"`;
  if(!wm)return `<span class="org-mark ${cls}" ${label}>${esc(t.bp.mark)}</span>`;
  const w=Math.min(96,26*wm.a),h=w/wm.a;
  return `<span class="org-mark wide ${cls}" ${label}><span class="wm" style="width:calc(var(--k,1)*${w.toFixed(1)}px);height:calc(var(--k,1)*${h.toFixed(1)}px)">${wm.s}</span></span>`;
}
/* Best practices overview: who adopts which PM framework, with a filterable card list */
let bpTheme="all";
const bpIds=()=>topicKeys().filter(k=>TOPICS[k].group==="bestpractices");
const bpFw=t=>Object.keys(t.bp.fw).filter(k=>t.bp.fw[k]);
function bpMatrix(ids){
  const dot=v=>v===2?`<span class="dot full" title="${tr("Documented as used")}"><span class="sr">${tr("Documented as used")}</span></span>`:v===1?`<span class="dot half" title="${tr("Supported, optional or partly documented")}"><span class="sr">${tr("Supported or partly documented")}</span></span>`:`<span class="dot none"><span class="sr">${tr("No public evidence")}</span></span>`;
  return `<div class="tbl-wrap"><table class="matrix"><thead><tr><th scope="col">${tr("Organization")}</th>${BP_FW.map(f=>`<th scope="col">${esc(tr(f))}</th>`).join("")}</tr></thead><tbody>${ids.map(i=>{const t=TOPICS[i];return `<tr style="--gc:${t.bp.hue}"><th scope="row"><a href="#${i}">${orgMark(t,"sm")}${esc(t.title)}</a></th>${BP_FW.map(f=>`<td data-label="${esc(tr(f))}">${dot(t.bp.fw[f]||0)}</td>`).join("")}</tr>`;}).join("")}</tbody></table></div>
  <p class="legend"><span><span class="dot full"></span> ${tr("documented as used")}</span><span><span class="dot half"></span> ${tr("supported, optional, tailored or partly documented")}</span><span><span class="dot none"></span> ${tr("no public evidence found")}</span></p>`;
}
function renderPractices(){
  const ids=bpIds();
  main.innerHTML=`<div class="wrap practices"><header class="topic-head" style="--gc:var(--c-bestpractices)"><span class="tab">${icon("bestpractices")}${tr("Best Practices")}</span><h1>${tr("How leading organizations manage projects")}</h1><p class="tagline">${tr("Which project management frameworks well-known organizations adopt, how they use them, and what you can copy. Every page lists its sources and says where evidence is thin.")}</p></header>
  <h2 class="sec">${tr("Framework adoption at a glance")}</h2>
  <p class="sec-sub">${tr("Based on public material only. Select a framework below to filter the organizations.")}</p>
  ${bpMatrix(ids)}
  <div class="themes" role="group" aria-label="${tr("Filter by framework")}">${BP_FW.map(f=>{const n=ids.filter(i=>TOPICS[i].bp.fw[f]).length;return `<button class="theme" data-theme="${esc(f)}" aria-pressed="false"><span>${esc(tr(f))}</span><b>${n}</b></button>`;}).join("")}</div>
  <div class="filter-bar"><button class="chip filter" data-theme="all" aria-pressed="true">${tr("All organizations ({n})",{n:ids.length})}</button><span id="bpCount" class="muted" aria-live="polite"></span></div>
  <div class="bp-grid" id="bpGrid"></div>
  <p class="foot">${tr("Summaries paraphrase public material and are not endorsed by the organizations. Figures that organizations report about themselves are self-reported. Always check the linked sources. Logos belong to their owners and are shown only to identify each organization (wordmarks and emblems marked public domain on Wikimedia Commons).")}</p></div>`;
  bpTheme="all";
  drawPractices();
}
function drawPractices(){
  const ids=bpIds().filter(i=>bpTheme==="all"||TOPICS[i].bp.fw[bpTheme]);
  $("#bpGrid").innerHTML=ids.map(i=>{const t=TOPICS[i];const f=bpFw(t);return `<a class="bp-card" href="#${i}" style="--gc:${t.bp.hue}">${orgMark(t)}<h2>${esc(t.title)}</h2><p class="bp-head">${esc(t.bp.headline)}</p><p>${esc(t.tagline)}</p><span class="chips-row">${f.length?f.map(x=>`<span class="chip tonal${x===bpTheme?" on":""}">${esc(tr(x))}</span>`).join(""):`<span class="chip tonal">${tr("Source needed")}</span>`}</span></a>`;}).join("");
  $("#bpCount").textContent=bpTheme==="all"?"":tr("Showing {n} using “{f}”",{n:ids.length,f:tr(bpTheme)});
  main.querySelectorAll("[data-theme]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.theme===bpTheme)));
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-theme]");if(!b||!$("#bpGrid"))return;bpTheme=bpTheme===b.dataset.theme?"all":b.dataset.theme;drawPractices();});

/* About */
function renderAbout(){
  main.innerHTML=`<div class="wrap about"><header class="topic-head" style="--gc:var(--c-frameworks)"><span class="tab">${tr("About")}</span><h1>${esc(pick(ABOUT.title))}</h1><p class="tagline">${esc(pick(ABOUT.lead))}</p></header>
  ${ABOUT.sections.map(s=>`<section class="block"><h2>${esc(pick(s.h))}</h2>${s.p.map(p=>`<p class="prose">${esc(pick(p))}</p>`).join("")}${pick(s.h)===pick(ABOUT.sections[2].h)?evidenceLegend():""}</section>`).join("")}
  <section class="block"><h2>${tr("Contact")}</h2><div class="contact"><p class="contact-name">${esc(CONTACT.name)}</p><ul><li><span>LinkedIn</span><a href="${CONTACT.linkedin}" target="_blank" rel="noopener">linkedin.com/in/monanyao${NEWTAB}</a></li><li><span>${tr("Email")}</span><a href="mailto:${CONTACT.email}">${esc(CONTACT.email)}</a></li></ul></div></section>
  <p class="topic-actions"><a class="btn small tonal" href="${ISSUES_URL}" target="_blank" rel="noopener">${tr("Report an issue")}${NEWTAB}</a><a class="btn small outlined" href="${REPO_URL}" target="_blank" rel="noopener">${tr("Source on GitHub")}${NEWTAB}</a><a class="btn small outlined" href="#paths">${tr("Learning paths")}</a></p></div>`;
}
function evidenceLegend(){
  const rows=[["research","Peer-reviewed papers, journals, case studies and academic repositories"],["gov","Government and public-body guidance and audits"],["standard","Standards, professional bodies and framework owners"],["company","The organization’s own pages, documentation and engineering blogs"],["press","News, blogs, community posts and wikis (secondary)"],["web","Anything else"]];
  return `<div class="tbl-wrap"><table><thead><tr><th scope="col">${tr("Label")}</th><th scope="col">${tr("Typically")}</th></tr></thead><tbody>${rows.map(([k,d])=>`<tr><th scope="row">${evBadge(k)}</th><td data-label="${tr("Typically")}">${esc(tr(d))}</td></tr>`).join("")}</tbody></table></div>`;
}
/* Learning paths */
function stepInfo(id){
  if(TOPICS[id])return {title:TOPICS[id].title,href:"#"+id,tag:groupPath(TOPICS[id].group)};
  return {title:tr(id==="compare"?"Compare frameworks":"Best practices"),href:"#"+id,tag:tr("Overview")};
}
function renderPaths(sel){
  const known=sel&&PATHS.some(p=>p.id===sel)&&typeof SKILL_TREES!=="undefined";
  main.innerHTML=`<div class="wrap"><header class="topic-head" style="--gc:var(--c-people)"><span class="tab">${tr("Learn")}</span><h1>${tr("Learning paths")}</h1><p class="tagline">${tr("Choose a class (your project role), then follow its build tree of topics from the first to the last.")}</p></header>
  <div class="st-host">${known?skillTreeHTML(sel):skillClassesHTML()}</div></div>`;
  if(known)skillPanel(main.querySelector(".st"),"");
}

/* Search */
function flat(t){
  const parts=[t.title,t.tagline];
  t.sections.forEach(s=>{if(s.x)parts.push(s.x);if(s.h)parts.push(s.h);if(s.i)s.i.forEach(p=>parts.push(p.join(": ")));if(s.t==="dd")s.dos.concat(s.donts).forEach(p=>parts.push(p.join(": ")));if(s.rows)s.rows.forEach(r=>parts.push(r.join(" ")));if(s.t==="pi")QUADS.forEach(q=>parts.push(q.name+": "+q.desc));if(s.t==="gloss")GLOSSARY[s.fw].terms.forEach(g=>parts.push(g[0]+": "+g[1]+" "+tr("Example:")+" "+(g[3]||"")));});
  return parts.join(" \n ");
}
let INDEX=null;
const searchIndex=()=>INDEX||(INDEX=Object.entries(TOPICS).map(([id,t])=>({id,t,text:flat(t)})));
function renderSearch(q){
  const ql=q.toLowerCase();
  const hits=searchIndex().map(o=>{const tl=o.text.toLowerCase();const i=tl.indexOf(ql);if(i<0)return null;let n=0,p=tl.indexOf(ql);while(p>=0){n++;p=tl.indexOf(ql,p+ql.length);}const titleHit=o.t.title.toLowerCase().includes(ql);return {o,i,score:n+(titleHit?50:0)};}).filter(Boolean).sort((a,b)=>b.score-a.score);
  const snip=(text,i)=>{const s=Math.max(0,i-70),e=Math.min(text.length,i+q.length+90);const before=esc(text.slice(s,i)),hit=esc(text.slice(i,i+q.length)),after=esc(text.slice(i+q.length,e));return (s>0?"…":"")+before+"<mark>"+hit+"</mark>"+after+(e<text.length?"…":"");};
  main.innerHTML=`<div class="wrap"><h1 class="page-title">${tr("Results for “{q}”",{q:esc(q)})}</h1><p class="sec-sub">${tr(hits.length===1?"{n} topic found.":"{n} topics found.",{n:hits.length})}</p>${
    hits.length?`<ul class="results">${hits.map(h=>`<li><a href="#${h.o.id}">${esc(h.o.t.title)}</a> <span class="chip">${esc(groupPath(h.o.t.group))}</span><p>${snip(h.o.text,h.i)}</p></li>`).join("")}</ul>`
    :`<div class="empty">${tr("No topic mentions “{q}”. Try a shorter word, such as “risk”, “sprint” or “board”.",{q:esc(q)})}</div>`}</div>`;
}
const qIn=$("#q");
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
  const sync=()=>{btn.setAttribute("aria-pressed",String(dark()));btn.setAttribute("aria-label",tr(dark()?"Switch to light theme":"Switch to dark theme"));};
  btn.addEventListener("click",()=>{const n=dark()?"light":"dark";root.dataset.theme=n;try{localStorage.setItem("pm-theme",n);}catch(_){}sync();});
  sync();
  document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();qIn.focus();}});
})();

/* Origin line: the year the concept was created or first published (Philosophy, Frameworks, Methods and Tools) */
function originCiteLink(id,t){
  if(!ORIGIN_GROUPS.includes(t.group))return "";
  return `<a class="cite" href="#timeline:${id}" title="${esc(tr("Origin")+": "+originWhy(id)+" – "+tr("See the timeline"))}">${esc(originCite(id))}</a>`;
}
