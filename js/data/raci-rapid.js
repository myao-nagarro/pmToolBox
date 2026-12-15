"use strict";
/* ---------- RACI matrix and RAPID matrix pages (researched; replaces the earlier short versions) ----------
   Must load before waterfall.js, which adds the Waterfall row to the last table of each page. */
const RACI_PAGE = {
 "tagline": "Who does what: one matrix that clears up ownership for every activity.",
 "sections": [
  {
   "t": "p",
   "x": "A RACI matrix, also called a responsibility assignment matrix or linear responsibility chart, lists activities or deliverables in rows and roles in columns, and each cell says how that role takes part. The PMBOK Guide glossary defines a RACI chart as a common type of responsibility assignment matrix, and PMI, APM, universities and the UK government’s Teal Book all describe it. Sources we checked disagree on or do not document its exact origin, so we do not claim one. The four letters are Responsible (does the work), Accountable (owns the outcome), Consulted (two-way input) and Informed (one-way updates). Teams use it to prevent work that nobody owns and work that everybody thinks they own, and to agree roles before delivery starts."
  },
  {
   "t": "raci-lab",
   "h": "The letters and variants",
   "variants": [
    {
     "id": "raci",
     "name": "RACI",
     "letters": [
      [
       "R",
       "Responsible",
       "Carries out the task or deliverable; there can be several, though keeping the number low is advised."
      ],
      [
       "A",
       "Accountable",
       "Owns the outcome and signs off on the work; exactly one per activity."
      ],
      [
       "C",
       "Consulted",
       "Gives input before the activity is completed or a decision is made (two-way communication)."
      ],
      [
       "I",
       "Informed",
       "Is kept up to date, typically after the fact (one-way communication)."
      ]
     ],
     "rule": "Exactly one A per activity and at least one R; add C and I only where the input or update is really needed.",
     "changes": "",
     "useWhen": "Our advice: the default for most projects and processes, especially when the main question is who does the work and who answers for it.",
     "sources": [
      [
       "Cornell IT: RACI and RASCI definitions",
       "https://it.cornell.edu/index.php/it-service-management/raci-and-rasci-definitions"
      ],
      [
       "Wikipedia: Responsibility assignment matrix",
       "https://en.wikipedia.org/wiki/RACI_matrix"
      ],
      [
       "Stakeholder Map: RACI chart (cites Smith and Erwin, Role & Responsibility Charting)",
       "https://www.stakeholdermap.com/business/raci-chart.html"
      ]
     ],
     "caveat": "Wording varies a little between sources (for example, whether R and A may be the same person; Cornell allows it). Wikipedia does not state a single origin; Smith and Erwin (a PMI chapter paper) is the most cited practitioner definition we saw, but we only saw it second-hand.",
     "example": [
      [
       "A",
       "R",
       "C",
       "",
       "I"
      ],
      [
       "I",
       "C",
       "A",
       "R",
       "C"
      ],
      [
       "",
       "A",
       "C",
       "R",
       "I"
      ],
      [
       "I",
       "A",
       "C",
       "R",
       "C"
      ],
      [
       "",
       "C",
       "",
       "R",
       "A"
      ],
      [
       "A",
       "R",
       "C",
       "C",
       "C"
      ],
      [
       "I",
       "C",
       "I",
       "R",
       "A"
      ]
     ]
    },
    {
     "id": "rasci",
     "name": "RASCI (also RACIS, RASIC)",
     "letters": [
      [
       "R",
       "Responsible",
       "Does the work and may make recommendations."
      ],
      [
       "A",
       "Accountable",
       "Owns the outcome; one per item."
      ],
      [
       "S",
       "Support (Healthcare Improvement Scotland and Cornell: Support; Waterloo: Supportive)",
       "Gives hands-on help or resources to the Responsible person but does not own the outcome."
      ],
      [
       "C",
       "Consulted",
       "Gives input before the work is finished or decided."
      ],
      [
       "I",
       "Informed",
       "Receives updates."
      ]
     ],
     "rule": "Still exactly one A; keep one named R where possible and show helpers as S.",
     "changes": "Adds a fifth role, S, so helpers can be told apart from advisors (C) and from the person doing the work (R).",
     "useWhen": "Healthcare Improvement Scotland recommends it for large or complex projects with many services or external partners. Our advice: use it when several people genuinely help the R and you would otherwise overload R or C.",
     "sources": [
      [
       "Healthcare Improvement Scotland: RASCI matrix",
       "https://www.healthcareimprovementscotland.scot/improving-care/scottish-approach-to-change/tools-and-resources/tools-and-resources-library/rasci-matrix/"
      ],
      [
       "Cornell IT: RACI and RASCI definitions",
       "https://it.cornell.edu/index.php/it-service-management/raci-and-rasci-definitions"
      ],
      [
       "Umbrex: RASCI / RASCI-VS variants",
       "https://umbrex.com/resources/frameworks/organization-frameworks/rasci-rasci-vs-variants/"
      ],
      [
       "Wikipedia: Responsibility assignment matrix",
       "https://en.wikipedia.org/wiki/RACI_matrix"
      ]
     ],
     "caveat": "The S is spelled Support, Supportive or Supporting depending on the source. Wikipedia lists RACIS, RASCI, RASIC and RASI as the same idea with different letter orders (it cites Hightower 2008 and Baker 2009, which we did not open).",
     "example": [
      [
       "A",
       "R",
       "C",
       "",
       "I"
      ],
      [
       "I",
       "S",
       "A",
       "R",
       "C"
      ],
      [
       "",
       "A",
       "C",
       "R",
       "S"
      ],
      [
       "I",
       "A",
       "C",
       "R",
       "S"
      ],
      [
       "",
       "S",
       "",
       "R",
       "A"
      ],
      [
       "A",
       "R",
       "C",
       "S",
       "C"
      ],
      [
       "I",
       "S",
       "I",
       "R",
       "A"
      ]
     ]
    },
    {
     "id": "raci-vs",
     "name": "RACI-VS (also RASCI-VS, RACI-VSL)",
     "letters": [
      [
       "R",
       "Responsible",
       "As in RACI."
      ],
      [
       "A",
       "Accountable",
       "As in RACI."
      ],
      [
       "C",
       "Consulted",
       "As in RACI."
      ],
      [
       "I",
       "Informed",
       "As in RACI."
      ],
      [
       "V",
       "Verify / Verifier",
       "Independently checks outputs against defined standards or requirements; Umbrex says it confirms conformance, not business merit."
      ],
      [
       "S",
       "Sign-off / Signatory",
       "Gives formal authorization (Umbrex: where regulation or contract requires it); Designing Buildings describes the Signatory as signing off the verifier's decision."
      ]
     ],
     "rule": "Still exactly one A; V and S are additional checkpoints, not substitutes for A.",
     "changes": "Adds an independent verification step and a formal sign-off step after the work is done.",
     "useWhen": "Umbrex gives regulated, safety or high-risk settings (for example GMP release, data protection impact assessments, safety cases) as the typical use. Our advice: use it only when a rule or contract requires independent checking; otherwise it adds paperwork.",
     "sources": [
      [
       "Umbrex: RASCI / RASCI-VS variants",
       "https://umbrex.com/resources/frameworks/organization-frameworks/rasci-rasci-vs-variants/"
      ],
      [
       "Designing Buildings: RACI matrix",
       "https://www.designingbuildings.co.uk/wiki/RACI_matrix"
      ],
      [
       "Wikipedia: Responsibility assignment matrix",
       "https://en.wikipedia.org/wiki/RACI_matrix"
      ]
     ],
     "caveat": "Sources disagree on the letters. Umbrex builds on RASCI (so S can mean Support or Sign-off, which Umbrex itself flags as a clash); Designing Buildings defines RACI-VS as RACI plus V and S (Signatory); Wikipedia lists only RACI-VSL (Verifier and Signatory) and does not explain the L. There is no formal standard for any of them.",
     "example": [
      [
       "A",
       "R",
       "V",
       "",
       "I"
      ],
      [
       "I",
       "C",
       "A",
       "R",
       "V"
      ],
      [
       "",
       "A",
       "V",
       "R",
       "I"
      ],
      [
       "I",
       "A",
       "C",
       "R",
       "V"
      ],
      [
       "",
       "V",
       "",
       "R",
       "A"
      ],
      [
       "A",
       "R",
       "V",
       "C",
       "S"
      ],
      [
       "S",
       "C",
       "I",
       "R",
       "A"
      ]
     ]
    },
    {
     "id": "cairo",
     "name": "CAIRO / RACIO",
     "letters": [
      [
       "C",
       "Consulted",
       "As in RACI."
      ],
      [
       "A",
       "Accountable",
       "As in RACI."
      ],
      [
       "I",
       "Informed",
       "As in RACI."
      ],
      [
       "R",
       "Responsible",
       "As in RACI."
      ],
      [
       "O",
       "Out of the loop (Wikipedia also says Omitted)",
       "Someone who is deliberately not part of the process."
      ]
     ],
     "rule": "Same single-A rule as RACI.",
     "changes": "Adds an explicit O to record who is deliberately left out of an activity and its communications.",
     "useWhen": "Our advice: handy in a crowded stakeholder list when you want to show that leaving someone out is a conscious choice, not an oversight. Evidence for its use is thin.",
     "sources": [
      [
       "Designing Buildings: RACI matrix",
       "https://www.designingbuildings.co.uk/wiki/RACI_matrix"
      ],
      [
       "Wikipedia: Responsibility assignment matrix",
       "https://en.wikipedia.org/wiki/RACI_matrix"
      ]
     ],
     "caveat": "Only Wikipedia (citing Bolman 2008 and Dickstein 2008, which we did not open) and one wiki-style page describe it. Wikipedia says Omitted or Out-of-the-loop; Designing Buildings says Out of the loop and also mentions CAIROS (CAIRO plus Support).",
     "example": [
      [
       "A",
       "R",
       "C",
       "O",
       "I"
      ],
      [
       "I",
       "C",
       "A",
       "R",
       "C"
      ],
      [
       "O",
       "A",
       "C",
       "R",
       "I"
      ],
      [
       "I",
       "A",
       "C",
       "R",
       "C"
      ],
      [
       "O",
       "C",
       "O",
       "R",
       "A"
      ],
      [
       "A",
       "R",
       "C",
       "C",
       "C"
      ],
      [
       "I",
       "C",
       "I",
       "R",
       "A"
      ]
     ]
    },
    {
     "id": "paris",
     "name": "PARIS",
     "letters": [
      [
       "P",
       "Participant",
       "Takes part in doing the work."
      ],
      [
       "A",
       "Accountable",
       "Answerable for the outcome."
      ],
      [
       "R",
       "Review required",
       "Must review the work."
      ],
      [
       "I",
       "Input required",
       "Must be asked for input."
      ],
      [
       "S",
       "Sign-off required",
       "Must sign off."
      ]
     ],
     "rule": "Not stated in the sources we opened.",
     "changes": "Replaces the R/C/I split with participation, review, input and sign-off roles, so approval steps are explicit.",
     "useWhen": "Our advice: only of historical interest, as an early variant; we would use RACI or RACI-VS today.",
     "sources": [
      [
       "Wikipedia: Responsibility assignment matrix",
       "https://en.wikipedia.org/wiki/RACI_matrix"
      ]
     ],
     "caveat": "Thin evidence: Wikipedia is the only source we opened. It attributes PARIS to the PMBOK Guide (2000), p. 111, which we could not check. We found no authoritative original definition.",
     "example": [
      [
       "A",
       "P",
       "I",
       "",
       "R"
      ],
      [
       "R",
       "I",
       "A",
       "P",
       "I"
      ],
      [
       "",
       "A",
       "I",
       "P",
       "R"
      ],
      [
       "R",
       "A",
       "I",
       "P",
       "I"
      ],
      [
       "",
       "I",
       "",
       "P",
       "A"
      ],
      [
       "S",
       "A",
       "I",
       "I",
       "R"
      ],
      [
       "R",
       "I",
       "R",
       "P",
       "A"
      ]
     ]
    },
    {
     "id": "daci",
     "name": "DACI",
     "letters": [
      [
       "D",
       "Driver",
       "Runs the decision process: keeps stakeholders aware, gathers information, gets questions answered and actions done."
      ],
      [
       "A",
       "Approver",
       "The one person with the final say on the decision."
      ],
      [
       "C",
       "Contributors",
       "People with knowledge that informs the decision."
      ],
      [
       "I",
       "Informed",
       "People affected by the decision who are told once it is made."
      ]
     ],
     "rule": "One Approver per decision.",
     "changes": "Assigns roles to a decision rather than to project activities, and replaces R/A with Driver and Approver.",
     "useWhen": "Atlassian presents it for team decisions. Our advice: use it for one-off choices (tool selection, scope trade-offs) and keep RACI for delivery work.",
     "sources": [
      [
       "Atlassian Team Playbook: DACI",
       "https://www.atlassian.com/team-playbook/plays/daci"
      ],
      [
       "Wikipedia: Responsibility assignment matrix",
       "https://en.wikipedia.org/wiki/RACI_matrix"
      ]
     ],
     "caveat": "Wikipedia attributes DACI to Kendrick (2006), which we did not open. Atlassian's playbook quotes a McKinsey figure for DACI success that we could not trace to a study, so we do not use it. Note the clash: Waterloo's DRACI uses D for Decision, not Driver.",
     "example": [
      [
       "A",
       "D",
       "C",
       "",
       "I"
      ],
      [
       "I",
       "C",
       "A",
       "D",
       "C"
      ],
      [
       "",
       "A",
       "C",
       "D",
       "I"
      ],
      [
       "I",
       "A",
       "C",
       "D",
       "C"
      ],
      [
       "",
       "C",
       "",
       "D",
       "A"
      ],
      [
       "A",
       "D",
       "C",
       "C",
       "C"
      ],
      [
       "I",
       "C",
       "I",
       "D",
       "A"
      ]
     ]
    },
    {
     "id": "draci",
     "name": "DRACI (and DRASCI)",
     "letters": [
      [
       "D",
       "Decision",
       "Makes the decision and commits the organization to action."
      ],
      [
       "R",
       "Responsible",
       "Owns the problem or project and coordinates or does the work."
      ],
      [
       "A",
       "Accountable",
       "The person R answers to; signs off on the work."
      ],
      [
       "S",
       "Supportive (optional)",
       "Provides resources or supports implementation; adding it gives DRASCI."
      ],
      [
       "C",
       "Consulted",
       "Has the information or capability needed, consulted before the activity begins."
      ],
      [
       "I",
       "Informed",
       "Must be told the results but is not consulted."
      ]
     ],
     "rule": "One and only one A per process; resolve overlaps by splitting the process and resolve gaps by deciding which role owns it.",
     "changes": "Adds a Decision role in front of RACI.",
     "useWhen": "Our advice: use it when the decision itself needs a named owner separate from the person who delivers the work.",
     "sources": [
      [
       "University of Waterloo IST PMO: Identifying roles and responsibilities",
       "https://uwaterloo.ca/ist-project-management-office/tools-and-templates/tools/identifying-roles-and-responsibilities"
      ]
     ],
     "caveat": "Only the Waterloo guide describes it among our sources. Its D means Decision, whereas DACI's D means Driver.",
     "example": [
      [
       "D",
       "C",
       "A",
       "R",
       "I"
      ],
      [
       "D",
       "C",
       "A",
       "R",
       "C"
      ],
      [
       "",
       "A",
       "C",
       "R",
       "S"
      ],
      [
       "I",
       "A",
       "C",
       "R",
       "S"
      ],
      [
       "",
       "S",
       "",
       "R",
       "A"
      ],
      [
       "D",
       "A",
       "C",
       "R",
       "C"
      ],
      [
       "I",
       "C",
       "I",
       "R",
       "A"
      ]
     ]
    },
    {
     "id": "praci",
     "name": "PRACI",
     "letters": [
      [
       "P",
       "Participate",
       "Required to take part in preparing the task (inferred from the article's wording; it does not spell the letters out)."
      ],
      [
       "R",
       "Responsible",
       "Completes the task."
      ],
      [
       "A",
       "Accountable",
       "Answerable for the task; exactly one per task."
      ],
      [
       "C",
       "Consulted",
       "Input is sought."
      ],
      [
       "I",
       "Informed",
       "Kept updated."
      ]
     ],
     "rule": "Every task needs one A and one R; never more than one A.",
     "changes": "Adds P for people who must take part in preparing the work without being the R.",
     "useWhen": "Our advice: similar in spirit to RASCI's S; choose one or the other, not both.",
     "sources": [
      [
       "APM: The PRACI matrix (Robert Chapman, 1 May 2024)",
       "https://www.apm.org.uk/blog/the-praci-matrix-your-blueprint-for-realisation-of-a-project-s-objectives/"
      ]
     ],
     "caveat": "A single APM blog post; the letters are not formally defined there, so the P meaning is our reading. We found no second source.",
     "example": [
      [
       "A",
       "R",
       "C",
       "P",
       "I"
      ],
      [
       "I",
       "C",
       "A",
       "R",
       "P"
      ],
      [
       "",
       "A",
       "C",
       "R",
       "P"
      ],
      [
       "I",
       "A",
       "C",
       "R",
       "P"
      ],
      [
       "",
       "P",
       "",
       "R",
       "A"
      ],
      [
       "A",
       "R",
       "C",
       "P",
       "C"
      ],
      [
       "I",
       "P",
       "I",
       "R",
       "A"
      ]
     ]
    }
   ]
  },
  {
   "t": "list",
   "h": "Why use it",
   "i": [
    [
     "Clear ownership",
     "Giving every activity one Accountable person removes the gap where a task has no owner and the overlap where two people both think they decide; the University of Waterloo and Healthcare Improvement Scotland guidance both give this as the main rule."
    ],
    [
     "Gaps and overlaps become visible",
     "Waterloo describes checking the chart for gaps (no A) and overlaps (several As) and resolving them, for example by splitting a process into sub-processes."
    ],
    [
     "Role ambiguity is a known cost",
     "A meta-analysis by Tubré and Collins (2000) found a negative relationship between role ambiguity and job performance (rho = −.21), so making roles explicit addresses a documented problem; the study is about jobs, not RACI."
    ],
    [
     "Fewer wasted meetings",
     "Healthcare Improvement Scotland notes that stating who is Consulted and who is Informed helps prevent bottlenecks and unnecessary meetings."
    ],
    [
     "Capacity and stakeholder checks",
     "The same guidance suggests scanning for people with many assignments to spot overload, and using the matrix to make sure the right people are involved."
    ],
    [
     "A shared reference for governance",
     "The UK Teal Book recommends a RACI within the governance framework to show who is responsible, accountable, consulted or informed in decisions. PMBOK lists the responsibility assignment matrix as a standard resource planning tool."
    ]
   ]
  },
  {
   "t": "steps",
   "h": "How to use it",
   "i": [
    [
     "List activities and deliverables",
     "Write specific outputs and decisions such as “Produce solution design”, not vague areas such as “testing”; list them in the order they will happen so late-discovered work is less likely."
    ],
    [
     "List roles, not names",
     "Use roles across the top so the matrix survives staff changes; add names in a separate list."
    ],
    [
     "Assign the A first",
     "Give each row exactly one Accountable role; if two roles both seem accountable, split the row into smaller activities, as the Waterloo guidance advises."
    ],
    [
     "Assign the R",
     "Name at least one role that does the work; the A and R may be the same role when the work is small."
    ],
    [
     "Add C and I sparingly",
     "Include a role as Consulted only if its input changes the result, and as Informed only if it needs the outcome; every C adds waiting time."
    ],
    [
     "Run the checks",
     "Look for rows with no A, several As or no R, columns full of As, columns with no letters, and rows with many Cs (see Checks to run)."
    ],
    [
     "Validate with the people named",
     "Walk through the matrix together and confirm each person accepts their role; APM’s guidance warns about unconfirmed roles and consulting people too late."
    ],
    [
     "Publish and revisit",
     "Share it with the team and stakeholders, treat it as a live document, and review it at stage gates, when scope changes or when the team changes."
    ]
   ]
  },
  {
   "t": "table",
   "h": "Worked example",
   "head": [
    "Activity",
    "Sponsor",
    "Project manager",
    "Architect",
    "Team",
    "Ops"
   ],
   "rows": [
    [
     "Approve migration business case",
     "A",
     "R",
     "C",
     "",
     "I"
    ],
    [
     "Produce target service desk design",
     "I",
     "C",
     "A",
     "R",
     "C"
    ],
    [
     "Configure and migrate the platform",
     "",
     "A",
     "C",
     "R",
     "I"
    ],
    [
     "Pilot with one support group",
     "I",
     "A",
     "C",
     "R",
     "C"
    ],
    [
     "Train service desk agents",
     "",
     "C",
     "",
     "R",
     "A"
    ],
    [
     "Go-live decision",
     "A",
     "R",
     "C",
     "C",
     "C"
    ],
    [
     "Hand over to operations",
     "I",
     "C",
     "I",
     "R",
     "A"
    ]
   ]
  },
  {
   "t": "list",
   "h": "Checks to run",
   "i": [
    [
     "No A or several As",
     "Ownership is unclear; fix before work starts, or split the activity so each part has one owner."
    ],
    [
     "No R",
     "Nobody will do the work; add the role that will actually do it."
    ],
    [
     "Many Cs",
     "Decisions will be slow; reduce to the roles whose input really changes the result."
    ],
    [
     "Column full of As",
     "One role is a bottleneck; delegate or split the activities."
    ],
    [
     "Column with no letters",
     "Is that role needed on this project, or has it been forgotten in some rows?"
    ]
   ]
  },
  {
   "t": "dd",
   "h": "Dos and don’ts",
   "dos": [
    [
     "Do give each row exactly one A",
     "Waterloo, Healthcare Improvement Scotland, Oxford and PMI-style guidance all treat a single owner as the core rule."
    ],
    [
     "Do build it with the people named",
     "APM advises completing the matrix collaboratively and confirming that each person accepts the role, which avoids unpleasant surprises later."
    ],
    [
     "Do keep it a live document",
     "Healthcare Improvement Scotland recommends updating it as people change; review at stage gates."
    ],
    [
     "Do use it where ownership is genuinely unclear",
     "Large, cross-team or multi-supplier work benefits most; on a hybrid project keep a light RACI for governance and handoffs and let agile teams use their own accountabilities inside, stating where they meet, for example that the Product Owner is the A for backlog content."
    ],
    [
     "Do link it to decisions",
     "Pair it with RAPID or a delegation scheme for the few decisions that cross teams."
    ]
   ],
   "donts": [
    [
     "Don’t create it once and file it",
     "APM lists treating the matrix as a one-off as a common mistake; it goes out of date quickly."
    ],
    [
     "Don’t fill every cell",
     "Too many Cs and Is slow decisions and flood people with updates."
    ],
    [
     "Don’t list people instead of roles",
     "A matrix tied to names breaks when someone leaves."
    ],
    [
     "Don’t impose it on a small, mature Scrum team",
     "Practitioner sources argue a fixed matrix cuts against self-management; this is opinion, not tested evidence."
    ],
    [
     "Don’t assume it improves outcomes",
     "We found no study showing that using RACI itself improves project results; it is a clarity aid, not proof of performance."
    ]
   ]
  },
  {
   "t": "table",
   "h": "How PM frameworks approach RACI",
   "head": [
    "Framework",
    "How it assigns roles and responsibilities",
    "RACI link"
   ],
   "rows": [
    [
     "PMI / PMBOK",
     "Responsibility assignment matrices are a named tool in resource planning. RACI is the best-known format, alongside hierarchical and text-based charts.",
     "Direct: RACI is the standard example of a responsibility assignment matrix."
    ],
    [
     "PRINCE2",
     "Roles and responsibilities are written as role descriptions in the project management team structure. The Executive is the single point of accountability.",
     "Compatible: PRINCE2 does not prescribe a matrix, but teams often add a RACI for stage-level work."
    ],
    [
     "Scrum",
     "Three accountabilities: Product Owner, Scrum Master and Developers. The Developers plan and decide how the work is done, so no matrix is needed.",
     "Weak: the accountabilities replace RACI. One accountable owner per area, such as the Product Owner for the Product Backlog."
    ],
    [
     "SAFe",
     "Roles are defined per level: team, ART, solution and portfolio. One of its principles is to decentralize decision-making.",
     "Partial: useful for cross-ART work and governance, not a SAFe artifact."
    ],
    [
     "Kanban",
     "Roles are optional. Explicit policies on the board say who may do what at each stage.",
     "Weak: policies play the part of a matrix; a RACI can document handoffs between teams."
    ],
    [
     "ITIL",
     "Practices describe the roles involved, and organizations commonly add RACI matrices for process roles such as change and incident management.",
     "Common: a typical way to assign process roles, not mandated by ITIL."
    ]
   ]
  },
  {
   "t": "note",
   "h": "Source quality",
   "x": "The mechanics (one A, at least one R, roles not names, review the matrix) are consistent across PMI, APM, UK government, NHS Scotland and university guidance, so they are well supported as practice. Evidence that RACI improves project outcomes is thin: we found no empirical study of RACI use and the scholarly references are about role ambiguity, role clarity and responsibilities in general. We could not verify the origin of the technique (sources disagree), and we could not open the PMI blog post, the Cornell page and the SAGE article pages; for those we relied on search-result text, so check them before quoting. Atlassian’s DACI page is vendor material and its benefit claims are unverified. For the variants, no formal standard exists. RACI, RASCI, DACI, DRACI and PRACI are each described by at least one page we opened; RACI-VS, CAIRO and PARIS rest on Umbrex, Designing Buildings or Wikipedia alone, and the letters differ between sources, so check which meaning your organization uses. We left out RACI+F, RAVCI, RAEW and RACIQ because we could not find enough support."
  },
  {
   "t": "links",
   "h": "Sources",
   "i": [
    [
     "Identifying roles and responsibilities (DRACI)",
     "University of Waterloo IST Project Management Office. One A per activity, gaps and overlaps, optional Supportive and Decision roles.",
     "https://uwaterloo.ca/ist-project-management-office/tools-and-templates/tools/identifying-roles-and-responsibilities"
    ],
    [
     "The PRACI matrix: your blueprint for realisation of a project’s objectives",
     "Robert Chapman, APM (2024). Steps and common mistakes when building a RACI.",
     "https://www.apm.org.uk/blog/the-praci-matrix-your-blueprint-for-realisation-of-a-project-s-objectives/"
    ],
    [
     "RASCI matrix",
     "Healthcare Improvement Scotland. Tool page: live document, single Accountable, best for large or multi-partner projects.",
     "https://www.healthcareimprovementscotland.scot/improving-care/scottish-approach-to-change/tools-and-resources/tools-and-resources-library/rasci-matrix/"
    ],
    [
     "Teal Book, chapter 4: governance and management",
     "UK government project delivery guidance. Recommends a RACI in the governance framework and sets out SRO accountability and decision rights.",
     "https://projectdelivery.gov.uk/teal-book/home/part-a-project-delivery-in-government/chapter-4-governance-and-management/"
    ],
    [
     "Responsibility assignment matrix",
     "Wikipedia (secondary). Definitions of the letters and a list of variants; it gives no origin.",
     "https://en.wikipedia.org/wiki/RACI_matrix"
    ],
    [
     "RACI and RASCI definitions",
     "Cornell IT Service Management (read via search result only). RASCI adds a Support letter.",
     "https://it.cornell.edu/index.php/it-service-management/raci-and-rasci-definitions"
    ],
    [
     "Stakeholder management and RACI",
     "PMI blog (July 2026; page returned 403, search-result text only). Four roles for every task, one Accountable.",
     "https://www.pmi.org/blog/stakeholder-management-raci"
    ],
    [
     "DACI decision-making framework",
     "Atlassian Team Playbook (vendor). Driver, Approver, Contributors, Informed.",
     "https://www.atlassian.com/team-playbook/plays/daci"
    ],
    [
     "Umbrex: RASCI / RASCI-VS variants",
     "Defines RASCI and RASCI-VS (Verify, Sign-off) with when-to-use guidance; names no author and says origin is unknown.",
     "https://umbrex.com/resources/frameworks/organization-frameworks/rasci-rasci-vs-variants/"
    ],
    [
     "Designing Buildings: RACI matrix",
     "Defines RASCI, CAIRO, CAIROS, RACI-VS (Verifier, Signatory) and DACI; cites no source for the variants.",
     "https://www.designingbuildings.co.uk/wiki/RACI_matrix"
    ],
    [
     "Stakeholder Map: RACI chart",
     "Secondary summary of Smith and Erwin's Role & Responsibility Charting definitions of Consulted and Informed.",
     "https://www.stakeholdermap.com/business/raci-chart.html"
    ]
   ]
  },
  {
   "t": "links",
   "h": "Scholarly references",
   "i": [
    [
     "Jackson and Schuler (1985) Revisited: A Meta-Analysis of the Relationships Between Role Ambiguity, Role Conflict, and Job Performance",
     "Tubré and Collins (2000). Journal of Management 26(1), 155–169. Found a negative relationship between role ambiguity and job performance (rho = −.21); it studies jobs generally, not RACI.",
     "https://journals.sagepub.com/doi/10.1177/014920630002600104"
    ],
    [
     "A meta-analysis of work demand stressors and job performance: examining main and moderating effects",
     "Gilboa, Shirom, Fried and Cooper (2008). Personnel Psychology. Pooled many samples and found role ambiguity and role conflict negatively related to performance; much variance stayed unexplained.",
     "https://eprints.lancs.ac.uk/id/eprint/45119"
    ],
    [
     "Role Conflict and Ambiguity in Complex Organizations",
     "Rizzo, House and Lirtzman (1970). Administrative Science Quarterly 15(2), 150–163. The classic source of the role ambiguity and role conflict scales used in later studies; it does not test RACI.",
     "https://doi.org/10.2307/2391486"
    ],
    [
     "Betwixt and between: Role conflict, role ambiguity and role definition in project-based dual-leadership structures",
     "Ebbers and Wijnberg (2017). Human Relations. Film-industry study of project roles; shows ambiguity can also let people shape their roles, so clarity is not always a gain.",
     "https://journals.sagepub.com/doi/10.1177/0018726717692852"
    ],
    [
     "Roles and Responsibilities in Project Steering Committees",
     "Stoppels, Bosch-Rekveldt, Mooi and Bakker (2026). Open-access journal article (SAGE; TU Delft repository). Interviews found individual responsibilities in steering committees often ambiguous and not made explicit; qualitative evidence only.",
     "https://repository.tudelft.nl/record/uuid:f9bd8f16-04d1-4fcb-8a8c-b4c47f24bb5f"
    ],
    [
     "The centrality of communication norm alignment, role clarity, and trust in global project teams",
     "Links role clarity to team outcomes in global project teams (a search summary reported 218 workers in 33 teams); we did not read the full text, and it does not evaluate RACI. Henderson, Stackman and Lindekilde (2016), International Journal of Project Management 34, 1717–1730.",
     "https://doi.org/10.1016/j.ijproman.2016.09.012"
    ],
    [
     "Design and Validation of a RACI Matrix for Responsibility Management in Matrix Project Organisations",
     "Design-science study implementing a RACI matrix in three portfolios of one international delivery organization (2023-2024); we saw only the abstract, so findings and limits are unchecked, and one organization limits generalization. Michałek (2026), Proceedings of the 34th International Conference on Information Systems Development.",
     "https://doi.org/10.62036/isd.2026.118"
    ]
   ]
  }
 ],
 "related": [
  "rapid",
  "power-interest",
  "raid-log",
  "stakeholder-salience",
  "role-map",
  "pmbok",
  "prince2",
  "scrum",
  "safe"
 ]
};
const RAPID_PAGE = {
 "tagline": "How decisions are made: who recommends, who agrees, who decides.",
 "sections": [
  {
   "t": "p",
   "x": "RAPID is a decision-roles tool from Bain & Company, introduced by Paul Rogers and Marcia Blenko in “Who Has the D? How Clear Decision Roles Enhance Organizational Performance” (Harvard Business Review, January 2006) and developed in the Bain book Decide & Deliver (2010); RAPID is a registered trademark of Bain. Where RACI is about doing work, RAPID is about a specific decision. The five roles are Recommend, Agree, Perform, Input and Decide, and the letters are not in time order: Bain says it took liberties with the sequence to make a memorable acronym. Read from Bain’s guidance, a decision flows from a recommendation, shaped by Input, through any Agree sign-off to the single Decide, and then to Perform; Bain does not publish a fixed numbered sequence."
  },
  {
   "t": "list",
   "h": "The five roles",
   "i": [
    [
     "R – Recommend",
     "Leads the process: gathers facts and input and develops a recommendation for the decider. Bain says to assign one recommender per decision."
    ],
    [
     "A – Agree",
     "Must sign off before the recommendation can move forward, typically for legal, regulatory or compliance requirements. Use sparingly; if Recommend and Agree cannot reconcile, the Decide role settles it."
    ],
    [
     "P – Perform",
     "Carries out the decision once it is made. Bain advises naming performers promptly so execution is not delayed."
    ],
    [
     "I – Input",
     "Provides expertise, facts and views, including people affected by or involved in execution. Can shape the recommendation but cannot veto it."
    ],
    [
     "D – Decide",
     "Makes the final call and commits the organization to act. Bain says each decision should have only one decider."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Why use it",
   "i": [
    [
     "Unclear decision ownership stalls organizations",
     "Rogers and Blenko (2006) argue that ambiguity over who is accountable for which decisions is a common reason decisions stall, using an automaker where marketing and product development each thought they owned feature and color choices."
    ],
    [
     "One decider means single-point accountability",
     "Bain says a single D avoids the tug-of-war when two people think they have the final say and the stall when nobody does."
    ],
    [
     "It separates opinion from veto",
     "Input is heard but not binding, and Agree is limited to real requirements, so more voices can be involved without turning into consensus."
    ],
    [
     "It speeds execution",
     "Bain says to assign the Perform role promptly after a decision, so the move from decision to action does not drift."
    ],
    [
     "It targets the decisions that matter",
     "Bain advises starting with high-value or high-frequency decisions and not formalizing every choice."
    ],
    [
     "Bain reports a link to performance (vendor data)",
     "Bain says companies with high decision effectiveness outperform on revenue, earnings and shareholder return over five years and that few survey respondents say their decision roles are clear; the comparison method is not published, so treat it as vendor evidence."
    ]
   ]
  },
  {
   "t": "steps",
   "h": "How to use it",
   "i": [
    [
     "Pick the decisions that matter",
     "Choose recurring or high-impact decisions such as vendor selection, scope change or go-live; skip routine choices."
    ],
    [
     "Name one Decide per decision",
     "Write a single role as the decider; if a group must decide, agree up front how disagreement is resolved, for example majority vote or chair’s casting vote."
    ],
    [
     "Name one Recommend",
     "Choose someone the decider trusts and who can engage stakeholders quickly; Bain warns that even two recommenders is too many."
    ],
    [
     "Align Recommend and Decide early",
     "Agree context, criteria, timing and the inputs needed before the recommendation is built, as Bain describes."
    ],
    [
     "Limit Agree to real vetoes",
     "Add an Agree only for mandatory requirements such as legal or security, and narrow its scope; Bain notes many decisions need no Agree at all."
    ],
    [
     "Choose Input deliberately",
     "Include the people who know the facts or who will be affected, and keep the list short; Bain warns that dozens of unneeded people clog the process."
    ],
    [
     "Set the order and escalation",
     "Agree should come before the decision, not after; state how a block by Agree escalates and by when."
    ],
    [
     "Decide, communicate, perform",
     "The Decide role announces the decision and rationale, Perform roles are named promptly, and the roles are revisited after bad decisions."
    ]
   ]
  },
  {
   "t": "table",
   "h": "Worked example",
   "head": [
    "Decision",
    "Recommend",
    "Agree",
    "Input",
    "Decide",
    "Perform"
   ],
   "rows": [
    [
     "Select the ticketing platform vendor",
     "Architect",
     "Security",
     "Service desk manager, Legal",
     "Sponsor",
     "Project manager"
    ],
    [
     "Approve how to migrate historic tickets",
     "Architect",
     "Legal",
     "Service desk manager",
     "Project manager",
     "Vendor"
    ],
    [
     "Set the cut-over date",
     "Project manager",
     "–",
     "Service desk manager, Vendor",
     "Sponsor",
     "Service desk manager"
    ],
    [
     "Accept a scope change to add a chat channel",
     "Project manager",
     "Security",
     "Architect, Vendor",
     "Sponsor",
     "Vendor"
    ],
    [
     "Go-live decision",
     "Project manager",
     "Security",
     "Service desk manager, Architect",
     "Sponsor",
     "Service desk manager"
    ]
   ]
  },
  {
   "t": "list",
   "h": "RAPID or RACI?",
   "i": [
    [
     "Use RACI",
     "For activities and deliverables: who works on what, with one Accountable per row."
    ],
    [
     "Use RAPID",
     "For decisions: scope changes, go-live, vendor selection, budget release. One D replaces the several voices that can pull a decision apart."
    ],
    [
     "Use both",
     "On governance-heavy projects; link each RAPID decision to the A in the RACI, and add the decision to the RACI as an activity if it recurs."
    ],
    [
     "Try a lighter option for team decisions",
     "DACI (Driver, Approver, Contributors, Informed) is Atlassian’s alternative for team-level decisions; it is vendor material and its benefit claims are unverified."
    ]
   ]
  },
  {
   "t": "dd",
   "h": "Dos and don’ts",
   "dos": [
    [
     "Do give each decision one D",
     "Bain’s core rule: single-point accountability prevents tug-of-war and stalls."
    ],
    [
     "Do keep Agree rare and narrow",
     "Bain says many decisions need no A, and late vetoes undermine the decider."
    ],
    [
     "Do align Recommend and Decide before work starts",
     "Bain says early agreement on parameters saves rework later."
    ],
    [
     "Do name Perform early and include Input from those who execute",
     "Bain’s Intel example shows decisions that left out the right people did not stick."
    ],
    [
     "Do start with a few high-value decisions",
     "Bain advises focusing where clarity pays off most, then reusing the roles."
    ]
   ],
   "donts": [
    [
     "Don’t assign two Recommends or two Decides",
     "Bain says even two Rs is too many and several Ds make decisions a tug-of-war."
    ],
    [
     "Don’t treat Input as consensus",
     "Bain says Input can inform but not veto; inviting everyone slows the decision without improving quality."
    ],
    [
     "Don’t let Agree arrive after the decision",
     "Bain says agreement should come before the decision."
    ],
    [
     "Don’t assume the tool makes people decisive",
     "Bain itself says an indecisive decision maker can ruin any good system."
    ],
    [
     "Don’t formalize every decision",
     "Bain advises not assigning RAPID roles unless the decision’s value justifies it."
    ]
   ]
  },
  {
   "t": "table",
   "h": "How PM frameworks approach decisions",
   "head": [
    "Framework",
    "How decisions are made",
    "Closest RAPID link"
   ],
   "rows": [
    [
     "PMI / PMBOK",
     "Decisions on changes go through integrated change control, often a change control board. The guide also lists decision-making techniques such as voting and autocratic decisions.",
     "Change control board is close to A or D; the sponsor or board is the D. RAPID itself is not part of PMBOK."
    ],
    [
     "PRINCE2",
     "The Project Board decides at stage boundaries. Management by exception delegates decisions within tolerances, and a Change Authority can hold delegated change decisions.",
     "Executive = D; Senior User and Senior Supplier approve, close to A; Project Manager = R; Team Manager = P."
    ],
    [
     "Scrum",
     "Decision rights are built in. The Product Owner decides on the Product Backlog and can cancel a Sprint, and the Developers decide how to build and what fits in the Sprint.",
     "One D per area: Product Owner for what and why, Developers for how. The Scrum Master has no say over the content."
    ],
    [
     "SAFe",
     "Decentralize most decisions; centralize those that are strategic, infrequent, long-lasting or need economies of scale. Epics are approved by Lean Portfolio Management; features are owned by Product Management.",
     "D differs by level: LPM for epics, Product Management for features, teams for stories."
    ],
    [
     "Kanban",
     "Decisions sit with the team at the point of work, within explicit policies. A replenishment meeting decides what enters the workflow.",
     "Replenishment decider = D for what to pull; policies pre-agree the rest."
    ],
    [
     "ITIL",
     "Change enablement uses a change authority matched to the type and risk of the change: standard, normal or emergency. A change advisory board advises.",
     "Change authority = D; change advisory board = I or A, depending on its mandate."
    ]
   ]
  },
  {
   "t": "note",
   "h": "Source quality",
   "x": "What RAPID is and how each role works is well documented, but almost entirely by Bain itself (its RAPID page, Decision Insights articles, the HBR summary and Decide & Deliver). We could read Bain’s online pages; the full HBR article is behind a subscription and we could not read it, and we could not open the book text. Bain’s performance claims come from its own survey data and client work with no published method, and we found no independent peer-reviewed evaluation of RAPID itself and no independent critique. The scholarly references show that decision rights matter in projects (for example Tiwana 2009), not that RAPID works. Scrum and Kanban already place decision rights in roles and policies, so RAPID adds most where decisions cross teams or levels."
  },
  {
   "t": "links",
   "h": "Sources",
   "i": [
    [
     "RAPID Decision Making Framework",
     "Bain & Company. Official description of the five roles, one recommender, one decider and when to use it.",
     "https://www.bain.com/insights/rapid-decision-making/"
    ],
    [
     "Who has the D? How clear decision roles enhance organizational performance",
     "Bain & Company summary of the 2006 Harvard Business Review article by Rogers and Blenko; full text requires subscription.",
     "https://www.bain.com/insights/who-has-d-how-clear-decision-roles-enhance-organizational-performance/"
    ],
    [
     "Decision Insights 10: Great decisions are not a solo performance",
     "Bain & Company. Too many recommenders, inputs, agrees and deciders; agree before the decision.",
     "https://www.bain.com/insights/decision-insights-10-great-decisions-not-a-solo-performance/"
    ],
    [
     "Decision Insights 3: Make decisions work",
     "Bain & Company. Role descriptions, the note on acronym sequence and Intel and Hospira examples.",
     "https://www.bain.com/insights/decision-insights-3-make-decisions-work"
    ],
    [
     "Decision effectiveness",
     "Bain & Company (vendor). Its claims on financial outperformance of high decision-effectiveness companies; method not published.",
     "https://www.bain.com/consulting-services/organization/decision-effectiveness"
    ],
    [
     "Decide & Deliver",
     "Bain & Company book page: Blenko, Mankins and Rogers (2010), Harvard Business Review Press.",
     "https://www.bain.com/it/insights/books/decide-and-deliver/"
    ],
    [
     "Teal Book, chapter 4: governance and management",
     "UK government. Decision authority follows the delivery hierarchy and delegated limits; approval, authorisation and agreement are distinguished.",
     "https://projectdelivery.gov.uk/teal-book/home/part-a-project-delivery-in-government/chapter-4-governance-and-management/"
    ],
    [
     "DACI decision-making framework",
     "Atlassian Team Playbook (vendor). Driver, Approver, Contributors, Informed.",
     "https://www.atlassian.com/team-playbook/plays/daci"
    ]
   ]
  },
  {
   "t": "links",
   "h": "Scholarly references",
   "i": [
    [
     "Who Has the D? How Clear Decision Roles Enhance Organizational Performance",
     "Rogers and Blenko (2006). Harvard Business Review, January 2006. Introduces RAPID; practitioner article by Bain partners, not an empirical test. Bain summary page linked.",
     "https://www.bain.com/insights/who-has-d-how-clear-decision-roles-enhance-organizational-performance/"
    ],
    [
     "Decide and Deliver: 5 Steps to Breakthrough Performance in Your Organization",
     "Blenko, Mankins and Rogers (2010). Harvard Business Review Press. Bain’s book-length treatment of RAPID; authored by Bain consultants.",
     "https://www.bain.com/it/insights/books/decide-and-deliver/"
    ],
    [
     "Governance-Knowledge Fit in Systems Development Projects",
     "Tiwana (2009). Information Systems Research 20(2), 180–197. Study of 89 projects separating decision control rights from decision management rights; shows decision rights affect project performance, but it does not test RAPID.",
     "https://ideas.repec.org/a/inm/orisre/v20y2009i2p180-197.html"
    ],
    [
     "Decision-making over the project life cycle: an analytical hierarchy approach",
     "Mian and Dai (1999). Project Management Journal 30(1), 40–52. Applies the Analytic Hierarchy Process to project life-cycle decisions; about decision technique, not decision roles.",
     "https://www.pmi.org/learning/library/project-lifecycle-decision-making-2029"
    ],
    [
     "Contract amendments: for better or for worse?",
     "Malatesta and Smith (2019). International Journal of Public Sector Management. Examines 258 government-business contracts for whether giving decision rights to the party with relevant expertise helps later changes; context is contracts, not projects.",
     "https://doi.org/10.1108/IJPSM-06-2018-0141"
    ],
    [
     "Roles and Responsibilities in Project Steering Committees",
     "Stoppels, Bosch-Rekveldt, Mooi and Bakker (2026). Open-access journal article (SAGE; TU Delft repository). Interviews found steering-committee responsibilities often ambiguous; qualitative evidence only.",
     "https://repository.tudelft.nl/record/uuid:f9bd8f16-04d1-4fcb-8a8c-b4c47f24bb5f"
    ]
   ]
  }
 ],
 "related": [
  "raci",
  "pmo-governance",
  "power-interest",
  "stakeholder-salience",
  "role-map",
  "pmbok",
  "prince2",
  "scrum",
  "safe"
 ]
};
Object.assign(TOPICS.raci, RACI_PAGE);
Object.assign(TOPICS.rapid, RAPID_PAGE);
