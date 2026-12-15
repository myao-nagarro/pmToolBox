"use strict";
/* ---------- Power–interest matrix: expanded page (PM Tools) ----------
   Replaces the short page in topics.js: what, why, how (steps), a worked example, dos and don’ts, sources. */
const POWER_INTEREST_PAGE = {
 "group": "tools-pm",
 "title": "Power–interest matrix",
 "tagline": "Prioritize stakeholder engagement by how much power each stakeholder has over the project and how much they care about it.",
 "sections": [
  {
   "t": "p",
   "x": "The power–interest matrix (also called the power–interest grid or Mendelow’s matrix) is a two-by-two grid that sorts stakeholders by their power to affect the project and their interest in it. Open University course material credits it to Mendelow (1991), and an APM guide says it originated in a conference paper by Mendelow and was later popularized in Johnson and Scholes’ textbook Exploring Corporate Strategy; Eden and Ackermann (1998) describe a closely related power versus interest grid, and a PMI article says the PMBOK Guide includes a power/interest grid. The four quadrants are usually named Manage closely (high power, high interest), Keep satisfied (high power, low interest), Keep informed (low power, high interest) and Monitor (low power, low interest), although some sources use other labels. We use it early in a project to decide where limited engagement time goes, then revisit it as positions change. It is a prioritizing aid, not a measurement: the placements are judgments, so the value lies in the conversation and the actions that follow."
  },
  {
   "t": "pi"
  },
  {
   "t": "list",
   "h": "Why use it",
   "i": [
    [
     "Limited time needs priorities",
     "Government guidance (UK Analysis Function) uses the grid to decide how, when and how often to contact each stakeholder, so the effort follows the map instead of whoever shouts loudest."
    ],
    [
     "It is quick and visual",
     "Bryson (2004) describes building the grid with flip charts and sticky labels in a planning-team session, which makes it easy to run and to discuss."
    ],
    [
     "It gets the team to share assumptions",
     "Placing stakeholders as a group exposes different views; Bryson notes that the discussion of the placements is part of the technique."
    ],
    [
     "It links analysis to action",
     "Each quadrant maps to a default engagement approach, which then goes into the engagement plan and the stakeholder register (UK Teal Book chapter on stakeholder engagement)."
    ],
    [
     "It can protect the project from stakeholder opposition",
     "Olander and Landin (2005) used stakeholder mapping with a power/interest matrix on two construction projects and concluded that evaluating stakeholder demands and influence is a necessary planning step, because opposition can cause cost and schedule overruns."
    ],
    [
     "It is widely recognized",
     "The grid appears in PMI material, in APM guidance and in public-sector toolkits, so colleagues, sponsors and auditors usually understand it without explanation."
    ]
   ]
  },
  {
   "t": "steps",
   "h": "How to use it",
   "i": [
    [
     "Identify stakeholders widely",
     "Brainstorm with the team and sponsor: people and groups who decide, pay, use, build, regulate, supply or are affected, including those who may not welcome the project. Bryson (2004) argues for a broad view that includes the nominally powerless."
    ],
    [
     "Agree what power and interest mean here",
     "Define power as the ability to change the project’s direction, budget, timeline or acceptance, and interest as how actively the stakeholder cares about the outcome; agree a simple scale (for example 1 to 10, or High and Low) before rating."
    ],
    [
     "Rate each stakeholder with evidence",
     "Rate in a small group rather than alone, record the reason for each score, who rated it and the date. The UK Analysis Function guidance suggests three scorers and averaging, and warns that placements made without data are highly subjective (Weaver)."
    ],
    [
     "Place stakeholders on the grid",
     "Plot each one by power and interest, then review the picture as a team and move anyone who looks wrong. Many sources note that power is the harder judgment (Open University)."
    ],
    [
     "Add attitude",
     "Mark each stakeholder as supporter, neutral or resistor, because a powerful resistor needs a different plan from a powerful supporter in the same quadrant. This builds on the three-dimension idea (power, interest, attitude) discussed by Murray-Webster and Simon."
    ],
    [
     "Choose engagement per quadrant and name an owner",
     "For each stakeholder write the channel, frequency, message and one accountable person, using the quadrant as the default and attitude to adjust it."
    ],
    [
     "Record it in the stakeholder register and communications plan",
     "Keep the reasons, owners and actions in the register; share the grid itself only in a safe form (see the Dos and don’ts)."
    ],
    [
     "Review at stage gates and when something changes",
     "Re-map at the start of each stage and after a reorganization, a scope change or a surprise reaction. The UK Analysis Function suggests mapping regularly, for example every quarter, six months or year, and Open University material warns that interest changes over time."
    ]
   ]
  },
  {
   "t": "table",
   "h": "Worked example",
   "head": [
    "Stakeholder",
    "Power",
    "Interest",
    "Quadrant",
    "Attitude",
    "Engagement"
   ],
   "rows": [
    [
     "Chief Operating Officer (sponsor)",
     "High",
     "High",
     "Manage closely",
     "Supporter",
     "Weekly 30-minute check-in with the project manager; decisions and risks reviewed together; owner: project manager."
    ],
    [
     "Head of Branch Operations",
     "High",
     "High",
     "Manage closely",
     "Resistor",
     "Fortnightly one-to-one plus a joint workshop on the cutover calendar to reduce branch disruption; concerns logged and answered in writing; owner: program manager."
    ],
    [
     "Chief Information Security Officer",
     "High",
     "Low",
     "Keep satisfied",
     "Neutral",
     "Monthly one-page security status and early review of the data-migration design; owner: solution architect."
    ],
    [
     "Chief Financial Officer",
     "High",
     "Low",
     "Keep satisfied",
     "Neutral",
     "Monthly budget summary through the PMO, with early warning if the forecast exceeds tolerance; owner: PMO lead."
    ],
    [
     "Service desk agents",
     "Low",
     "High",
     "Keep informed",
     "Supporter",
     "Fortnightly demo and open Q&A, a feedback channel and training sessions; their input on the new workflow is used; owner: change manager."
    ],
    [
     "Branch staff who raise tickets",
     "Low",
     "High",
     "Keep informed",
     "Neutral",
     "Intranet updates and a short email before each release, plus a quick-reference guide at go-live; owner: communications lead."
    ],
    [
     "Facilities management",
     "Low",
     "Low",
     "Monitor",
     "Neutral",
     "Check once per phase whether desk moves or cabling are needed; owner: project coordinator."
    ],
    [
     "Corporate marketing team",
     "Low",
     "Low",
     "Monitor",
     "Neutral",
     "Include in the quarterly company newsletter; re-check if customer-facing messages change; owner: communications lead."
    ]
   ]
  },
  {
   "t": "list",
   "h": "What to do in each quadrant",
   "i": [
    [
     "Manage closely",
     "High power and high interest: engage them actively and often, and involve them in planning and decisions. The UK Analysis Function gives joint planning and partnership agreements as examples. Our practical advice: hold a recurring one-to-one or small decision forum, assign a named owner (usually the sponsor or project manager), and for a resistor listen first, record the concerns and agree what would change their view."
    ],
    [
     "Keep satisfied",
     "High power, low interest: keep them updated without overwhelming them and offer reassurance (UK Analysis Function). Our practical advice: send short, scheduled summaries focused on their decision areas, ask for sign-off early, and watch for a rise in interest, for example when a cost overrun or a regulatory issue appears."
    ],
    [
     "Keep informed",
     "Low power, high interest: they care a lot, so keep them informed and listen to them as a sounding board. Our practical advice: use two-way channels such as demos, user panels or Q&A sessions, collect and answer their feedback, and remember that groups of low-power stakeholders can combine into a strong force (Open University), so do not treat them as unimportant."
    ],
    [
     "Monitor",
     "Low power, low interest: inform them where appropriate with low-effort channels such as newsletters or a website (UK Analysis Function). Our practical advice: put them on a light review cycle, for example once per stage, so a change in their position is noticed without spending real effort."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Going further",
   "i": [
    [
     "Stakeholder salience model",
     "Mitchell, Agle and Wood (1997) rate stakeholders on power, legitimacy and urgency; see the Stakeholder Salience Model page on this site for complex stakeholder landscapes where interest alone is not enough."
    ],
    [
     "Power–influence and impact–influence grids",
     "Variants on the same idea: the UK Teal Book chapter on stakeholder engagement uses a power-influence matrix, and NHS guidance describes an influence/impact grid for larger, more complex projects."
    ],
    [
     "Engagement assessment matrix",
     "Compares each stakeholder’s current and desired engagement level (unaware, resistant, neutral, supportive, leading) to show where the engagement gap is."
    ],
    [
     "Stakeholder register",
     "Keeps the analysis, reasons for each score, contact details, interests and the engagement plan in one controlled place."
    ],
    [
     "RACI matrix",
     "Once stakeholders are known, a RACI shows who does what, who decides and who is consulted or informed."
    ]
   ]
  },
  {
   "t": "dd",
   "h": "Dos and don’ts",
   "dos": [
    [
     "Do define power and interest first",
     "Without a shared definition and scale, the placements reflect each person’s mood; Weaver notes that grids built without data are highly subjective."
    ],
    [
     "Do rate with the team and record the reasons",
     "The UK Analysis Function guidance recommends several scorers and a written reason, name and date for each score so decisions are traceable."
    ],
    [
     "Do add attitude and look beyond formal power",
     "APM (2020) warns that power and influence can sit with a wide range of stakeholders, not only those perceived as powerful, so check informal influence and social media voices."
    ],
    [
     "Do name an owner and a cadence for every engagement action",
     "A quadrant label alone changes nothing; the plan and register turn the map into work (UK Teal Book)."
    ],
    [
     "Do review the map at stage gates and after changes",
     "Interest and power shift over time (Open University; UK Analysis Function)."
    ]
   ],
   "donts": [
    [
     "Don’t publish the grid with names and labels such as “resistor”",
     "Records may be released, for example under Freedom of Information requests, and the UK Analysis Function advises avoiding terms like “not important” or “irrelevant”; share a neutral version."
    ],
    [
     "Don’t treat low-power stakeholders as unimportant",
     "APM (2020) notes that high-interest, low-power groups may have special interests that need attention, and the Open University notes that weak groups can combine into a strong force."
    ],
    [
     "Don’t map once and forget",
     "A stale map sends effort to the wrong people; the sources above all stress regular review."
    ],
    [
     "Don’t rely on one person’s opinion",
     "Individual views are biased and power is hard to judge; use the team, evidence and the reasons you recorded."
    ],
    [
     "Don’t assume a high placement means support",
     "Position shows how much effort to spend, not which way the stakeholder leans; add attitude, as in the worked example."
    ]
   ]
  },
  {
   "t": "note",
   "h": "Source quality",
   "x": "Well supported: the tool and its use in guidance. We saw the grid described in Open University course material, APM material, UK government guidance, NHS toolkits, and a peer-reviewed review of stakeholder analysis methods. The attribution is only partly verified: the Open University and an APM guide credit Mendelow, and a search result gave the citation as Mendelow (1991), Proceedings of the 2nd International Conference on Information Systems, but we could not open the original paper. Eden and Ackermann’s version is confirmed through Bryson (2004), who cites their book, and the PMBOK link comes from a PMI article and a history slide deck by Patrick Weaver (a practitioner), not from the PMBOK Guide itself. Quadrant names and axis layout differ between sources; the UK Analysis Function even uses Consult with and Keep informed with different meanings. Thin: evidence that using the grid improves project outcomes. Olander and Landin (2005) is a two-case study that used a power/interest matrix; most other studies are case studies, conceptual papers or standards reviews, and Eskerod and Huemann (2013) found that stakeholder issues are treated superficially in PMBOK, PRINCE2 and ICB. We could not open several publisher pages (SAGE, Emerald, PMI and ScienceDirect returned errors to our fetch), so the details of the PMI article come from search results only, and we describe only what that listing states. We could not open the Eden and Ackermann book or the Mendelow paper."
  },
  {
   "t": "links",
   "h": "Sources",
   "i": [
    [
     "Successful IT systems, section 4.4 (Open University OpenLearn)",
     "Course material describing the power/interest grid as sometimes called Mendelow’s matrix, with quadrant names and caveats about changing interest and slippery power.",
     "https://www.open.edu/openlearn/digital-computing/successful-it-systems/content-section-4.4"
    ],
    [
     "Stakeholder mapping (Government Analysis Function)",
     "UK government guidance with a step-by-step method, scoring approach, engagement per quadrant and cautions on wording and review.",
     "https://analysisfunction.civilservice.gov.uk/policy-store/stakeholder-mapping/"
    ],
    [
     "Communication planning (APM People SIG, 2020)",
     "APM opinion piece that gives the Mendelow and Johnson and Scholes origin and warns about limits of the traditional matrix.",
     "https://www.apm.org.uk/media/e2qngv3u/apm-ppisig-comms-guide-2020-web.pdf"
    ],
    [
     "Stakeholder engagement (APM)",
     "APM resource that describes stakeholder analysis by power, interest and likely support.",
     "https://www.apm.org.uk/resources/find-a-resource/stakeholder-engagement/"
    ],
    [
     "Chapter 26: Stakeholder engagement (The Teal Book, Government Project Delivery)",
     "UK government project delivery guidance on stakeholder analysis, mapping, engagement plans and continuous review.",
     "https://projectdelivery.gov.uk/teal-book/home/part-e-planning-and-control/chapter-26-stakeholder-engagement/"
    ],
    [
     "Increase your influence and impact through “change intelligent” stakeholder engagement (PMI)",
     "PMI learning library article that discusses the PMBOK Guide power/interest grid and its engagement advice (seen in search results; page not opened).",
     "https://www.pmi.org/learning/library/change-intelligent-stakeholder-engagement-9892"
    ],
    [
     "Seeing Who’s There: A Brief History of Stakeholder Mapping and Visualisation (Patrick Weaver, Mosaic Project Services)",
     "Practitioner slide deck listing common 2x2 dimensions, noting the PMBOK Guide power/interest grid and the problems of subjective 2x2 maps.",
     "https://mail.mosaicprojects.com.au/PDF_Papers/P073_Stakeholder_Mapping.pdf"
    ],
    [
     "Module 3.10 Stakeholder analysis (Health Education England)",
     "NHS training module recommending a power versus interest grid with rules for each quadrant (seen in search results; page not opened).",
     "https://heeoe.hee.nhs.uk/sites/default/files/module_3.10_-_stakeholder_analysis_0.pdf"
    ]
   ]
  },
  {
   "t": "links",
   "h": "Scholarly references",
   "i": [
    [
     "What to do when stakeholders matter: A guide to stakeholder identification and analysis techniques",
     "Bryson (2004). Public Management Review, 6(1), 21–53. Describes the power versus interest grid from Eden and Ackermann and how to build it in a group; a guide to techniques, not a test of outcomes.",
     "https://www.sog.unc.edu/sites/www.sog.unc.edu/files/course_materials/Bryson%20PMR%202004.pdf"
    ],
    [
     "Making Strategy: The Journey of Strategic Management",
     "Eden and Ackermann (1998). SAGE. The book Bryson cites for the power versus interest grid (players, subjects, context setters, crowd); we saw only the publisher page for the later edition and secondary descriptions, not the book text.",
     "https://www.sagepub.com/shop/buy-a-book/making-strategy-2-234090"
    ],
    [
     "Who’s in and why? A typology of stakeholder analysis methods for natural resource management",
     "Reed, Graves, Dandy, Posthumus, Hubacek, Morris, Prell, Quinn and Stringer (2009). Journal of Environmental Management, 90(5), 1933–1949. Reviews methods to identify, categorize and relate stakeholders and says the best choice depends on aims and context; from natural resource management, and we read the abstract and summaries only.",
     "https://research.bangor.ac.uk/en/publications/whos-in-and-why-a-typology-of-stakeholder-analysis-methods-for-na/"
    ],
    [
     "Toward a theory of stakeholder identification and salience: Defining the principle of who and what really counts",
     "Mitchell, Agle and Wood (1997). Academy of Management Review, 22(4), 853–886. Proposes power, legitimacy and urgency as the attributes that make stakeholders salient to managers; a theory paper, not a project-management tool test.",
     "https://doi.org/10.2307/259247"
    ],
    [
     "Evaluation of stakeholder influence in the implementation of construction projects",
     "Olander and Landin (2005). International Journal of Project Management, 23(4), 321–328. Two Swedish construction case studies that used stakeholder mapping with a power/interest matrix and found that assessing stakeholder demands and influence is a necessary step; two cases, so limited generality.",
     "https://lup.lub.lu.se/record/915551"
    ],
    [
     "Project Stakeholder Mapping: Analyzing the Interests of Project Stakeholders",
     "Winch and Bonke (2002). In Slevin, Cleland and Pinto (eds), The Frontiers of Project Management Research, Project Management Institute. A mapping approach applied to the Danish Storebælt project and combined with a power/interest matrix according to secondary descriptions; we could not open the chapter.",
     "https://orbit.dtu.dk/en/publications/project-stakeholder-mapping-analyzing-the-interests-of-project-st/"
    ],
    [
     "Sustainable development and project stakeholder management: what standards say",
     "Eskerod and Huemann (2013). International Journal of Managing Projects in Business, 6(1), 36–50. A document analysis of ICB, PMBOK and PRINCE2 that finds stakeholder issues treated superficially; it analyzes standards, not real-world practice.",
     "https://www.emerald.com/insight/content/doi/10.1108/17538371311291017/full/html"
    ]
   ]
  }
 ],
 "related": [
  "stakeholder-salience",
  "raci",
  "rapid",
  "okr",
  "pmbok",
  "prince2",
  "scrum",
  "safe"
 ]
};
(function () {
  const t = TOPICS["power-interest"];
  t.tagline = POWER_INTEREST_PAGE.tagline;
  t.sections = POWER_INTEREST_PAGE.sections;
  t.related = POWER_INTEREST_PAGE.related.slice();
  Object.values(TOPICS).forEach(x => { if (x.related) x.related = x.related.filter(r => TOPICS[r]); });
})();
