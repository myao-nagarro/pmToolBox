"use strict";
/* ---------- RAID log page (PM Tools > RAID) ----------
   Applied as a patch on the other data, in English here and in Chinese from i18n-apply.js. */
const RAIDLOG_TOPIC = {
 "group": "raid",
 "title": "RAID log",
 "tagline": "One shared, owned and regularly reviewed list of a project’s risks, assumptions, issues and dependencies.",
 "sections": [
  {
   "t": "p",
   "x": "A RAID log is a single shared list in which a project records its Risks, Assumptions, Issues and Dependencies, each with an owner, a rating and a next action. The acronym is used by practitioners and professional bodies; for example, APM’s competence framework expects practitioners to determine the applicable risks, assumptions, issues and dependencies (“RAIDs”), and an APM assurance toolkit lists a maintained RAID log as a standard item. Some guides read the D as Decisions instead of Dependencies, and the acronym’s last letters vary between organizations; We did not find an authoritative standard that defines the variants, so treat them as local conventions. A RAID log differs from separate registers (for example PMBOK’s risk register, issue log and assumption log, or PRINCE2’s Risk Register and Issue Register) mainly in packaging: the content is similar, but one list gives one review, one owner conversation and one place to see how the four types interact. The log is a guidance-level convention, not a mandated artifact in most standards, so its value depends on how well it is run."
  },
  {
   "t": "list",
   "h": "Why keep a RAID log",
   "i": [
    [
     "One place to see uncertainty and problems",
     "Risks, assumptions, issues and dependencies are all forms of what the project does not control or does not yet know, and UK Government Functional Standard GovS 002 treats risks and issues together, with each identified, given an owner and assessed."
    ],
    [
     "Clear ownership",
     "GovS 002 (section 7.6) expects every risk and issue to have an owner and says those an owner cannot resolve are escalated or reassigned; the SAFe ROAM technique likewise needs a named owner for an owned risk."
    ],
    [
     "Early warning from assumptions",
     "Olsson and Spjelkavik (2014) argue that project assumptions should serve as a baseline for risk management because an assumption that is about to stop holding is an early warning sign; the UK Teal Book adds that significant assumptions should be treated as risks."
    ],
    [
     "Risks turn into issues",
     "The Teal Book states that a risk that happens becomes an issue and must be managed as such, so keeping both in one log makes the hand-over visible and stops closed risks from silently disappearing."
    ],
    [
     "Governance, status reporting and escalation",
     "GovS 002 expects tolerances within which no escalation is needed, and the NAO’s programme review framework asks whether key risks have owners, management plans and escalation criteria; a log gives a status report and a steering group something concrete to review."
    ],
    [
     "Dependencies are easy to miss",
     "In a case study of large-scale agile teams, Stray, Moe and Aasheim (2019) found that handling dependencies took a combination of many coordination practices, including synchronization artifacts, so a visible dependency list is one cheap piece of that mix."
    ],
    [
     "Audit trail and lessons learned",
     "The Teal Book keeps closed risks on the register with when, why and by whom they were closed, and APM’s competence framework expects issues and their resolutions to be recorded to inform future planning; Kotnour (2000) found in a survey that learning practices were associated with project knowledge and performance."
    ]
   ]
  },
  {
   "t": "table",
   "h": "What goes in it",
   "head": [
    "Element",
    "What it records",
    "Typical fields",
    "Review trigger"
   ],
   "rows": [
    [
     "Risks",
     "Uncertain future events that would affect objectives if they occurred; the APM glossary defines a risk register as a list of identified risk events and their planned responses.",
     "ID, description in cause-event-effect form, owner, probability, impact, proximity, response and action, residual rating, status, date raised",
     "Every regular review, a change in scope or plan, a trigger event, or a rating moving beyond tolerance"
    ],
    [
     "Assumptions",
     "Statements taken as true for planning without full evidence; the Teal Book says each is recorded with a description and its impact if proven false.",
     "ID, statement, basis or source, impact if false, owner, validation method, validation date, status",
     "At each plan update and before decision gates, or as soon as the validation date passes or new evidence appears"
    ],
    [
     "Issues",
     "Events that have already happened and need management now; in PRINCE2 7 the issue practice covers anything that could affect the project, and an issue becomes a change only once it is known to do so.",
     "ID, description, date raised, raised by, owner, severity or priority, action, due date, escalation level, status, resolution",
     "At every review, whenever an action is overdue, or when the issue exceeds the owner’s tolerance"
    ],
    [
     "Dependencies",
     "Links to deliverables, decisions or work that others provide or need from the project; GovS 002 asks that interdependencies be identified in plans.",
     "ID, description, giver (provider), receiver, need-by date, status, owner, contact, impact if late",
     "When plans change, before gates, and whenever a need-by date comes within one review cycle"
    ]
   ]
  },
  {
   "t": "steps",
   "h": "How to create one",
   "i": [
    [
     "Decide format and owner",
     "Pick the simplest shared format the team will actually open (spreadsheet, wiki page or tracker) and name one person, usually the project manager, who keeps it tidy while entry owners keep their own items current."
    ],
    [
     "Agree scales and definitions",
     "Define what a risk, an issue, an assumption and a dependency are, and agree probability and impact scales, how proximity is expressed and what counts as high, so ratings mean the same to everyone."
    ],
    [
     "Seed it from existing material",
     "Load the first entries from the business case, kick-off, a risk workshop and the plan, which should already carry assumptions, constraints, critical paths and dependencies (GovS 002, 7.2.4)."
    ],
    [
     "Give every entry an owner and a date",
     "Following GovS 002, each risk and issue has an assigned owner; add a next-action date to every entry so nothing is a passive note."
    ],
    [
     "Write entries so they can be acted on",
     "Describe risks as cause, event and effect (APM’s body of knowledge draft separates causes, risk events and effects), and state assumptions so that they can be tested, with a date by which they will be validated."
    ],
    [
     "Connect it to the plan and status report",
     "Link entries to the work or milestones they affect and feed the top-rated items into the status report and RAG status so the log is part of reporting, not a side file."
    ],
    [
     "Set the review rhythm and escalation thresholds",
     "Agree how often the log is reviewed and what rating or tolerance breach triggers escalation, as GovS 002 expects tolerances within which no escalation is needed."
    ],
    [
     "Close, archive and feed lessons learned",
     "Close entries with a date and reason rather than deleting them, keep them for the audit trail, and use the closed items for the lessons log or report at stage ends and project close."
    ]
   ]
  },
  {
   "t": "table",
   "h": "Example entries",
   "head": [
    "ID",
    "Type",
    "Entry",
    "Owner",
    "Rating",
    "Next action"
   ],
   "rows": [
    [
     "R1",
     "Risk",
     "Because the vendor’s data export tool is untested at Fjordbank’s volume, the ticket history migration may fail overnight cut-overs, causing up to three days of lost incident records.",
     "Migration lead",
     "P: Medium, I: High (High)",
     "Run a full-volume rehearsal by 14 March and report timing"
    ],
    [
     "R2",
     "Risk",
     "Because key service desk agents are also needed for year-end processing, training attendance may fall below 80 percent, delaying go-live readiness.",
     "Service desk manager",
     "P: High, I: Medium (High)",
     "Agree a protected training calendar with Operations by Friday"
    ],
    [
     "A1",
     "Assumption",
     "The vendor’s standard single sign-on connector works with Fjordbank’s identity provider without custom development.",
     "Solution architect",
     "Impact if false: High",
     "Validate in the sandbox by 28 February"
    ],
    [
     "A2",
     "Assumption",
     "About 20 percent of legacy tickets can be archived rather than migrated.",
     "Data analyst",
     "Impact if false: Medium",
     "Confirm the retention rule with Compliance by 7 March"
    ],
    [
     "I1",
     "Issue",
     "The test environment has been unavailable for four days after a certificate expired, blocking integration testing.",
     "Infrastructure lead",
     "Severity: High",
     "Reissue the certificate today; escalate to the sponsor if not fixed by Thursday"
    ],
    [
     "I2",
     "Issue",
     "Two team leads dispute the priority scheme for escalated tickets, so the new workflow cannot be configured.",
     "Project manager",
     "Severity: Medium",
     "Hold a decision meeting with both leads this week"
    ],
    [
     "D1",
     "Dependency",
     "The identity team must provision test accounts for 120 agents before user acceptance testing starts.",
     "Identity team lead (giver); Test lead (receiver)",
     "Need-by: 3 April; at risk",
     "Raise a formal request and confirm a delivery date"
    ],
    [
     "D2",
     "Dependency",
     "The core banking release freeze in May limits the window for integration changes.",
     "Release manager",
     "Need-by: 25 April; on track",
     "Align the cut-over weekend with the change calendar"
    ]
   ]
  },
  {
   "t": "list",
   "h": "Running it day to day",
   "i": [
    [
     "Match the cadence to the method",
     "Review it weekly or at the regular project meeting in a traditional project; in Scrum, impediments surface in the Daily Scrum and the Scrum Master works to remove them; in SAFe, risks are worked through with ROAM at PI planning and then reviewed in ART syncs."
    ],
    [
     "Keep it short and current",
     "A log with a few dozen well-written, owned entries is more useful than a long list nobody reads; remove duplicates, merge overlapping items and close what is done."
    ],
    [
     "Let ratings drive attention",
     "Spend review time on the highest-rated and overdue items rather than reading every line, and re-rate whenever evidence changes."
    ],
    [
     "Agree who can add and close",
     "Anyone on the team should be able to add an entry, but the owner proposes closure and the project manager or review forum confirms it, so entries are not closed quietly."
    ],
    [
     "Link it to RAG status",
     "Use the log to justify the status colors: a new high-rated risk or an overdue critical dependency should be visible in the report, not only in the log."
    ],
    [
     "Use a clear escalation path",
     "State in advance who gets what: items that exceed the owner’s tolerance or cannot be resolved go to the sponsor or steering group, as GovS 002 describes."
    ]
   ]
  },
  {
   "t": "dd",
   "h": "Dos and don’ts",
   "dos": [
    [
     "Name one owner and a date for every entry",
     "GovS 002 expects owners for risks and issues, and an item without an owner is unlikely to be acted on."
    ],
    [
     "Write risks as cause, event and effect",
     "APM’s body of knowledge draft advises separating causes, risk events and effects because it makes later analysis possible."
    ],
    [
     "Test assumptions and track them as risks",
     "Olsson and Spjelkavik (2014) and the Teal Book both treat unvalidated assumptions as a source of risk and early warning."
    ],
    [
     "Combine the log with real management attention",
     "Thamhain (2013) found that nearly half of contingencies in a field study were not detected before they affected performance, so the log must be fed by team conversations and managerial intervention."
    ],
    [
     "Keep closed entries and learn from them",
     "The Teal Book keeps closed risks with reason and date, and the NAO framework asks whether programmes learn from earlier experience."
    ]
   ],
   "donts": [
    [
     "Do not treat the log as a one-off kick-off exercise",
     "The Teal Book says the register should be updated on an ongoing basis; a stale log gives false comfort."
    ],
    [
     "Do not assume a register equals risk management",
     "The NAO’s 2015 briefing on service transformation says planning for failure is more than developing a risk register and tracking mitigations."
    ],
    [
     "Do not copy a standard list of assumptions into the plan",
     "One practitioner commentator (Andy Jordan, writing for projectmanagement.com) argues that listing standard assumptions in a plan is not assumption management; test each one."
    ],
    [
     "Do not mix up risks and issues",
     "PMI guidance separates the risk register (uncertain future events) from the issue log (events that have occurred), because risks are mitigated and issues are resolved."
    ],
    [
     "Do not let it become a blame list",
     "This is a judgment drawn from practice rather than a cited finding: if people fear being named, they will not report; Taylor (2006) found practice was pragmatic and negotiated rather than purely formal."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Formats and tools",
   "i": [
    [
     "Spreadsheet",
     "The most common starting point: one tab or filtered table with a column for type, easy to share and rate, but version control and access depend on discipline."
    ],
    [
     "Shared wiki or Confluence page",
     "A wiki or Confluence-style page (Confluence is a vendor product) is good for visibility and comments but weaker for filtering and reporting."
    ],
    [
     "Tracker or work-management tool",
     "Jira, Azure DevOps, Smartsheet and Microsoft Planner (all vendor products) can hold entries as work items or rows with owners, dates and status, so the log sits next to delivery work."
    ],
    [
     "PPM tools",
     "Portfolio and project management suites typically offer risk and issue modules with dashboards and roll-ups, which suits programs that must report across many projects."
    ],
    [
     "Board on the wall",
     "A physical board, such as a ROAM board in SAFe PI planning, works for short, co-located workshops but needs transcription for audit."
    ],
    [
     "Vendor-neutral advice",
     "Choose the format people already use, keep one master copy, keep the same fields across projects so reports can be rolled up, and avoid tool-driven fields nobody uses."
    ]
   ]
  },
  {
   "t": "list",
   "h": "In different frameworks",
   "i": [
    [
     "PMBOK / PMI",
     "The risk register, issue log, assumption log and lessons learned register are separate project documents, updated in monitoring processes; the PMI Lexicon defines the issue log and the assumption log."
    ],
    [
     "PRINCE2",
     "The Risk Register and Issue Register sit with the Daily Log and Lessons Log in what PRINCE2 7 calls the project log, and the issue practice covers anything that could affect the project."
    ],
    [
     "Scrum",
     "The Scrum Guide has no RAID log; impediments surface in the Daily Scrum and the Scrum Master causes their removal, and teams often keep an impediment list or a risk column on their board."
    ],
    [
     "SAFe (ROAM)",
     "Risks raised during PI planning are classified as Resolved, Owned, Accepted or Mitigated, with the Release Train Engineer keeping ART risks and a ROAM board reviewed in execution."
    ],
    [
     "Kanban",
     "Blockers are shown on the board and dependencies are made visible through flagged or linked cards; there is no prescribed log, so teams add a lightweight risk list where needed."
    ],
    [
     "Waterfall",
     "The log is a core control document: it is set up in initiation, reviewed at each status meeting and at stage gates, and archived with lessons at close."
    ]
   ]
  },
  {
   "t": "note",
   "h": "Source quality",
   "x": "Guidance on registers is well supported: GovS 002 and the Teal Book (UK government), APM materials, the PMI Lexicon, the Scrum Guide and SAFe pages describe risks, issues, assumptions, escalation and review consistently. The combined RAID log itself is thinly standardized: We found the acronym in APM materials and many vendor and local-government guides, but not a standard that defines it or its variants, and the Decisions variant comes from vendor and practitioner guides. Empirical evidence that keeping a RAID log improves outcomes is thin; the papers below study risk management practice, risk registers, assumptions, dependencies and learning, not RAID logs as such, and several are small or context-specific (for example ten UK project managers, or software firms in Israel). We could not open or fully read several pages: Sage journal pages (Thamhain 2013, Taylor 2006), the Reading University repository, the University of Hawaii ScholarSpace page, ISO 31000 and Atlassian page bodies, and the NAO and APM PDFs; for those We relied on search-result listings, so their details are limited to the title, authors, year, venue and the one point stated. PRINCE2 7’s exact register structure was taken from secondary study guides plus PeopleCert’s public news pages, so check the official manual."
  },
  {
   "t": "links",
   "h": "Sources",
   "i": [
    [
     "Government Functional Standard GovS 002: Project delivery",
     "UK government standard: owners, assessment by impact, likelihood and proximity, tolerances and escalation, assumptions and dependencies in plans (sections 7.1, 7.2.4, 7.6).",
     "https://projectdelivery.gov.uk/library-products/government-functional-standard-govs-002-project-delivery/"
    ],
    [
     "Teal Book, Chapter 20: Risk management",
     "UK Government Project Delivery guidance: risk register contents, assumptions treated as risks, tolerance and escalation, closed risks kept on the register.",
     "https://projectdelivery.gov.uk/teal-book/home/part-e-planning-and-control/chapter-20-risk-management/"
    ],
    [
     "PRINCE2 7 Issues: not every issue equals a change",
     "PeopleCert (PRINCE2 owner) news page on the PRINCE2 7 issues practice.",
     "https://www.peoplecert.org/news-and-announcements/prince2-7-issues"
    ],
    [
     "PMI Lexicon of Project Management Terms",
     "PMI definitions of the issue log and assumption log.",
     "https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf?rev=447328d841c249af985d14177ddd5f95"
    ],
    [
     "APM glossary of project management terms",
     "Association for Project Management definitions of risk register, dependency and interdependency.",
     "https://www.apm.org.uk/resources/glossary/"
    ],
    [
     "APM Assurance assessment toolkit (white paper, 2012)",
     "APM white paper listing a maintained RAID (risks, assumptions, issues, dependencies) log as a standard assurance item.",
     "https://www.apm.org.uk/media/qejjzb50/assurance-assessment-toolkit.pdf"
    ],
    [
     "Framework to review programmes",
     "UK National Audit Office audit questions on risk ownership, escalation criteria and lessons learned.",
     "https://www.nao.org.uk/wp-content/uploads/2017/09/Framework-to-review-programme.pdf"
    ],
    [
     "ISO 31000:2018 Risk management: Guidelines",
     "International standard (guidelines, not requirements) covering identification, analysis, evaluation, treatment, monitoring and communication of risk.",
     "https://www.iso.org/standard/31000"
    ],
    [
     "The Scrum Guide",
     "Schwaber and Sutherland, scrumguides.org: Daily Scrums identify impediments and the Scrum Master causes their removal (2020 edition).",
     "https://scrumguides.org/scrum-guide.html"
    ],
    [
     "SAFe PI Planning",
     "Scaled Agile Framework page on PI planning, where ART risks are worked through with ROAM.",
     "https://framework.scaledagile.com/pi-planning"
    ],
    [
     "RAID Log Explained: How to Keep Projects on Track (vendor)",
     "Atlassian, a tool vendor: RAID log guidance (vendor material; we could not read the page body, so it is listed as a tool reference only).",
     "https://www.atlassian.com/agile/project-management/raid-log"
    ]
   ]
  },
  {
   "t": "links",
   "h": "Scholarly references",
   "i": [
    [
     "The Effectiveness of Risk Management: An Analysis of Project Risk Planning Across Industries and Countries",
     "Zwikael and Ahn (2011). Risk Analysis, 31(1), 25-37. Survey of 701 project managers in New Zealand, Israel and Japan found that risk management moderates the harm of risk to project success, and that even moderate risk planning can offset much of it; self-reported survey data.",
     "https://doi.org/10.1111/j.1539-6924.2010.01470.x"
    ],
    [
     "Use and benefits of tools for project risk management",
     "Raz and Michael (2001). International Journal of Project Management, 19(1), 9-17. Questionnaire of software and high-tech project managers on which risk tools are used and linked to better project management; we saw only the abstract, and the sample is one industry in one country.",
     "https://iaorifors.com/paper/32773"
    ],
    [
     "The use of risk registers by project managers",
     "Saffin and Laryea (2012). 4th West Africa Built Environment Research (WABER) Conference, Abuja. Interviews with ten UK project managers found most regarded risk registers as essential to their risk management; a small qualitative conference paper.",
     ""
    ],
    [
     "Managing Risks in Complex Projects",
     "Thamhain (2013). Project Management Journal, 44(2). Field study of 35 major product developments in 17 high-technology companies found that nearly half of contingencies were not detected before affecting performance, and that management intervention matters beyond simple tools; details from the search listing only.",
     "https://journals.sagepub.com/doi/10.1002/pmj.21325"
    ],
    [
     "Risk Management and Problem Resolution Strategies for IT Projects: Prescription and Practice",
     "Taylor (2006). Project Management Journal, 37(5). Exploratory study of 25 experienced Hong Kong project managers found practice pragmatic and different from formal prescriptions; small sample, vendor-side IT projects.",
     "https://journals.sagepub.com/doi/10.1177/875697280603700506"
    ],
    [
     "Assumption surfacing and monitoring as a tool in project risk management",
     "Olsson and Spjelkavik (2014). International Journal of Project Organisation and Management, 6(1/2), 179-196. Two case studies (a railway and a hospital project) argue that assumptions should be the baseline for risk management; only two cases.",
     "https://ideas.repec.org/a/ids/ijpoma/v6y2014i1-2p179-196.html"
    ],
    [
     "Dependency Management in Large-Scale Agile: A Case Study of DevOps Teams",
     "Stray, Moe and Aasheim (2019). 52nd Hawaii International Conference on System Sciences (HICSS). Observed 38 meetings and interviewed members of five DevOps teams and two supporting teams, identifying 20 coordination mechanisms for dependencies; a single case.",
     "https://scholarspace.manoa.hawaii.edu/handle/10125/60137"
    ],
    [
     "Organizational learning practices in the project management environment",
     "Kotnour (2000). International Journal of Quality & Reliability Management, 17(4/5), 393-406. Survey of project managers supports a link from learning practices to project knowledge to project performance; relevant to lessons learned from closed log entries.",
     "https://doi.org/10.1108/02656710010298418"
    ],
    [
     "Managing Dependencies in Large-Scale Agile",
     "Vedal, Stray, Berntzen and Moe (2021). Lecture Notes in Business Information Processing (XP 2021 workshops). Interview and observation case study of one remote large-scale agile project that identified 22 coordination mechanisms for handling dependencies; a single case in a COVID-19 remote setting, so generalization is limited.",
     "https://doi.org/10.1007/978-3-030-88583-0_6"
    ],
    [
     "Coordination Strategies: Managing Inter-team Coordination Challenges in Large-Scale Agile",
     "Berntzen, Stray and Moe (2021). Lecture Notes in Business Information Processing (XP 2021). Case study of a 16-team programme proposing that combined coordination mechanisms form strategies for inter-team issues such as dependencies; based on one programme, and only the search-result summary was read.",
     "https://doi.org/10.1007/978-3-030-78098-2_9"
    ],
    [
     "The performance effects of optimistic and pessimistic project status reporting behavior",
     "Kaufmann and Kock (2023). International Journal of Project Management. Examines how optimistic versus pessimistic status reporting relates to project performance, relevant to how risk and issue logs are reported upward; we saw only the search summary and citation metadata, not the full text.",
     "https://doi.org/10.1016/j.ijproman.2023.102514"
    ],
    [
     "Civil works megaprojects: Cognitive biases and lessons for effective risk mitigation",
     "Dulin, Bredikhin, Bridges, Williams, Keisler, Russo and Linkov (2025). Project Leadership and Society. Analysis of megaproject risk registers reporting that over-optimistic likelihood estimates reduce mitigation effectiveness; limited to US civil-works megaprojects, and figures come from the search summary only.",
     "https://doi.org/10.1016/j.plas.2025.100198"
    ],
    [
     "Assumptions and their management in software development: A systematic mapping study",
     "Yang, Liang and Avgeriou (2018). Information and Software Technology. Maps research on assumptions and how they are managed, with benefits and challenges; scoped to software development rather than projects in general, and we did not open the paper.",
     "https://doi.org/10.1016/j.infsof.2017.10.003"
    ],
    [
     "Projects' issue management",
     "Mossalam (2018). HBRC Journal. Proposes an issue-handling process (identify, assess, prioritize, escalate, close) with status labels; construction-oriented and a single-author conceptual paper, and we saw only the search summary and Crossref metadata.",
     "https://doi.org/10.1016/j.hbrcj.2017.12.001"
    ]
   ]
  }
 ],
 "related": [
  "risk",
  "assumptions",
  "issues",
  "dependencies",
  "raid-map",
  "pmbok",
  "prince2",
  "scrum",
  "safe"
 ]
};
/** Link the other RAID pages to the RAID log. */
function applyRaidLogPatch(T) {
  ["risk", "assumptions", "issues", "dependencies", "raid-map"].forEach(id => {
    if (T[id] && !T[id].related.includes("raid-log")) T[id].related.push("raid-log");
  });
}
/* Add the page first among the RAID topics. */
(function () {
  const rest = Object.entries(TOPICS);
  Object.keys(TOPICS).forEach(k => { delete TOPICS[k]; });
  rest.forEach(([k, v]) => { if (k === "risk") TOPICS["raid-log"] = RAIDLOG_TOPIC; TOPICS[k] = v; });
  applyRaidLogPatch(TOPICS);
})();
