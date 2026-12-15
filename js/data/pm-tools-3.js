"use strict";
/* ---------- Influence–impact matrix and Stakeholder register pages (PM Tools) ----------
   Placed after the Stakeholder Salience Model. Their interactive labs are added by js/data/stakeholder-labs.js. */
const PM_TOOLS_3 = {
 "influence-impact": {
  "group": "tools-pm",
  "title": "Influence–impact matrix",
  "tagline": "A two-by-two grid that sorts stakeholders by how involved they are in the project and how far they can change its plan, so you can choose who to engage closely.",
  "sections": [
   {
    "t": "p",
    "x": "The influence–impact matrix is a two-by-two grid for sorting project stakeholders. In the PMBOK Guide family it is listed as one of several stakeholder classification grids, next to power–interest, power–influence and the salience model; we saw this in a PMI Learning Library conference paper (Dogaru and Dogaru, 2014, search excerpt only) and in a peer-reviewed paper that cites PMI (2008) for the same list. Following that PMI wording, the first dimension is influence, a stakeholder’s active involvement in the project, and the second is impact, the stakeholder’s ability to change the project’s planning or execution. Crossing high and low on each gives four quadrants, which we name Drivers, Gatekeepers, Affected parties and Peripheral. Teams use the grid to decide who needs close engagement, who needs targeted involvement and who only needs monitoring. We could not open the PMBOK Guide itself, and other sources define the two words differently (see below), so a team should write down its own definitions before scoring."
   },
   {
    "t": "list",
    "h": "The two dimensions",
    "i": [
     [
      "Influence",
      "In the PMI conference paper we saw (search excerpt), influence means a stakeholder’s active involvement in the project; for example, a finance partner who attends every planning session, reviews budgets and sends comments is highly involved. Other sources use influence for the ability to affect the project, which is closer to power."
     ],
     [
      "Impact",
      "In the same PMI paper, impact means the stakeholder’s ability to effect changes to the project’s planning or execution; for example, a regulator that is rarely in meetings but can force a change of scope or halt go-live has high impact. A few sources reverse the two words, and others use impact for how much the project affects the stakeholder (Olander, 2007, uses an impact index built on the size and use of influence)."
     ]
    ]
   },
   {
    "t": "table",
    "h": "The four quadrants",
    "head": [
     "Quadrant",
     "Influence and impact",
     "What it means",
     "Typical response"
    ],
    "rows": [
     [
      "Drivers",
      "High influence + high impact",
      "Our name. Deeply involved and able to change plans, so decisions made with or without them matter most.",
      "Our reading: engage closely and often; give them a role in decisions, and keep them in the steering group or regular one-to-one contact."
     ],
     [
      "Gatekeepers",
      "High influence + low impact",
      "Our name. Closely involved in the work, but unable to change the plan on their own; they can still help or slow delivery.",
      "Our reading: involve them on the specific decisions that touch their work, and keep them informed so their involvement stays productive."
     ],
     [
      "Affected parties",
      "Low influence + high impact",
      "Our name. Not much involved day to day, yet able to change planning or execution at short notice, so they are the surprise risk.",
      "Our reading: raise their involvement early, consult before key decisions, and record them in the risk and communications plans."
     ],
     [
      "Peripheral",
      "Low influence + low impact",
      "Our name. Little involvement and little ability to change the project.",
      "Our reading: monitor with light-touch, low-cost communication and recheck at each review."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Why use it",
    "i": [
     [
      "It separates involvement from ability to change things",
      "Because the two axes differ, the grid shows people who are busy on the project but cannot change it, and people who are absent but can; a single rating would blur them."
     ],
     [
      "It is quick and visual",
      "The Teal Book (UK government project delivery guidance) shows several two-by-two matrices for analysis, and a grid like this one supports a short workshop with the sponsor and team."
     ],
     [
      "It points at surprise risk",
      "The low influence + high impact quadrant makes visible stakeholders who rarely attend meetings but could force changes, which feeds the risk log."
     ],
     [
      "It gives a shared vocabulary",
      "Naming quadrants lets the team argue about a rating and its evidence instead of about personalities."
     ],
     [
      "It supports engagement planning",
      "Each quadrant leads to a different level of contact, which helps spend limited time where it matters."
     ],
     [
      "It fits the register",
      "The ratings and quadrant can be written straight into the stakeholder register and revisited as the project changes."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "How to use it",
    "i": [
     [
      "List the stakeholders",
      "Brainstorm individuals and groups with the sponsor, team and subject-matter experts, and keep the list in the stakeholder register."
     ],
     [
      "Define the scales",
      "Agree in writing what influence and impact mean for this project, for example involvement in planning and delivery for influence and ability to change scope, schedule or approach for impact, because sources differ."
     ],
     [
      "Rate each stakeholder",
      "Score influence and impact, for example 0 to 10, and note the evidence for each score, such as meeting attendance, a contract clause or a regulatory power."
     ],
     [
      "Plot the grid",
      "Place each stakeholder on the grid with a cut-off agreed in advance, for example above 5 is high, and check borderline cases with a second opinion."
     ],
     [
      "Read the quadrants",
      "Look at who sits in each quadrant and at anyone whose influence and impact scores are far apart."
     ],
     [
      "Choose the engagement",
      "For each stakeholder pick a specific approach, owner and frequency, treating the typical responses in this page as a starting point (our reading)."
     ],
     [
      "Record it",
      "Write scores, evidence, quadrant and actions in the stakeholder register, and carry actions into the communications plan and the RAID log."
     ],
     [
      "Review it",
      "Re-rate at stage gates and whenever scope, leadership, regulation or a stakeholder’s behavior changes, since the Teal Book says attitudes should be assessed, updated and validated throughout the work."
     ]
    ]
   },
   {
    "t": "table",
    "h": "Worked example",
    "head": [
     "Stakeholder",
     "Influence",
     "Impact",
     "Quadrant",
     "Engagement"
    ],
    "rows": [
     [
      "Chief operating officer (sponsor)",
      "High",
      "High",
      "Drivers",
      "Hold a fortnightly steering review with the sponsor and put cut-over decisions to her before they reach the team."
     ],
     [
      "Vendor lead",
      "High",
      "High",
      "Drivers",
      "Agree a weekly delivery call and a shared change log so scope changes with the vendor are decided jointly."
     ],
     [
      "Branch managers",
      "High",
      "Low",
      "Gatekeepers",
      "Involve them in service desk readiness testing and send a monthly update on their branches’ cut-over dates."
     ],
     [
      "Finance partner",
      "High",
      "Low",
      "Gatekeepers",
      "Review the budget with the finance partner each month and ask for comment before benefit figures are reported."
     ],
     [
      "Regulator",
      "Low",
      "High",
      "Affected parties",
      "Brief the supervisory contact on the migration plan before each stage gate and log its notification dates as fixed constraints."
     ],
     [
      "Union representative",
      "Low",
      "High",
      "Affected parties",
      "Meet the representative before the rota and role changes are announced and agree what staff will be told."
     ],
     [
      "Facilities team",
      "Low",
      "Low",
      "Peripheral",
      "Send the site-move schedule by email and ask for any access constraints once."
     ],
     [
      "Intranet editors",
      "Low",
      "Low",
      "Peripheral",
      "Supply ready-made news items at launch and check the intranet pages once after go-live."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Influence–impact or power–interest?",
    "i": [
     [
      "Different inputs",
      "The power–interest grid uses power (authority) and interest (concern about the outcome), as in the PMBOK-based descriptions we saw and the APM stakeholder analysis tool; the influence–impact grid uses involvement and ability to change the plan, so it needs evidence about behavior in the project, not only about role and attitude."
     ],
     [
      "The words overlap and differ",
      "Some sources use influence for the ability to affect the project, a meaning close to power, and some use impact for how much the project affects a stakeholder, a meaning close to interest; we follow the PMI wording, and recommend defining the scales yourselves."
     ],
     [
      "When to use which",
      "Our reading: power–interest suits an early scan of a large crowd, and influence–impact suits a project in delivery, when behavior is observable and surprise change from low-involvement stakeholders is the main worry."
     ],
     [
      "How to combine",
      "Our reading: start with power–interest to find the list, then use influence–impact for the key group; add support or attitude as a third dimension, which PMI-linked material and Demir and colleagues propose for linking to risk, and see the stakeholder salience model for legitimacy and urgency."
     ],
     [
      "Shared limits",
      "Both are subjective, static pictures of a changing situation; they show attributes of individuals, not the relationships between them, and scores can carry bias unless evidence is recorded."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Define the words first",
      "Because sources use influence and impact in opposite ways, agree what each means before anyone scores."
     ],
     [
      "Record the evidence",
      "A score with a reason, such as a contract clause or a meeting record, can be challenged and updated."
     ],
     [
      "Watch the low influence + high impact quadrant",
      "These stakeholders are easy to forget and can change the plan with little notice."
     ],
     [
      "Rate in a group",
      "A workshop with the sponsor and team reduces one person’s bias."
     ],
     [
      "Review at stage gates",
      "Scores age quickly, and the Teal Book calls for continuous assessment and validation."
     ]
    ],
    "donts": [
     [
      "Do not treat the grid as a measure",
      "The scores are judgments on a rough scale, so a stakeholder at 5 and one at 6 are not different in a meaningful way."
     ],
     [
      "Do not mix definitions",
      "Rating one stakeholder with PMI wording and another with power wording makes the grid meaningless."
     ],
     [
      "Do not ignore people because they are in a low quadrant",
      "Low scores mean light contact, not no contact, and ratings can be wrong."
     ],
     [
      "Do not share the grid widely",
      "It contains candid views of named people, so keep it with the project team and sponsor."
     ],
     [
      "Do not stop at the picture",
      "The value lies in the engagement actions, owners and dates that follow from it."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "Well supported: the matrix is a recognized stakeholder grid with PMI-linked wording for influence as active involvement and impact as ability to change planning or execution. We saw this in search excerpts of a PMI Learning Library conference paper (Dogaru and Dogaru, 2014) and in a peer-reviewed-style author manuscript by Demir, Bryde, Fearon and Ochieng that lists the four PMI grids and cites PMI (2008); several exam-preparation sites repeat the wording, and one search summary said some sources reverse the axes. Mendelow’s abstract (opened) is about power and environmental dynamism, not power and interest, so the origin of the power–interest grid is a later development that we did not verify; we saw Eden and Ackermann’s grid only through Bryson (2004). Thin: research that specifically uses an influence–impact matrix and evidence that it improves project outcomes. Olander (2007) is an impact index, not this grid, and Bourne and Walker (2005) concerns influence mapping with the Stakeholder Circle. We could not open the PMBOK Guide (6th or 7th edition) or PRINCE2 and APM manuals, and we did not confirm that PRINCE2 prescribes any grid. PMI pages returned HTTP 403 and several PDFs (Weaver’s paper) could not be read. Fjordbank is fictional, and the quadrant names and responses are our own."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Catch me if you can … in your project! (PMI Learning Library)",
      "Dogaru and Dogaru (2014) conference paper; per search excerpts it lists the power/interest, power/influence and influence/impact grids and the salience model, defining influence as active involvement and impact as ability to change planning or execution (page returned 403, not opened).",
      "https://www.pmi.org/learning/library/principles-involve-stakeholders-projects-9375"
     ],
     [
      "Chapter 26: Stakeholder engagement (The Teal Book, Government Project Delivery)",
      "UK government guidance opened in full; it shows power–support, power–influence and influence–support matrices, a relationships diagram, and says attitudes should be assessed, updated and validated throughout.",
      "https://projectdelivery.gov.uk/teal-book/home/part-e-planning-and-control/chapter-26-stakeholder-engagement/"
     ],
     [
      "Stakeholder Engagement Project Resource Tool T003: Stakeholder Analysis (APM)",
      "APM resource opened; describes a power–interest workshop, names its limits (poor information gives wrong conclusions) and lists related models; it does not describe an influence–impact grid.",
      "https://www.apm.org.uk/media/hrabqs50/stakeholder-analysis.pdf"
     ],
     [
      "Environmental Scanning: The Impact of the Stakeholder Concept (AIS Electronic Library)",
      "Record of Mendelow (1981) opened; its abstract relates scanning to environmental dynamism and stakeholder power.",
      "https://aisel.aisnet.org/icis1981/20/"
     ],
     [
      "Three Dimensional Stakeholder Analysis (3dSA): adding the risk dimension (LJMU repository)",
      "Author manuscript opened (journal and year not shown in the copy); it states that the alternatives to power/interest are also two-dimensional (power/influence, influence/impact, power/urgency, citing PMI 2008) and adds attitude as a third dimension.",
      "https://researchonline.ljmu.ac.uk/id/eprint/1270/3/Three%20Dimensional%20Stakeholder%20Analysis[1].pdf"
     ],
     [
      "6th Edition PMBOK Guide–Process 13.1 Identify Stakeholders: Tools and Techniques (4squareviews)",
      "Practitioner blog; opened; mentions an impact/influence grid and the three-dimensional salience model and stakeholder cube, with no full definitions (secondary, not PMI text).",
      "https://4squareviews.com/2018/10/12/6th-edition-pmbok-guide-process-13-1-identify-stakeholders-tools-and-techniques/"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Environmental Scanning—The Impact of the Stakeholder Concept",
      "Mendelow (1981). ICIS 1981 Proceedings, AIS Electronic Library. Relates environmental scanning to the dynamism of the environment and the power of stakeholders; a conceptual paper, and per its abstract it does not use an influence–impact grid.",
      "https://aisel.aisnet.org/icis1981/20/"
     ],
     [
      "What to do when stakeholders matter: A guide to stakeholder identification and analysis techniques",
      "Bryson (2004). Public Management Review 6(1), 21–53. Describes stakeholder analysis techniques, including the power versus interest grid from Eden and Ackermann; a guide to techniques, not a test of outcomes.",
      "https://www.sog.unc.edu/sites/www.sog.unc.edu/files/course_materials/Bryson%20PMR%202004.pdf"
     ],
     [
      "Making Strategy: The Journey of Strategic Management",
      "Eden and Ackermann (1998). SAGE. The book Bryson cites for the power versus interest grid; we saw only the publisher page for a later edition, not the book text.",
      "https://www.sagepub.com/shop/buy-a-book/making-strategy-2-234090"
     ],
     [
      "Toward a theory of stakeholder identification and salience: Defining the principle of who and what really counts",
      "Mitchell, Agle and Wood (1997). Academy of Management Review 22(4), 853–886. Proposes power, legitimacy and urgency as attributes, for contrast with two-dimensional grids; a theory paper, not a project tool test.",
      "https://doi.org/10.2307/259247"
     ],
     [
      "Stakeholder impact analysis in construction project management",
      "Olander (2007). Construction Management and Economics 25(3), 277–287. Abstract (opened) describes a stakeholder impact index from the strength of influence, the likelihood of using it and support or opposition; it is an index, not a two-by-two grid, and we did not read the full text.",
      "https://ideas.repec.org/a/taf/conmgt/v25y2007i3p277-287.html"
     ],
     [
      "Evaluation of stakeholder influence in the implementation of construction projects",
      "Olander and Landin (2005). International Journal of Project Management 23(4), 321–328. Two Swedish construction cases using stakeholder mapping with a power/interest matrix; two cases, so limited generality.",
      "https://lup.lub.lu.se/record/915551"
     ],
     [
      "Visualising and mapping stakeholder influence",
      "Bourne and Walker (2005). Management Decision 43(5), 649–660. Presents the Stakeholder Circle for mapping stakeholder power and influence, tested with over 200 project managers; a conceptual paper with limited outcome evidence.",
      "https://www.emerald.com/insight/content/doi/10.1108/00251740510597680/full/html"
     ],
     [
      "Sustainable development and project stakeholder management: what standards say",
      "Eskerod and Huemann (2013). International Journal of Managing Projects in Business 6(1), 36–50. A document analysis of ICB, PMBOK and PRINCE2 that finds stakeholder issues treated superficially; it analyzes standards, not practice.",
      "https://www.emerald.com/insight/content/doi/10.1108/17538371311291017/full/html"
     ]
    ]
   }
  ],
  "related": [
   "power-interest",
   "stakeholder-salience",
   "stakeholder-register",
   "raci",
   "pmbok",
   "prince2"
  ]
 },
 "stakeholder-register": {
  "group": "tools-pm",
  "title": "Stakeholder register",
  "tagline": "A controlled project document that records who your stakeholders are, what they expect, how engaged they are now and need to be, and who is acting on it.",
  "sections": [
   {
    "t": "p",
    "x": "The stakeholder register is a project document that lists the people and groups affected by or able to affect the project, together with what the team knows about them. The term comes from the PMBOK Guide, where the register is an output of identifying stakeholders; secondary sources quoting the fifth edition describe three kinds of content: identification information, assessment information and classification. The UK Government Project Delivery Hub’s Teal Book calls the register the primary working tool for keeping stakeholder information up to date, and says the portfolio, programme or project manager is accountable for it, with a stakeholder manager maintaining it where there is one. The register feeds the stakeholder engagement plan: the gap between each stakeholder’s current and desired engagement, as in the PMBOK engagement assessment matrix, tells the team where to put effort. PRINCE2 and APM do not use the term register (PRINCE2 7 puts stakeholder analysis in the communication management approach, and APM speaks of stakeholder analysis), so on those projects the register is best seen as the working record behind that analysis. We could not open the PMBOK Guide itself, so the wording of its lists comes from secondary sources."
   },
   {
    "t": "list",
    "h": "What the register holds",
    "i": [
     [
      "Identification",
      "Name, role in the project, organization, location and contact details, so anyone on the team can reach the right person; secondary sources quoting the PMBOK Guide name this group, and the Teal Book adds preferred channels and a status of proposed, active or closed."
     ],
     [
      "Expectations and requirements",
      "What the stakeholder wants, fears or must have from the project, in their own terms where possible, because engagement that ignores expectations tends to miss; PMBOK secondary sources place major requirements and expectations within the assessment information, and the Teal Book lists what each stakeholder could gain or lose."
     ],
     [
      "Assessment",
      "Your rating of the stakeholder on a grid such as influence and interest or power and interest, with the evidence behind it; PMBOK secondary sources list potential influence and the life-cycle phase of greatest interest as assessment information, and the Teal Book mentions sources of power and influence and known relationships."
     ],
     [
      "Classification",
      "A simple category such as internal or external, or supporter, neutral or resistor, or the quadrant on your grid; secondary sources quoting PMBOK give internal or external and supporter, neutral or resistor as examples, so use the labels your organization has agreed."
     ],
     [
      "Current engagement",
      "Where the stakeholder stands today on the five-level scale (unaware, resistant, neutral, supportive, leading); this comes from the PMBOK stakeholder engagement assessment matrix, which PMBOK places in planning stakeholder engagement rather than in the register itself, so keeping it in the register is our practical choice."
     ],
     [
      "Desired engagement",
      "The level the project needs from that stakeholder to succeed, which may equal the current level; together with the current level it defines the gap to close, as in the PMBOK assessment matrix."
     ],
     [
      "Next action",
      "One specific step, with a date, that moves the stakeholder toward the desired level, such as a briefing or a conversation; this field is our addition, included so the register drives the engagement plan instead of only describing people."
     ],
     [
      "Owner and review date",
      "The named person who manages the relationship and the date the entry is next reviewed; the Teal Book says engagement owners are assigned to stakeholders and that the register should be kept up to date like a risk or issue register, while the explicit review date is our addition."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Engagement levels",
    "i": [
     [
      "Unaware",
      "Not aware of the project or its potential impacts; this and the next four definitions are paraphrased from study-guide and vendor summaries of the PMBOK Guide matrix, because we could not open the Guide itself."
     ],
     [
      "Resistant",
      "Aware of the project and its potential impacts, but does not support the work or the change it brings."
     ],
     [
      "Neutral",
      "Aware of the project but neither supporting nor resisting it, sometimes described as ambivalent about its outcomes."
     ],
     [
      "Supportive",
      "Aware of the project and its impacts and favorable toward the work and its outcomes."
     ],
     [
      "Leading",
      "Aware and actively engaged in making the project succeed, for example by promoting it or removing obstacles."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Why use it",
    "i": [
     [
      "One shared record",
      "Instead of stakeholder knowledge living in individual heads, the register gives the sponsor, project manager and team the same picture of who matters and why."
     ],
     [
      "It turns analysis into action",
      "A grid or classification tells you where someone sits; the current-versus-desired gap and the next-action field tell you what to do about it."
     ],
     [
      "It protects continuity",
      "When team members or the project manager change, the history of conversations, expectations and owners stays with the project."
     ],
     [
      "It supports early warning",
      "A stakeholder who is unaware or resistant but influential is visible before it hurts, and can be moved to the risk log if needed."
     ],
     [
      "It makes effort proportionate",
      "Listing engagement gaps shows where limited time should go, and where a stakeholder is already at the desired level and needs only maintenance."
     ],
     [
      "It fits governance",
      "The UK Teal Book treats the register as a managed document with an accountable owner, so assurance reviews can check that it exists and is current."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "How to use it",
    "i": [
     [
      "Identify stakeholders",
      "Ask the sponsor, team, subject-matter experts and existing stakeholders who can affect the project or be affected by it, and keep asking as the project changes."
     ],
     [
      "Collect identification data and expectations",
      "Record name, role, organization, location and preferred contact route, then talk to stakeholders or their representatives about what they expect, collecting only what you need because the register will hold personal data."
     ],
     [
      "Assess",
      "Rate each stakeholder, for example on influence and interest, with the team and with a written reason for each rating, so the rating can be challenged."
     ],
     [
      "Classify",
      "Add the classification your organization uses, for example internal or external, or the quadrant of your grid, in neutral factual wording."
     ],
     [
      "Set current and desired engagement",
      "Place each stakeholder on the five levels today and decide the level the project needs, then note where the two differ."
     ],
     [
      "Plan actions and owners",
      "For each gap write one next action, name an owner and a date, and carry the actions into the stakeholder engagement plan and the communications plan."
     ],
     [
      "Protect the data",
      "Restrict access to people who need it, store it where personal data rules apply, and review whether any entries should be shortened or removed."
     ],
     [
      "Review",
      "Update the register at stage gates, when scope, leadership or regulation changes, and whenever a stakeholder’s behavior surprises you."
     ]
    ]
   },
   {
    "t": "table",
    "h": "Worked example",
    "head": [
     "Stakeholder",
     "Role",
     "Influence",
     "Current",
     "Desired",
     "Next action"
    ],
    "rows": [
     [
      "Chief operating officer (sponsor)",
      "Executive sponsor",
      "High",
      "Supportive",
      "Leading",
      "Ask the sponsor to open the next all-hands meeting and speak about why the Fjordbank service desk is migrating, with the project manager supplying talking points by the end of the month."
     ],
     [
      "Service desk agents",
      "Workforce",
      "Medium",
      "Resistant",
      "Supportive",
      "Hold two listening sessions with the team leads before the pilot, record the top concerns about night shifts, and report back what will change as a result."
     ],
     [
      "Union representative",
      "Employee representative",
      "Medium",
      "Neutral",
      "Supportive",
      "Share the draft shift plan and training schedule with the representative at least two weeks before the formal consultation begins."
     ],
     [
      "Regulator",
      "Supervisory authority",
      "High",
      "Neutral",
      "Neutral",
      "Send the outsourcing risk notification on time and keep a log of correspondence, without seeking a closer relationship than the regulator wants."
     ],
     [
      "Vendor lead",
      "Supplier",
      "High",
      "Supportive",
      "Supportive",
      "Keep the fortnightly supplier call and confirm in writing who owns the data export deadline."
     ],
     [
      "Branch managers",
      "Regional operations",
      "Medium",
      "Unaware",
      "Supportive",
      "Send a one-page briefing through the regional director this week and invite two branch managers to the next design review."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Register, RAID log or communications plan?",
    "i": [
     [
      "Stakeholder engagement plan",
      "The register records who the stakeholders are and where they stand; the engagement plan, which PMBOK produces when planning stakeholder engagement, sets out the strategies and actions to move them to the desired levels, so the register is its main input and the plan its output."
     ],
     [
      "Communications plan",
      "The communications plan (PRINCE2 calls it the communication management approach) says what is communicated, to whom, how often and through which channel; per the PRINCE2 7 sources we saw, stakeholder analysis feeds its scope and schedule, and the register is where that analysis is held in day-to-day form."
     ],
     [
      "RAID log",
      "The RAID log tracks risks, assumptions, issues and dependencies; Our reading: an unaware or resistant influential stakeholder can be a risk, so put the stakeholder in the register and the risk of their opposition in the RAID log, linked by the owner."
     ],
     [
      "RACI matrix",
      "A RACI matrix assigns who is responsible, accountable, consulted and informed for deliverables and decisions; Our reading: the register can show who should be consulted, while the RACI states what they are actually consulted on."
     ],
     [
      "Where the terms differ",
      "PRINCE2 7 and APM do not use the term stakeholder register according to one practitioner source we read, so on those projects a register is often a working record within stakeholder analysis, and the label matters less than keeping the content current."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Collect only the personal data you need",
      "The ICO guidance on data minimisation says to hold the least personal data needed for your purpose, and to review it periodically."
     ],
     [
      "Restrict access to the register",
      "Our reading: assessments about named people are sensitive, so limit access to the project manager, sponsor and stakeholder owners, and keep it where access can be controlled."
     ],
     [
      "Record evidence for each rating",
      "A written reason lets others check and correct a rating, and supports the accuracy principle the ICO describes."
     ],
     [
      "Give every stakeholder an owner and a next action",
      "The Teal Book places engagement owners against stakeholders, and without an owner the register becomes a list nobody acts on."
     ],
     [
      "Review and delete",
      "The ICO says there are no fixed retention periods under UK GDPR, so decide how long entries are needed and erase or anonymize them when the project closes."
     ]
    ],
    "donts": [
     [
      "Don’t write judgmental labels about people",
      "Words such as difficult or obstructive are opinions that can be unfair, and in some jurisdictions people may be entitled to see personal data held about them, so write observable facts and positions instead."
     ],
     [
      "Don’t circulate the full register to the whole team or stakeholders",
      "One practitioner source suggests leaving sensitive stakeholders off a list that may be shared, and PMP study guides advise tight distribution of negative assessments; we could not confirm PMI’s own wording."
     ],
     [
      "Don’t treat it as a one-off start-up document",
      "The Teal Book says the register should be kept up to date like a risk or issue register; a stale entry can send effort to the wrong place."
     ],
     [
      "Don’t fill every cell for every stakeholder",
      "Detailed profiles for low-priority stakeholders add personal data and work without improving decisions."
     ],
     [
      "Don’t confuse the register with engagement itself",
      "Recording a stakeholder as supportive does nothing; the actions and conversations in the engagement plan are what change engagement."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "Well supported: the register’s role and ownership in UK government guidance (we read Chapter 26 of the Teal Book in full via our fetch tool, including who maintains the register, what it holds and its data-handling statement), PRINCE2’s treatment of stakeholder analysis within the communication management approach (we read an unofficial PRINCE2 wiki page, not the AXELOS manual), and the general data protection principles (we saw ICO search-result excerpts but the ICO pages returned HTTP 403 when fetched). Thinner: the PMBOK Guide wording. We could not open the PMBOK Guide or the PMI Learning Library pages (HTTP 403), so the three-part content and the five engagement levels come from secondary sources (study guides, slide decks, a vendor blog and a practitioner blog), and the PMBOK sixth-edition text may word them differently; the fifth-edition page reference we saw is from a secondary source. We also could not confirm PMI’s own statement on keeping assessments confidential, and we saw only guidance about it from study guides and forums. ISO 21502 puts stakeholder engagement in section 7.12 (identify and engage stakeholders), but we could not read the text and make no claims about its content. We found no NAO or NHS guidance specific to a stakeholder register. Evidence that keeping a register improves project outcomes is thin: the scholarly papers listed are about stakeholder analysis in general, and one case study found that current guidelines are hard to apply in practice. The eight fields are partly the PMBOK groups and partly our own design; Next action and review date are our additions. Fjordbank and all names in the example are fictional."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Chapter 26: Stakeholder engagement (Project Delivery Teal Book)",
      "UK Government Project Delivery Hub guidance, read in full; says who is accountable for the register, lists what it holds, and states that stakeholder data must be sensitively managed and stored.",
      "https://projectdelivery.gov.uk/teal-book/home/part-e-planning-and-control/chapter-26-stakeholder-engagement/"
     ],
     [
      "Communication management approach (PRINCE2 wiki)",
      "Unofficial PRINCE2 reference page, read in full; says stakeholder analysis feeds the communications schedule and does not name a stakeholder register.",
      "https://prince2.wiki/management-products/communication-management-approach"
     ],
     [
      "Creating and using a stakeholder register for project success",
      "Practitioner blog, read in full; says the term comes from PMBOK, that APM and PRINCE2 7 do not use it, and suggests securing the register and leaving off sensitive stakeholders.",
      "https://rebelsguidetopm.com/stakeholder-register/"
     ],
     [
      "A guide to the data protection principles (ICO)",
      "UK Information Commissioner’s Office guide to the principles of UK GDPR including data minimisation, accuracy and storage limitation; seen in search results only (page returned HTTP 403 when fetched).",
      "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/"
     ],
     [
      "Stakeholder mapping (Analysis Function, UK Civil Service)",
      "UK government engagement good-practice guidance saying mapping should happen at the start of a project once objectives are set; seen in search results only, not opened.",
      "https://analysisfunction.civilservice.gov.uk/policy-store/stakeholder-mapping"
     ],
     [
      "Stakeholder engagement assessment matrix (monday.com blog)",
      "Vendor blog describing the five engagement levels and current versus desired comparison; secondary source, treat as practitioner opinion; seen in search results only.",
      "https://monday.com/blog/project-management/stakeholder-engagement-assessment-matrix/"
     ],
     [
      "ISO 21502:2020 Project, programme and portfolio management: Guidance on project management",
      "ISO catalog page; search results show stakeholder engagement is in section 7.12 (identifying and engaging stakeholders); the standard is paywalled and the page returned HTTP 403, so we did not read its content.",
      "https://www.iso.org/standard/74947.html"
     ],
     [
      "Stakeholder analysis: a pivotal practice for successful projects",
      "PMI Learning Library article, listed by search; page not opened (HTTP 403), included only as a pointer to PMI material.",
      "https://www.pmi.org/learning/library/stakeholder-analysis-pivotal-practice-projects-8905"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Stakeholder analysis in projects: Challenges in using current guidelines in the real world",
      "Jepsen and Eskerod (2009). International Journal of Project Management. Four project managers tried existing stakeholder-analysis guidelines on their own projects and found them weakest on identifying stakeholders, judging importance and uncovering expectations; we saw only an abstract summary on an indexing site, the year differs between records (2008 online, 2009 print), and it is a four-case study.",
      "https://www.econbiz.de/Record/stakeholder-analysis-in-projects-challenges-in-using-current-guidelines-in-the-real-world-lund-jepsen-anna/10009625320"
     ],
     [
      "Project stakeholder management: past and present",
      "Eskerod, Huemann and Savage (2015). Project Management Journal 46(6), 6–14. Editorial introducing a special issue on project stakeholder management; it frames the field rather than testing a register, and we did not open the full text.",
      "https://www.pmi.org/learning/library/project-stakeholder-management-9812"
     ],
     [
      "Stakeholder inclusiveness",
      "Eskerod, Huemann and Ringhofer (2015). Project Management Journal 46(6), 42–53. Part of the same special issue on whom projects include as stakeholders; we saw only the title and citation in search results, so we cannot describe its findings.",
      "https://www.pmi.org/learning/library/stakeholder-inclusiveness-9816"
     ],
     [
      "What to do when stakeholders matter: Stakeholder identification and analysis techniques",
      "Bryson (2004). Public Management Review 6(1), 21–53. Reviews techniques for identifying and analyzing stakeholders and adopts Freeman’s broad definition; we saw abstracts and citations only, and its setting is public and nonprofit organizations rather than projects specifically.",
      "https://econpapers.repec.org/RePEc:taf:pubmgr:v:6:y:2004:i:1:p:21-53"
     ],
     [
      "Stakeholder impact analysis in construction project management",
      "Olander (2007). Construction Management and Economics 25(3), 277–287. Proposes a stakeholder impact index covering the scale and probability of a stakeholder’s influence and their position toward the project, to formalize stakeholder management; abstract-level reading only and limited to construction.",
      "https://econpapers.repec.org/RePEc:taf:conmgt:v:25:y:2007:i:3:p:277-287"
     ],
     [
      "Toward a Theory of Stakeholder Identification and Salience: Defining the Principle of Who and What Really Counts",
      "Mitchell, Agle and Wood (1997). Academy of Management Review 22(4), 853–886. Defines stakeholder classes by power, legitimacy and urgency, a basis for the assessment field; a general theory, not a study of registers or project outcomes.",
      "https://www.jstor.org/stable/259247"
     ]
    ]
   }
  ],
  "related": [
   "power-interest",
   "stakeholder-salience",
   "raid-log",
   "raci",
   "pmbok",
   "prince2",
   "influence-impact"
  ]
 }
};
(function () {
  const rest = Object.entries(TOPICS);
  Object.keys(TOPICS).forEach(k => { delete TOPICS[k]; });
  rest.forEach(([k, v]) => { TOPICS[k] = v; if (k === "stakeholder-salience") Object.assign(TOPICS, PM_TOOLS_3); });
  ["power-interest", "stakeholder-salience"].forEach(id => {
    const t = TOPICS[id];
    Object.keys(PM_TOOLS_3).forEach(n => { if (t && t.related && !t.related.includes(n)) t.related.push(n); });
  });
  Object.values(TOPICS).forEach(t => { if (t.related) t.related = t.related.filter(r => TOPICS[r]); });
})();
