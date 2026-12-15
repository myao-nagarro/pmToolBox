# PM Toolbox: UX, UI and Product Audit

Prepared against the brief in `pmToolsPrompt.md`. **How this was done:** a review of the application's source, content and test suite, plus knowledge of the reference sites named in the brief. It was *not* a moderated usability study, and no live-browser screenshots or automated accessibility scanner were available, so scores are judgement calls, not measurements. Anything marked **Done** was implemented in this pass and is covered by tests.

## Executive summary

PM Toolbox already has the hard part of an authoritative knowledge hub: broad, sourced content (framework pages, glossary, best practices with evidence caveats, scholarly references), two languages, a mind map, and an honest habit of saying where evidence is thin. What held it back was **orientation and trust signalling**, not content:

- A first-time visitor saw category cards but no statement of purpose, audience or starting point.
- Sources were listed, but a reader could not tell a peer-reviewed paper from a vendor blog at a glance.
- Nothing explained how the content is built, how current it is, or how to cite it; there was no footer, About page or feedback route.
- Long pages had no summary: a reader had to open sections to learn the point.
- Search only returned full-text results after typing, with no suggestions.

This pass addresses those gaps with changes that are small in code and large in perceived professionalism (see **Done** below).

## Overall scores (1–10)

Scores before this pass, then after (judgement; see method note).

| Area | Before | After | Main reason |
| --- | --- | --- | --- |
| UX | 7 | 8 | Role paths, suggestions, takeaways; still no saved progress |
| Visual design | 7 | 7.5 | Consistent Material-style system; a few dense tables remain |
| Information architecture | 6.5 | 7.5 | PM Tools category and learning paths; some overlap remains (below) |
| Accessibility | 7 | 8 | Skip link, combobox pattern, new-tab warnings, touch targets; no scanner run |
| Professionalism | 7 | 8 | Footer, About, citation, dates |
| Discoverability | 6 | 8 | Typeahead, paths, “Start here” |
| Mobile experience | 7 | 7.5 | Tables become cards; 44px touch targets added |
| Trust and authority | 7 | 8.5 | Evidence labels, sources count, method page; no per-page review date yet |

## Key findings

### First impression
- **Strengths:** clean, compact landing hub; consistent colour-coded categories; dark mode; bilingual; credible sourcing culture.
- **Weaknesses:** the landing page did not say what the product is or who it is for; no “start here”.
- **Opportunities:** role-based entry points; a visible method statement.
- **Priority:** purpose line + role chips (**Done**).

### Information architecture
- Categories now: PM frameworks · People and roles · **PM Tools** (RAID log, RACI, RAPID, Power–interest and Stakeholder Salience) · Related concepts · Best Practices.
- **Overlap and inconsistency still present:**
  - *Related concepts* mixes unlike things (ITIL, TOGAF, OKR, KPI, PMO governance, business justification, strategic cascade). ITIL and TOGAF are frameworks; OKR and KPI are measurement tools.
  - *People and roles* now holds one page (role map).
  - *Governance* has no home of its own (it sits in Related concepts).
  - *DORA* is mentioned in best practices but has no page.
- **Recommended category model** (not yet applied, because it moves many pages and links):
  1. **Frameworks and methods:** Waterfall, PMBOK, PRINCE2, Agile/Scrum, SAFe, Lean/Kanban, ITIL, TOGAF
  2. **Governance and value:** PMO governance, business justification, strategic cascade
  3. **Measurement:** OKR, KPI, DORA metrics (new)
  4. **PM Tools:** RAID log, RACI, RAPID, Power–interest, Stakeholder Salience, templates (new)
  5. **Roles:** role map (and role descriptions, new)
  6. **Best practices:** organizations
- **Recommended site map:** Home · Learn (paths) · Frameworks · Tools · Roles · Governance · Measurement · Best practices · Compare · Glossary · Mind map · About (method, evidence labels, feedback).

### UX: discoverability, readability, scannability, guidance

| Issue | Severity | User impact | Recommendation | Status |
| --- | --- | --- | --- | --- |
| No statement of purpose or audience on the landing page | High | Visitors cannot tell what it is or where to start | One-line purpose + role entry points | **Done** |
| No learning paths | High | New users face 36 pages with no order | Five role paths with ordered steps and a reason for each | **Done** |
| Long pages have no summary | High | Readers must open sections to find the point | “Key takeaways” box on the core pages | **Done** for 12 core pages; extend to the rest |
| Search shows nothing until a full results page | Medium | Hard to find a page or term quickly | Typeahead with topics, terms and pages | **Done** |
| No reading time or recency on pages | Medium | Readers cannot judge effort or freshness | Meta line: minutes, updated date, source count | **Done** |
| Dense text blocks in some Best Practices pages | Medium | High cognitive load | Break the introduction into a two-line summary + “what is documented / not documented” | Open |
| Mind map is powerful but unexplained on first use | Low | Some users never use it | One-time hint on first open | Open |

### Visual design
- **Typography:** Source Sans (English) and Source Han Sans (Chinese) read well; scale is consistent (15px base, 1.5 line height). Keep.
- **Layout and spacing:** a 4/8px rhythm is used consistently; recent changes made pages compact. Collapsible sections reduce scrolling but hide content; the sticky “On this page” bar (current section, progress and a jump menu) and automatic opening of each section as the reader reaches it mitigate this.
- **Colour:** Material-style tonal system with per-category hues; contrast of body and muted text is adequate in light and dark themes. The lightest category tints behind small text should be checked with a scanner.
- **Components:** cards, chips, tables (cards on narrow screens), accordions, and a new combobox are consistent. Evidence labels reuse the existing tonal chip language.
- **Design system (current, recommended to keep):**
  - Fonts: Source Sans 3 / Source Han Sans SC.
  - Type scale: 0.7 · 0.82 · 0.9 · 1 · 1.1 · 1.25 · 1.5 · 2 rem.
  - Palette: primary indigo `#3B5BDB`; category hues frameworks `#3B5BDB`, people `#007A6C`, tools `#2E7D32`, concepts `#7A3FC0`, best practices `#C2306B`.
  - Spacing: 4, 8, 12, 16, 24, 32 px. Radius: 8, 12, 16, 20, 28 px. Elevation: three levels.
  - Reference systems: Atlassian Design System (tokens, accessibility), Microsoft Fluent 2 (components), Stripe Docs (reading layout).

### Professionalism
- **Looked unfinished:** no footer, no About, no feedback route, no “how this is built”, no dates. **Done.**
- **Reduces confidence:** a few pages describe thin evidence in long notes. The notes are honest and should stay, but each page needs a compact **evidence summary** at the top (open).
- **Gap to PMI/Microsoft Learn level:** certification alignment (which exam covers which page), downloadable templates, and named reviewers.

### Content presentation and research credibility
- **Done:** evidence labels on every source link (research, government, standard or professional body, company, press/blog/wiki, web), assigned from the address and documented on the About page as *a guide, not a quality score*; source and scholarly counts on each page; “Cite this page” and “Copy link”.
- **Recommended additions:** Executive summary and Quick reference box on framework pages; Common mistakes (exists for Best Practices as dos and don’ts); downloadable templates (RAID log, RACI, stakeholder register); diagrams (phase flow for waterfall, release train for SAFe).

### Search and discovery
- **Done:** suggestions for topics, glossary terms and pages with keyboard support (arrow keys, Enter, Escape) and a screen-reader-friendly combobox; Enter runs the full-text search.
- **Recommended:** filters on results (category, type); tagging by role and by lifecycle stage; “Users also viewed” needs analytics (see below); a knowledge graph is partly present as the mind map and glossary cross-references.

### Authority and trust signals
| Signal | Status | How it builds trust |
| --- | --- | --- |
| Evidence indicators | **Done** (automatic labels) | Shows the kind of source at a glance |
| Academic references | Present on Best Practices and the RAID log | Peer-reviewed support, with limits stated |
| Last updated date | **Done** (site-wide, footer and each page) | Signals currency |
| Per-page last reviewed date and revision history | Open | Needs a reviewed-on field in the data and a changelog page |
| Confidence rating and source quality score | Open | Needs a defensible rubric before showing a number; the current text notes are safer |
| Expert contributors | Open | Needs real contributors; do not fabricate |

### Mobile
- Tables become cards; the sidebar is a slide-over; touch targets are now 44px on touch screens (**Done**).
- **Risks:** long Best Practices pages; the mind map needs pinch-zoom guidance; the suggestion list should be tested on small screens.

### Accessibility (WCAG 2.2)

| Issue | Impact | WCAG area | Recommendation | Status |
| --- | --- | --- | --- | --- |
| No skip link | Keyboard users tab through the header on every page | 2.4.1 Bypass blocks | Skip to content | **Done** |
| Search had no combobox semantics | Screen readers do not announce suggestions | 4.1.2 Name, role, value | `role=combobox`, listbox, `aria-activedescendant` | **Done** |
| Links opening new tabs were not announced | Unexpected context change | 3.2.5 / 2.4.4 | Hidden “(opens in a new tab)” text | **Done** |
| Touch targets under 44px | Hard to tap | 2.5.8 Target size | 44px minimum on touch screens | **Done** |
| Focus ring | Needed to stay obvious on every component | 2.4.7 / 2.4.11 | 3px ring, offset | Already present, kept |
| Contrast of small tinted chips | Possible failures | 1.4.3 | Run a contrast scanner over every category tint | Open |
| Mind map is pointer-first | Keyboard users get a reduced experience | 2.1.1 | Nodes are focusable buttons that expand on focus; add arrow-key navigation | Partly done |
| Motion | Animations should respect user settings | 2.3.3 | `prefers-reduced-motion` honoured | Already present |

### Competitive benchmarking (general, not a fresh review)
- **PMI:** authoritative, certification-led, paywalled depth; PM Toolbox is free and comparative but lacks credentials. *Opportunity:* certification alignment pages.
- **Microsoft Learn:** learning paths, progress, assessments. *Missing here:* progress tracking and quizzes. *Done:* paths.
- **Atlassian docs/Team Playbook:** practical plays, templates. *Missing here:* downloadable templates.
- **Scrum.org:** guides and assessments; deep on one framework. PM Toolbox’s edge is cross-framework comparison.
- **DORA:** research-led metrics; PM Toolbox could add a DORA metrics page.
- **Gartner-style hubs:** maturity ratings, vendor-neutral analysis. *Opportunity:* framework maturity indicators, but only with a transparent method.

## Critical issues (before this pass)
1. No purpose, audience or start point on the landing page. *Fixed.*
2. Source type invisible. *Fixed.*
3. No method, About, footer or feedback route. *Fixed.*

## Quick wins
**Within a day (all Done):** purpose line · role chips · skip link · footer · new-tab hints · 44px touch targets · back-to-top · print styles · copy link · cite.
**Within a week (Done or next):** typeahead (**Done**) · learning paths (**Done**) · key takeaways for 12 core pages (**Done**) · About page (**Done**) · evidence labels (**Done**) · takeaways for the remaining pages · per-page “reviewed” date · evidence summary box on Best Practices pages · downloadable RAID log / RACI templates · DORA metrics page · result filters.

| Improvement | UX impact | Effort | Priority |
| --- | --- | --- | --- |
| Purpose line and role entry points | High | Low | Done |
| Evidence labels on sources | High | Low | Done |
| Key takeaways box | High | Medium | Done for 12 pages |
| Typeahead search | High | Medium | Done |
| Learning paths | High | Medium | Done |
| About, method and footer | Medium | Low | Done |
| Per-page reviewed date and changelog | Medium | Medium | Next |
| Evidence summary on Best Practices pages | Medium | Low | Next |
| Templates (RAID log, RACI, stakeholder register) | High | Medium | Next |
| Category rework (see model above) | Medium | High | Later |

## Medium-term improvements
- Re-group *Related concepts* (see category model); add Governance and Measurement categories and a DORA page.
- Evidence summary strip at the top of every Best Practices page (types and counts of sources, what is not documented).
- Templates, each with a worked example, downloadable as CSV/XLSX.
- Result filters and tagging by role and lifecycle stage.
- Keyboard arrow navigation in the mind map; first-use hint.
- Contrast scan and screen-reader pass (NVDA, VoiceOver) with fixes.

## Long-term vision
A research-backed, enterprise-grade knowledge platform:
- **Information architecture:** the six categories above, a visible site map, and role views.
- **Learning model:** paths with progress, short self-checks, and certification alignment (PMI, PRINCE2, Scrum.org, SAFe) stated plainly as *topic coverage*, never as exam preparation claims.
- **Search:** suggestions, filters, “related” by shared sources and terms; a knowledge graph view generalizing the mind map.
- **Trust:** per-page review date, revision history, named reviewers (only real ones), explicit evidence summary, and a public method page.
- **Community:** issue-based corrections (exists), later suggestions and expert review.
- **Monetization (only if desired):** sponsored certification partners clearly labelled, a paid template pack, team workspaces. Keep the reference free and independent to protect credibility.

## Wireframe recommendations

**Homepage**
```
[Header: logo · Learn · Mind map · Best practices · Compare · Glossary · search ▾ suggestions · EN/中文 · theme]
[One-line purpose]  [Start here: Project manager | PMO | Scrum Master/PO | Programme manager | Executive]
[Category cards: Frameworks | People & roles | PM Tools (RAID log first) | Concepts | Best practices]
[Popular: RAID log · RACI matrix · Scrum · PMBOK · Waterfall]   [Recently updated]
[Footer: About and method · Learning paths · Report an issue · Source · trademark note]
```
**Topic page**
```
[Category tab] Title
Tagline · 6 min read · Updated 30 Nov 2026 · 11 sources (8 scholarly)
[Actions: Show in mind map · Copy link · Cite this page]
[Key takeaways: 3 bullets]
[On this page chips]
▸ Section (collapsible)  … tables become cards on narrow screens
▸ Sources, each with an evidence label
[Related topics] [Previous / Next]
```

## Prioritized roadmap
1. **Now (done in this pass):** orientation, trust signals, search suggestions, accessibility basics, print.
2. **Next:** takeaways for all pages, reviewed dates and changelog, evidence summary strip, templates, DORA page.
3. **Then:** category rework, filters, tags, keyboard map navigation, accessibility scan.
4. **Later:** progress and self-checks, certification alignment pages, contributor and review workflow.

## Final redesign vision
PM Toolbox becomes the place a practitioner opens to answer three questions quickly: *what should I use, how do I do it, and how sure are we?* Orientation (paths, takeaways) answers the first, practical tools and templates the second, and visible evidence (labels, dates, scholarly references, honest limits) the third.

## Update: interactive labs and navigation

- **Interactive learning on the PM Tools pages (Done):** hover-and-select salience diagram merged with the seven classes; a power–interest placement lab; a RACI lab with a variant drop-down (RACI, RASCI, RACI-VS, CAIRO, PARIS, DACI, DRACI, PRACI), each with its own example and live checks; a RAPID decision matrix with a role key, flow panel and checks; and a RAID lab with a worked example and a rating grid for each entry type. Examples and scales that are our own teaching aids are labelled as such.
- **Navigation (Done):** the row of section chips and “Expand all” were replaced by a compact sticky “On this page” bar (current section, progress, jump menu); sections open automatically with a smooth animation as the reader reaches them.
- **Still to verify:** the labs and the animation were tested with jsdom only; layout at phone width and with a screen reader has not been checked in real browsers.
- **Two more PM Tools pages (Done):** Influence–impact matrix and Stakeholder register follow the Stakeholder Salience page: what, why, how, a worked example, a comparison, dos and don’ts, and sources with scholarly references. Each has its own lab: drag-free placement with sliders and a scale guide; an editable register with engagement gaps, owner checks and a field guide. The pages were checked in a real browser (Edge, headless) for the desktop layout; phone width and screen readers are still unchecked.
- **Roles across frameworks (Done):** the role table became an interactive organization chart with three views (chain of command, functional teams, work breakdown), a framework switch that renames every box, and a details panel listing each role’s equivalent in every framework; the original table is the fourth view. Checked in headless Edge at desktop width; the chart scrolls sideways below about 760 px and has not been checked on a phone.
- **Learn as a build tree (Done):** the learning paths became a class picker (the five roles) and a build tree per class: three dark panels of round topic nodes joined by prerequisite lines, as in a game talent tree. There are no skill points. Only the first-level topics show at first; locked topics stay hidden and appear once the topics before them are learned. Click a topic to select it, click it again (or double-click) to learn it (self-reported; lit green line). Colours follow the site theme. Progress is saved in this browser. Covered by jsdom tests. NOT yet checked in a real browser (headless Edge failed to launch in the last session), so the layout, phone stacking and screen readers still need a visual check.
- **Philosophy category (Done):** a new first category “0. Philosophy” (φ icon) holds Agile and Lean, each with what, why, how, related frameworks, dos and don’ts and sources. Scrum and Kanban now hold only their own framework. Source links were checked to load; the explanatory text is this toolbox’s own summary (labelled so on the pages). Covered by jsdom tests; not yet checked visually in a browser.
- **Agile cycle tool and Modern Agile page (Done):** the Agile page has a ring of six steps (Plan, Design, Develop, Test, Deploy, Review) that explains each step, who takes part, what comes out, how it shows up in Scrum and Kanban, and which Manifesto value or principle it serves, with links to agilemanifesto.org. The new Modern Agile page has a four-principle wheel with explanation, a question and an example, and a spinner for a focus of the day. The cycle and the examples are toolbox teaching aids; the Modern Agile text paraphrases the one page read (modernagile.org). The φ icon is now a drawn path in the same filled style as the others. Covered by jsdom tests; layout (ring labels on a phone) not yet checked in a browser.
- **Hover explanations for jargon (Done):** abbreviations and jargon phrases (RTE, WSJF, ART backlog, RACI, DMAIC…) show a dotted underline and a pop-up with the full name and the glossary definition, in English and Chinese. Each term is marked once per section and is not marked in buttons, titles, the glossary tables or the org chart. All terms are in the Glossary; the ones added for this are labelled “Toolbox note”, meaning the plain-language definition was written for this toolbox and not taken from a standard. Hover works with a mouse; a tap shows it on touch screens; keyboard-only users do not get it (the terms are not focusable). Covered by jsdom tests, not yet checked visually in a browser.
- **Waterfall and V-Model (Done):** Waterfall moved to Philosophy and was rebuilt on the Agile page pattern; a new V-Model framework page follows the Scrum page pattern and replaces Waterfall in the role map and org chart. Sources checked with Crossref and link checks; V-Model role names are the toolbox’s own wording.
- **Internal references (Done):** first mentions of other pages are linked automatically (js/xref.js); related lists were updated.
- **Timeline and origin years (Done):** a Timeline page between Mindmap and Best practices in the top navigation, and an (author, year) citation next to each title that opens it at the page’s mark. Years not confirmed by a primary source are labelled approximate; several rest on the toolbox’s own research and should be checked.
- **Lean, Scrum and Kanban tools (Done):** Lean has a five-principle ring, Scrum a clickable framework diagram that replaced four lists, Kanban explains the Japanese word 看板. The Ohno quotes were removed because they could not be verified.
- **Still to verify:** the new diagrams (Scrum, Lean ring, timeline) were tested with jsdom only; Edge would not start in this environment, so layout, text fit and colours have not been seen in a real browser.
- **V-Model, Scrum and Kanban tools (Done):** the V-Model page has an interactive V diagram; the Scrum diagram was redesigned (smaller team at the top right with role highlight, animated flow band, spinning Sprint wheel and Daily Scrum, backlog items that travel and refill) with a compact detail card pinned under it; the pillars and values are an interactive card map; Kanban has a live board for a software team. All three replace the lists they duplicated.
- **Design pass (Done):** one Material 3 shape, surface, button, chip and motion scale applied to every page; option groups use one segmented selector; the Power–interest plot was rebuilt on the Influence–impact model; the RACI lab shows letters and variants beside the matrix; Modern Agile lost its duplicated sections.
- **Still to verify:** none of the animations or the site-wide style pass has been seen in a real browser (jsdom tests only).
- **Learn page removed (Done):** the learning paths and build-tree page, its navigation, footer, search and home links, and its code (js/skilltree.js) were removed at the owner’s request.
- **Stage-Gate and Best practices changes (Done):** a Stage-Gate framework page (Cooper; sources and Crossref-checked references) was added and linked from Waterfall, V-Model, PMBOK, PRINCE2, Agile and PMO governance; Spotify was added to Best practices (18 organizations; Netflix was added and then removed at the owner’s request).
- **Content-review pass (Done, from contentReviewer.md):** a scripted audit of every page in both languages (jsdom) found and fixed: collapsible sections whose titles were not headings (now an h2 inside each summary), notes that skipped heading levels, a Mindmap page with no h1, a Glossary note and a RAID worked example that skipped levels, duplicate SVG ids when a logo appears twice, and the Philosophy accent colour (3.1:1 on the page background, now 5:1 text contrast). Spelling was made American throughout the English text (behavior, organization, artifact, judgment); “programme” is kept only in PRINCE2/MSP names. Contrast of the other colour roles was computed and passes 4.5:1 in light and dark themes.
- **Still to verify:** layout, focus order and screen-reader output were not tested in a real browser or with a screen reader; the content was not independently fact-checked beyond the sources cited on each page.
- **AI native page (Done):** a Methods and Tools page (js/data/ainative.js) with what it is, a comparison with AI-assisted, AI-enabled and AI-first, why, building blocks, how to apply it, where it applies, what the evidence says, dos and don’ts, 19 sources (the owner’s ten, two Anthropic PDFs read as extracted text, and independent sources) and three Crossref-checked references. All the owner’s sources are vendor or partner publications; the page says so, labels vendor numbers as claims and keeps independent evidence (METR trial, DORA, Thoughtworks, Gartner prediction) separate. It has no agreed origin year, so the Timeline lists it among undated pages. Not verified: OpenAI’s engineering guide PDF could not be read (described from its web version); McKinsey and Gartner were seen as search summaries.
- **DevOps page (Done):** a Methods and Tools page (js/data/devops.js) with definitions, neighboring terms, building blocks, the five DORA metrics, how to start, a project-management section labeled as inference, evidence, dos and don’ts, a source-quality note, 16 sources and 5 Crossref-confirmed references, in both languages.
- **LLMOps page (Done):** a Methods and Tools page (js/data/llmops.js) with definitions and the naming problem, neighboring terms, lifecycle, three levels of evaluation, how to start, Microsoft’s maturity model, a project-management section labeled as inference, evidence (no independent LLMOps study found), dos and don’ts, a source-quality note, 22 sources and 7 references, in both languages.
- **Methods and Tools sub-groups (Done):** the group has two sub-categories, PM (RAID log, RACI, RAPID, the stakeholder tools) and SDLC (AI native, DevOps, LLMOps), each with its own icon, in the sidebar, home card, breadcrumb, mind map and search; the timeline and origin lines treat both as Methods and Tools.
- **Internal references (Done):** the automatic first-mention links now also cover Agile, RAID log, RACI, RAPID and PMO; related lists link the DevOps and LLMOps pages both ways. Remaining gap: the Chinese text links only the names listed in XR_ZH.
- **PRINCE2 process and roles diagram (Done):** the PRINCE2 page has one compact interactive diagram (js/labs-prince2.js): seven process boxes in lifecycle bands with Directing a Project above them; selecting a process opens its activities (41 in all) under the diagram and its purpose, trigger, key products and who leads it in a side panel on the same screen; a role selector shows how each of eight roles relates to every process (badge count, tint) and activity (leads, takes part, informed). The separate “Seven processes”, “Roles” and “Tolerances” sections were removed because the diagram and the “Manage by exception” principle now say the same things once; a Sources section and a source-quality note were added. The drawing is the toolbox’s own, using the pr2.dk (2019) diagram and prince2.wiki as references. Activity names follow prince2.wiki (edition not stated, appears to be PRINCE2 7) and differ from the 2017 diagram in places; the role levels are this toolbox’s summary, not an official table, and must be checked against the PRINCE2 manual. Not verified: layout, text fit and the same-screen fit were tested with jsdom only.
- **V-Model tool compact redesign and button removals (Done):** the V-Model diagram is smaller, drawn with straight lines between box edges and sharper arrowheads, with dashed two-headed links for verification and validation; the diagram and details panel sit side by side so the tool fits one screen on wide windows. The “Follow a project through the V” button (V-Model) and the “Walk through a Sprint” button and role tip (Scrum) were removed at the owner’s request. Not verified: the line length and fit were calculated and tested with jsdom only, not seen in a browser.
- **PRINCE2 tool refinements (Done):** the role selector uses the segmented style with the Executive selected by default and no empty option; the role view is a matrix of processes against Leads, Takes part and Informed (X marks), sized to fit without scrolling.
- **PRINCE2 numbering, colors and table view (Done):** activities are numbered within each process (1.a, 1.b where they run together or are alternatives; the grouping is this toolbox’s reading, not official); each process has its own color, applied to the chips and detail panel when selected; a Diagram / Table switch sits in the lower left; the table lists all 41 activities against the eight roles with the selected role’s description above, collapsible process rows with a lifecycle-stage bar, no sideways scrolling, and a script-driven floating header. Not checked in a real browser (jsdom only).
- **Landing page redesign (Done):** the text-heavy card grid is replaced by an interactive figure (js/landing.js): the project at the center, six factors orbiting it (inner orbits faster, a drawing device only), pulses from each factor to the project, and a ring cycling Initiate, Plan, Execute, Monitor, Close. Select a factor (planet or list) to read one sentence and open its pages. Pause/Play button; paused by default for reduced motion. Scientific styling: grid paper, hairline orbits, degree ticks, monospace readouts, "Fig. 1" caption. The all-pages card list was removed from the landing page (pages stay reachable from the sidebar, search and the factor chips). Not checked in a real browser (jsdom only).
