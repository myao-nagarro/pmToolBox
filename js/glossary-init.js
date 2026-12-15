"use strict";
/* Merge the glossary parts and add a Glossary section to the framework topics (runs before the language overlay). */
Object.assign(GLOSSARY,GL_NEW);
/* extra jargon terms: appended after each framework's terms (the Chinese list is appended in the same order); the tools get glossaries of their own */
Object.entries(GL_EXTRA).forEach(([fw,terms])=>{const G=GLOSSARY[fw]||(GLOSSARY[fw]={sources:{},terms:[]});Object.assign(G.sources,GL_EXTRA_SRC);terms.forEach(t=>G.terms.push(t.slice()));});
Object.entries(GLOSSARY).forEach(([fw,G])=>G.terms.forEach(t=>{if(!t[3]&&GL_EX[fw])t[3]=GL_EX[fw][t[0]]||"";}));
const GL_ORDER=["waterfall","pmbok","prince2","scrum","safe","kanban","itil","togaf","okr","kpi","business-justification","pmo-governance","strategic-cascade","raci","rapid","raid-log","v-model","stage-gate","ai-native","devops","llmops"];
GL_ORDER.forEach(fw=>TOPICS[fw].sections.push({t:"gloss",h:"Glossary",fw}));
