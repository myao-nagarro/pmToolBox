"use strict";
/* ---------- Stakeholder Salience Model page (PM Tools) ---------- */
const SALIENCE_TOPIC = {
 "group": "tools-pm",
 "title": "Stakeholder Salience Model",
 "tagline": "A classification of stakeholders by power, legitimacy and urgency that shows who really counts, and how much attention each deserves, at this moment in the project.",
 "sections": [
  {
   "t": "p",
   "x": "The Stakeholder Salience Model comes from Mitchell, Agle and Wood (1997) in the Academy of Management Review. It defines salience as the degree to which managers give priority to competing stakeholder claims, and it explains that priority through three attributes: the stakeholder’s power to influence the organization, the legitimacy of its relationship, and the urgency of its claim. A stakeholder holding one attribute is a latent stakeholder (dormant, discretionary or demanding), two attributes make an expectant stakeholder (dominant, dependent or dangerous), and all three make a definitive stakeholder; a party with none of the three is a non-stakeholder or potential stakeholder. The authors predict that salience is low with one attribute, moderate with two and high with three, and that stakeholders move between classes as the attributes change. In project management, PMI library articles describe the salience model as one way to show the power, urgency and legitimacy of each stakeholder, alongside grids such as power–interest, and APM’s stakeholder-engagement resource lists the Mitchell et al. classification among related models. We could not open the current PMBOK Guide text itself, so we do not claim here exactly how it words the technique."
  },
  {
   "t": "list",
   "h": "The three attributes",
   "i": [
    [
     "Power",
     "Following the 1997 paper, power exists when one party can get another to do something it would not otherwise have done, whether through force or threat (coercive), material rewards (utilitarian) or symbols such as prestige (normative); for example, a regulator who can halt go-live, or a vendor who controls access to your data."
    ],
    [
     "Legitimacy",
     "The paper adopts Suchman’s definition: a generalized perception or assumption that an entity’s actions are desirable, proper or appropriate within some socially constructed system of norms, values and beliefs; for example, a branch manager whose customers will use the new system has a recognized claim on how it works."
    ],
    [
     "Urgency",
     "The degree to which a claim calls for immediate attention, which the authors say requires both time sensitivity (delay is unacceptable to the stakeholder) and criticality (the claim matters a great deal to the stakeholder); for example, a compliance deadline that forces a decision before the next release."
    ]
   ]
  },
  {
   "t": "table",
   "h": "The seven classes",
   "head": [
    "Class",
    "Attributes held",
    "What it means",
    "Typical response"
   ],
   "rows": [
    [
     "Dormant",
     "Power",
     "Can impose its will but has no legitimate relationship or urgent claim, so the power stays unused; the authors say managers should stay cognizant because it may acquire a second attribute.",
     "Our reading: monitor and note what could trigger a change, with light, low-cost contact."
    ],
    [
     "Discretionary",
     "Legitimacy",
     "Has a legitimate claim but no power and no urgency, so nothing pressures managers to engage; they may choose to.",
     "Our reading: keep informed and engage by choice, within spare capacity."
    ],
    [
     "Demanding",
     "Urgency",
     "Has an urgent claim but neither power nor legitimacy; the authors compare it to mosquitoes buzzing in managers’ ears, irksome but not dangerous.",
     "Our reading: acknowledge, check whether the claim is actually legitimate, and avoid letting noise displace priorities."
    ],
    [
     "Dominant",
     "Power + legitimacy",
     "Powerful and legitimate, so part of the dominant coalition; expects and receives much of management’s attention.",
     "Our reading: engage closely through formal channels such as steering committee, sponsor reviews and regular reports."
    ],
    [
     "Dangerous",
     "Power + urgency",
     "Has power and an urgent claim but lacks legitimacy; the authors say such a stakeholder may be coercive and possibly violent, and that identifying it enables mitigation and preparedness.",
     "Our reading: identify early, prepare mitigations, escalate to risk and security owners, and work out how the claim could become legitimate or be channeled."
    ],
    [
     "Dependent",
     "Legitimacy + urgency",
     "Has an urgent, legitimate claim but lacks power, so it relies on the advocacy of others or on management’s values.",
     "Our reading: protect and represent their claim, find an advocate with power, and consult them directly."
    ],
    [
     "Definitive",
     "Power + legitimacy + urgency",
     "Holds all three attributes; managers have a clear and immediate mandate to prioritize this claim.",
     "Our reading: act first, engage continuously, and make decisions and trade-offs visible to them."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Why use it",
   "i": [
    [
     "It answers who really counts",
     "The 1997 paper set out to explain to whom and to what managers actually pay attention, offering a more discriminating test than asking only who can affect the project."
    ],
    [
     "It helps you prioritize limited time",
     "Because salience rises with the number of attributes held, the count gives a defensible order of attention when time and energy are scarce; the paper notes managers may not even recognize stakeholders who hold only one attribute."
    ],
    [
     "It gives early warning",
     "The authors insisted on identifying dangerous stakeholders because failure to do so would mean missed opportunities for mitigation and lower preparedness; dormant stakeholders are also worth watching because they can acquire a second attribute."
    ],
    [
     "It is dynamic",
     "Each attribute is a variable, not a steady state, so a stakeholder can move between classes; the nuclear-waste project study (Aaltonen and others, 2015) used salience attributes to track how stakeholders’ importance and stance changed over the front end."
    ],
    [
     "It gives a shared language",
     "The seven named classes let a team say, for instance, that a stakeholder is dangerous rather than difficult, and discuss the reasoning behind a rating."
    ],
    [
     "It complements the power–interest matrix",
     "PMI library material notes that most stakeholder tools are two-dimensional grids; adding legitimacy and urgency separates a claim that is merely loud from one that is both valid and time-critical."
    ]
   ]
  },
  {
   "t": "steps",
   "h": "How to use it",
   "i": [
    [
     "List the stakeholders",
     "Start broad, in the spirit of Freeman’s definition used by the paper (anyone who can affect or is affected by the objectives), so that nobody is excluded in advance; hold a workshop with the sponsor, team and subject-matter experts."
    ],
    [
     "Rate power, legitimacy and urgency",
     "For each stakeholder decide whether each attribute is present, and write down the evidence (a contract clause, a regulation, a deadline, a statement); treat each rating as a perception, not a fact."
    ],
    [
     "Classify into the seven classes",
     "Match the attribute combination to the class: one attribute is latent, two is expectant, three is definitive, none is a non-stakeholder."
    ],
    [
     "Rank by number of attributes",
     "Order the list by how many attributes each stakeholder holds, then apply judgment within each level, because the model gives a rough order rather than a score."
    ],
    [
     "Choose the engagement",
     "Decide the response for each class (our reading, see the table above): who gets close engagement, who is monitored, who needs an advocate, and who needs a risk response."
    ],
    [
     "Record it",
     "Put the classification, the evidence and the engagement approach in the stakeholder register, and carry the actions into the communications plan and, for dangerous stakeholders, the risk register."
    ],
    [
     "Review regularly",
     "Revisit the ratings at stage gates, major scope changes, leadership changes, regulatory announcements or when a stakeholder’s behavior changes."
    ],
    [
     "Watch attribute shifts",
     "Ask which missing attribute a stakeholder could gain (a dependent party finding a powerful ally, a dormant party suffering a harm), and decide in advance what you will do if it happens."
    ]
   ]
  },
  {
   "t": "table",
   "h": "Worked example",
   "head": [
    "Stakeholder",
    "Power",
    "Legitimacy",
    "Urgency",
    "Class",
    "Engagement"
   ],
   "rows": [
    [
     "Fjord Financial Supervisory Authority (regulator) has issued a notice on outsourcing risk and expects a plan by quarter end",
     "✓",
     "✓",
     "✓",
     "Definitive",
     "Appoint a named compliance lead, brief the regulator on the migration plan in advance, and treat its dates as fixed constraints."
    ],
    [
     "Chief Operating Officer (project sponsor)",
     "✓",
     "✓",
     "–",
     "Dominant",
     "Hold monthly sponsor reviews and escalate decisions early; watch for urgency if budget pressure appears."
    ],
    [
     "Branch managers, whose customers wait when the service desk is down",
     "–",
     "✓",
     "✓",
     "Dependent",
     "Consult through a user panel and ask the COO to carry their requirements, since they cannot enforce them."
    ],
    [
     "Union shop steward threatening unofficial action over night-shift changes",
     "✓",
     "–",
     "✓",
     "Dangerous",
     "Alert HR and the risk owner, agree a formal consultation route, and prepare a contingency for service continuity."
    ],
    [
     "Incumbent ticketing vendor that controls the data export",
     "✓",
     "–",
     "–",
     "Dormant",
     "Keep the contract manager in touch, secure export terms early, and review if the vendor’s commercial position changes."
    ],
    [
     "Contractor who alleges unpaid overtime and unsafe night working",
     "–",
     "–",
     "✓",
     "Demanding",
     "Route through the whistleblowing policy to compliance; our reading is that the legitimacy rating should be re-checked as facts emerge, and the person protected from retaliation."
    ],
    [
     "Harbor Street Residents’ Association, asking for quiet hours at the new service center",
     "–",
     "✓",
     "–",
     "Discretionary",
     "Send periodic updates and honor reasonable requests where cost is low."
    ]
   ]
  },
  {
   "t": "list",
   "h": "Salience model or power–interest matrix?",
   "i": [
    [
     "Inputs",
     "The power–interest matrix asks for two ratings, power and interest; the salience model asks about power, legitimacy and urgency, so it adds whether the claim is accepted as proper and whether it is time-critical."
    ],
    [
     "Outputs",
     "The grid sorts stakeholders into four engagement strategies (the APM resource describes them as quadrants of power versus interest), while the salience model gives seven named classes ordered by number of attributes."
    ],
    [
     "Strengths",
     "The grid is quick, visual and familiar; the salience model is better at exposing dangerous, dependent and dormant stakeholders and at making change over time explicit."
    ],
    [
     "When to use which",
     "Our reading: use the grid for a fast first map of a large group and for routine communications, and use the salience model when a few stakeholders are contested, regulated, vulnerable or volatile."
    ],
    [
     "How to combine them",
     "Our reading: map everyone on the grid first, then run the salience model on the stakeholders in the top-right quadrant and on any whose behavior surprises you, and record both views in the register."
    ]
   ]
  },
  {
   "t": "dd",
   "h": "Dos and don’ts",
   "dos": [
    [
     "Record the evidence behind each rating",
     "The paper says the attributes are perceived and socially constructed, so a written reason makes a rating discussable and reviewable."
    ],
    [
     "Re-assess as attributes change",
     "The authors say stakeholders change in salience and that attribute levels vary from issue to issue and over time; a static map is only a snapshot."
    ],
    [
     "Identify dangerous stakeholders and prepare for them",
     "The authors argue that failing to identify them would mean missed chances to mitigate and lower preparedness."
    ],
    [
     "Look for the missing attribute",
     "A latent or expectant stakeholder can become definitive by gaining one attribute, as the dependent citizens in the paper’s Exxon Valdez example did by gaining powerful allies."
    ],
    [
     "Cross-check ratings with others",
     "Managers’ own perceptions can be wrong or biased; Tashman and Raelin (2013) argue for also taking account of the perceptions of other stakeholders and for dialogue."
    ]
   ],
   "donts": [
    [
     "Don’t treat ratings as objective facts",
     "The 1997 paper states the attributes are matters of multiple perceptions, so two reviewers may rate the same stakeholder differently."
    ],
    [
     "Don’t ignore low-salience stakeholders for good",
     "Salience was defined as what managers pay attention to, not as a verdict on who deserves a hearing; discretionary and dependent stakeholders may have valid claims."
    ],
    [
     "Don’t use the label to dismiss people",
     "Calling someone demanding or dangerous can become self-fulfilling; the authors themselves were uncomfortable with the idea of giving dangerous parties any legitimacy and say identification is not acknowledgment."
    ],
    [
     "Don’t circulate the ratings widely",
     "Our reading: a classification such as dangerous about a named person or union is sensitive, so keep it in restricted project documents and word it factually."
    ],
    [
     "Don’t assume it replaces other tools",
     "Evidence that using the model improves project outcomes is thin, so use it with the register, RACI and risk process rather than in place of them."
    ]
   ]
  },
  {
   "t": "note",
   "h": "Source quality",
   "x": "The theory and its seven classes are well supported: we read the full 1997 article from a university-hosted PDF copy and checked the attribute definitions, the class definitions and the statements on dynamism against it. Empirical tests are real but mixed: Agle, Mitchell and Sonnenfeld (1999) and Parent and Deephouse (2007) are reported to support a link between the attributes and perceived salience, though we only saw abstracts and secondary summaries of those papers, and the 1999 study found no link between salience and financial performance. Neville, Bell and Whitwell (2011) critique the model (we saw only the abstract-level summary in search results). Evidence that using the model improves project outcomes is thin; the project-focused studies (Aaltonen and colleagues) are case studies. Practitioner sources differ in labels: a PMI article lists eight types with names such as core and latent, while the original paper uses definitive and latent as class groups, so we follow the original. We could not open the PMI pages (HTTP 403) and relied on search-result excerpts for them, we could not open the Springer, Wiley, SAGE or ScienceDirect article pages, and we did not see the current PMBOK Guide text. Fjordbank and all names in the worked example are fictional, and the engagement advice is our reading, not the authors’."
  },
  {
   "t": "links",
   "h": "Sources",
   "i": [
    [
     "Toward a Theory of Stakeholder Identification and Salience: Defining the Principle of Who and What Really Counts (full text, university-hosted copy)",
     "Mitchell, Agle and Wood (1997). The primary source we read for the definitions, the seven classes and the dynamism argument.",
     "https://fenix.iseg.ulisboa.pt/downloadFile/563083097458401/Mitchell%20et%20al.%201997%20(AMR)%20Toward%20a%20theory%20of%20stakeholder%20identification%20and%20salience%20Defining%20the%20principle%20of%20who%20and%20what%20really%20counts.pdf"
    ],
    [
     "Academy of Management Review, volume 22, issue 4 (contents)",
     "Publisher’s contents page listing the 1997 article (October 1997, pages 853–886).",
     "https://journals.aom.org/toc/amr/22/4"
    ],
    [
     "Stakeholder analysis: a pivotal practice for successful projects",
     "PMI Learning Library article; a search-result excerpt names the salience model among alternatives to the power–interest matrix (page not opened, HTTP 403).",
     "https://www.pmi.org/learning/library/stakeholder-analysis-pivotal-practice-projects-8905"
    ],
    [
     "Project Management and Business Analysis",
     "PMI Learning Library article; per a search excerpt it says a salience model is often used to show the power, urgency and legitimacy of each stakeholder (page not opened, HTTP 403).",
     "https://www.pmi.org/learning/library/partnership-project-managers-business-analysts-9865"
    ],
    [
     "Stakeholder dynamics during the project front-end",
     "PMI Learning Library summary of Aaltonen and others (2015) on analyzing stakeholder change through salience attributes and stance (page not opened, HTTP 403).",
     "https://www.pmi.org/learning/library/stakeholder-dynamics-9813"
    ],
    [
     "Stakeholder Engagement Project Resource Tool T003: Stakeholder Analysis",
     "APM resource; describes a power–interest workshop approach, lists its limitations, and cites Mitchell, Agle et al. (1997) as a related model.",
     "https://www.apm.org.uk/media/hrabqs50/stakeholder-analysis.pdf"
    ],
    [
     "Stakeholder Salience Model in Project Management",
     "ProjectManager (vendor blog, so treat as practitioner opinion); describes the attributes, groups and when to use the model, without referencing PMBOK.",
     "https://www.projectmanager.com/blog/stakeholder-salience-model-project-management"
    ]
   ]
  },
  {
   "t": "links",
   "h": "Scholarly references",
   "i": [
    [
     "Toward a Theory of Stakeholder Identification and Salience: Defining the Principle of Who and What Really Counts",
     "Mitchell, Agle and Wood (1997). Academy of Management Review 22(4), 853–886. Defines the three attributes and the seven classes; it is a conceptual theory with propositions, not a test of project outcomes.",
     "https://www.jstor.org/stable/259247"
    ],
    [
     "Who Matters to CEOs? An Investigation of Stakeholder Attributes and Salience, Corporate Performance, and CEO Values",
     "Agle, Mitchell and Sonnenfeld (1999). Academy of Management Journal 42(5), 507–525. A study of CEOs of 80 large U.S. firms that supported the attribute–salience link but found no link between salience and financial performance; it is not about projects.",
     "https://journals.aom.org/doi/10.5465/256973"
    ],
    [
     "A Case Study of Stakeholder Identification and Prioritization by Managers",
     "Parent and Deephouse (2007). Journal of Business Ethics 75(1), 1–23. A comparative case study of two sporting-event organizing committees, reported to support a positive link between attribute count and perceived salience; only two cases, and managers’ hierarchical level and role also affected identification and perceived salience.",
     "https://doi.org/10.1007/s10551-007-9533-y"
    ],
    [
     "Stakeholder Salience Revisited: Refining, Redefining, and Refueling an Underdeveloped Conceptual Tool",
     "Neville, Bell and Whitwell (2011). Journal of Business Ethics 102(3), 357–378. Argues, per its abstract, that urgency is not relevant to identifying stakeholders and that the moral legitimacy of a claim is what matters most; a conceptual critique that we only saw summarized.",
     "https://doi.org/10.1007/s10551-011-0818-9"
    ],
    [
     "Stakeholder salience in global projects",
     "Aaltonen, Kujala and Oijala (2008). International Journal of Project Management 26(5), 509–516. Applies the Mitchell et al. classification to a single global-project case and looks at how salience changes over time; one case, so limited generalizability.",
     "https://research.aalto.fi/en/publications/stakeholder-salience-in-global-projects/"
    ],
    [
     "Stakeholder Dynamics During the Project Front-End: The Case of Nuclear Waste Repository Projects",
     "Aaltonen, Kujala, Havela and Savage (2015). Project Management Journal 46(6), 15–41. Introduces a salience–position matrix and studies two early-stage projects; shows why stakeholder ratings need regular revisiting, but covers only two cases.",
     "https://www.pmi.org/learning/library/stakeholder-dynamics-9813"
    ],
    [
     "Stakeholder analysis and engagement in projects: from stakeholder relational perspective to stakeholder relational ontology",
     "Missonier and Loufrani-Fedida (2014). International Journal of Project Management 32(7), 1108–1122. A longitudinal information-systems project case arguing that stakeholders and their relations co-evolve with the project, which cautions against static classifications; it does not itself test the salience model.",
     "https://econpapers.repec.org/RePEc:hal:journl:halshs-01057834"
    ],
    [
     "Who and What Really Matters to the Firm: Moving Stakeholder Salience beyond Managerial Perceptions",
     "Tashman and Raelin (2013). Business Ethics Quarterly 23(4), 591–616. Argues that other stakeholders’ perceptions, not only managers’, should help determine salience; a conceptual proposal.",
     "https://www.cambridge.org/core/product/2874B0F85E9F4B31F2DE678F138F527D"
    ]
   ]
  }
 ],
 "related": [
  "power-interest",
  "raci",
  "rapid",
  "pmbok",
  "prince2",
  "scrum",
  "safe"
 ]
};
/* The interactive diagram section, placed right after the introduction ([English, Chinese]). */
const SAL_VENN = [
  { t: "venn", h: "Interactive diagram", non: ["Non-stakeholder", "A party with none of the three attributes is not a stakeholder, or only a potential one, so the project has no reason to give it priority."] },
  { t: "venn", h: "交互式图示", non: ["非干系人", "三个属性都不具备的一方不是干系人（或只是潜在干系人），项目没有理由为其分配优先级。"] }
];
function applySalienceVenn(T, lang) {
  const t = T["stakeholder-salience"];
  if (t && !t.sections.some(s => s.t === "venn")) t.sections.splice(1, 0, SAL_VENN[lang]);
  /* the diagram presents the classes table, so that table is not shown as a separate section */
  if (t) { const c = t.sections.find(s => s.t === "table"); if (c) c.merged = true; }
}
/* Insert the page after the Power–interest matrix and link the two. */
(function () {
  const rest = Object.entries(TOPICS);
  Object.keys(TOPICS).forEach(k => { delete TOPICS[k]; });
  rest.forEach(([k, v]) => { TOPICS[k] = v; if (k === "power-interest") TOPICS["stakeholder-salience"] = SALIENCE_TOPIC; });
  applySalienceVenn(TOPICS, 0);
  const pi = TOPICS["power-interest"];
  if (!pi.related.includes("stakeholder-salience")) pi.related.push("stakeholder-salience");
  Object.values(TOPICS).forEach(t => { if (t.related) t.related = t.related.filter(r => TOPICS[r]); });
})();
