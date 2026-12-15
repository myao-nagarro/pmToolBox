# PM Toolbox

A static web app for consultants: the main project management frameworks, people and roles, PM tools (RAID log, RACI, RAPID and stakeholder matrices), best practices from well-known organizations and related concepts in one place, with a navigable mind map and a sourced glossary with real-life examples.

No backend, no build step, no tracking. Everything runs in the browser.

## Features

- **Library**: topic pages for the Waterfall model, PMI/PMBOK, PRINCE2, Agile/Scrum, SAFe and Lean/Kanban. People and roles holds the cross-framework role map. PM Tools holds the RAID log, the RACI, RAPID and power–interest matrices, the stakeholder salience model with an interactive diagram, the influence–impact matrix and the stakeholder register. Each tool page has a hands-on lab: place stakeholders on the power–interest grid, build and check a RACI matrix (switchable between RACI, RASCI, RACI-VS, CAIRO, PARIS, DACI, DRACI and PRACI), edit a RAPID decision matrix (work areas, teams, live checks for one Decide and one Recommend per decision), and see a worked example and a rating grid for each RAID entry type (risks, assumptions, issues, dependencies). The RACI and RAPID pages and the RAID labs are labelled where an example or scale is our own teaching aid. Related concepts covers ITIL, OKR, KPI, the PRINCE2 business justification chain, TOGAF, PMO governance and the strategic alignment cascade.
- **Mind map**: a collapsed tree of every topic, section and glossary term. Hover over a node (or focus it with the keyboard) to open its branch; moving to another node collapses the first. Nodes are laid out in columns from their measured sizes, so they never overlap. Click a node for its details, source, example and cross-references (terms that share a name or refer to each other).
- **Glossary**: 285 terms across 13 glossaries, each with a paraphrased definition, a source reference and an example. You can filter by text or framework.
- **Search** with suggestions as you type (topics, glossary terms and pages; arrow keys and Enter) and full-text results on Enter.
- **Orientation and trust**: an About and method page, key takeaways on the core pages, reading time, last-updated date and source counts on every page, evidence labels on every source link (a guide to the kind of source, not a quality score), copy-link and cite actions, a footer with feedback links, a skip link, 44px touch targets on touch screens and a print stylesheet. See `UX-AUDIT.md` for the audit behind these changes.
- **Best practices**: 18 organizations (from Accenture to Toyota, including Anthropic, Samsung, Cisco, SAP and Spotify): how they adopt PM frameworks, strategies, dos and don'ts, sources, and a "Scholarly references" list per organization. References are included only if their title, authors and venue were seen in a source; where none was found the page says so.
- **English and 简体中文**: the language button in the header switches the whole site. The first visit follows the browser language; the choice is remembered. English text uses Source Sans (Pro), Chinese uses Source Han Sans (loaded as Noto Sans SC from Google Fonts, same design).
- **Navigation on long pages**: a sticky “On this page” bar shows the section being read with a progress line and a jump menu; closed sections open by themselves, with a smooth animation, as the reader reaches them (nothing is closed for you, and reduced-motion settings are respected).
- **Offline**: installable as a PWA when served over HTTPS.

## Contact

Monan Yao · [LinkedIn](https://www.linkedin.com/in/monanyao/) · monan.yao01@nagarro.com

## Run locally

Open `index.html` in a browser; it works from the file system. To test the service worker, serve it over HTTP instead:

```bash
npm start            # http://localhost:8080
# or
python3 -m http.server 8080
```

## Project structure

```
index.html                 Page shell; loads CSS and scripts in order
css/styles.css             All styles; light and dark themes via CSS variables
js/data/topics.js          Groups and topic content (sections: p, list, steps, table, note, pi, rolemap)
js/data/glossary.js        Framework glossaries: sources and [term, definition, sourceRef]
js/data/glossary-examples.js  Examples for framework glossary terms, keyed by term
js/data/glossary-concepts.js  Glossaries for related concepts, with examples inline
js/data/compare.js         "Frameworks side by side" table
js/data/practices.js       Best-practices organizations: frameworks adopted, strategy, dos and don'ts, sources, scholarly references
js/data/logos.js           Organization logos (inline SVG wordmarks marked public domain on Wikimedia Commons)
js/data/raid-log.js        RAID log page (PM Tools)
js/data/power-interest.js  Expanded Power–interest matrix page (replaces the short entry in topics.js)
js/data/salience.js        Stakeholder Salience Model page (PM Tools); its classes table is shown inside the interactive diagram section
js/data/raci-rapid.js      Researched RACI matrix page (with variants) and RAPID matrix page; loads before waterfall.js
js/data/pm-tools-3.js       Researched Influence–impact matrix and Stakeholder register pages (PM Tools), after the salience page
js/data/stakeholder-labs.js Texts, examples and scenario data for their three interactive labs ([English, Chinese] pairs)
js/data/tools-lab.js       Texts, examples and rating scales for the interactive labs ([English, Chinese] pairs)
js/version.js              Date of the last update (the Pages workflow overwrites it with the build date)
js/data/waterfall.js       Waterfall model page and glossary, its columns in the comparison tables and each organization's waterfall row (applied as a patch to the other data, in English and Chinese)
js/i18n.js, js/i18n-apply.js   tr() for interface text; overlays the Chinese data onto the English data
js/i18n/zh-*.js            Simplified Chinese: interface strings (zh-ui), topics, glossary, comparison table
js/glossary-init.js        Merges glossary parts and adds Glossary sections (runs before the overlay)
js/data/guide.js           Key takeaways and the About page text ([English, Chinese] pairs)
js/labs-stakeholder.js     Labs for the Influence–impact matrix (placement) and the Stakeholder register (editable register with checks and field guide)
js/data/philosophy.js      The Philosophy category: Agile and Lean pages; moves the philosophy parts out of Scrum and Kanban, which keep only their framework (applied to both languages)
js/labs-philosophy.js    Interactive tools for the Philosophy pages: the agile cycle (Agile), the five Lean principles ring (Lean) and the Modern Agile wheel (Modern Agile); steps are numbered and colour-coded on the wheel
js/labs-scrum.js         Scrum page: the Scrum framework as a clickable diagram (15 elements, role highlight, filters, animated backlog items) and the pillars and values map; the page’s former lists live in it
js/labs-vmodel.js        V-Model page: compact V diagram (straight lines, side-by-side details panel) with definitions, filters and Next/Previous through the levels; absorbs the page’s former role, level, step and artifact lists
js/labs-kanban.js        Kanban page: a software team’s board as a live simulation (WIP limits, pull slots, expedite and blocked items, flow measures, cumulative flow) with clickable elements; absorbs the practice, metric and class-of-service lists
js/data/vmodel.js        V-Model page (Frameworks), Waterfall rebuilt as a Philosophy page, V-Model column in the role map and comparison, glossary terms
js/data/stagegate.js     Stage-Gate page (Frameworks), comparison row, glossary terms
js/data/ainative.js      AI native page (Methods and Tools): definitions, building blocks, how to apply it, evidence, dos and don’ts, vendor and independent sources
js/data/devops.js        DevOps page (Methods and Tools): definitions, building blocks, DORA metrics, how to start, evidence, dos and don’ts, sources
js/data/llmops.js       LLMOps page (Methods and Tools): lifecycle, evaluation, how to start, maturity model, evidence, dos and don’ts, sources
js/data/prince2.js         PRINCE2 page restructure: processes, roles and the tolerance note move into the diagram; Sources added
js/labs-prince2.js       PRINCE2 page: interactive process diagram with 41 activities and a role view (who leads, takes part, is informed), numbered activities (1.a, 1.b for parallel or alternative ones), a color per process, and a table view with collapsible process rows, stage info and a floating header
js/landing.js             Landing page: interactive orbital figure of the six factors (Philosophy, Frameworks, Stakeholders, Methods and Tools, Best Practices, Related Concepts) with a factor list and page links
js/data/timeline.js      Origin year and (author, year) citation per Philosophy, Framework and Methods and Tools page, plus supporting sources
js/timeline.js           Timeline page: vertical, colour-coded timeline whose marks link to the pages; the title citation opens it at that page’s mark
js/xref.js               Internal references: the first mention of another page’s name in a section becomes a link (English and Chinese)
js/terms.js                Hover explanations: abbreviations and jargon (RTE, WSJF, ART backlog, RACI…) get a dotted underline and a pop-up built from the glossary, in both languages; once per section
js/data/glossary-extra.js   Extra glossary terms for that jargon (and glossaries for RACI, RAPID and RAID); Chinese in js/i18n/zh-glossary-extra.js
js/orgchart.js             Interactive organization chart for “Roles across frameworks” (chain of command, functional teams, work breakdown, plus the original table)
js/labs.js                 Interactive labs for the PM Tools pages (power–interest, RACI, RAPID, RAID log); texts in js/data/tools-lab.js
js/diagram.js              Interactive salience diagram (Venn of power, legitimacy, urgency; definitions on hover, click and keyboard)
js/ui-extras.js            Search suggestions, footer, skip link, copy and cite, back to top, print
js/core.js                 Utilities, sidebar, evidence labels, section renderer
js/glossary.js             Merges glossary data, glossary tables and the Glossary page
js/views.js                Home, topic pages, search, role-map column toggles
js/mindmap.js              Mind map model, cross-references, layout, rendering, interaction
js/router.js               Hash routing, page titles, focus handling, service worker registration
sw.js, manifest.webmanifest, icons/   PWA support
tests/app.test.js          Smoke and content-integrity tests (jsdom)
scripts/build-single.mjs   Bundles everything into dist/pm-toolbox.html
```

Scripts are plain (non-module) scripts loaded in order, so the app also runs from `file://`.

## Translating

Interface text is wrapped in `tr("English text")` and translated in `js/i18n/zh-ui.js`. Content is translated by copy: `js/i18n/zh-topics.js` and `zh-glossary.js` mirror the structure of the English data, and ids, URLs and `fw` keys must stay unchanged. The tests check the structure matches, every `tr()` key has a translation, and little English text is left.

## Editing content

- **Add a topic**: add an entry to `TOPICS` in `js/data/topics.js` with `group`, `title`, `tagline`, `sections` and `related`. It appears in the sidebar, home index, search and mind map automatically.
- **Add a glossary term**: append `[term, definition, sourceRef]` to the framework in `js/data/glossary.js` and its example to `js/data/glossary-examples.js`. For related concepts, use `[term, definition, sourceRef, example]` in `js/data/glossary-concepts.js`. `sourceRef` is a source key, optionally with a locator, e.g. `"S:Sprint Planning"`.
- **Add a glossary to a topic**: add it to `GLOSSARY` and list the topic id in `GL_ORDER` in `js/glossary-init.js`.
- **Add a page in a separate data file** (like `raid-log.js`, `salience.js`): define the topic object, insert it into `TOPICS` at the position you want, add its script tag to `index.html` and `sw.js`, and add the Chinese text to `js/i18n/zh-topics.js` with the same structure.
- Cross-references in the mind map are computed automatically from term names and acronyms found in definitions and examples.
- After changing cached files, bump `CACHE` in `sw.js` so installed copies update.

Run `npm test` after edits: the tests check that every page renders, every link points to an existing topic, and every glossary term has a definition, a valid source and an example.

## Single-file version

```bash
npm run build:single   # writes dist/pm-toolbox.html
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys on every push to `main`. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. `ci.yml` runs the tests on pushes and pull requests.

## Content and copyright

Definitions are short paraphrases written for this toolbox, not official wording. PMI, PeopleCert (PRINCE2, ITIL), Scaled Agile and The Open Group hold copyright on their glossaries; follow the source links for exact text. The Scrum Guide and the Kanban Guide are published under CC BY-SA 4.0. Examples use fictional organizations such as Fjordbank. PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners.

No licence has been chosen for this repository yet.
