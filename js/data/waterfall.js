"use strict";
/* ---------- Waterfall model: page, glossary, comparison columns and per-organization rows ----------
   Everything here is a patch on data defined in the other data files, so it can be applied to the
   English data (at load) and to the Chinese data (in i18n-apply.js) in exactly the same way.
   Pairs are [English, Chinese]. */
const WF_CMP = {
  roleMap: [ /* Waterfall column of "Roles across frameworks", one cell per row (same order) */
    ["Sponsor or customer who approves the requirements and funds each phase", "发起人或客户，批准需求并为各阶段提供资金"],
    ["Steering committee or phase-gate review board", "指导委员会或阶段关口评审委员会"],
    ["≈ Business analysts and user representatives, mainly during requirements and acceptance", "≈ 业务分析师和用户代表，主要参与需求和验收阶段"],
    ["Contractor or vendor project lead named in the contract", "合同中指定的承包商或供应商项目负责人"],
    ["Project manager", "项目经理"],
    ["– Not defined; a process group or quality office may set the method", "– 未定义；可由流程组或质量办公室制定方法"],
    ["Phase or team lead (analysis, design, build, test)", "阶段或团队负责人（分析、设计、构建、测试）"],
    ["Analysts, designers, developers and testers working phase by phase", "按阶段工作的分析师、设计师、开发人员和测试人员"],
    ["Quality assurance and, on large programmes, independent verification and validation (IV&V)", "质量保证；大型项目群还有独立验证与确认（IV&V）"],
    ["Project office and configuration manager", "项目办公室和配置管理员"],
    ["Change control board", "变更控制委员会"],
    ["Chief architect or design review board", "首席架构师或设计评审委员会"]],
  raidMap: [ /* Risks, Assumptions, Issues, Dependencies */
    ["Risk register and risk management plan; risks are assessed at each phase gate. Late integration and testing can hide risk until the end", "风险登记册和风险管理计划；在每个阶段关口评估风险。集成和测试靠后，会让风险拖到末期才暴露"],
    ["Recorded in the requirements specification and the plan; validated at phase reviews", "记录在需求规格说明和计划中；在阶段评审时验证"],
    ["Issue log with escalation to the project manager or steering committee; changes go to the change control board", "问题日志，上报至项目经理或指导委员会；变更提交变更控制委员会"],
    ["Logical relationships in the schedule network, plus hand-offs between phases and with external suppliers", "进度网络中的逻辑关系，以及阶段之间和与外部供应商之间的交接"]],
  raci: [ "Waterfall model", "Roles are fixed per phase in the project plan and contract: sponsor, project manager, analysts, designers, developers, testers and a change control board. Named approvers sign off to close each phase.", "Natural fit: a RACI matrix per phase or deliverable is a standard waterfall artefact.",
          "瀑布模型", "角色按阶段固定在项目计划和合同中：发起人、项目经理、分析师、设计师、开发人员、测试人员和变更控制委员会。由指定的批准人签字后，该阶段才算结束。", "天然契合：按阶段或可交付成果制定 RACI 矩阵，是瀑布式项目的标准工件。"],
  rapid: [ "Waterfall model", "Decisions are made at phase gates and by the change control board; the sponsor or steering committee approves baselines and each phase sign-off.", "Sponsor or steering committee = D; change control board = A (agrees changes); project manager = R; phase teams = P; subject experts = I.",
           "瀑布模型", "决策在阶段关口和变更控制委员会做出；发起人或指导委员会批准基线和每个阶段的签字。", "发起人或指导委员会 = D；变更控制委员会 = A（同意变更）；项目经理 = R；各阶段团队 = P；领域专家 = I。"],
  compare: [ ["Waterfall model", "waterfall", "Stable, well-understood requirements; fixed-scope contracts; regulated, hardware and construction work", "Full plan up front, then sequential phases with sign-off gates", "Sponsor, project manager, analysts, testers, change control board", "Formal change control against baselines"],
             ["瀑布模型", "waterfall", "需求稳定且明确；固定范围合同；受监管行业、硬件和建筑工程", "先完成完整计划，再按顺序推进各阶段，并设签字关口", "发起人、项目经理、分析师、测试人员、变更控制委员会", "基于基线的正式变更控制"] ],
  rolemapLabel: ["Waterfall", "瀑布模型"], /* column heading in the role and RAID maps */
  related: { pmbok: 1, prince2: 1, scrum: 1, kanban: 1, risk: 1, raci: 1, "pmo-governance": 1, "role-map": 1, "raid-map": 1 }
};

/** Apply the comparison patches to a TOPICS-shaped object (English: lang 0, Chinese: lang 1). */
function applyWfPatch(T, CMP, lang, ORG) {
  const rm = T["role-map"].sections.find(s => s.t === "rolemap");
  rm.cols.unshift(WF_CMP.rolemapLabel[lang]); rm.links.unshift("waterfall");
  rm.rows.forEach((r, i) => r.splice(2, 0, WF_CMP.roleMap[i][lang]));
  const ra = T["raid-map"].sections.find(s => s.t === "rolemap");
  ra.cols.unshift(WF_CMP.rolemapLabel[lang]); ra.links.unshift("waterfall");
  ra.rows.forEach((r, i) => r.splice(2, 0, WF_CMP.raidMap[i][lang]));
  const tbl = id => T[id].sections.filter(s => s.t === "table").pop();
  tbl("raci").rows.unshift(WF_CMP.raci.slice(lang * 3, lang * 3 + 3));
  tbl("rapid").rows.unshift(WF_CMP.rapid.slice(lang * 3, lang * 3 + 3));
  Object.keys(WF_CMP.related).forEach(id => { if (T[id] && !T[id].related.includes("waterfall")) T[id].related.push("waterfall"); });
  CMP.unshift(WF_CMP.compare[lang]);
  /* Per-organization waterfall rows: a table row, framework rating, extra sources and a caveat. */
  Object.entries(ORG).forEach(([id, o]) => {
    const t = T[id]; if (!t) return;
    if (o.fw > 0) t.bp.fw["Waterfall"] = o.fw;
    const L = o[lang === 0 ? "en" : "zh"]; if (!L) return;
    t.sections.find(s => s.t === "table").rows.push(L.row);
    const src = t.sections.find(s => s.t === "links");
    (L.sources || []).forEach(s => src.i.push(s));
    if (L.note) { const n = t.sections.find(s => s.t === "note"); n.x = n.x + " " + L.note; }
  });
}

/* ===== generated from the research files ===== */
const WF_TOPIC = {
 "group": "frameworks",
 "title": "Waterfall model",
 "tagline": "Plan and deliver in sequential, gated phases: requirements, design, build, test, deploy, with change controlled against a baseline.",
 "sections": [
  {
   "t": "p",
   "x": "The waterfall model organizes a project as a sequence of phases, each completed and approved before the next begins, with a heavy emphasis on up-front requirements, design documents and formal change control. The underlying phase sequence was described by Herbert Benington in a paper adapted from a June 1956 symposium talk on programming the SAGE air-defense system (published in 1983 in the Annals of the History of Computing); that paper does not use the word “waterfall”. Winston Royce’s 1970 paper “Managing the Development of Large Software Systems” is the one usually cited for the diagram, but it is widely noted that he called the plain sequential flow risky and recommended further steps, including iteration and customer involvement, to reduce that risk. The name “waterfall” is generally traced to Bell and Thayer (1976), although even that attribution is described as needing a better source. The US Department of Defense gave the approach wide reach by adopting it in DOD-STD-2167 (1985), and the same sequential logic was long used in construction, manufacturing, engineering and government contracting. In PMBOK terms, waterfall is the best-known example of a predictive life cycle, where scope, schedule and cost are defined early; “predictive” is the broader category and “waterfall” is one specific, document-driven way of doing it. What is not well documented is any single official definition: there is no one standard that defines “the” waterfall model, so practices vary by organization."
  },
  {
   "t": "steps",
   "h": "Phases",
   "i": [
    [
     "1. Requirements",
     "Elicit and document what the system must do; deliverable is an approved requirements specification, and the exit gate is customer and sponsor sign-off."
    ],
    [
     "2. System design",
     "Translate requirements into architecture and detailed design; deliverables are design documents, and the gate is a design review (for example preliminary and critical design review)."
    ],
    [
     "3. Implementation",
     "Build the components against the approved design; deliverable is unit-tested code or built components, and the gate is completion of the build and code or construction review."
    ],
    [
     "4. Integration and testing",
     "Combine components and verify the whole against the specification; deliverables are test results and defect reports, and the gate is passing the agreed test exit criteria."
    ],
    [
     "5. Acceptance",
     "The customer validates the result against the requirements; deliverable is the acceptance test report, and the gate is formal acceptance sign-off."
    ],
    [
     "6. Deployment",
     "Install, migrate and hand over to operations with training; deliverables are the release, runbooks and handover pack, and the gate is go-live approval and handover acceptance."
    ],
    [
     "7. Maintenance and closure",
     "Fix defects, support the live system and close the project; deliverables are the lessons-learned report and final project report, and the gate is project closure approval."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Principles and characteristics",
   "i": [
    [
     "Sequential phases",
     "Work flows in one direction, and a phase starts only when the previous one has met its exit criteria."
    ],
    [
     "Documentation-driven",
     "Each phase produces approved documents that act as the contract for the next phase and the memory of the project."
    ],
    [
     "Phase gates and sign-offs",
     "Formal reviews with named approvers decide whether the project may move on."
    ],
    [
     "Baselines and formal change control",
     "Approved scope, schedule and cost are baselined, and any change goes through a documented change request process."
    ],
    [
     "Up-front planning and estimating",
     "The whole scope is planned at the start, so budget and deadline can be committed early."
    ],
    [
     "Late integration and testing",
     "Testing and customer validation happen late, so misunderstandings in requirements may surface only then."
    ],
    [
     "Contract-friendly fixed scope",
     "A specified scope and price suit fixed-price contracts and procurement rules."
    ],
    [
     "Specialized, handed-off roles",
     "Analysts, designers, developers and testers work in turn, with documents as the handoff."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Roles",
   "i": [
    [
     "Sponsor and customer",
     "Fund the project, approve requirements and gates, and perform acceptance."
    ],
    [
     "Project manager",
     "Plans, schedules, tracks against the baseline, manages risk and runs the gates."
    ],
    [
     "Business analyst",
     "Elicits, documents and maintains the requirements."
    ],
    [
     "Architect and designer",
     "Produce the system and detailed design and keep it consistent with the requirements."
    ],
    [
     "Developers",
     "Build the components to the approved design."
    ],
    [
     "Testers",
     "Plan and run test cases against the requirements."
    ],
    [
     "Quality assurance and independent verification and validation",
     "Check that the process and products meet standards, often independently of the project team."
    ],
    [
     "Change control board",
     "Reviews and approves or rejects changes to the baseline."
    ],
    [
     "Configuration manager",
     "Controls versions of documents and code and records which baseline is current."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Key artefacts",
   "i": [
    [
     "Requirements specification",
     "The approved statement of what the system must do, the main input to design and test."
    ],
    [
     "Design documents",
     "Architecture and detailed design that the build must follow."
    ],
    [
     "Work breakdown structure",
     "Decomposition of the whole scope into deliverables and work packages."
    ],
    [
     "Gantt chart and schedule baseline",
     "The planned sequence, durations and critical path against which progress is measured."
    ],
    [
     "Test plan",
     "Strategy, cases and exit criteria for verification and acceptance."
    ],
    [
     "Requirements traceability matrix",
     "Links each requirement to its design element and test case."
    ],
    [
     "Change log and change requests",
     "The record of proposed, approved and rejected changes to the baseline."
    ],
    [
     "Risk register",
     "The list of risks with owners and responses, reviewed at each gate."
    ],
    [
     "Acceptance certificate",
     "The signed confirmation that the customer accepts the delivered result."
    ]
   ]
  },
  {
   "t": "table",
   "h": "Waterfall compared with other approaches",
   "head": [
    "Aspect",
    "Waterfall",
    "Agile / Scrum",
    "PRINCE2"
   ],
   "rows": [
    [
     "Planning",
     "Detailed plan for the whole scope up front.",
     "Rolling plans; each sprint is planned just before it starts.",
     "Project plan plus stage plans, with detailed planning one stage at a time."
    ],
    [
     "Requirements",
     "Fixed and documented early, then baselined.",
     "Evolve in a prioritized backlog.",
     "Captured in a business case and product descriptions, changeable through controls."
    ],
    [
     "Change",
     "Formal change requests against the baseline.",
     "Welcomed between sprints through backlog reordering.",
     "Controlled through the change control approach and exception management."
    ],
    [
     "Feedback",
     "Late, mainly at testing and acceptance.",
     "Every sprint through review and retrospective.",
     "At end-stage assessments and board decisions."
    ],
    [
     "Risk",
     "Analyzed up front and reviewed at gates; integration risk is deferred.",
     "Reduced by short increments and working software.",
     "Risk register managed continuously, reviewed at stage boundaries."
    ],
    [
     "Documentation",
     "Extensive, approval-based.",
     "Just enough, favoring working software.",
     "Defined management products, tailorable."
    ],
    [
     "Delivery",
     "Single main delivery at the end of the sequence.",
     "Working increments every sprint.",
     "Products delivered per stage; the method does not fix an engineering life cycle."
    ],
    [
     "Customer involvement",
     "At requirements, gates and acceptance.",
     "Continuous through the product owner.",
     "Through the project board at stage gates."
    ],
    [
     "Best fit",
     "Stable, well-understood scope, regulation, fixed-price contracts.",
     "Uncertain, evolving products.",
     "Governed projects needing clear control and stage decisions."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Variants and related models",
   "i": [
    [
     "V-model",
     "Pairs each design phase with a matching test level (for example requirements with acceptance test), so test planning starts early; common in systems and safety-related engineering."
    ],
    [
     "Royce’s modified waterfall",
     "Royce’s own recommendations: iterate between adjacent phases, document the design, plan testing, involve the customer and consider building a pilot version first."
    ],
    [
     "Incremental or phased delivery",
     "Runs the sequential flow repeatedly for successive releases, delivering value earlier while keeping gates."
    ],
    [
     "Spiral model",
     "Boehm’s risk-driven model (1988) that cycles through objectives, risk analysis, development and review, and treats waterfall as one possible outcome."
    ],
    [
     "Stage-gate",
     "Gated, decision-driven process, common in product development, with go or kill reviews between stages."
    ],
    [
     "Water-scrum-fall",
     "A hybrid in which planning and requirements are done up front, delivery is done in Scrum sprints, and formal testing and release follow; described by Forrester in 2011 as common in organizations adopting agile."
    ]
   ]
  },
  {
   "t": "list",
   "h": "How waterfall handles RAID",
   "i": [
    [
     "Risks",
     "Identified in the planning phase, recorded in a risk register with owners and responses, and reviewed at each phase gate; a risk-heavy late-integration stage is a known weak point."
    ],
    [
     "Assumptions",
     "Written into the requirements and plan, then validated at gates; an assumption proved wrong is handled as a change request when it moves the baseline."
    ],
    [
     "Issues",
     "Logged and escalated through the project manager and sponsor; issues that need scope, cost or date changes go to the change control board."
    ],
    [
     "Dependencies",
     "Mapped in the schedule and WBS (predecessor links, critical path) and tracked with suppliers and other projects through contracts and interface agreements."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Strengths and limits",
   "i": [
    [
     "Strength: clarity and control",
     "Scope, milestones and approvals are explicit, which helps governance, audit and fixed-price contracts."
    ],
    [
     "Strength: traceability",
     "Documented requirements and design support regulated, safety-critical and multi-vendor work."
    ],
    [
     "Strength: planning certainty",
     "Early planning gives a baseline for cost, staffing and procurement."
    ],
    [
     "Limit: late feedback",
     "Customers see working results late, so wrong requirements are costly to discover; Boehm’s 1981 work is often cited for the idea that defects cost more to fix the later they are found."
    ],
    [
     "Limit: contested evidence on cost of change",
     "A 2016 study by Menzies and colleagues reported no evidence for that delayed-issue effect in the data they examined, so treat the cost curve as a heuristic rather than a law."
    ],
    [
     "Limit: change is expensive",
     "Formal change control protects the baseline but slows response to new information."
    ],
    [
     "Limit: practice versus belief",
     "A case study at Ericsson (Petersen, Wohlin and Baca, 2009) compared problems claimed in the literature about waterfall with problems observed in practice; check it before assuming the textbook criticisms apply to your context."
    ]
   ]
  },
  {
   "t": "list",
   "h": "When it fits",
   "i": [
    [
     "Good fit",
     "Stable, well-understood requirements; regulated or safety-critical work needing documentation; construction and hardware where rework is physically costly; fixed-price contracts; and sponsors who need milestone-based control."
    ],
    [
     "Watch out",
     "Novel products, uncertain needs, and fast-changing markets; long phases without working output; and gates that become paperwork. Consider incremental delivery, a V-model with early test design, or a hybrid."
    ]
   ]
  },
  {
   "t": "note",
   "h": "A common misunderstanding",
   "x": "Waterfall is often said to have been invented by Royce and recommended by him. His 1970 paper presented the simple sequential flow as a starting point, called that implementation risky and inviting failure, and proposed additional steps, including iteration with adjacent phases, to reduce the risk; the word “waterfall” does not appear in it as far as the commonly cited copy shows, and its use is generally traced to later authors. A second confusion is treating “waterfall” and “predictive” as identical: PMBOK-style predictive life cycles define scope, schedule and cost early, and waterfall is a well-known example, but a predictive project can include phased delivery, stage gates or limited iteration, and PMI sources do not treat the word waterfall as a formal category."
  },
  {
   "t": "links",
   "h": "Sources",
   "i": [
    [
     "Managing the Development of Large Software Systems (Royce, 1970)",
     "Winston W. Royce, Proceedings of IEEE WESCON, August 1970; the paper usually cited for the sequential diagram. Copy hosted at the Hebrew University course page.",
     "https://cs.huji.ac.il/~feit/sem/se09/Waterfall.pdf"
    ],
    [
     "Production of Large Computer Programs (Benington, 1956/1983)",
     "Herbert D. Benington, Annals of the History of Computing 5(4), 1983, adapted from a June 1956 symposium talk on SAGE; copy hosted by Mosaic Projects.",
     "https://mail.mosaicprojects.com.au/PDF-Gen/Benington_-_Production_of_Large_Computer_Programs.pdf"
    ],
    [
     "Software Requirements: Are They Really a Problem?",
     "Thomas E. Bell and T. A. Thayer (TRW), ICSE 1976, pp. 61-68; the paper generally credited with the first use of the name waterfall (bibliographic record).",
     "https://dblp1.uni-trier.de/rec/conf/icse/BellT76.html"
    ],
    [
     "DOD-STD-2167A",
     "Overview of the US Department of Defense software development standards of 1985 and 1988, and their successor MIL-STD-498 (secondary source; check the standard itself).",
     "https://en.wikipedia.org/wiki/DOD-STD-2167A"
    ],
    [
     "A Spiral Model of Software Development and Enhancement",
     "Barry W. Boehm, IEEE Computer 21(5), 1988; reviews waterfall and other process models and proposes a risk-driven alternative.",
     "https://sebokwiki.org/wiki/A_Spiral_Model_of_Software_Development_and_Enhancement"
    ],
    [
     "The Waterfall Model in Large-Scale Development",
     "Petersen, Wohlin and Baca (2009), PROFES 2009, Springer; case study at Ericsson comparing literature claims with observed practice.",
     "https://link.springer.com/chapter/10.1007/978-3-642-02152-7_29"
    ],
    [
     "Are Delayed Issues Harder to Resolve? Revisiting Cost-to-Fix of Defects throughout the Lifecycle",
     "Menzies and colleagues (2016), arXiv; revisits the cost-of-change claim and reports no evidence for the delayed-issue effect.",
     "https://arxiv.org/pdf/1609.04886"
    ],
    [
     "Water-Scrum-Fall Is The Reality Of Agile For Most Organizations Today",
     "West, Gilpin, Grant and Anderson (2011), Forrester Research report (paywalled; summary seen).",
     "https://www.forrester.com/report/water-scrum-fall-is-the-reality-of-agile-for-most-organizations-today/RES60109"
    ]
   ]
  }
 ],
 "related": [
  "pmbok",
  "prince2",
  "scrum",
  "kanban",
  "raci",
  "risk",
  "pmo-governance"
 ]
};
/* Glossary: the Waterfall glossary joins the concept glossaries (merged in glossary-init.js). */
const WF_GLOSSARY = {
 "sources": {
  "R": {
   "s": "Royce 1970",
   "t": "Managing the Development of Large Software Systems",
   "p": "Proceedings of IEEE WESCON, August 1970",
   "u": "https://cs.huji.ac.il/~feit/sem/se09/Waterfall.pdf"
  },
  "B": {
   "s": "Benington 1983",
   "t": "Production of Large Computer Programs",
   "p": "Annals of the History of Computing 5(4), 1983 (talk of 1956)",
   "u": "https://mail.mosaicprojects.com.au/PDF-Gen/Benington_-_Production_of_Large_Computer_Programs.pdf"
  },
  "BT": {
   "s": "Bell and Thayer 1976",
   "t": "Software Requirements: Are They Really a Problem?",
   "p": "ICSE 1976, pp. 61-68",
   "u": "https://dblp1.uni-trier.de/rec/conf/icse/BellT76.html"
  },
  "D": {
   "s": "DOD-STD-2167A",
   "t": "DOD-STD-2167A Defense Systems Software Development (overview)",
   "p": "US Department of Defense, 1988; overview page",
   "u": "https://en.wikipedia.org/wiki/DOD-STD-2167A"
  },
  "S": {
   "s": "Boehm 1988",
   "t": "A Spiral Model of Software Development and Enhancement",
   "p": "IEEE Computer 21(5), 1988",
   "u": "https://sebokwiki.org/wiki/A_Spiral_Model_of_Software_Development_and_Enhancement"
  },
  "F": {
   "s": "West et al. 2011",
   "t": "Water-Scrum-Fall Is The Reality Of Agile For Most Organizations Today",
   "p": "Forrester Research, 2011",
   "u": "https://www.forrester.com/report/water-scrum-fall-is-the-reality-of-agile-for-most-organizations-today/RES60109"
  },
  "M": {
   "s": "Menzies et al. 2016",
   "t": "Are Delayed Issues Harder to Resolve? Revisiting Cost-to-Fix of Defects throughout the Lifecycle",
   "p": "arXiv, 2016",
   "u": "https://arxiv.org/pdf/1609.04886"
  }
 },
 "terms": [
  [
   "Waterfall model",
   "A development approach in which phases such as requirements, design, build and test follow one another in order, each approved before the next starts.",
   "R",
   "Fjordbank runs its new loan-origination system as a waterfall project with six approved phases."
  ],
  [
   "Phase",
   "A distinct stage of the project with its own activities, deliverables and approval.",
   "R",
   "The design phase at Fjordbank ends when the architecture document is approved."
  ],
  [
   "Sequential development",
   "Doing the main kinds of work one after another instead of overlapping or repeating them.",
   "B",
   "Fjordbank’s testers wait until all modules are built before starting integration tests."
  ],
  [
   "Requirements specification (SRS)",
   "The document stating what the software must do, used as the basis for design and testing.",
   "BT",
   "Fjordbank’s specification lists 214 numbered requirements for the mortgage portal."
  ],
  [
   "Big design up front",
   "Completing most of the design before any building starts.",
   "R",
   "Fjordbank’s architects finish the whole data model before developers write code."
  ],
  [
   "Stage gate / phase gate",
   "A formal decision point at the end of a phase where approvers allow, rework or stop the project.",
   "S",
   "At the gate after design, Fjordbank’s steering group approves funding for the build."
  ],
  [
   "Entry and exit criteria",
   "The conditions that must be true to start or to finish a phase.",
   "D",
   "An exit criterion for testing at Fjordbank is that no high-severity defects remain open."
  ],
  [
   "Baseline",
   "An approved version of scope, schedule, cost or a document that can be changed only through formal control.",
   "D",
   "Fjordbank baselines the requirements after sign-off, so later edits need a change request."
  ],
  [
   "Change control board",
   "A group that reviews and approves or rejects proposed changes to the baseline.",
   "D",
   "Fjordbank’s change control board meets weekly to decide on new reporting requests."
  ],
  [
   "Requirements traceability matrix",
   "A table linking each requirement to its design element and test case.",
   "BT",
   "Fjordbank uses the matrix to prove every regulatory requirement has a passing test."
  ],
  [
   "V-model",
   "A variant that pairs each design phase with a test level on the other side of the V.",
   "S",
   "Fjordbank writes acceptance test cases while the business requirements are still being approved."
  ],
  [
   "Verification and validation",
   "Checking that the product is built correctly to its specification and that it is the right product for the user’s need.",
   "D",
   "Fjordbank’s independent team verifies the code against the design and validates it with branch staff."
  ],
  [
   "User acceptance testing (UAT)",
   "Testing by business users to decide whether the delivered system is acceptable.",
   "R",
   "Fjordbank’s loan officers run UAT for two weeks before accepting the release."
  ],
  [
   "Sign-off",
   "A formal written approval of a deliverable or phase by an authorized person.",
   "R",
   "The head of lending signs off the requirements document at Fjordbank."
  ],
  [
   "Work breakdown structure",
   "A hierarchical decomposition of the project scope into deliverables and work packages.",
   "D",
   "Fjordbank’s WBS splits the portal into front end, scoring service and reporting."
  ],
  [
   "Gantt chart",
   "A bar chart showing tasks over time with their dependencies.",
   "D",
   "Fjordbank’s Gantt chart shows testing starting only after the build milestone."
  ],
  [
   "Critical path method",
   "A scheduling technique that finds the longest chain of dependent tasks, which sets the earliest finish date.",
   "D",
   "Fjordbank found that data migration was on the critical path of the core-banking upgrade."
  ],
  [
   "Handover",
   "The formal transfer of the delivered system and documentation to the operating team.",
   "D",
   "Fjordbank’s project team hands the payments platform to operations with runbooks and training."
  ],
  [
   "Cost-of-change curve",
   "The idea that fixing a defect or change gets more expensive the later in the life cycle it is found, which later research has contested.",
   "M",
   "Fjordbank’s sponsor cited the curve to justify spending longer on requirements."
  ],
  [
   "Water-scrum-fall",
   "A hybrid in which up-front planning and final release follow a waterfall pattern while the middle build runs in Scrum sprints.",
   "F",
   "Fjordbank’s app team builds in sprints but must pass a formal design gate and a release board."
  ]
 ]
};
/* How each Best-practices organization uses (or has used) waterfall; fw 2 = documented, 1 = historical or partial, 0 = no public evidence. */
const WF_ORG = {
 "bp-accenture": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "Accenture’s own SAFe material discusses running waterfall and agile delivery side by side for client programs, with early identification of which features need which approach and synchronized release planning and integration testing. It does not publish its own internal use of waterfall.",
    "Evidence: Accenture presentation hosted by Scaled Agile (about 2018), per search excerpt; vendor material"
   ],
   "sources": [
    [
     "Key Accenture Learning on Scaled and Distributed Agile",
     "Accenture presentation hosted by Scaled Agile; search excerpt describes combining waterfall and agile delivery tracks.",
     "https://scaledagile.com/wp-content/uploads/2018/01/Key_Accenture_Learning_on_Scaled_and_Distributed_Agile_August-18-for-SAFe.pdf"
    ]
   ],
   "note": "The waterfall evidence for Accenture rests on a search excerpt of a vendor-hosted slide deck (the PDF text could not be read directly) and is thin."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "埃森哲自己的 SAFe 资料讨论了在客户项目集中并行开展瀑布式和敏捷交付，要求尽早识别哪些特性适用哪种方式，并同步进行发布计划和集成测试。埃森哲没有公开其内部使用瀑布模型的情况。",
    "证据：由 Scaled Agile 托管的埃森哲演示文稿（约 2018 年），依据搜索摘录；厂商资料"
   ],
   "sources": [
    [
     "Key Accenture Learning on Scaled and Distributed Agile",
     "由 Scaled Agile 托管的埃森哲演示文稿；搜索摘录描述了将瀑布式与敏捷交付路径相结合。",
     "https://scaledagile.com/wp-content/uploads/2018/01/Key_Accenture_Learning_on_Scaled_and_Distributed_Agile_August-18-for-SAFe.pdf"
    ]
   ],
   "note": "埃森哲的瀑布证据依据的是厂商托管幻灯片的搜索摘录（无法直接读取 PDF 文本），证据不足。"
  }
 },
 "bp-adobe": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "Adobe has said it moved from waterfall to iterative development: Photoshop CS3 (2007) reportedly left waterfall, and a later press account says Creative Suite moved from an 18-month waterfall runway to agile and continuous delivery. Adobe’s Workfront material also treats mixed agile and waterfall as normal for customers.",
    "Evidence: trade press (InfoQ 2007, TechCrunch, secondary) and Adobe vendor guides"
   ],
   "sources": [
    [
     "Adobe Photoshop agile success (InfoQ, 2007)",
     "Reports the Photoshop CS3 team adopted iterative development and left waterfall.",
     "https://www.infoq.com/news/2007/03/adobe-photoshop-agile-success/"
    ],
    [
     "Agile vs waterfall project management (Adobe Business)",
     "Adobe vendor guidance on choosing and mixing methods.",
     "https://business.adobe.com/blog/basics/agile-vs-waterfall"
    ]
   ],
   "note": "Adobe waterfall evidence is historical and from secondary press; the 18-month detail comes from a TechCrunch article that was only seen in search excerpts."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "Adobe 曾表示已从瀑布式转向迭代式开发：据报道 Photoshop CS3（2007 年）放弃了瀑布式，后来的一篇媒体报道称 Creative Suite 从 18 个月的瀑布式周期转向敏捷和持续交付。Adobe 的 Workfront 资料也将敏捷与瀑布混用视为客户的常态。",
    "证据：行业媒体（InfoQ 2007、TechCrunch，二手来源）和 Adobe 厂商指南"
   ],
   "sources": [
    [
     "Adobe Photoshop agile success (InfoQ, 2007)",
     "报道 Photoshop CS3 团队采用迭代式开发并放弃了瀑布式。",
     "https://www.infoq.com/news/2007/03/adobe-photoshop-agile-success/"
    ],
    [
     "Agile vs waterfall project management (Adobe Business)",
     "Adobe 厂商关于选择和混合使用方法的指导。",
     "https://business.adobe.com/blog/basics/agile-vs-waterfall"
    ]
   ],
   "note": "Adobe 的瀑布证据属于历史资料，且来自二手媒体；18 个月的细节来自 TechCrunch 的一篇文章，我们只看到了搜索摘录。"
  }
 },
 "bp-alibaba": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "A write-up on a secondary site says Alibaba’s CRM team used waterfall before agile: about two months of development, one month of testing, then one release, with late feedback. It describes a later move to two-week iterations.",
    "Evidence: secondary republished article (BestHub, 2018), original not identified"
   ],
   "sources": [
    [
     "How Alibaba’s CRM Team Shifted from Waterfall to Agile with a One-Team Approach",
     "Republished account of one Alibaba team moving from waterfall to two-week iterations.",
     "https://besthub.dev/articles/how-alibaba-s-crm-team-shifted-from-waterfall-to-agile-with-a-one-team-approach-b82b2f831c41"
    ]
   ],
   "note": "The Alibaba waterfall evidence is one team’s account on an aggregator site with no named author, so it cannot be generalized to the company."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "一家二手网站上的文章称，阿里巴巴的 CRM 团队在采用敏捷之前使用瀑布式：约两个月开发、一个月测试，然后发布一次，反馈滞后。文章还描述了后来转向两周迭代的过程。",
    "证据：二手转载文章（BestHub，2018 年），未找到原文"
   ],
   "sources": [
    [
     "How Alibaba’s CRM Team Shifted from Waterfall to Agile with a One-Team Approach",
     "转载的报道，讲述阿里巴巴一个团队从瀑布式转向两周迭代。",
     "https://besthub.dev/articles/how-alibaba-s-crm-team-shifted-from-waterfall-to-agile-with-a-one-team-approach-b82b2f831c41"
    ]
   ],
   "note": "阿里巴巴的瀑布证据是聚合网站上一个团队的说法，没有署名作者，因此不能推广到整个公司。"
  }
 },
 "bp-amazon": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence found that Amazon uses or used waterfall; searches only surfaced its two-pizza teams and Working Backwards documents-first process, which is not a waterfall.",
    "Evidence: none found (searches 2026)"
   ],
   "sources": [],
   "note": "Absence of evidence reflects what we found in searches, not proof that no Amazon team uses sequential delivery."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "未发现亚马逊使用或曾经使用瀑布式的公开证据；搜索只找到其两个披萨团队和逆向工作法（先写文档）流程，这并不是瀑布式。",
    "证据：未找到（2026 年搜索）"
   ],
   "sources": [],
   "note": "没有证据只反映我们搜索的结果，并不能证明亚马逊没有任何团队使用顺序式交付。"
  }
 },
 "bp-amd": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "AMD describes a phase gate process in which gates at the end of each phase confirm that key criteria are met before a product moves on, tied to its New Product Introduction process. AMD does not call this waterfall, and the individual gates are not published.",
    "Evidence: company quality page, read via search summary (current)"
   ],
   "sources": [
    [
     "AMD quality: design and development",
     "AMD’s description of its phase gate process and New Product Introduction from concept to production.",
     "https://www.amd.com/en/corporate/quality/design-development.html"
    ]
   ],
   "note": "The AMD phase-gate statement comes from a search summary of AMD’s quality page, which could not be fetched in full; no source describes AMD’s own design flow as waterfall."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "AMD 描述了一种阶段关口流程：每个阶段结束时的关口确认关键准则已满足，产品才能进入下一步，并与其新产品导入（NPI）流程相关联。AMD 并未称之为瀑布式，各个关口的具体内容也未公布。",
    "证据：公司质量页面，通过搜索摘要阅读（当前）"
   ],
   "sources": [
    [
     "AMD quality: design and development",
     "AMD 对其阶段关口流程以及从概念到生产的新产品导入的描述。",
     "https://www.amd.com/en/corporate/quality/design-development.html"
    ]
   ],
   "note": "AMD 的阶段关口说法来自其质量页面的搜索摘要，未能获取完整页面；没有来源把 AMD 自己的设计流程描述为瀑布式。"
  }
 },
 "bp-anthropic": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence that Anthropic uses waterfall. Its Responsible Scaling Policy gates safeguards on capability thresholds, which resembles a gate but is not described as waterfall, and its product teams describe prototyping and just-in-time planning.",
    "Evidence: searches of RSP documents found no waterfall or phase-gate wording (2026)"
   ],
   "sources": [],
   "note": "The waterfall row reflects absence of evidence in the sources searched, not proof of non-use."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "没有 Anthropic 使用瀑布式的公开证据。其负责任扩展政策根据能力阈值设置防护措施的关口，这类似于关口，但并未被描述为瀑布式；其产品团队则描述了原型设计和准时制计划。",
    "证据：检索 RSP 文件，未发现瀑布或阶段关口的措辞（2026 年）"
   ],
   "sources": [],
   "note": "瀑布这一行反映的是在已检索来源中没有证据，并不证明没有使用。"
  }
 },
 "bp-atlassian": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "Atlassian publishes a customer-facing guide that describes waterfall as sequential stages and contrasts it with agile; third-party guides show Jira can be configured for waterfall work. No source says Atlassian runs its own projects this way.",
    "Evidence: vendor guidance page and third-party vendor blog (undated, current)"
   ],
   "sources": [
    [
     "Waterfall methodology",
     "Atlassian’s guide to the waterfall approach, compared with agile.",
     "https://www.atlassian.com/agile/project-management/waterfall-methodology"
    ],
    [
     "How to use Jira for waterfall and hybrid projects",
     "Tempo (vendor) white paper extract on configuring Jira for waterfall and hybrid work.",
     "https://tempo.io/blog/jira-for-waterfall-and-hybrid-white-paper-extract"
    ]
   ],
   "note": "The Atlassian guide page could not be read in full, so its content is taken from search summaries; evidence concerns customer guidance, not Atlassian’s internal practice."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "Atlassian 发布了一份面向客户的指南，将瀑布式描述为顺序阶段，并与敏捷作对比；第三方指南显示 Jira 可以配置用于瀑布式工作。没有来源表明 Atlassian 自己的项目采用这种方式。",
    "证据：厂商指导页面和第三方厂商博客（无日期，当前）"
   ],
   "sources": [
    [
     "Waterfall methodology",
     "Atlassian 对瀑布方法的指南，并与敏捷作对比。",
     "https://www.atlassian.com/agile/project-management/waterfall-methodology"
    ],
    [
     "How to use Jira for waterfall and hybrid projects",
     "Tempo（厂商）白皮书节选，介绍如何配置 Jira 以支持瀑布式和混合式工作。",
     "https://tempo.io/blog/jira-for-waterfall-and-hybrid-white-paper-extract"
    ]
   ],
   "note": "Atlassian 的指南页面无法完整读取，因此内容取自搜索摘要；证据涉及的是对客户的指导，而非 Atlassian 的内部实践。"
  }
 },
 "bp-bytedance": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence that ByteDance uses waterfall. Available material describes fast iteration, A/B testing and OKRs, and one anonymous employee post only hints at time-based project measures.",
    "Evidence: web searches found no first-party or scholarly source (2026)"
   ],
   "sources": [],
   "note": "The waterfall row rests on absence of evidence; interview guides and employee reviews seen are anecdotal."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "没有字节跳动使用瀑布式的公开证据。现有资料描述的是快速迭代、A/B 测试和 OKR，仅有一篇匿名员工帖子隐约提到基于时间的项目度量。",
    "证据：网络搜索未找到一手来源或学术来源（2026 年）"
   ],
   "sources": [],
   "note": "瀑布这一行基于没有证据；所见的面试指南和员工评价都只是轶事。"
  }
 },
 "bp-cisco": {
  "fw": 2,
  "en": {
   "row": [
    "Waterfall model",
    "Cisco IT’s Subscription Billing Platform used waterfall for larger enhancements, with separate design, build, test and deploy teams working in sequence, until it moved to SAFe in 2015. Reported problems included release cycles over three months, late requirement sign-offs and late integration.",
    "Evidence: Company IT case study (2016)"
   ],
   "sources": [
    [
     "Cisco IT: Adopting Agile Development (case study, 2016)",
     "Cisco’s own account of the billing platform’s move from waterfall to SAFe.",
     "https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cs-boit-06172016-agile-development.html"
    ]
   ],
   "note": "The waterfall evidence covers one IT platform before 2015 and is self-reported by Cisco; the use of waterfall in Cisco’s product engineering is not documented."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "思科 IT 的订阅计费平台在较大的功能增强中使用瀑布式，设计、构建、测试和部署由不同团队依次进行，直到 2015 年转向 SAFe。据报告的问题包括发布周期超过三个月、需求签字确认滞后以及集成滞后。",
    "证据：公司 IT 案例研究（2016 年）"
   ],
   "sources": [
    [
     "Cisco IT: Adopting Agile Development (case study, 2016)",
     "思科自己对计费平台从瀑布式转向 SAFe 的说明。",
     "https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cs-boit-06172016-agile-development.html"
    ]
   ],
   "note": "瀑布证据仅涉及 2015 年之前的一个 IT 平台，且为思科自行报告；思科产品工程中是否使用瀑布式并无记录。"
  }
 },
 "bp-google": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public first-party evidence was found that Google uses or used waterfall for its software or hardware work. Searches returned only generic hardware stage-gate (EVT, DVT, PVT) material, nothing specific to Google’s process.",
    "Evidence: none found in searches (2026)"
   ],
   "sources": [],
   "note": "Absence of evidence is not proof that no Google team uses sequential or gated methods, especially for hardware."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "未发现谷歌在其软件或硬件工作中使用或曾经使用瀑布式的公开一手证据。搜索只返回了通用的硬件阶段关口（EVT、DVT、PVT）资料，没有任何针对谷歌流程的内容。",
    "证据：搜索中未找到（2026 年）"
   ],
   "sources": [],
   "note": "没有证据并不证明没有谷歌团队使用顺序式或带关口的方法，尤其是在硬件方面。"
  }
 },
 "bp-ibm": {
  "fw": 2,
  "en": {
   "row": [
    "Waterfall model",
    "IBM’s WebSphere Application Server team worked in a waterfall process from 1998 to 2008 (design, development, test, release; 24-month releases) before moving to agile and later continuous delivery. IBM’s Rational group also said some teams did well with waterfall and iterative methods, so not every team had to change.",
    "Evidence: IBM conference presentation (2014); trade press (secondary)"
   ],
   "sources": [
    [
     "Agility at Scale: WebSphere’s Agile Transformation (2014 slides)",
     "IBM presentation describing a decade of waterfall and the move to agile on WebSphere Application Server.",
     "https://www.slideshare.net/slideshow/agility-at-scale-webspheres-agile-transformation/49416365"
    ],
    [
     "IBM Walks Through Its Software Development History (eWeek)",
     "Trade press report on IBM moving from waterfall toward agile and DevOps for products such as IMS (seen in search summary only, page returned 403).",
     "https://www.eweek.com/development/ibm-walks-through-its-software-development-history/"
    ]
   ],
   "note": "IBM waterfall evidence is historical and product-specific (mostly 2006 to 2014 slides); the Rational statement came from a search summary and the eWeek page could not be fetched."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "IBM 的 WebSphere Application Server 团队在 1998 年至 2008 年间采用瀑布式流程（设计、开发、测试、发布；24 个月一次发布），之后转向敏捷，后来又转向持续交付。IBM 的 Rational 部门还表示，部分团队使用瀑布式和迭代式方法表现良好，因此并非每个团队都必须改变。",
    "证据：IBM 会议演示文稿（2014 年）；行业媒体（二手来源）"
   ],
   "sources": [
    [
     "Agility at Scale: WebSphere’s Agile Transformation (2014 slides)",
     "IBM 演示文稿，介绍 WebSphere Application Server 十年的瀑布式实践以及向敏捷的转变。",
     "https://www.slideshare.net/slideshow/agility-at-scale-webspheres-agile-transformation/49416365"
    ],
    [
     "IBM Walks Through Its Software Development History (eWeek)",
     "行业媒体报道，介绍 IBM 在 IMS 等产品上从瀑布式转向敏捷和 DevOps（仅见于搜索摘要，页面返回 403）。",
     "https://www.eweek.com/development/ibm-walks-through-its-software-development-history/"
    ]
   ],
   "note": "IBM 的瀑布证据属于历史资料且针对特定产品（主要是 2006 年至 2014 年的幻灯片）；Rational 的说法来自搜索摘要，eWeek 页面无法获取。"
  }
 },
 "bp-meta": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "Meta does not call any process waterfall. Its CTO describes hardware development in stages (pre-discovery, discovery, prototyping, EVT) with executive reviews deciding which concepts advance, which is phase-gated work. Meta’s software release process is continuous, not waterfall.",
    "Evidence: Press report of CTO remarks (secondary, undated); company engineering blog"
   ],
   "sources": [
    [
     "Meta’s CTO explains the development stages VR products go through (MIXED)",
     "Report of Andrew Bosworth’s description of stages and management decisions in Reality Labs hardware.",
     "https://mixed-news.com/en/meta-product-development-stages/"
    ]
   ],
   "note": "The hardware stage-gate evidence is a secondary press report; Meta’s own engineering post on building a mixed reality headset did not name stages or gates."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "Meta 没有把任何流程称为瀑布式。其 CTO 将硬件开发描述为分阶段进行（预探索、探索、原型设计、EVT），由高管评审决定哪些概念继续推进，这属于阶段关口式工作。Meta 的软件发布流程是持续式的，不是瀑布式。",
    "证据：对 CTO 发言的媒体报道（二手来源，无日期）；公司工程博客"
   ],
   "sources": [
    [
     "Meta’s CTO explains the development stages VR products go through (MIXED)",
     "报道 Andrew Bosworth 对 Reality Labs 硬件开发阶段和管理决策的描述。",
     "https://mixed-news.com/en/meta-product-development-stages/"
    ]
   ],
   "note": "硬件阶段关口的证据是二手媒体报道；Meta 自己关于打造混合现实头显的工程文章没有提到阶段或关口。"
  }
 },
 "bp-micron": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "No public source calls Micron’s process waterfall. Job postings describe sequential, phase-gated new product introduction (Plan, Learn, Setup, Pilot, Qualify) ending in hand-off at volume ramp, which is waterfall-like gated work.",
    "Evidence: job postings (secondary), 2020s; no first-party process document"
   ],
   "sources": [],
   "note": "The waterfall row is an inference from phase-gated job postings; Micron does not use the word waterfall in any source we saw."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "没有公开来源把美光科技的流程称为瀑布式。招聘信息描述了顺序式、分阶段关口的新产品导入（规划、学习、设置、试产、认证），在量产爬坡时移交，这属于类似瀑布式的关口式工作。",
    "证据：招聘信息（二手来源），2020 年代；没有一手流程文件"
   ],
   "sources": [],
   "note": "瀑布这一行是根据分阶段关口的招聘信息推断而来；我们所见的所有来源中，美光科技都没有使用瀑布一词。"
  }
 },
 "bp-microsoft": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "Historical. Microsoft’s Developer Division has been described as moving from a traditional waterfall delivery model with multi-year release cycles (two to three years, sources differ) to three-week sprints and DevOps.",
    "Evidence: trade press (Visual Studio Magazine, 2018) and Microsoft engineering posts, 2014 to 2018"
   ],
   "sources": [
    [
     "Microsoft’s journey to Cloud Cadence",
     "Microsoft DevBlogs account of the Developer Division’s move to short cycles.",
     "https://devblogs.microsoft.com/devops/microsofts-journey-to-cloud-cadence/"
    ],
    [
     "Microsoft’s VS Team Lead Jay Schmelzer: Changes Inside Microsoft and Dev in the Age of DevOps",
     "Visual Studio Magazine (2018) describing the move away from waterfall.",
     "https://visualstudiomagazine.com/Articles/2018/09/20/Microsoft-Changes-and-DevOps.aspx"
    ]
   ],
   "note": "Sources differ on the earlier release cadence (two versus three years); we did not find evidence of waterfall use in current Microsoft teams."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "历史情况。据描述，微软开发者部门从传统的瀑布式交付模式（发布周期长达数年，两到三年，各来源说法不一）转向三周冲刺和 DevOps。",
    "证据：行业媒体（Visual Studio Magazine，2018 年）和微软工程博文，2014 年至 2018 年"
   ],
   "sources": [
    [
     "Microsoft’s journey to Cloud Cadence",
     "微软 DevBlogs 对开发者部门转向短周期的说明。",
     "https://devblogs.microsoft.com/devops/microsofts-journey-to-cloud-cadence/"
    ],
    [
     "Microsoft’s VS Team Lead Jay Schmelzer: Changes Inside Microsoft and Dev in the Age of DevOps",
     "Visual Studio Magazine（2018 年）对摆脱瀑布式的描述。",
     "https://visualstudiomagazine.com/Articles/2018/09/20/Microsoft-Changes-and-DevOps.aspx"
    ]
   ],
   "note": "各来源对早期发布节奏的说法不同（两年或三年）；我们没有发现微软当前团队使用瀑布式的证据。"
  }
 },
 "bp-nasa": {
  "fw": 2,
  "en": {
   "row": [
    "Waterfall model",
    "NASA’s software engineering guidance includes the standard waterfall model as a life-cycle option, and its flight projects use phases separated by Key Decision Points. NASA material also describes agile teams working inside a waterfall-style life cycle.",
    "Evidence: NASA Software Engineering Handbook page and NASA presentation, 2024"
   ],
   "sources": [
    [
     "NASA Software Engineering Handbook: Software Life Cycle (SWE-019)",
     "NASA guidance describing phases, KDPs and the waterfall model.",
     "https://swehb.nasa.gov/x/xwD7"
    ],
    [
     "JPL project life cycle module",
     "NASA JPL module on lettered phases separated by control gates.",
     "https://ecco.jpl.nasa.gov/docs/ss_Project_LC_Module_V.10_PAS.pdf"
    ]
   ],
   "note": "Use varies by project and is tailored with approval; the handbook page describes waterfall as a model that fits when requirements are well understood, not as a mandate."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "NASA 的软件工程指南将标准瀑布模型列为一种生命周期选项，其飞行项目使用由关键决策点分隔的阶段。NASA 的资料还描述了敏捷团队在瀑布式生命周期内工作。",
    "证据：NASA 软件工程手册页面和 NASA 演示文稿，2024 年"
   ],
   "sources": [
    [
     "NASA Software Engineering Handbook: Software Life Cycle (SWE-019)",
     "NASA 指南，介绍阶段、KDP 和瀑布模型。",
     "https://swehb.nasa.gov/x/xwD7"
    ],
    [
     "JPL project life cycle module",
     "NASA JPL 模块，介绍由控制关口分隔的字母编号阶段。",
     "https://ecco.jpl.nasa.gov/docs/ss_Project_LC_Module_V.10_PAS.pdf"
    ]
   ],
   "note": "使用情况因项目而异，并经批准后裁剪；手册页面将瀑布式描述为适合需求明确的模型，而非强制要求。"
  }
 },
 "bp-nvidia": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence found that Nvidia describes its development as waterfall. Sources show gated hardware milestones such as tape-out, with software work overlapping, but not a named waterfall method.",
    "Evidence: none first-party; press and blog reports, 2025 to 2026"
   ],
   "sources": [],
   "note": "A project-management blog calls Nvidia’s lifecycle a hybrid of iterative software and gated hardware milestones; we treated it as weak and did not rely on it."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "未发现英伟达将其开发描述为瀑布式的公开证据。来源显示硬件有流片等关口式里程碑，软件工作与之重叠，但没有一个被命名的瀑布方法。",
    "证据：没有一手来源；媒体和博客报道，2025 年至 2026 年"
   ],
   "sources": [],
   "note": "一篇项目管理博客称英伟达的生命周期是迭代式软件与关口式硬件里程碑的混合；我们认为其证据薄弱，未予采信。"
  }
 },
 "bp-oracle": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "OUM is not presented as waterfall: it is iterative on the Unified Process, but it groups tasks into sequential phases with checkpoints, and an Oracle white paper says it would behave as a waterfall method if its core implementation workflow ran only once. The legacy AIM method was also phase-based.",
    "Evidence: Oracle OUM white paper (third-party copies) and Wikipedia summary; no first-party statement that Oracle projects use waterfall"
   ],
   "sources": [
    [
     "Oracle unified method",
     "Wikipedia summary calling OUM a plan-based method that can be tailored and iterative, and noting retirement of the older AIM method.",
     "https://en.wikipedia.org/wiki/Oracle_unified_method"
    ]
   ],
   "note": "The waterfall link for Oracle rests on third-party copies of OUM material and a Wikipedia summary; Oracle does not publicly describe its projects as waterfall."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "OUM 并不被描述为瀑布式：它基于统一过程，是迭代式的，但它把任务分组为带检查点的顺序阶段，甲骨文的一份白皮书称，如果其核心实施工作流只运行一次，它就会表现为瀑布式方法。旧的 AIM 方法同样是基于阶段的。",
    "证据：甲骨文 OUM 白皮书（第三方副本）和维基百科摘要；没有甲骨文项目使用瀑布式的一手说法"
   ],
   "sources": [
    [
     "Oracle unified method",
     "维基百科摘要，称 OUM 是一种基于计划、可裁剪且可迭代的方法，并指出较早的 AIM 方法已退役。",
     "https://en.wikipedia.org/wiki/Oracle_unified_method"
    ]
   ],
   "note": "甲骨文与瀑布式的关联依据的是 OUM 资料的第三方副本和维基百科摘要；甲骨文没有公开把其项目描述为瀑布式。"
  }
 },
 "bp-palantir": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence found that Palantir uses or has used waterfall for its own or customer projects; its described approach is embedded, time-boxed and iterative.",
    "Evidence: searches 2026 found nothing first-party"
   ],
   "sources": [],
   "note": "Searches for Palantir and waterfall mostly returned Palantir.net, an unrelated web agency, which was ignored."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "未发现 Palantir 在自身或客户项目中使用或曾经使用瀑布式的公开证据；其所述方法是嵌入式、时间盒和迭代式的。",
    "证据：2026 年搜索未发现任何一手来源"
   ],
   "sources": [],
   "note": "搜索 Palantir 和瀑布时，结果大多是 Palantir.net（一家无关的网络机构），已忽略。"
  }
 },
 "bp-samsung": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "Trade press reported in 2015 that Samsung was moving Galaxy phone development from waterfall to agile, implying earlier sequential, fixed-plan development; Samsung did not confirm this.",
    "Evidence: trade press (Techwell, 2015), secondary and unconfirmed"
   ],
   "sources": [
    [
     "Samsung Moving from Waterfall to Agile to Shorten Galaxy Development",
     "Techwell report (2015) on a reported shift from waterfall to agile for Galaxy development.",
     "https://techwell.com/techwell-insights/2015/08/samsung-moving-waterfall-agile-shorten-galaxy-development"
    ]
   ],
   "note": "The waterfall claim for Samsung comes from a single secondhand 2015 report that Samsung has not confirmed."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "行业媒体在 2015 年报道称，三星正将 Galaxy 手机开发从瀑布式转向敏捷，这意味着此前采用顺序式、固定计划的开发；三星未对此予以确认。",
    "证据：行业媒体（Techwell，2015 年），二手来源，未经确认"
   ],
   "sources": [
    [
     "Samsung Moving from Waterfall to Agile to Shorten Galaxy Development",
     "Techwell 报道（2015 年），讲述据报道的 Galaxy 开发从瀑布式转向敏捷。",
     "https://techwell.com/techwell-insights/2015/08/samsung-moving-waterfall-agile-shorten-galaxy-development"
    ]
   ],
   "note": "三星的瀑布说法来自 2015 年一篇单一的二手报道，三星未予确认。"
  }
 },
 "bp-sap": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "SAP Activate can be run with a waterfall or an agile approach: SAP’s 2018 roadmap release merged the separate agile and waterfall roadmaps with a selector tag, and the older ASAP method is described as waterfall. A 2024 academic study finds SAP projects tend to be hybrid, close to water-scrum-fall.",
    "Evidence: SAP community blog (2018); peer-reviewed conference paper (AMCIS 2024)"
   ],
   "sources": [
    [
     "Enterprise Systems implementation projects: waterfall, agile or hybrid?",
     "Lech (2024). AMCIS 2024 Proceedings. Analyzes ASAP (waterfall) and Activate (agile) and finds hybrid, water-scrum-fall-like practice.",
     "https://aisel.aisnet.org/amcis2024/it_pm/it_pm/3"
    ],
    [
     "New version of the SAP Activate methodology for Business Suite and on-premise roadmap",
     "SAP community blog (2018) on combining the agile and waterfall roadmaps in the Roadmap Viewer.",
     "https://blogs.sap.com/2018/01/28/new-version-of-the-sap-activate-methodology-for-business-suite-and-on-premise-roadmap/"
    ]
   ],
   "note": "The SAP blog page could not be fetched (HTTP 403); its content was seen only in a search result summary."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "SAP Activate 可以按瀑布式或敏捷方式运行：SAP 在 2018 年的路线图版本中用选择器标签合并了原先分开的敏捷和瀑布路线图，较早的 ASAP 方法被描述为瀑布式。2024 年的一项学术研究发现，SAP 项目往往是混合式的，接近水—Scrum—瀑布（water-scrum-fall）。",
    "证据：SAP 社区博客（2018 年）；同行评审会议论文（AMCIS 2024）"
   ],
   "sources": [
    [
     "Enterprise Systems implementation projects: waterfall, agile or hybrid?",
     "Lech（2024）。AMCIS 2024 会议论文集。分析了 ASAP（瀑布式）和 Activate（敏捷），发现实践是混合式的，类似水—Scrum—瀑布。",
     "https://aisel.aisnet.org/amcis2024/it_pm/it_pm/3"
    ],
    [
     "New version of the SAP Activate methodology for Business Suite and on-premise roadmap",
     "SAP 社区博客（2018 年），介绍在 Roadmap Viewer 中合并敏捷和瀑布路线图。",
     "https://blogs.sap.com/2018/01/28/new-version-of-the-sap-activate-methodology-for-business-suite-and-on-premise-roadmap/"
    ]
   ],
   "note": "SAP 博客页面无法获取（HTTP 403）；其内容仅见于搜索结果摘要。"
  }
 },
 "bp-spacex": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence that SpaceX calls its method waterfall. NASA Commercial Crew work follows a sequence of milestone reviews (baseline review, requirements review, preliminary and critical design reviews, certification), which is phase-gated work for that customer on top of otherwise iterative development.",
    "Evidence: NASA press releases and NASA OIG audits (2012-2020); no first-party SpaceX statement"
   ],
   "sources": [
    [
     "NASA Commercial Crew partner SpaceX completes orbit and entry review",
     "NASA release on one of SpaceX’s numbered Commercial Crew milestone reviews.",
     "https://www.nasa.gov/press/2013/august/nasa-commercial-crew-partner-spacex-completes-orbit-and-entry-review/"
    ],
    [
     "NASA OIG IG-16-028: Commercial Crew Program",
     "NASA Inspector General audit that defines design review gates such as preliminary and critical design review.",
     "https://oig.nasa.gov/docs/IG-16-028.pdf"
    ]
   ],
   "note": "The waterfall row rests on inference from NASA milestone and design-review structure; no source we saw uses the word waterfall for SpaceX."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "没有 SpaceX 将其方法称为瀑布式的公开证据。NASA 商业载人项目遵循一系列里程碑评审（基线评审、需求评审、初步和关键设计评审、认证），这是针对该客户的阶段关口式工作，叠加在其他方面迭代式的开发之上。",
    "证据：NASA 新闻稿和 NASA 监察长审计（2012 年至 2020 年）；没有 SpaceX 的一手说法"
   ],
   "sources": [
    [
     "NASA Commercial Crew partner SpaceX completes orbit and entry review",
     "NASA 关于 SpaceX 一次编号商业载人里程碑评审的新闻稿。",
     "https://www.nasa.gov/press/2013/august/nasa-commercial-crew-partner-spacex-completes-orbit-and-entry-review/"
    ],
    [
     "NASA OIG IG-16-028: Commercial Crew Program",
     "NASA 监察长审计，定义了初步设计评审和关键设计评审等设计评审关口。",
     "https://oig.nasa.gov/docs/IG-16-028.pdf"
    ]
   ],
   "note": "瀑布这一行依据的是对 NASA 里程碑和设计评审结构的推断；我们所见的来源都没有用瀑布一词来描述 SpaceX。"
  }
 },
 "bp-tencent": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence found of Tencent adopting or describing waterfall as a company practice. Tencent’s CODING product documentation offers a classic (traditional) project management mode for customers, but this is product tooling, not a statement of how Tencent runs its own projects.",
    "Evidence: none for Tencent’s own practice; product documentation only, searched 2026"
   ],
   "sources": [],
   "note": "Searches for Tencent with waterfall found only generic material and product pages; Chinese-language internal practice may exist but was not found."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "未发现腾讯将瀑布式作为公司实践采用或描述的公开证据。腾讯 CODING 产品文档为客户提供了经典（传统）项目管理模式，但这只是产品工具，并不说明腾讯如何运行自己的项目。",
    "证据：没有腾讯自身实践的证据；仅有产品文档，2026 年搜索"
   ],
   "sources": [],
   "note": "搜索腾讯与瀑布时只找到通用资料和产品页面；中文内部实践可能存在，但未找到。"
  }
 },
 "bp-tesla": {
  "fw": 0,
  "en": {
   "row": [
    "Waterfall model",
    "No public evidence found that Tesla uses or has used waterfall; trade commentary describes it as applying agile principles and short cycles instead of long automotive development cycles. Whether hardware or factory programs use phase-gated steps is not documented in sources we saw.",
    "Evidence: none found; secondary commentary (CleanTechnica, 2018) points the other way"
   ],
   "sources": [
    [
     "Tesla Has Applied Agile Software Development To Automotive Manufacturing",
     "CleanTechnica commentary (2018, secondary) arguing Tesla avoids long automotive development cycles.",
     "https://cleantechnica.com/2018/09/01/tesla-has-applied-agile-software-development-to-automotive-manufacturing"
    ]
   ],
   "note": "The waterfall finding is an absence of evidence, not evidence of absence."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "未发现特斯拉使用或曾经使用瀑布式的公开证据；行业评论称其应用敏捷原则和短周期，而不是汽车行业漫长的开发周期。硬件或工厂项目是否采用阶段关口式步骤，在我们所见的来源中没有记录。",
    "证据：未找到；二手评论（CleanTechnica，2018 年）的观点相反"
   ],
   "sources": [
    [
     "Tesla Has Applied Agile Software Development To Automotive Manufacturing",
     "CleanTechnica 评论（2018 年，二手来源），认为特斯拉避开了汽车行业漫长的开发周期。",
     "https://cleantechnica.com/2018/09/01/tesla-has-applied-agile-software-development-to-automotive-manufacturing"
    ]
   ],
   "note": "瀑布方面的结论是没有找到证据，而不是证明不存在。"
  }
 },
 "bp-toyota": {
  "fw": 1,
  "en": {
   "row": [
    "Waterfall model",
    "In 2010 Toyota’s embedded software division was reported to use a waterfall process (the “big V”), which its manager said was unsatisfactory, and Toyota was exploring lean and agile approaches. Today’s software process is not documented in the sources we saw.",
    "Evidence: practitioner blog report of a company visit (2010), secondary and dated"
   ],
   "sources": [
    [
     "Toyota’s journey from Waterfall to Lean software development",
     "Henrik Kniberg’s 2010 blog post reporting Toyota’s waterfall software process and the manager’s dissatisfaction with it.",
     "https://blog.crisp.se/2010/03/16/henrikkniberg/1268757660000"
    ]
   ],
   "note": "The Toyota waterfall evidence is a single 2010 secondhand account and may not describe current practice."
  },
  "zh": {
   "row": [
    "瀑布模型",
    "据报道，2010 年丰田的嵌入式软件部门使用瀑布式流程（“大 V”），其经理表示并不令人满意，丰田当时正在探索精益和敏捷方法。当前的软件流程在我们所见的来源中没有记录。",
    "证据：从业者博客对一次公司访问的报道（2010 年），二手来源且已过时"
   ],
   "sources": [
    [
     "Toyota’s journey from Waterfall to Lean software development",
     "Henrik Kniberg 2010 年的博文，报道了丰田的瀑布式软件流程以及经理对它的不满。",
     "https://blog.crisp.se/2010/03/16/henrikkniberg/1268757660000"
    ]
   ],
   "note": "丰田的瀑布证据是 2010 年的一篇单一二手说法，可能并不代表当前实践。"
  }
 }
};
/* ===== end generated ===== */

/* English data: add the page (first among the frameworks), the glossary, the comparison columns and the organization rows. */
(function () {
  const rest = Object.entries(TOPICS);
  Object.keys(TOPICS).forEach(k => { delete TOPICS[k]; });
  TOPICS.waterfall = Object.assign({ group: "frameworks" }, WF_TOPIC, { group: "frameworks" });
  rest.forEach(([k, v]) => { TOPICS[k] = v; });
  GL_NEW.waterfall = WF_GLOSSARY;
  applyWfPatch(TOPICS, COMPARE, 0, WF_ORG);
})();
