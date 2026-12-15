"use strict";
/* ---------- Mind map ---------- */
const GDESC={tools:"Logs, registers and matrices that help run a project.","tools-pm":"Logs, registers and matrices that help run a project.","tools-sdlc":"Practices for building and running software.",frameworks:"End-to-end ways of running projects, programmes and services.",people:"Who does what, who decides, and who needs to be engaged.",concepts:"Ideas that connect projects to strategy, value and architecture.",bestpractices:"How leading companies and organizations run projects, with sources."};
const KW={
  "stakeholder-salience":["salience","legitimacy","urgency","stakeholder"],
  "influence-impact":["influence–impact","influence-impact","influence/impact"],
  "stakeholder-register":["stakeholder register","engagement assessment"],
  "raid-log":["raid log","risk register","issue log","assumption log","dependency log"],
  waterfall:["waterfall","v-model","sequential","big design up front","phase gate","requirements specification"],
  pmbok:["pmbok","pmi","sponsor","wbs","baseline","charter"],
  prince2:["prince2","project board","senior user","senior supplier","executive","stage boundary"],
  scrum:["scrum","sprint","product owner","backlog","definition of done"],
  safe:["safe","release train","pi planning","wsjf","planning interval"],
  kanban:["kanban","wip","flow","lean","cycle time"],
  itil:["itil","service desk","incident","service level","sla","service owner"],
  raci:["raci","accountab","responsible"],
  rapid:["decide","decision","veto","rapid"],
  "power-interest":["stakeholder"],
  "role-map":["role"],
  okr:["okr","key result"],
  kpi:["kpi","metric","measure","indicator"],
  "business-justification":["business case","benefit","justification"],
  togaf:["architect","togaf"],
  "pmo-governance":["governance","stage gate","tolerance","pmo","escalat"],
  "strategic-cascade":["strateg","portfolio","alignment"]
};
/** Build the node tree from topic data. `o` says how to word labels: T translates fixed words, colon/stop/sep set punctuation. */
function buildNodes(TP,GL,GR,QD,o){
  const M=new Map();
  const add=n=>{n.children=[];M.set(n.id,n);if(n.parent)M.get(n.parent).children.push(n.id);return n;};
  add({id:"root",label:o.T("Project management toolbox"),kind:"root",group:null,desc:o.T("Every framework and concept in this toolbox. Select a branch to open it; the dashed nodes lead to related ideas in other frameworks.")});
  GR.forEach(g=>add({id:"g:"+g.id,label:g.name,kind:"group",group:g.id,parent:g.parent?"g:"+g.parent:"root",desc:o.T(GDESC[g.id]||"")}));
  Object.entries(TP).forEach(([tid,t])=>{
    const tn=add({id:"t:"+tid,label:t.title,kind:"topic",group:t.group,topic:tid,parent:"g:"+t.group,desc:t.tagline});
    t.sections.forEach((s,si)=>{
      const base={group:t.group,topic:tid};
      if(s.t==="p")return;
      if(s.t==="note"){add({...base,id:`n:${tid}:${si}`,label:s.h,kind:"item",desc:s.x,parent:tn.id});return;}
      const sid=`s:${tid}:${si}`;
      add({...base,id:sid,label:s.t==="pi"?o.T("The grid"):o.T(s.h),kind:"section",desc:"",parent:tn.id});
      if(s.t==="gloss"){GL[s.fw].terms.forEach((g,k)=>{const id=`i:${tid}:${si}:${k}`;add({...base,id,label:g[0],kind:"item",desc:g[1],parent:sid,fw:s.fw,ref:g[2],ex:g[3],gloss:true});if(g[3])add({...base,id:id+":ex",label:o.T("Example"),kind:"example",desc:g[3],parent:id});});return;}
      let items=[];
      if(s.i)items=s.i;
      else if(s.t==="table")items=s.rows.map(r=>[r[0],s.head.slice(1).map((h,k)=>r[k+1]?h+o.colon+r[k+1]:"").filter(Boolean).join(o.stop)]);
      else if(s.t==="dd")items=s.dos.map(([a,b])=>[o.T("Do: ")+a,b]).concat(s.donts.map(([a,b])=>[o.T("Don’t: ")+a,b]));
      else if(s.t==="pi")items=QD.map(q=>[q.name,q.desc]);
      else if(s.t==="rolemap")items=s.rows.map(r=>[r[0],r[1]+" "+s.cols.map((c,k)=>c+o.colon+r[k+2].replace(/^≈ /,"≈")).join(o.stop)+o.end]);
      items.forEach(([a,b],k)=>add({...base,id:`i:${tid}:${si}:${k}`,label:a,kind:"item",desc:b,parent:sid}));
    });
  });
  M.forEach(n=>{if(n.kind==="section")n.desc=n.children.map(c=>M.get(c).label).join(o.sep)+o.end;});
  return M;
}
const ID=x=>x;
/* Displayed nodes use the current language. Matching (same-name terms, cross-references, keywords) is done on the English tree so it works the same in Chinese. */
const NODES_EN = LANG==="zh" ? buildNodes(TOPICS_EN,GLOSSARY_EN,GROUPS_EN,QUADS_EN,{T:ID,colon: ": ",stop:". ",sep:", ",end:"."}) : null;
const NODES = buildNodes(TOPICS,GLOSSARY,GROUPS,QUADS,LANG==="zh"?{T:tr,colon:"：",stop:"；",sep:"、",end:"。"}:{T:ID,colon: ": ",stop:". ",sep:", ",end:"."});
const NX = NODES_EN||NODES;
const LABELS=new Map();
NX.forEach(n=>{if(n.kind==="item"||n.kind==="section"){const k=n.label.toLowerCase();if(!LABELS.has(k))LABELS.set(k,[]);LABELS.get(k).push(n.id);}});
/* Cross-references between glossary terms */
const GSTOP=new Set(["value","project","product","service","output","outcome","user","customer","event","practice","enterprise","flow","change","metric","target","baseline","capability","governance","issue","story","feature","iteration","sponsor","principle","view"]);
const XREF=new Map();
(function(){
  const G=[...NX.values()].filter(n=>n.gloss);
  const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  G.forEach(n=>{const pats=[];const base=n.label.replace(/\s*\([^)]*\)\s*/g," ").trim();const acr=(n.label.match(/\(([^)]+)\)/)||[])[1];
    if(base.length>=3&&!GSTOP.has(base.toLowerCase()))pats.push(new RegExp("\\b"+rx(base)+"s?\\b","i"));
    if(acr&&/^[A-Z&]{2,}$/.test(acr))pats.push(new RegExp("\\b"+rx(acr)+"s?\\b"));
    n.pats=pats;XREF.set(n.id,{same:[],out:[],in:[]});});
  G.forEach(n=>{
    const x=XREF.get(n.id);const text=n.desc+" "+(n.ex||"");const lab=n.label.toLowerCase();
    G.forEach(m=>{if(m!==n&&m.fw!==n.fw&&m.label.toLowerCase()===lab)x.same.push(m.id);});
    const hits=G.filter(m=>m!==n&&m.label.toLowerCase()!==lab&&m.pats.some(p=>p.test(text)));
    hits.sort((a,b)=>(a.fw===n.fw?0:1)-(b.fw===n.fw?0:1));
    const seen=new Set();
    hits.forEach(m=>{const k=m.label.toLowerCase();if(seen.has(k)||x.out.length>=8)return;seen.add(k);x.out.push(m.id);});
  });
  XREF.forEach((x,id)=>x.out.forEach(o=>XREF.get(o).in.push(id)));
})();
function seeAlso(id){
  const n=NX.get(id);const out=[];
  if(n.gloss){const x=XREF.get(id);const text=(n.label+" "+n.desc).toLowerCase();
    const kw=Object.entries(KW).filter(([tid])=>TOPICS[tid]).map(([tid,ws])=>[tid,ws.filter(w=>text.includes(w)).length]).filter(([tid,c])=>c>0&&tid!==n.topic).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([tid])=>"t:"+tid);
    return [...new Set([...x.same,...x.out,...x.in.slice(0,4),...kw])].slice(0,10);}
  if(n.kind==="topic"){const t=TOPICS[n.topic];(t.related||[]).concat(t.group==="frameworks"?["role-map"]:[]).forEach(r=>{if(TOPICS[r])out.push("t:"+r);});}
  else if(n.kind==="section"||n.kind==="item"){
    (LABELS.get(n.label.toLowerCase())||[]).forEach(o=>{const t=NX.get(o).topic;if(o!==id&&t!==n.topic&&!out.some(x=>NX.get(x).topic===t))out.push(o);});
    const text=(n.label+" "+n.desc).toLowerCase();
    Object.entries(KW).filter(([tid])=>TOPICS[tid]).map(([tid,ws])=>[tid,ws.filter(w=>text.includes(w)).length]).filter(([tid,s])=>s>0&&tid!==n.topic).sort((a,b)=>b[1]-a[1]).forEach(([tid])=>out.push("t:"+tid));
  }
  return [...new Set(out)].slice(0,6);
}
function pathTo(id){const p=[];let n=NODES.get(id);while(n){p.unshift(n.id);n=n.parent?NODES.get(n.parent):null;}return p;}

/* ---------- Mind map: a collapsed tree that opens as you hover ----------
   Layout is a left-to-right tree computed from measured node sizes: every depth is its own column and every
   branch gets its own vertical block, so nodes can never overlap. Only the path you are on is open. */
let mmFocus="root", mmZoom=1, mmPan={x:0,y:0}, mmEls=new Map(), mmStage=null, mmWorld=null, mmSvg=null;
let mmOpen=new Set(["root"]);   /* nodes whose children are shown */
let mmPos=new Map();            /* id -> {x,y,w,h}: target layout (x,y = top-left in world units) */
let mmShown=new Map();          /* id -> {x,y}: where each node is drawn right now (while animating) */
let mmAnim=0, mmHoverTimer=0;
let mmPtr={x:-1e9,y:-1e9}, mmGuard=null;  /* pointer position, and where it was when the map last moved under it */
const HGAP=64, VGAP=8, MAXW=190;
function nodeColor(n){return n.group?`var(--c-${n.group})`:"var(--ink)";}
const mmKids=id=>mmOpen.has(id)?NODES.get(id).children:[];
/** Open the path to a node (and show its children); every other branch collapses. */
function mmReveal(id){mmOpen=new Set(pathTo(id));}
function mmVisible(){const out=[];(function walk(id,d){out.push({id,d});mmKids(id).forEach(c=>walk(c,d+1));})("root",0);return out;}
function nodeHTML(n){
  if(n.kind==="example")return `<small>${tr("Example")}</small><span>${esc(n.desc)}</span>`;
  return `<span>${esc(n.label)}</span>${n.children.length?`<i>${n.children.length}</i>`:""}`;
}
function mmLayout(){
  const vis=mmVisible(),size=new Map();
  vis.forEach(({id})=>{
    const el=mmEls.get(id),n=NODES.get(id);let w=el?el.offsetWidth:0,h=el?el.offsetHeight:0;
    if(!w||!h){const len=(n.kind==="example"?n.desc:n.label).length,cw=LANG==="zh"?15:7.2,maxw=n.kind==="example"?300:MAXW;w=Math.min(maxw,24+len*cw);h=Math.max(34,Math.ceil((24+len*cw)/maxw)*20+16);}
    size.set(id,{w,h});
  });
  const colW=[];vis.forEach(({id,d})=>{colW[d]=Math.max(colW[d]||0,size.get(id).w);});
  const colX=[];let x=0;colW.forEach((w,d)=>{colX[d]=x;x+=w+HGAP;});
  const pos=new Map();
  const shift=(ids,dy)=>ids.forEach(k=>{pos.get(k).y+=dy;shift(mmKids(k),dy);});
  function place(id,d,top){
    const {w,h}=size.get(id),kids=mmKids(id);
    if(!kids.length){pos.set(id,{x:colX[d],y:top,w,h});return h;}
    let y=top,first,last;
    kids.forEach((k,i)=>{const bh=place(k,d+1,y);const p=pos.get(k);if(i===0)first=p;last=p;y+=bh+VGAP;});
    let block=y-VGAP-top,ty=(first.y+first.h/2+last.y+last.h/2)/2-h/2;
    if(ty<top){const dy=top-ty;shift(kids,dy);ty=top;block+=dy;}
    block=Math.max(block,ty+h-top);
    pos.set(id,{x:colX[d],y:ty,w,h});
    return block;
  }
  place("root",0,0);
  return pos;
}
function mmBounds(ids){
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  ids.forEach(id=>{const p=mmPos.get(id);if(!p)return;x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x+p.w);y1=Math.max(y1,p.y+p.h);});
  return {x0,y0,x1,y1};
}
/** View that fits the whole visible tree in the stage. */
function mmFitView(){
  const W=mmStage.clientWidth,H=mmStage.clientHeight,b=mmBounds(mmVisible().map(v=>v.id));
  const bw=b.x1-b.x0,bh=b.y1-b.y0;
  const zoom=W&&H?Math.max(0.35,Math.min(1.1,(W-60)/bw,(H-60)/bh)):1;
  return {zoom,pan:{x:-zoom*(b.x0+bw/2),y:-zoom*(b.y0+bh/2)}};
}
function mmSubtree(id){const out=[];(function walk(i){out.push(i);mmKids(i).forEach(walk);})(id);return out;}
function applyView(){mmWorld.style.transform=`translate(${mmPan.x}px,${mmPan.y}px) scale(${mmZoom})`;}
/** Draw nodes and connectors at their current (possibly mid-animation) positions. */
function paintMap(){
  const parts=[];
  mmEls.forEach((el,id)=>{
    const s=mmShown.get(id)||mmPos.get(id);if(!s)return;
    el.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`;
    const n=NODES.get(id);if(!n.parent||!mmEls.has(n.parent))return;
    const ps=mmShown.get(n.parent)||mmPos.get(n.parent),pp=mmPos.get(n.parent),cp=mmPos.get(id);
    const x1=ps.x+pp.w,y1=ps.y+pp.h/2,x2=s.x,y2=s.y+cp.h/2,mx=(x1+x2)/2;
    parts.push(`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" style="stroke:${nodeColor(n.group?n:NODES.get(n.parent))}"/>`);
  });
  mmSvg.innerHTML=parts.join("");
  applyView();
}
function mmStop(){cancelAnimationFrame(mmAnim);mmPos.forEach((p,id)=>mmShown.set(id,{x:p.x,y:p.y}));}
/**
 * Rebuild the visible nodes, lay them out and move everything there.
 * o.anchor: keep this (already visible) node where it is on screen; o.center: centre the view on this node; o.fit: fit all.
 */
function drawMap(o={}){
  const animate=o.animate!==false&&typeof requestAnimationFrame==="function"&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
  cancelAnimationFrame(mmAnim);
  const oldShown=new Map(mmShown),oldPan={...mmPan},oldZoom=mmZoom;
  const vis=mmVisible().map(v=>v.id),keep=new Set(vis);
  mmEls.forEach((el,id)=>{if(!keep.has(id)){el.remove();mmEls.delete(id);mmShown.delete(id);}});
  vis.forEach(id=>{
    const n=NODES.get(id);let el=mmEls.get(id);
    if(!el){el=document.createElement("button");el.type="button";el.dataset.node=id;mmWorld.appendChild(el);mmEls.set(id,el);}
    el.className=`mm-node k-${n.kind}${id===mmFocus?" sel":""}${n.children.length&&mmOpen.has(id)?" open":""}`;
    el.style.setProperty("--gc",nodeColor(n));
    el.innerHTML=nodeHTML(n);
    if(n.children.length)el.setAttribute("aria-expanded",String(mmOpen.has(id)));else el.removeAttribute("aria-expanded");
    el.setAttribute("aria-label",n.label+(n.children.length?tr(", {n} branches",{n:n.children.length}):""));
  });
  mmPos=mmLayout();
  /* where the view should end up */
  let zoom=oldZoom,pan={...oldPan};
  if(o.fit){const f=mmFitView();zoom=f.zoom;pan=f.pan;}
  else if(o.center&&mmPos.has(o.center)){const p=mmPos.get(o.center);pan={x:-zoom*(p.x+p.w/2),y:-zoom*(p.y+p.h/2)};}
  else if(o.anchor&&oldShown.has(o.anchor)&&mmPos.has(o.anchor)){
    const a=oldShown.get(o.anchor),b=mmPos.get(o.anchor);
    pan={x:oldPan.x+oldZoom*(a.x-b.x),y:oldPan.y+oldZoom*(a.y-b.y)};
    const W=mmStage.clientWidth,H=mmStage.clientHeight;
    if(W&&H){ /* keep the opened branch inside the stage when it fits */
      const sb=mmBounds(mmSubtree(o.anchor)),m=24,hw=W/2-m,hh=H/2-m,ap=mmPos.get(o.anchor);
      const R=pan.x+zoom*sb.x1;let dx=0;
      if(R>hw)dx=-(R-hw);
      const aL=pan.x+zoom*ap.x;if(aL+dx<-hw)dx=-hw-aL;
      pan.x+=dx;
      const T=pan.y+zoom*sb.y0,B=pan.y+zoom*sb.y1;
      if(B-T<=2*hh){if(B>hh)pan.y-=B-hh;else if(T<-hh)pan.y+=-hh-T;}
      else pan.y+=-hh-T;
    }
  }
  const from=new Map();
  vis.forEach(id=>{const s=oldShown.get(id);if(s)from.set(id,s);else{const par=NODES.get(id).parent;from.set(id,(par&&oldShown.get(par))||mmPos.get(id));}});
  if(!animate){
    mmPos.forEach((p,id)=>mmShown.set(id,{x:p.x,y:p.y}));mmPan=pan;mmZoom=zoom;paintMap();
  }else{
    const t0=performance.now(),D=240;
    const step=now=>{
      const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);
      vis.forEach(id=>{const a=from.get(id),b=mmPos.get(id);mmShown.set(id,{x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e});});
      mmPan={x:oldPan.x+(pan.x-oldPan.x)*e,y:oldPan.y+(pan.y-oldPan.y)*e};mmZoom=oldZoom+(zoom-oldZoom)*e;
      paintMap();
      if(k<1)mmAnim=requestAnimationFrame(step);
    };
    vis.forEach(id=>mmShown.set(id,from.get(id)));paintMap();
    mmAnim=requestAnimationFrame(step);
  }
  renderPanel();
}
function renderMap(){
  main.innerHTML=`<div class="mm-wrap">
    <div class="mm-main">
      <h1 class="sr">${tr("Mindmap")}</h1>
      <nav class="mm-crumbs" aria-label="${tr("Mind map path")}" id="mmCrumbs"></nav>
      <div class="mm-stage" id="mmStage" aria-label="${tr("Mind map. Hover over a node to expand it; select it for details.")}">
        <div class="mm-world" id="mmWorld"><svg class="mm-svg" id="mmSvg" width="1" height="1" aria-hidden="true"></svg></div>
        <div class="mm-tools"><button class="btn small" data-mmz="in" aria-label="${tr("Zoom in")}">+</button><button class="btn small" data-mmz="out" aria-label="${tr("Zoom out")}">−</button><button class="btn small" data-mmz="fit">${tr("Fit")}</button><button class="btn small" data-mmz="collapse">${tr("Collapse all")}</button></div>
      </div>
      <p class="legend mm-legend"><span>${tr("Hover over a node to expand its branch; moving to another node collapses the first.")}</span><span>${tr("Click or press Enter for details. Drag to pan, scroll or use the buttons to zoom. Keys: Esc goes up a level, Home collapses everything, + and − zoom, 0 fits.")}</span></p>
    </div>
    <aside class="mm-panel" id="mmPanel" aria-live="polite"></aside>
  </div>`;
  mmStage=$("#mmStage");mmWorld=$("#mmWorld");mmSvg=$("#mmSvg");mmEls=new Map();mmShown=new Map();mmPos=new Map();
  mmReveal(mmFocus);
  bindStage();
  drawMap({animate:false,fit:mmFocus==="root",center:mmFocus==="root"?null:mmFocus});
}
function mmFit(){mmStop();const f=mmFitView();mmZoom=f.zoom;mmPan=f.pan;paintMap();}
function mmCollapseAll(){mmOpen=new Set(["root"]);drawMap({fit:true});}

function renderPanel(){
  const n=NODES.get(mmFocus);const path=pathTo(mmFocus);
  $("#mmCrumbs").innerHTML=path.map((id,i)=>i===path.length-1?`<span aria-current="location">${esc(NODES.get(id).label)}</span>`:`<button class="crumb" data-focus="${id}">${esc(NODES.get(id).label)}</button><span aria-hidden="true">/</span>`).join("");
  const sa=seeAlso(mmFocus);
  const kindName=tr({root:"Overview",group:"Group",topic:"Topic",section:"Section",item:n.gloss?"Glossary term":"Concept",example:"Example"}[n.kind]);
  $("#mmPanel").innerHTML=`<div style="--gc:${nodeColor(n)}" class="mm-card">
    <p class="mm-kind">${kindName}${n.group?tr(" in {g}",{g:esc(groupPath(n.group))}):""}${n.topic&&n.kind!=="topic"?`, ${esc(TOPICS[n.topic].title)}`:""}</p>
    <h2>${esc(n.label)}</h2>
    ${n.desc?`<p class="mm-desc">${esc(n.desc)}</p>`:""}
    <div class="btns">${n.topic?`<a class="btn small" href="#${n.topic}">${tr("Open {t} page",{t:esc(TOPICS[n.topic].title)})}</a>`:""}${n.parent?`<button class="btn small" data-focus="${n.parent}">${tr("Up one level")}</button>`:""}</div>
    ${n.children.filter(c=>NODES.get(c).kind!=="example").length?`<h3>${tr("Branches")}</h3><ul class="mm-list">${n.children.filter(c=>NODES.get(c).kind!=="example").map(c=>`<li><button data-focus="${c}">${esc(NODES.get(c).label)}</button></li>`).join("")}</ul>`:""}
    ${n.ref?`<p class="mm-src">${tr("Source:")} ${glRef(n.fw,n.ref)}</p>`:""}
    ${n.ex?`<div class="mm-ex"><b>${tr("Example")}</b><p>${esc(n.ex)}</p></div>`:""}
    ${XREF.has(mmFocus)?(()=>{const x=XREF.get(mmFocus);const blk=(h,ids)=>ids.length?`<h3>${h}</h3><ul class="mm-list">${ids.map(c=>{const m=NODES.get(c);return `<li><button data-focus="${c}">${esc(m.label)} <small>${tr("in {t}",{t:esc(TOPICS[m.topic].title)})}</small></button></li>`;}).join("")}</ul>`:"";return blk(tr("Same term in other glossaries"),x.same)+blk(tr("Refers to"),x.out)+blk(tr("Referred to by"),x.in);})():""}
    ${!XREF.has(mmFocus)&&sa.length?`<h3>${tr("Related elsewhere")}</h3><ul class="mm-list">${sa.map(c=>{const m=NODES.get(c);return `<li><button data-focus="${c}">${esc(m.label)}${m.kind!=="topic"?` <small>${tr("in {t}",{t:esc(TOPICS[m.topic].title)})}</small>`:""}</button></li>`;}).join("")}</ul>`:""}
  </div>`;
}

function setFocus(id,fromNode){
  if(!NODES.has(id))return;
  mmFocus=id;mmReveal(id);
  if(!mmStage||!document.body.contains(mmStage))return;
  mmGuard={...mmPtr};
  drawMap(id==="root"?{fit:true}:{center:id});
  if(fromNode){const el=mmEls.get(id);if(el)el.focus({preventScroll:true});}
}
/** Hover or keyboard focus: open the path to this node without changing the selection.
    A node that opens is moved to the centre of the stage; a leaf stays where it is. */
function mmExpand(id){
  const want=pathTo(id);
  if(want.length===mmOpen.size&&want.every(x=>mmOpen.has(x)))return;
  mmReveal(id);
  mmGuard={...mmPtr};
  const opens=NODES.get(id).children.length>0;
  drawMap(id==="root"?{fit:true}:opens?{center:id}:{anchor:id});
}
function bindStage(){
  let drag=null;
  mmStage.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;mmStop();clearTimeout(mmHoverTimer);drag={x:e.clientX,y:e.clientY,px:mmPan.x,py:mmPan.y};mmStage.setPointerCapture(e.pointerId);mmStage.classList.add("grab");});
  mmStage.addEventListener("pointermove",e=>{if(!drag)return;mmPan={x:drag.px+e.clientX-drag.x,y:drag.py+e.clientY-drag.y};applyView();});
  const end=()=>{drag=null;mmStage.classList.remove("grab");};
  mmStage.addEventListener("pointerup",end);mmStage.addEventListener("pointercancel",end);
  mmStage.addEventListener("wheel",e=>{
    e.preventDefault();mmStop();
    const r=mmStage.getBoundingClientRect();
    zoomAt(e.deltaY<0?1.1:1/1.1,e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
  },{passive:false});
  /* Hover (after a short pause, so passing over a node does not open it) and keyboard focus expand a branch. */
  /* The map moves under a still pointer after it re-centres; ignore the hover that causes until the mouse really moves. */
  mmStage.addEventListener("mousemove",e=>{mmPtr={x:e.clientX,y:e.clientY};if(mmGuard&&Math.hypot(mmPtr.x-mmGuard.x,mmPtr.y-mmGuard.y)>6)mmGuard=null;});
  mmStage.addEventListener("mouseover",e=>{if(drag)return;const nd=e.target.closest("[data-node]");clearTimeout(mmHoverTimer);if(!nd)return;
    mmHoverTimer=setTimeout(()=>{if(mmGuard&&mmPtr.x>-1e8&&Math.hypot(mmPtr.x-mmGuard.x,mmPtr.y-mmGuard.y)<=6)return;mmExpand(nd.dataset.node);},130);});
  mmStage.addEventListener("mouseleave",()=>clearTimeout(mmHoverTimer));
  mmStage.addEventListener("focusin",e=>{const nd=e.target.closest("[data-node]");if(nd)mmExpand(nd.dataset.node);});
  mmStage.addEventListener("keydown",e=>{
    if(e.target.closest("input,textarea"))return;
    const n=NODES.get(mmFocus);
    if(e.key==="Escape"&&n.parent){e.preventDefault();setFocus(n.parent,true);}
    else if(e.key==="Home"){e.preventDefault();mmFocus="root";mmCollapseAll();}
    else if(e.key==="+"||e.key==="="){mmStop();zoomAt(1.2,0,0);}
    else if(e.key==="-"){mmStop();zoomAt(1/1.2,0,0);}
    else if(e.key==="0"){mmFit();}
  });
}
/** Zoom by factor k, keeping the point (cx,cy) relative to the stage centre fixed. */
function zoomAt(k,cx,cy){
  const z=Math.min(2.5,Math.max(0.3,mmZoom*k));const f=z/mmZoom;
  mmPan={x:cx-(cx-mmPan.x)*f,y:cy-(cy-mmPan.y)*f};mmZoom=z;applyView();
}
document.addEventListener("click",e=>{
  const z=e.target.closest("[data-mmz]");
  if(z){const a=z.dataset.mmz;if(a==="fit")mmFit();else if(a==="collapse")mmCollapseAll();else{mmStop();zoomAt(a==="in"?1.2:1/1.2,0,0);}return;}
  const nd=e.target.closest("[data-node]");
  if(nd){setFocus(nd.dataset.node,true);return;}
  const f=e.target.closest("[data-focus]");
  if(f){setFocus(f.dataset.focus,false);const el=mmEls.get(f.dataset.focus);if(el)el.focus({preventScroll:true});return;}
  const go=e.target.closest("[data-mm]");
  if(go){if(location.hash==="#map")setFocus(go.dataset.mm,false);else mmFocus=go.dataset.mm;}
});
let mmResize;
window.addEventListener("resize",()=>{clearTimeout(mmResize);mmResize=setTimeout(()=>{if(mmStage&&document.body.contains(mmStage)){if(mmOpen.size<=1)mmFit();else applyView();}},150);});
