"use strict";
/* ---------- Utilities ---------- */
const $ = (s,el=document)=>el.querySelector(s);
const main = $("#main");
const side = $("#side");
const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/** Run fn at most once per `ms` of quiet input. */
const debounce=(fn,ms)=>{let t;return (...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms);};};
/** Move keyboard focus to the page heading after a view change, without scrolling. */
function focusHeading(){const h=main.querySelector("h1");if(!h)return;h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}

/* ---------- Sidebar ---------- */
const GICON={
  frameworks:"M5 5.5A1.5 1.5 0 0 1 6.5 4h1A1.5 1.5 0 0 1 9 5.5V8H5zm5 0A1.5 1.5 0 0 1 11.5 4h1A1.5 1.5 0 0 1 14 5.5V8h-4zm5 0A1.5 1.5 0 0 1 16.5 4h1A1.5 1.5 0 0 1 19 5.5V8h-4zM3.5 9h17A1.5 1.5 0 0 1 22 10.5v8a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-8A1.5 1.5 0 0 1 3.5 9z",
  people:"M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  raid:"M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
  concepts:"M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z",
  "tools-pm":"M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z",
  "tools-sdlc":"M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",
  tools:"M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z",
  bestpractices:"M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
};
const icon=(g0,cls="")=>{const g=GICON[g0]?g0:topGroup(g0);return g==="philosophy"?`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.9 2h2.2v20h-2.200z"/><path fill-rule="evenodd" d="M12 6.300c-4 0-7.200 2.600-7.200 5.700s3.200 5.700 7.200 5.700 7.200-2.600 7.200-5.700S16 6.300 12 6.300zm0 2.100c2.800 0 5 1.700 5 3.600s-2.200 3.600-5 3.600-5-1.700-5-3.600 2.200-3.600 5-3.600z"/></svg>`:`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${GICON[g]||GICON.frameworks}"/></svg>`;};
/** Groups that have an overview page: clicking the group opens it. */
const GROUP_VIEW={bestpractices:"practices"};
/** Sidebar order: names from A to Z (ascending), in the current language. */
const byNameAsc=(a,b)=>a.localeCompare(b,undefined,{sensitivity:"base",numeric:true});
/** Topics of a group in sidebar order: A to Z by their English titles, so the Chinese site lists them in the same order. */
const enTitle=id=>{try{return (TOPICS_EN||TOPICS)[id].title;}catch(_){return TOPICS[id].title;}};
/** Topic ids in the English order, which both languages follow. */
const topicKeys=()=>{try{return Object.keys(TOPICS_EN||TOPICS);}catch(_){return Object.keys(TOPICS);}};
const groupTopics=gid=>Object.keys(TOPICS).filter(k=>TOPICS[k].group===gid).sort((a,b)=>byNameAsc(enTitle(a),enTitle(b)));
function sideGroup(g){
  const own=groupTopics(g.id).map(id=>[id,TOPICS[id]]).map(([id,t])=>`<li><a href="#${id}" data-nav="${id}">${esc(t.title)}</a></li>`).join("");
  const subs=GROUPS.filter(x=>x.parent===g.id).sort((a,b)=>byNameAsc(a.name,b.name)).map(s=>`<li class="sub">${sideGroup(s)}</li>`).join("");
  return `<section class="grp${g.parent?" sub":""}"${GROUP_VIEW[g.id]?` data-view="${GROUP_VIEW[g.id]}"`:""} style="--gc:var(--c-${g.id})"><h2><button class="grp-btn" aria-expanded="false" aria-controls="grp-${g.id}">${icon(g.id)}<span>${g.parent?"":`<b class="grp-n">${topGroups().indexOf(g)}.</b> `}${esc(g.name)}</span><svg class="ic chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg></button></h2><ul id="grp-${g.id}" hidden>${own}${subs}</ul></section>`;
}
function buildSide(){
  side.innerHTML = topGroups().map(sideGroup).join("") + `<a class="side-link" href="#compare" data-nav="compare">${tr("Compare frameworks")}<small>${tr("Side by side")}</small></a><a class="side-link" href="#practices" data-nav="practices">${tr("Best practices overview")}<small>${tr("How leading organizations run projects")}</small></a><a class="side-link" href="#map" data-nav="map" data-mm="root">${tr("Mindmap")}<small>${tr("Navigate every concept and its links")}</small></a><a class="side-link" href="#timeline" data-nav="timeline">${tr("Timeline")}<small>${tr("When each concept began")}</small></a><a class="side-link" href="#glossary" data-nav="glossary">${tr("Glossary")}<small>${tr("Key terms per framework, with sources")}</small></a><a class="side-link" href="#about" data-nav="about">${tr("About")}<small>${tr("Method, sources and limits")}</small></a>`;
}
buildSide();
/** Accordion: only one category is open at a time. */
function openGroup(sec){
  side.querySelectorAll(".grp").forEach(g=>{const o=!!sec&&(g===sec||g.contains(sec));g.querySelector(":scope > h2 > .grp-btn").setAttribute("aria-expanded",String(o));g.querySelector(":scope > ul").hidden=!o;});
}
side.addEventListener("click",e=>{const b=e.target.closest(".grp-btn");if(!b)return;const sec=b.closest(".grp");
  const view=sec.dataset.view;
  if(view&&location.hash!=="#"+view){openGroup(sec);location.hash=view;return;}openGroup(b.getAttribute("aria-expanded")==="true"?sec.parentElement.closest(".grp"):sec);});
function markActive(h){document.querySelectorAll("[data-nav]").forEach(a=>{if(a.dataset.nav===h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  const cur=side.querySelector('.grp a[aria-current="page"]');if(cur)openGroup(cur.closest(".grp"));}
/** Collapse the whole sidebar on wide screens to give the content more room. */
(function(){
  const btn=$("#sideBtn"),shell=$(".shell");if(!btn)return;
  const set=c=>{shell.classList.toggle("side-collapsed",c);btn.setAttribute("aria-expanded",String(!c));try{localStorage.setItem("pm-side",c?"0":"1");}catch(_){}};
  try{if(localStorage.getItem("pm-side")==="0"){shell.classList.add("side-collapsed");btn.setAttribute("aria-expanded","false");}}catch(_){}
  btn.addEventListener("click",()=>set(!shell.classList.contains("side-collapsed")));
})();
const menuBtn=$("#menuBtn");
function closeNav(){side.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");}
menuBtn.addEventListener("click",()=>{const o=side.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(o));});
side.addEventListener("click",e=>{if(e.target.closest("a"))closeNav();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNav();});

/* ---------- Evidence labels ----------
   A guide to the kind of source, assigned from the web address (not a quality score). */
const EV_RULES=[
  ["research",/(doi\.org|sciencedirect|sagepub|tandfonline|springer|emerald|ieee|acm\.org|arxiv|researchgate|semanticscholar|sloanreview|hbr\.org|hbs\.edu|gsb\.stanford|london\.edu|strathprints|ssrn|journals\.|mdpi|wiley|jstor|oup\.com|cambridge\.org|ntrs\.nasa|dblp|econbiz|econpapers|scholar|repository|eecg\.utoronto|usenix|aisnet|huji\.ac\.il)/i],
  ["gov",/(gov\.uk|\.gov(\/|$|\.)|nao\.org|nasa\.gov|europa\.eu|sec\.gov|llis\.nasa)/i],
  ["company",/(microsoft\.com|google|withgoogle|sre\.google|dora\.dev|aws\.amazon|amazon\.com|aboutamazon|adobe\.com|alibabacloud|aliyun|atlassian\.com|cisco\.com|ibm\.com|meta\.com|fb\.com|oracle\.com|samsung|sap\.com|tencent|toyota|spotify|backstage\.io|openai\.com|claude\.com|kpmg|thoughtworks|martinfowler|redhat\.com|gitlab|teamtopologies|nvidia|databricks|owasp|huyenchip|hamel\.dev|eugeneyan|larksuite|anthropic\.com|accenture\.com|newsroom\.accenture)/i],
  ["standard",/(pmi\.org|apm\.org|peoplecert|axelos|iso\.org|scrumguides|scrum\.org|kanban\.guide|scaledagile|opengroup|agilemanifesto|whatmatters)/i],
  ["press",/(infoq|scmp|techwire|eweek|businessinsider|tmtpost|36kr|huxiu|besthub|medium\.com|forrester|crisp\.se|techwell|tomshardware|cleantechnica|slideshare|wikipedia|dzone|builtin|isixsigma|fortune|techcrunch|hackernoon|walrus|mosaicprojects)/i]
];
const EV_LABEL={research:"Research",gov:"Government",company:"Company source",standard:"Standard or professional body",press:"Press, blog or wiki",web:"Web"};
function evidenceOf(url,force){
  if(force)return force;
  for(const [k,rx] of EV_RULES)if(rx.test(url))return k;
  return "web";
}
const evBadge=k=>`<span class="ev ev-${k}" title="${esc(tr("Source type: {t}",{t:tr(EV_LABEL[k])}))}">${esc(tr(EV_LABEL[k]))}</span>`;
const NEWTAB=`<span class="sr"> ${tr("(opens in a new tab)")}</span>`;
/** The "Updated" date as text, in the current language. */
function updatedText(){
  if(typeof APP_UPDATED==="undefined")return "";
  const dt=new Date(APP_UPDATED+"T00:00:00Z");
  return isNaN(dt)?"":dt.toLocaleDateString(LANG==="zh"?"zh-CN":"en-GB",{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"});
}

/* ---------- Section renderer ---------- */
const QUADS_EN = [
{k:"HL",name:"Keep satisfied",desc:"High power, low interest. Consult on key decisions; don’t overload with detail."},
{k:"HH",name:"Manage closely",desc:"High power, high interest. Engage fully and often; involve in decisions."},
{k:"LL",name:"Monitor",desc:"Low power, low interest. Minimal effort; watch for changes."},
{k:"LH",name:"Keep informed",desc:"Low power, high interest. Regular updates; useful allies and early warnings."}
];
const QUADS = QUADS_EN.map(q=>({k:q.k,name:tr(q.name),desc:tr(q.desc)}));
function piGrid(list){
  return `<div class="pi" role="group" aria-label="${tr("Power–interest matrix")}"><div class="ylab">${tr("Power: low to high")}</div>${
    QUADS.map(q=>{
      const people = list ? list.filter(s=>s.power+s.interest===q.k) : null;
      return `<div class="q${q.k==="HH"?" hot":""}"><h3>${q.name}</h3><p>${q.desc}</p>${people?`<div class="chips">${people.map(s=>`<span class="chip ${s.attitude==="Supporter"?"sup":s.attitude==="Resistor"?"res":""}">${esc(s.name)}</span>`).join("")||`<span class="chip" style="opacity:.6">${tr("None yet")}</span>`}</div>`:""}</div>`;
    }).join("")
  }<div class="xlab">${tr("Interest: low to high")}</div></div>`;
}
/** Cells carry their column name so tables can turn into stacked cards on narrow containers. */
const lab=h=>` data-label="${esc(h)}"`;
function rmCell(c){
  if(c.startsWith("–"))return `<span class="rm-none">${esc(c)}</span>`;
  if(c.startsWith("≈ "))return `<span class="rm-part"><b title="${tr("Partial match")}">≈</b>${esc(c.slice(2))}</span>`;
  return esc(c);
}
function sec(s){
  switch(s.t){
    case "p": return `<p class="prose">${esc(s.x)}</p>`;
    case "list": if(s.merged)return "";
      return `<section class="block"><h2>${esc(s.h)}</h2><dl class="terms">${s.i.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></section>`;
    case "steps": return `<section class="block"><h2>${esc(s.h)}</h2><ol class="steps">${s.i.map(([a,b])=>`<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join("")}</ol></section>`;
    case "table": if(s.merged)return "";
      return `<section class="block"><h2>${esc(s.h)}</h2><div class="tbl-wrap"><table><thead><tr>${s.head.map(h=>`<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<th scope="row">${esc(c)}</th>`:`<td${lab(s.head[i])}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`;
    case "dd": return `<section class="block"><h2>${esc(s.h)}</h2><div class="dd"><div class="dd-col do"><h3><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>${tr("Do")}</h3><ul>${s.dos.map(([a,b])=>`<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join("")}</ul></div><div class="dd-col dont"><h3><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>${tr("Don’t")}</h3><ul>${s.donts.map(([a,b])=>`<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join("")}</ul></div></div><p class="dd-note">${tr("Lessons drawn from the practices above; they are our reading of public material, not official guidance.")}</p></section>`;
    case "links": return `<section class="block"><h2>${esc(s.h)}</h2><ul class="src-list">${s.i.map(([a,b,u])=>`<li>${u?evBadge(evidenceOf(u,/^(Scholarly references|学术参考文献)$/.test(s.h)?"research":null))+` <a href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}${NEWTAB}<svg class="ic ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg></a>`:esc(a)}<span>${esc(b)}</span></li>`).join("")}</ul></section>`;
    case "venn": return `<section class="block"><h2>${esc(vennData().title)}</h2>${vennHTML()}</section>`;
    case "pi-lab": return piLabHTML(s);
    case "raci-lab": return raciLabHTML(s);
    case "rapid-lab": return rapidLabHTML(s);
    case "raid-lab": return raidLabHTML(s);
    case "ii-lab": return iiHTML(s);
    case "agile-lab": return cycHTML(s);
    case "ma-lab": return maHTML(s);
    case "lean-lab": return leanHTML(s);
    case "scrum-lab": return scHTML(s);
    case "kanban-lab": return kbHTML(s);
    case "vmodel-lab": return vmHTML(s);
    case "prince2-lab": return p2HTML(s);
    case "reg-lab": return regHTML(s);
    case "note": return `<aside class="note"><h2>${esc(s.h)}</h2><p>${esc(s.x)}</p></aside>`;
    case "pi": return `<section class="block"><h2>${tr("The grid")}</h2>${piGrid(null)}</section>`;
    case "gloss": return `<section class="block"><h2>${esc(tr(s.h))}</h2><p class="sec-sub">${tr("Key terms with their source. Definitions are paraphrased; follow the source for the official wording.")}</p>${glTable(s.fw,GLOSSARY[s.fw].terms)}<p class="gl-srch">${tr("Sources")}</p>${glSources(s.fw)}</section>`;
    case "rolemap": return orgHTML(s);
  }
  return "";
}
