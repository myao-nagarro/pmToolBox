"use strict";
/* Merge the glossary parts and add a Glossary section to the framework topics (runs before the language overlay). */
Object.assign(GLOSSARY,GL_NEW);
Object.entries(GLOSSARY).forEach(([fw,G])=>G.terms.forEach(t=>{if(!t[3]&&GL_EX[fw])t[3]=GL_EX[fw][t[0]]||"";}));
const GL_ORDER=["waterfall","pmbok","prince2","scrum","safe","kanban","itil","togaf","okr","kpi","business-justification","pmo-governance","strategic-cascade"];
GL_ORDER.forEach(fw=>TOPICS[fw].sections.push({t:"gloss",h:"Glossary",fw}));
