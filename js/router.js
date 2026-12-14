"use strict";
/* ---------- Router ---------- */
const VIEW_TITLES={home:tr("Library"),map:tr("Mindmap"),timeline:tr("Timeline"),glossary:tr("Glossary"),practices:tr("Best practices"),compare:tr("Compare frameworks"),paths:tr("Learning paths"),about:tr("About")};
let firstRoute=true;
function route(){
  const raw=(location.hash||"").slice(1)||"home",h=raw.split(":")[0],arg=raw.split(":")[1];
  closeNav();
  if(qIn.value&&document.activeElement!==qIn)qIn.value="";
  if(h==="map")renderMap();
  else if(h==="timeline")renderTimeline(arg);
  else if(h==="glossary")renderGlossary();
  else if(h==="practices")renderPractices();
  else if(h==="compare")renderCompare();
  else if(h==="about")renderAbout();
  else if(h==="paths")renderPaths(arg);
  else if(TOPICS[h])renderTopic(h);
  else renderHome();
  const key=TOPICS[h]||VIEW_TITLES[h]?h:"home";
  markActive(key);
  document.title=(TOPICS[key]?TOPICS[key].title.replace(/®/g,""):VIEW_TITLES[key])+" – "+tr("PM Toolbox");
  window.scrollTo(0,0);
  if(!firstRoute)focusHeading();
  firstRoute=false;
}
window.addEventListener("hashchange",()=>{qIn.value="";route();});
route();

/* Offline support when served over HTTP(S), e.g. GitHub Pages */
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
