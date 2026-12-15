"use strict";
/* Extra glossary terms (jargon and abbreviations that appear on the pages), appended to the framework glossaries by glossary-init.js.
   Source "T" is a plain-language explanation written for this toolbox, not copied from a standard. [term, definition, source, example] */
const GL_EXTRA = {
  "safe": [
    ["ART backlog", "The prioritized list of features, enablers and other work that an Agile Release Train plans to build; Product Management owns it.", "T", "Product Management ranks “instant transfers” above “statement redesign” on the payments train’s ART backlog."],
    ["Team backlog", "The stories and enablers one agile team plans to work on, drawn mostly from the ART backlog.", "T", "The cards team pulls two stories and one enabler from the ART backlog into its team backlog for the next iteration."],
    ["Solution backlog", "The prioritized list of capabilities and enablers for a Solution Train.", "T", "The Solution Train keeps “shared payment gateway” on its solution backlog until the trains that depend on it are ready."],
    ["Continuous integration and continuous delivery (CI/CD)", "Practices that merge code changes often, test them automatically and keep the software ready to release.", "T", "Each commit to the mobile app builds, runs 400 automated tests and produces a release candidate within 20 minutes."]
  ],
  "scrum": [
    ["User story", "A short description of something a user needs, written from the user’s point of view; teams use it as a placeholder for a conversation.", "T", "“As a branch manager, I want to see today’s open tickets so that I can plan the day.”"],
    ["Story points", "A relative measure of the size of backlog items, used by many teams to estimate and forecast. The Scrum Guide does not require it.", "T", "The team sizes the login story at 3 points and the statement export at 8, because it is bigger and less certain."],
    ["Velocity", "The amount of work, often in story points, a team completes in a Sprint; used for forecasting, not as a performance target.", "T", "The team finished 26, 31 and 29 points in the last three Sprints, so it plans about 28 for the next one."],
    ["Burndown chart", "A chart of the work remaining over time, used to see whether a goal is on track.", "T", "The Sprint burndown flattens in week two, which prompts the team to talk about a blocked review."],
    ["Definition of Ready (DoR)", "A team’s agreement on what a backlog item needs before it can start a Sprint. Common practice; not part of the Scrum Guide.", "T", "A story is ready when it has acceptance criteria, a design link and no open dependency."],
    ["Minimum viable product (MVP)", "The smallest version of a product that delivers value and lets the team learn from real users.", "T", "Fjordbank first releases card freezing alone to 500 customers to see whether they use it."],
    ["Extreme Programming (XP)", "An agile software approach built on engineering practices such as pair programming, test-driven development and continuous integration.", "T", "The developers pair on complex changes and write tests before the code, as XP suggests."]
  ],
  "kanban": [
    ["PDCA cycle", "Plan, Do, Check, Act: a loop for testing and improving a process step by step.", "T", "The service desk plans a new triage rule, tries it for two weeks, checks ticket times and then adopts it."],
    ["DMAIC", "Define, Measure, Analyze, Improve, Control: a five-step problem-solving cycle from Six Sigma.", "T", "A team defines the problem of slow loan approvals, measures cycle times, analyzes causes, improves the hand-offs and sets controls."]
  ],
  "pmbok": [
    ["Estimate at completion (EAC)", "The expected total cost of the project when the work is finished, based on performance so far.", "T", "The project has spent 400,000 and is running 10% over, so the EAC is now 2.2 million against a 2 million budget."],
    ["Statement of work (SOW)", "A narrative description of the products, services or results to be delivered, often attached to a contract.", "T", "The SOW lists the three deliverables the vendor must provide and the dates for each."],
    ["Subject matter expert (SME)", "A person with deep knowledge of a topic who advises the team.", "T", "A payments SME reviews the requirements for settlement rules."],
    ["Project Management Professional (PMP)", "A project management certification awarded by PMI.", "T", "Several project managers at Fjordbank hold the PMP and use PMI terms in their plans."],
    ["Independent verification and validation (IV&V)", "Checking by a party independent of the delivery team that the product is built right and meets the need; common on large or high-risk programmes.", "T", "An outside team tests the safety-critical module separately from the developers’ own testing."]
  ],
  "prince2": [
    ["Managing Successful Programmes (MSP)", "A programme management framework from the same family as PRINCE2, now published by PeopleCert.", "T", "A government department uses MSP to run a programme made of six related projects."],
    ["Senior Responsible Owner (SRO)", "The person accountable for a programme or major project achieving its benefits, a term used mainly in UK government and MSP.", "T", "The SRO answers to Parliament for the programme delivering its promised benefits."],
    ["Management by exception", "Setting tolerances for each level of delegated authority, so a higher level steps in only when a forecast says a tolerance will be breached.", "T", "The project manager may spend up to 5% more without asking; a forecast of 8% goes to the Project Board."]
  ],
  "v-model": [
    ["Verification", "Checking that a work product meets its specification: “Are we building the product right?”", "T", "A reviewer checks that the login module matches its design document."],
    ["Validation", "Checking that the result meets the needs of its users: “Are we building the right product?”", "T", "Users try the new claims screen and confirm it supports how they actually work."],
    ["Test level", "A stage of testing aimed at one level of the system, such as unit, integration, system or acceptance testing.", "T", "Each of unit, integration, system and acceptance is a test level."],
    ["Unit testing", "Testing a single module or component on its own against its detailed design.", "T", "A developer tests the interest calculation function with ten sample inputs."],
    ["Integration testing", "Testing that modules work together across their interfaces, against the architecture.", "T", "Testers check that the payments module and the ledger exchange messages correctly."],
    ["System testing", "Testing the complete, integrated system against the system specification.", "T", "The team runs the full online banking system against its specification in a test environment."],
    ["Acceptance testing", "Testing by or for the customer to decide whether the result meets the user need and the contract.", "T", "Branch staff run the agreed scenarios and sign the acceptance certificate."],
    ["Traceability", "The links that connect a requirement to its design element, its code and its tests, in both directions.", "T", "A matrix shows that requirement R-12 is met by design element D-4 and tested by test T-31."]
  ],
  "itil": [
    ["IT service management (ITSM)", "The way an organization designs, delivers, supports and improves IT services for its customers.", "T", "The IT department runs incident, change and request handling through one ITSM tool."],
    ["Configuration management database (CMDB)", "A store of information about configuration items and how they relate to each other.", "T", "The CMDB shows which servers an application depends on before a change is approved."],
    ["Change advisory board (CAB)", "A group that assesses proposed changes and advises the change authority.", "T", "The CAB meets weekly to review risky changes and advises the change authority."],
    ["Site reliability engineering (SRE)", "An engineering approach that applies software practices to operations, using service level objectives and error budgets to balance reliability and change.", "T", "The SRE team sets a 99.9% availability objective and pauses releases when the error budget is spent."]
  ],
  "kpi": [
    ["Mean time to restore (MTTR)", "The average time taken to restore service after a failure.", "T", "After the platform team automated rollbacks, MTTR fell from 90 minutes to 25."],
    ["Customer satisfaction score (CSAT)", "A measure of how satisfied customers say they are, usually from a short survey question.", "T", "After each ticket closes, customers rate the help from 1 to 5, and the average is the CSAT."],
    ["DORA metrics", "Four software delivery measures from DevOps Research and Assessment: deployment frequency, lead time for changes, change failure rate and time to restore service.", "T", "The release team tracks all four DORA metrics on one dashboard each month."]
  ],
  "pmo-governance": [
    ["Project portfolio management (PPM)", "Choosing, prioritizing and overseeing a set of projects so that the organization’s money and people go to the most valuable work.", "T", "Each quarter the PPM review decides which of 40 proposed projects get funding."]
  ],
  "strategic-cascade": [
    ["VUCA", "Volatile, uncertain, complex and ambiguous: a shorthand for an unpredictable environment.", "T", "When regulations and the market both shift quickly, leaders describe the planning environment as VUCA."]
  ],
  "business-justification": [
    ["PR/FAQ", "Amazon’s working-backwards document: a mock press release plus frequently asked questions, written before the product is built.", "T", "The team writes the launch press release and customer FAQ first and revises the idea until the pitch reads well."]
  ],
  "raci": [
    ["RACI", "A responsibility matrix that marks each activity as Responsible, Accountable, Consulted or Informed for each person or role.", "T", "For “approve the budget”, the sponsor is A, the project manager is R, finance is C and the team is I."],
    ["RASCI", "RACI with an added Supportive role for people who help the doer.", "T", "The tester is marked S on “deploy to production” because they help the engineer who does it."],
    ["CAIRO", "A RACI variant that adds Out of the loop, naming who is deliberately not involved.", "T", "The security team is marked O on the marketing launch to show they are deliberately left out."],
    ["DRACI", "A RACI variant that adds a Driver who keeps the work moving.", "T", "A driver is named for each workstream so that someone keeps the actions moving."],
    ["Responsibility assignment matrix (RAM)", "A grid that links work to the people or roles responsible for it; RACI is the best-known form.", "T", "The RAM lists the ten deliverables down the side and the team roles across the top."]
  ],
  "rapid": [
    ["RAPID", "Bain’s decision model: Recommend, Agree, Perform, Input and Decide, which names who plays each part in an important decision.", "T", "For a vendor choice, finance gives input, legal agrees, the project lead recommends and the sponsor decides."],
    ["DACI", "A decision framework with Driver, Approver, Contributors and Informed.", "T", "The driver writes the proposal, the approver signs it off, contributors comment and stakeholders are informed."]
  ],
  "raid-log": [
    ["RAID", "Risks, Assumptions, Issues and Dependencies: the four things a RAID log tracks.", "T", "The weekly RAID review covers a new risk, two assumptions to check, one issue and a dependency on the vendor."],
    ["ROAM", "A way to classify risks as Resolved, Owned, Accepted or Mitigated.", "T", "A risk is tagged Mitigated once the backup supplier is signed."]
  ]
};
GL_EXTRA["stage-gate"] = PSG_GLOSS;
GL_EXTRA["ai-native"] = PAI_GLOSS;
GL_EXTRA.devops = PDO_GLOSS;
GL_EXTRA.llmops = PLO_GLOSS;
const GL_EXTRA_SRC = { T: { s: "Toolbox note", t: "Plain-language explanation written for this toolbox, not taken from a standard", p: "PM Toolbox", u: "" } };
/* Phrases that get a hover explanation although their glossary term has no abbreviation (matched exactly, in the sentence case shown). */
const GL_PHRASES = ["Cost of Delay", "Planning Interval", "PI Planning", "Inspect and Adapt", "Architectural runway", "Lean budgets", "Portfolio Kanban", "Solution Train", "Definition of Done", "Class of service", "Pull system", "Commitment point", "Progressive elaboration", "Rolling wave planning", "Management by exception", "Product Backlog", "Sprint Backlog", "ART backlog", "Team backlog", "Solution backlog"];
const GL_ALIAS = { DoD: "Definition of Done" };
