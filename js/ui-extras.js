"use strict";
/* ---------- Interface extras: search suggestions, footer, skip link, copy and cite, back to top, print ---------- */

/* ----- Footer ----- */
(function(){
  const f=$("#siteFoot");if(!f)return;
  const u=updatedText();
  f.innerHTML=`<div class="foot-in"><div class="foot-brand"><strong>${tr("PM Toolbox")}</strong><span>${tr("A research-backed reference to project management frameworks, tools and practice.")}</span>${u?`<span class="foot-date">${esc(tr("Updated {d}",{d:u}))}</span>`:""}</div>
  <nav class="foot-links" aria-label="${tr("Site information")}"><a href="#about">${tr("About and method")}</a><a href="#paths">${tr("Learning paths")}</a><a href="#practices">${tr("Best practices")}</a><a href="#glossary">${tr("Glossary")}</a><a href="${ISSUES_URL}" target="_blank" rel="noopener">${tr("Report an issue")}${NEWTAB}</a><a href="${REPO_URL}" target="_blank" rel="noopener">${tr("Source on GitHub")}${NEWTAB}</a></nav>
  <p class="foot-contact"><span>${tr("Contact")}:</span> <strong>${esc(CONTACT.name)}</strong> · <a href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn${NEWTAB}</a> · <a href="mailto:${CONTACT.email}">${esc(CONTACT.email)}</a></p>
  <p class="foot-note">${tr("Summaries are paraphrased and are not endorsed by the organizations or standards bodies mentioned. PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners.")}</p></div>`;
})();

/* ----- Skip link ----- */
$("#skipLink").addEventListener("click",e=>{e.preventDefault();main.focus();if(main.scrollIntoView)main.scrollIntoView();});

/* ----- Toast (copy link, cite) ----- */
let toastTimer=0;
function toast(msg){
  let t=$("#toast");
  if(!t){t=document.createElement("div");t.id="toast";t.className="toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t);}
  t.textContent=msg;t.classList.add("on");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("on"),2200);
}
function copyText(text,okMsg){
  const done=()=>toast(okMsg);
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,()=>{window.prompt(tr("Copy this text"),text);});return;}
  try{const ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();done();}catch(_){window.prompt(tr("Copy this text"),text);}
}
document.addEventListener("click",e=>{
  const b=e.target.closest('[data-act="copy-link"],[data-act="cite"]');if(!b)return;
  const id=b.dataset.id,url=location.href.split("#")[0]+"#"+id;
  if(b.dataset.act==="copy-link")copyText(url,tr("Link copied"));
  else{
    const year=(typeof APP_UPDATED!=="undefined"?APP_UPDATED:"").slice(0,4)||new Date().getFullYear();
    const title=TOPICS[id].title.replace(/®/g,"");
    copyText(`PM Toolbox. (${year}). ${title}. ${url} (last updated ${typeof APP_UPDATED!=="undefined"?APP_UPDATED:""}).`,tr("Citation copied"));
  }
});

/* ----- Back to top ----- */
(function(){
  const b=$("#toTop");if(!b)return;
  const check=()=>{b.hidden=window.scrollY<700;};
  window.addEventListener("scroll",debounce(check,60),{passive:true});
  b.addEventListener("click",()=>{window.scrollTo({top:0,behavior:(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)?"auto":"smooth"});main.focus({preventScroll:true});});
})();

/* ----- Print: open every collapsed section first ----- */
(function(){
  let closed=[];
  window.addEventListener("beforeprint",()=>{closed=[...document.querySelectorAll("details.fold:not([open])")];closed.forEach(d=>{d.open=true;});});
  window.addEventListener("afterprint",()=>{closed.forEach(d=>{d.open=false;});closed=[];});
})();

/* ----- Search suggestions (combobox) ----- */
let SUG=null;
function sugIndex(){
  if(SUG)return SUG;
  SUG=[];
  Object.entries(TOPICS).forEach(([id,t])=>SUG.push({kind:"topic",label:t.title,hint:groupPath(t.group),href:"#"+id,key:(t.title+" "+t.tagline).toLowerCase(),title:t.title.toLowerCase()}));
  [["glossary","Glossary"],["map","Mindmap"],["timeline","Timeline"],["compare","Compare frameworks"],["practices","Best practices"],["paths","Learning paths"],["about","About"]].forEach(([h,l])=>SUG.push({kind:"page",label:tr(l),hint:tr("Page"),href:"#"+h,key:tr(l).toLowerCase(),title:tr(l).toLowerCase()}));
  GL_ORDER.forEach(fw=>GLOSSARY[fw].terms.forEach(g=>SUG.push({kind:"term",label:g[0],hint:TOPICS[fw].title.replace(/®/g,""),href:"#glossary",term:g[0],key:g[0].toLowerCase(),title:g[0].toLowerCase()})));
  return SUG;
}
function suggest(q){
  const ql=q.toLowerCase().trim();if(!ql)return [];
  const order={topic:0,page:1,term:2};
  return sugIndex().map(s=>{
    let sc=-1;
    if(s.title===ql)sc=0;else if(s.title.startsWith(ql))sc=1;else if(s.title.includes(ql))sc=2;else if(s.kind!=="term"&&s.key.includes(ql))sc=4;
    return sc<0?null:{s,sc:s.kind==="term"?sc+1:sc};
  }).filter(Boolean).sort((a,b)=>a.sc-b.sc||order[a.s.kind]-order[b.s.kind]||a.s.label.length-b.s.label.length).slice(0,8).map(x=>x.s);
}
(function(){
  const box=$("#suggest");let items=[],active=-1,lastQ="";
  const kindLabel={topic:"Topic",page:"Page",term:"Glossary term"};
  const hl=(label,q)=>{const i=label.toLowerCase().indexOf(q.toLowerCase());return i<0?esc(label):esc(label.slice(0,i))+"<mark>"+esc(label.slice(i,i+q.length))+"</mark>"+esc(label.slice(i+q.length));};
  function close(){box.hidden=true;box.innerHTML="";qIn.setAttribute("aria-expanded","false");qIn.removeAttribute("aria-activedescendant");items=[];active=-1;}
  function setActive(n){
    active=n;box.querySelectorAll("[role=option]").forEach((li,i)=>li.setAttribute("aria-selected",String(i===n)));
    if(n>=0){qIn.setAttribute("aria-activedescendant","sg-"+n);const li=$("#sg-"+n);if(li&&li.scrollIntoView)li.scrollIntoView({block:"nearest"});}else qIn.removeAttribute("aria-activedescendant");
  }
  function open(q){
    lastQ=q;items=suggest(q);
    if(!items.length){box.innerHTML=`<li class="sg-empty" role="presentation">${tr("No matching topic or term. Press Enter to search all text.")}</li>`;}
    else box.innerHTML=items.map((s,i)=>`<li role="option" id="sg-${i}" data-i="${i}" aria-selected="false"><span class="sg-main">${hl(s.label,q)}</span><span class="sg-hint">${esc(s.hint)}</span><span class="sg-kind sg-${s.kind}">${tr(kindLabel[s.kind])}</span></li>`).join("")+`<li role="option" id="sg-${items.length}" data-i="${items.length}" class="sg-all" aria-selected="false">${tr("Search all text for “{q}”",{q:esc(q)})}</li>`;
    if(items.length)items.push({kind:"all",q});
    box.hidden=false;qIn.setAttribute("aria-expanded","true");active=-1;
  }
  function choose(s){
    close();
    if(s.kind==="all"){qIn.value=s.q;renderSearch(s.q);markActive("");return;}
    qIn.value="";
    if(s.kind==="term"){glQ=s.term;glF="all";if(location.hash==="#glossary")route();else location.hash="glossary";}
    else if(location.hash===s.href)route();else location.hash=s.href;
  }
  qIn.addEventListener("input",()=>{
    const v=qIn.value.trim();
    if(!v){close();if($("main .results,main .empty"))route();return;}
    open(v);
  });
  qIn.addEventListener("keydown",e=>{
    const n=items.length;
    if(e.key==="ArrowDown"){e.preventDefault();if(box.hidden&&qIn.value.trim())open(qIn.value.trim());else if(n)setActive((active+1)%n);}
    else if(e.key==="ArrowUp"){e.preventDefault();if(n)setActive((active-1+n)%n);}
    else if(e.key==="Enter"){
      const v=qIn.value.trim();if(!v)return;e.preventDefault();
      if(active>=0&&items[active])choose(items[active]);
      else{close();renderSearch(v);markActive("");}
    }else if(e.key==="Escape"){if(!box.hidden){e.stopImmediatePropagation();close();}}
  },true);
  box.addEventListener("mousedown",e=>{const li=e.target.closest("[data-i]");if(!li)return;e.preventDefault();const s=items[+li.dataset.i];if(s)choose(s);});
  qIn.addEventListener("blur",()=>setTimeout(close,120));
  qIn.addEventListener("focus",()=>{if(qIn.value.trim())open(qIn.value.trim());});
})();

/* ----- Home cards with an overview page: clicking the card (not a topic chip) opens it ----- */
document.addEventListener("click",e=>{
  const card=e.target.closest(".card[data-href]");
  if(!card||e.target.closest("a,button"))return;
  location.hash=card.dataset.href;
});
