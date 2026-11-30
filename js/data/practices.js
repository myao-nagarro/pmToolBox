"use strict";
/* ---------- Project management practices of leading organizations ----------
   Focus: how each organization manages projects and which PM frameworks it adopts.
   Paraphrased from public sources, listed on each page. Where an organization does not publish
   how it uses a framework, the page says so instead of guessing.
   bp.fw rates each framework: 2 = documented as used; 1 = supported, optional, tailored or only partly documented. */
const BP_FW = ["Scrum / Agile","SAFe / scaling","Kanban / flow","Stage-gate / predictive","Hybrid","OKRs","DevOps / SRE"];
Object.assign(TOPICS, {

"bp-microsoft":{group:"bestpractices",title:"Microsoft",tagline:"Scrum in 3-week sprints, a layered planning cadence and DevOps for services.",
bp:{logo:"microsoft",hue:"#0B6BCB",mark:"Ms",headline:"Scrum for teams, DevOps for the service",fw:{"Scrum / Agile":2,"Kanban / flow":2,"DevOps / SRE":2}},
sections:[
{t:"p",x:"Microsoft’s Developer Division has described its own journey in detail. It adopted Scrum at team level with 3-week sprints and self-managed teams, then extended into DevOps when its products moved to a cloud service. Azure DevOps and Visual Studio teams have been described as sharing the same sprint cadence."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How Microsoft uses it","Evidence"],rows:[
["Scrum / Agile","Team-level Scrum with 3-week sprints and self-managed teams.","Described in Microsoft’s own account of the Developer Division"],
["Layered planning","Sprints roll up into plans of about three sprints, six-month seasons and a 12-month strategy.","Conference talk summarizing the Developer Division"],
["DevOps","Extended from agile when the product became a hosted cloud service, with continuous delivery and live-site learning.","Microsoft e-book and Azure blog"],
["Kanban","Used by Xbox Engineering Services, per its development manager (see the case below). Also supported as a board view in Azure DevOps Boards.","Microsoft Research talk (2015); product capability"]]},
{t:"list",h:"Case: Kanban in Xbox Engineering Services",i:[
["Who and where","Eric Brechner, development manager of Microsoft’s Xbox Engineering Services team, gave the talk “Agile Project Management with Kanban” (Microsoft Research, April 2015)."],
["How long","The abstract says he has used Kanban with multiple teams for the past four years."],
["The method in one line","A way of organizing work, staying focused and avoiding mistakes that can be learned in about five minutes with sticky notes and markers."],
["What the related book covers","Estimating work, meeting deadlines, deploying results, moving from Scrum or Waterfall, and using Kanban in large projects."],
["Hands-on format","Attendees of the in-person talk build their own Kanban board for their daily work."],
["What the page does not say","No reasons for adopting Kanban, no WIP limits and no results are given, and there is no transcript. Watch the video for detail."]]},
{t:"list",h:"Project management practices",i:[
["Fixed cadence","All teams share the same sprint length, which makes cross-team planning and release simpler."],
["Self-managed teams","Teams own their backlog and commit to what they can finish; managers set direction, not tasks."],
["Plan at several horizons","Sprint, quarter, season and year plans stay linked so teams can see how the sprint serves the strategy."],
["Feature teams","Small cross-functional teams take features from idea to production."],
["Learn from live service","Telemetry and incidents feed straight back into the backlog."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Fix one sprint length","Align teams on the same cadence before trying to scale."],
["Add horizon plans","Keep a short quarterly plan above the sprint backlog."],
["Make teams self-managing","Hold them to outcomes, not task lists."],
["Close the loop","Review production data every sprint and add findings to the backlog."]]},
{t:"note",h:"Check the date",x:"The best-documented accounts are from 2015 to 2018, so the current cadence may differ. Use them as a pattern, not a current description."},
{t:"links",h:"Sources",i:[
["From Agile to DevOps at Microsoft Developer Division","Microsoft e-book on the journey.","https://download.microsoft.com/download/8/d/c/8dce111b-aa51-49d8-b8dd-ffcbc346f6ab/from_agile_to_devops_at_microsoft_developer_division.pdf"],
["How Microsoft plans with DevOps","Microsoft Learn description of planning.","https://learn.microsoft.com/devops/plan/how-microsoft-plans-devops"],
["Sharing the DevOps journey at Microsoft","Azure blog.","https://azure.microsoft.com/blog/sharing-the-devops-journey-at-microsoft/"],
["Agile Project Management with Kanban (video)","Eric Brechner, Xbox Engineering Services, Microsoft Research, 2015.","https://www.microsoft.com/en-us/research/video/agile-project-management-with-kanban/"]]}
],related:["scrum","kanban","pmo-governance"]},

"bp-google":{group:"bestpractices",title:"Google",tagline:"OKRs for goals and SRE for reliability; teams pick their own delivery method.",
bp:{logo:"google",hue:"#1A8F5B",mark:"G",headline:"Goals by OKR, reliability by SRE",fw:{"OKRs":2,"DevOps / SRE":2}},
sections:[
{t:"p",x:"Google is best known for OKRs, which it uses to set and align goals across teams, and for Site Reliability Engineering, which manages the balance between delivery speed and reliability. We found no authoritative source saying Google mandates Scrum or another delivery framework; commentary describes a lightweight mix that teams adapt themselves, but that is secondary."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How Google uses it","Evidence"],rows:[
["OKRs","Objectives with measurable key results, set openly at company, team and individual level and reviewed regularly.","Google’s re:Work guide and OKR playbook"],
["SRE practices","Error budgets balance release speed against reliability; blameless postmortems follow incidents; launch work is coordinated with checklists.","Google’s SRE book"],
["DORA metrics","Lead time, deployment frequency, change failure rate and time to restore measure delivery health.","Google’s DORA research programme"],
["Scrum / Agile","No documented company-wide mandate; teams choose how they work.","Secondary commentary only"]]},
{t:"list",h:"Project management practices",i:[
["Ambitious, open goals","OKRs are visible to everyone and scored, which aligns teams without detailed task control."],
["Error budget as a rule","When the budget is spent, feature releases slow until reliability recovers. The rule removes argument."],
["Blameless postmortems","Written after incidents with actions, owners and dates."],
["Design docs","A short proposal reviewed before significant work starts."],
["Measure delivery","Track the four DORA measures and discuss trends, not targets."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Write 3 to 5 OKRs","Keep them ambitious and measurable, and review monthly."],
["Agree a quality budget","Define how much failure is acceptable and what happens when it’s used."],
["Run a postmortem","After the next incident, capture the timeline, causes and owned actions."],
["Track the four measures","Use them to spot flow problems."]]},
{t:"note",h:"Caution",x:"OKRs lose value when tied to pay or performance ratings. Keep them for focus and learning."},
{t:"links",h:"Sources",i:[
["re:Work – Set goals with OKRs","Google’s own guide.","https://rework.withgoogle.com/en/guides/set-goals-with-okrs"],
["Google’s OKR playbook","Copy of the internal guide.","https://www.whatmatters.com/resources/google-okr-playbook"],
["Site Reliability Engineering book","Error budgets, postmortems and launches.","https://sre.google/sre-book/table-of-contents/"],
["DORA","Research behind the delivery metrics.","https://dora.dev/"]]}
],related:["okr","kpi","risk","kanban"]},

"bp-amazon":{group:"bestpractices",title:"Amazon",tagline:"Its own mechanisms rather than a named framework: small owning teams and working backwards.",
bp:{logo:"amazon",hue:"#C26A00",mark:"A",headline:"Small owners, written plans, run what you build",fw:{"Scrum / Agile":1,"DevOps / SRE":2}},
sections:[
{t:"p",x:"Amazon’s public material describes its own mechanisms rather than adopting a named framework. Work is organized into small two-pizza teams, often led by a single-threaded owner, and new ideas start by working backwards from the customer. AWS presents this as an agile, DevOps-style model. We found no source on Amazon using PMBOK, PRINCE2 or a formal Scrum standard."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How Amazon works","Evidence"],rows:[
["Agile principles","Small autonomous teams own one service end to end and can ship independently.","AWS executive insights on two-pizza teams"],
["DevOps","Teams run what they build, which AWS describes in its DevOps guidance.","AWS whitepaper"],
["Own mechanisms","Working backwards (a press release and FAQ before building), written narratives and single-threaded leaders.","Amazon and AWS publications; secondary summaries"],
["Scrum, PMBOK, PRINCE2","No public evidence of a company-wide adoption.","Not documented"]]},
{t:"list",h:"Project management practices",i:[
["Two-pizza teams","Teams small enough to be fed by two pizzas, around five to ten people, each focused on one service."],
["Single-threaded owner","One leader responsible for the team’s goal, protected from distractions."],
["Working backwards","Write the customer-facing announcement first. If it doesn’t read well, the idea isn’t ready."],
["Written narratives","Read in silence at the start of key meetings instead of slides."],
["Reversible and irreversible decisions","Decide fast on reversible choices, slowly on irreversible ones."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Name a single owner","For each initiative, one person whose main job is its success."],
["Write the announcement first","One page: who the customer is and what changes for them."],
["Right-size the team","Aim for a team that can be fed by two pizzas."],
["Label decisions","Mark each as reversible or not, and set review depth accordingly."]]},
{t:"note",h:"Caution",x:"AWS itself says the two-pizza model may not suit every organization or business unit."},
{t:"links",h:"Sources",i:[
["Amazon’s two-pizza team (AWS)","AWS executive insights.","https://aws.amazon.com/executive-insights/content/amazon-two-pizza-team/"],
["Two-pizza teams (AWS DevOps whitepaper)","How the model supports DevOps.","https://docs.aws.amazon.com/whitepapers/latest/introduction-devops-aws/two-pizza-teams.html"],
["Inside Day 1 (SHRM People Strategy Journal)","How Amazon uses agile team structures.","https://www.shrm.org/executive-network/insights/people-strategy/inside-day-1-how-amazon-uses-agile-team-structures-adaptive-practices-to-innovate-behalf-customers"]]}
],related:["rapid","scrum","business-justification"]},

"bp-adobe":{group:"bestpractices",title:"Adobe",tagline:"Presents Scrum, SAFe and Kanban as options, supported by its Workfront tool.",
bp:{logo:"adobe",hue:"#C4262E",mark:"Ad",headline:"Frameworks as options, one system of work",fw:{"Scrum / Agile":1,"SAFe / scaling":1,"Kanban / flow":1,"Hybrid":1}},
sections:[
{t:"p",x:"Adobe’s verified public material is about how organizations can run projects, mainly through its Workfront work-management product. It presents Scrum, Kanban, hybrid methods and scaling frameworks such as SAFe, LeSS and Scrum at Scale as options. We found no authoritative first-party account of how Adobe itself runs its internal projects; one third-party blog says it adopted Scrum and customized SAFe and Nexus, but it gives no citations."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","What Adobe’s material says","Evidence"],rows:[
["Scrum and Kanban","Workfront supports both, plus hybrid approaches, in one system.","Adobe product pages (vendor)"],
["SAFe, LeSS, Scrum at Scale","Larger organizations tend to benefit from SAFe-style structure; smaller ones may prefer approaches that build on Scrum.","Adobe business blog"],
["Hybrid","Configurable work management for teams that mix methods.","Adobe product pages (vendor)"],
["Internal adoption","Reported to be Scrum with customized scaling, but not confirmed.","Unverified third-party blog"]]},
{t:"list",h:"Project management practices",i:[
["One system of work","Intake, resourcing, tracking and reporting live in one place across teams."],
["Method per team","Let each team use Scrum, Kanban or another method, with common reporting on top."],
["Scale by need","Add program and portfolio layers only when many teams depend on each other."],
["Visible workload","Show demand and capacity so overload is spotted early."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Separate method from reporting","Allow different team methods but agree one set of status measures."],
["Add scaling late","Introduce SAFe-style layers only when coordination becomes the bottleneck."],
["Capture all work","Put requests, projects and routine work in one intake."]]},
{t:"note",h:"Source quality",x:"Most sources are vendor marketing. Customer figures quoted there are unverified."},
{t:"links",h:"Sources",i:[
["Scaled agile frameworks (Adobe business blog)","Adobe’s comparison of scaling frameworks.","https://business.adobe.com/blog/basics/scaled-agile-frameworks"],
["Agile work management (Adobe Workfront)","Product page on agile support.","https://business.adobe.com/products/workfront/agile-work-management"]]}
],related:["scrum","safe","kanban"]},

"bp-accenture":{group:"bestpractices",title:"Accenture",tagline:"SAFe-based Agile and DevOps across its global delivery network, with automation.",
bp:{logo:"accenture",hue:"#7B3FD0",mark:"Ac",headline:"One scaling framework, many locations",fw:{"Scrum / Agile":2,"SAFe / scaling":2,"DevOps / SRE":2}},
sections:[
{t:"p",x:"Accenture has described adopting Agile and DevOps at scale across its Global Delivery Network using SAFe, with a common toolchain. Its myWizard platform is presented as automation that supports distributed agile teams across the software lifecycle."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How Accenture uses it","Evidence"],rows:[
["SAFe","Used to scale Agile and DevOps across its global delivery network.","Scaled Agile case study"],
["Agile","Distributed agile teams across locations and time zones.","Accenture newsroom"],
["DevOps","Automation of builds, tests and deployments through myWizard.","Accenture newsroom and press coverage"]]},
{t:"list",h:"Project management practices",i:[
["Common framework","One scaling approach so teams in many places share terms and cadences."],
["Distributed agile","Clear working agreements and cross-site ceremonies."],
["Automation first","Automate the pipeline to shorten feedback loops."],
["Shared tooling","Common tools and dashboards for visibility."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Pick one scaling framework","Train every team on it together."],
["Build the pipeline first","Automate before adding teams."],
["Synchronize planning","Plan across sites on a shared cadence."]]},
{t:"note",h:"Source quality",x:"Sources are a vendor case study and press material, useful for ideas but not independent evaluation, and dated 2016–2021."},
{t:"links",h:"Sources",i:[
["Accenture case study (Scaled Agile)","Agile and DevOps at scale with SAFe.","https://v5.scaledagileframework.com/?p=23774"],
["myWizard announcement (2020)","Platform and distributed agile.","https://newsroom.accenture.com/news/2020/accenture-introduces-powerful-new-version-of-mywizard-intelligent-automation-platform"]]}
],related:["safe","scrum"]},

"bp-ibm":{group:"bestpractices",title:"IBM",tagline:"The Garage Method blends design thinking, agile and DevOps; SAFe supported in its tools.",
bp:{logo:"ibm",hue:"#0F62FE",mark:"IBM",headline:"Design thinking plus agile plus DevOps",fw:{"Scrum / Agile":2,"SAFe / scaling":1,"DevOps / SRE":2}},
sections:[
{t:"p",x:"IBM publishes the IBM Garage Method, which combines design thinking, agile and DevOps, and Enterprise Design Thinking with Hills, Playbacks and Sponsor Users. Its engineering tools (Engineering Lifecycle Management and Targetprocess) include support for planning with SAFe. We found nothing on how IBM’s own internal project office relates to PMI standards."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How IBM uses it","Evidence"],rows:[
["Agile","Iterative delivery with working software shown in Playbacks.","IBM Garage Method and Design Thinking pages"],
["DevOps","Garage Method covers building, delivering and running a solution.","IBM Garage Method"],
["SAFe","Templates and planning tools in IBM products for SAFe at scale.","IBM product pages (vendor)"],
["Design thinking","Hills state the user outcome; Sponsor Users work with teams throughout.","IBM Design Thinking"]]},
{t:"list",h:"Project management practices",i:[
["Hills","Short statements of the user outcome: who, what and why it matters."],
["Playbacks","Regular demos to stakeholders to get early feedback."],
["Sponsor users","Real users who work with the team all along."],
["Minimum viable product","Release the smallest useful version and learn."],
["Plan at scale with tools","Use SAFe-style planning where many teams depend on each other."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Write a Hill","Name the user and the outcome before planning work."],
["Schedule playbacks","Demonstrate real use every iteration."],
["Recruit a sponsor user","Give them a standing voice in the backlog."]]},
{t:"note",h:"Fit with other methods",x:"A Hill works like a product goal and a playback like a sprint review with a stronger user focus."},
{t:"links",h:"Sources",i:[
["IBM Garage Method","Method description.","https://www.ibm.com/garage/method"],
["Enterprise Design Thinking","Hills, Playbacks and Sponsor Users.","https://www.ibm.com/design/thinking/"],
["Scaled Agile Framework (IBM)","IBM’s overview of SAFe.","https://ibm.com/think/topics/scaled-agile-framework"]]}
],related:["scrum","safe","okr"]},

"bp-nasa":{group:"bestpractices",title:"NASA",tagline:"A gated life cycle with formal reviews, tailored per project; agile allowed within it.",
bp:{logo:"nasa",hue:"#1F3A93",mark:"NASA",headline:"Gates and tailoring, with agile inside",fw:{"Stage-gate / predictive":2,"Scrum / Agile":1,"Hybrid":1}},
sections:[
{t:"p",x:"NASA’s space flight programs and projects follow NPR 7120.5, a life cycle with phases, Key Decision Points and formal reviews. The requirements can be tailored with approval, and NASA material describes agile software work running inside this gated life cycle, with software governed by NPR 7150.2. We found no source mapping NASA’s approach to PMI’s PMBOK."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How NASA uses it","Evidence"],rows:[
["Stage-gate","Phases separated by Key Decision Points, each with a review and a decision authority.","NPR 7120.5"],
["Tailoring","Requirements may be tailored, customized or waived with approval; Centers hold delegated authority.","NPR 7120.5 and Center procedures"],
["Agile","A project may propose a tailored review plan that applies an agile approach, if the decision authority approves.","NASA review guidance"],
["Hybrid","Agile software teams working inside a waterfall-style life cycle, producing the outputs the requirements demand.","NASA presentation “Agile in a Waterfall World”"],
["Software engineering","NPR 7150.2 and a handbook set software requirements and tailoring.","NASA Software Engineering Handbook"]]},
{t:"list",h:"Project management practices",i:[
["Key Decision Points","A review board decides whether to proceed to the next phase."],
["Continuous risk management","Identify, analyze, plan, track and control risks throughout the project."],
["Joint cost and schedule confidence","State the probability of meeting both."],
["Systems engineering discipline","Requirements, interfaces, verification and validation are managed together."],
["Lessons learned","Captured in a public information system for reuse."]]},
{t:"table",h:"Compare with frameworks on this site",head:["NASA practice","Closest equivalent"],rows:[
["Key Decision Point","PRINCE2 stage boundary; stage gate in PMBOK"],
["Tailoring with approval","PRINCE2 tailoring; PMBOK tailoring"],
["Agile inside a gated life cycle","Hybrid approach"],
["Lessons learned system","Lessons log and retrospectives"]]},
{t:"note",h:"Check currency",x:"NPR 7120.5F and its interim directive carry expiration dates. Check the NASA directives library for the current revision before relying on them."},
{t:"links",h:"Sources",i:[
["NPR 7120.5F","Space flight program and project management requirements.","https://explorers.larc.nasa.gov/2023ESE/pdf_files/NASA01.%20NPR%207120.5F%20NASA%20Space%20Flight%20Program%20and%20Project%20Management%20Requirements.pdf"],
["Agile in a Waterfall World (NASA, 2024)","Agile software within the life cycle.","https://ntrs.nasa.gov/api/citations/20240002144/downloads/Agile_in_a_Waterfall_World_v005_2024_02_22.pdf"],
["NASA Project Management Handbook","Guidance on project management.","https://ntrs.nasa.gov/api/citations/20220009501/downloads/PM%20Handbook_June%202024.pdf"],
["Lessons Learned Information System","Public lessons database.","https://llis.nasa.gov/"]]}
],related:["prince2","pmbok","risk","pmo-governance"]}
});

/* ---------- Added organizations ---------- */
Object.assign(TOPICS, {

"bp-toyota":{group:"bestpractices",title:"Toyota",tagline:"Lean from the Toyota Production System, adapted to product development and agile software.",
bp:{logo:"toyota",hue:"#B8431B",mark:"T",headline:"Lean first, then agile where it fits",fw:{"Scrum / Agile":2,"Kanban / flow":2,"Stage-gate / predictive":1}},
sections:[
{t:"p",x:"Toyota is the origin of the lean and kanban ideas that many project frameworks borrow. The Toyota Production System uses just-in-time flow, with kanban as the tool that lets each process take what it needs from the one before. Its product development system adds a chief engineer with end-to-end responsibility and set-based concurrent engineering. Toyota Connected, its software arm, combines Scrum with lean thinking, which it calls “Scrum The Toyota Way”."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How Toyota uses it","Evidence"],rows:[
["Lean / Kanban","Just-in-time flow: later processes pull from earlier ones, with kanban as the signalling tool.","Toyota’s own history and production system pages"],
["Toyota Product Development System","A chief engineer holds ultimate responsibility for the product. Key integrating events have fixed dates; options are kept open and narrowed over time (set-based concurrent engineering).","MIT Sloan Management Review; Lean Enterprise Institute"],
["Scrum","Toyota Connected describes “Scrum The Toyota Way”, combining agile learning with lean thinking.","InfoQ reports on Toyota Connected"],
["Waterfall (earlier software)","A 2010 report says Toyota’s software group had used waterfall and was applying the Toyota Production System to software rather than adopting agile methods.","InfoQ, 2010 (dated)"]]},
{t:"list",h:"Project management practices",i:[
["Pull, don’t push","Start work when downstream capacity asks for it, which keeps work in progress low."],
["Chief engineer","One accountable leader integrates the whole product, rather than a committee."],
["Key integrating events","Fixed dates when parts must fit together; the content flexes, the date does not."],
["Set-based thinking","Explore several solutions in parallel and narrow down late instead of locking one early."],
["Continuous improvement","Teams keep improving how they work as part of the job."],
["Lean and agile together","Toyota Connected treats them as different but complementary."]]},
{t:"list",h:"Adoption strategy",i:[
["Start from principles, not tools","Build on lean thinking, then choose agile methods that serve it."],
["Fixed rhythm, flexible content","Anchor the plan on integration dates and adapt scope inside them."],
["Delay irreversible choices","Keep alternatives alive until evidence settles the decision."],
["Separate contexts","Use manufacturing-style flow where it fits and Scrum where product discovery needs short feedback loops."]]},
{t:"dd",h:"Dos and don’ts",dos:[
["Limit work in progress","Pull new work only when there is capacity, so flow stays smooth."],
["Give one person end-to-end accountability","A chief engineer prevents decisions from being diluted."],
["Fix integration dates","Flex the scope, not the date."],
["Keep options open","Narrow the choices as evidence arrives."],
["Combine lean and agile","Use each for what it does best."]],
donts:[
["Copy the tools without the thinking","The Lean Enterprise Institute warns that concurrent engineering is the most misinterpreted Toyota practice."],
["Treat lean and agile as the same thing","Toyota Connected’s agile lead stresses they are different."],
["Use the kanban metaphor loosely for development","The analogy helps, but it is not a full method."],
["Assume this is current Toyota-wide software policy","Sources are about specific units and some are dated."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Make work visible and limit it","Use a board with a limit on work in progress."],
["Name a single accountable lead","For each product or major deliverable."],
["Set integration dates","Agree when the parts must fit together, then protect them."],
["Review how you work","End each cycle by changing one thing about the process."]]},
{t:"note",h:"Source quality",x:"Most sources are secondary articles and conference material rather than Toyota publications. The Toyota Connected material reflects one business unit."},
{t:"links",h:"Sources",i:[
["Toyota Production System (Toyota Europe)","Toyota’s own overview.","https://www.toyota-europe.com/about-us/toyota-vision-and-philosophy/toyota-production-system"],
["Toyota’s principles of set-based concurrent engineering","MIT Sloan Management Review.","https://sloanreview.mit.edu/article/toyotas-principles-of-setbased-concurrent-engineering"],
["Lean development (Lean Enterprise Institute)","Toyota’s product development system.","https://www.lean.org/wp-content/uploads/2008/10/lean-development.pdf"],
["Agile at Toyota Connected (InfoQ)","Scrum The Toyota Way.","https://www.infoq.com/news/2019/01/agile-toyota-connected"],
["Scrum the Toyota Way (InfoQ)","Article on combining Scrum and lean.","https://www.infoq.com/articles/scrum-the-toyota-way"]]}
],related:["kanban","scrum","kpi"]},

"bp-atlassian":{group:"bestpractices",title:"Atlassian",tagline:"The Team Playbook: project posters, DACI decisions and health checks, with Scrum and Kanban supported in Jira.",
bp:{logo:"atlassian",hue:"#0052CC",mark:"At",headline:"Plays that teams adapt, not one fixed method",fw:{"Scrum / Agile":1,"Kanban / flow":1,"SAFe / scaling":1}},
sections:[
{t:"p",x:"Atlassian publishes the Team Playbook, a free library of “plays” it uses with its own teams: a project poster, a kick-off, DACI decision roles, a team health monitor, and goals, signals and measures. Its products support Scrum, Kanban and scaling approaches such as SAFe for customers. Atlassian says it is scaling agile itself, but we found no detailed account of which scaling framework, if any, it follows internally."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework or play","How Atlassian uses it","Evidence"],rows:[
["Project poster and kick-off","A living one-page definition of the problem, goals and plan, completed before a kick-off so everyone has the same context.","Atlassian Team Playbook"],
["DACI","Roles for significant decisions: driver, approver, contributor, informed.","Atlassian Team Playbook"],
["Health monitor","A periodic team health check, recommended quarterly, with follow-up checkpoints.","Atlassian Team Playbook"],
["Goals, signals and measures","Agree goals and metrics before a project starts and put them on the poster.","Atlassian Team Playbook"],
["Scrum and Kanban","Supported in Jira and described in Atlassian’s agile guidance.","Atlassian product and guidance pages (vendor)"],
["SAFe and other scaling","Atlassian says there is no one right way to scale agile; its SAFe whitepaper, written with cPrime, is customer-facing.","Atlassian guidance and whitepaper"]]},
{t:"list",h:"Project management practices",i:[
["Shared context first","Complete the project poster before kick-off so the meeting is spent deciding."],
["Clear decision roles","One driver and one approver per decision, which Atlassian teams found made a big difference."],
["Check team health regularly","Rate the team against a set of attributes, pick the top few, agree actions."],
["Measure from the start","Set goals and measures before the project begins."],
["One system of work","Business and technology teams share one platform for work and goals."]]},
{t:"list",h:"Adoption strategy",i:[
["Offer plays, not a mandate","Teams pick the plays that address the problem they have."],
["Keep the method light","Use the poster and DACI to create alignment, then let teams choose Scrum, Kanban or something else."],
["Scale by learning","Atlassian shares what is and isn’t working as it scales agile."],
["Follow up on every check","Health monitor results lead to short checkpoints, not a one-off survey."]]},
{t:"dd",h:"Dos and don’ts",dos:[
["Fill in the project poster before kick-off","Everyone arrives with the same context."],
["Name one driver and one approver","Make decision ownership explicit."],
["Run the health monitor regularly","Quarterly is the recommended rhythm."],
["Set goals and measures at the start","Put them where stakeholders can see them."],
["Treat the poster as living","Update it as you learn."]],
donts:[
["Treat plays as a fixed process","They are starting points to adapt to the team."],
["Run a health check without follow-up","Without actions, it erodes trust."],
["Choose a scaling framework by name alone","Atlassian says there’s no single right way to scale."],
["Leave decision roles vague","Unclear ownership is where decisions stall."],
["Take vendor claims as proof","Product pages are marketing."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Draft the poster","Problem, goals, scope, risks and how success will be measured."],
["Assign DACI roles","Do it for the three biggest decisions."],
["Hold the kick-off","Spend the time on open questions and red or yellow items."],
["Schedule a health check","Add a quarterly slot and a checkpoint two weeks after."]]},
{t:"note",h:"Source quality",x:"The Team Playbook is first-party. Statements about Scrum, Kanban and SAFe come from product and marketing pages, and how Atlassian itself scales agile is not documented in detail."},
{t:"links",h:"Sources",i:[
["Atlassian Team Playbook","Why the playbook exists.","https://www.atlassian.com/team-playbook/why"],
["IT Project Poster","The one-page project definition.","https://www.atlassian.com/team-playbook/plays/it-project-poster"],
["IT Project Kick-off","Running the kick-off, including DACI.","https://www.atlassian.com/team-playbook/plays/it-project-kick-off"],
["Health Monitor","The team health check.","https://www.atlassian.com/team-playbook/health-monitor"],
["Goals, signals and measures","Setting measures up front.","https://www.atlassian.com/team-playbook/plays/goals-signals-measures"],
["Ways to scale agile","Atlassian’s overview of scaling approaches.","https://www.atlassian.com/agile/ways-to-scale-agile"]]}
],related:["scrum","kanban","raci","rapid"]}
});

/* ---------- Strategy, dos and don'ts for the original organizations ---------- */
const BP_EXTRA={
"bp-microsoft":{strat:[["Standardize the cadence first","Teams share a sprint length before the organization scales."],["Layer the plans","Sprint, plan, season and year plans stay connected."],["Extend agile into DevOps","When a product becomes a service, add live-site learning."],["Self-managed within a rhythm","Autonomy for teams, consistency in the calendar."],["Kanban where flow fits","Xbox Engineering Services used Kanban with sticky notes and a board, so teams can choose flow over sprints."]],
 dos:[["Align teams on one sprint length","Makes cross-team planning simpler."],["Plan at several horizons","Link the sprint to the strategy."],["Feed production data back","Add findings to the backlog."],["Let teams own their backlog","Managers set direction, not tasks."],["Try a simple physical Kanban board","The Xbox talk shows it can start with sticky notes and markers."]],
 donts:[["Treat the 2015–2018 pattern as current","Check what has changed."],["Add process before aligning cadence","Scaling needs a common rhythm first."],["Stop at the sprint","Ship and learn from the live service."],["Micromanage tasks","It defeats self-management."]]},
"bp-google":{strat:[["Goals by OKR, method by team","The company sets goals; teams pick how to deliver."],["Settle speed versus reliability with a budget","An error budget replaces argument."],["Learn through blameless postmortems","Fix systems, not people."],["Measure delivery with DORA","Use four measures to see trends."]],
 dos:[["Keep OKRs few and ambitious","Three to five per team."],["Publish them openly","Visibility aligns teams."],["Agree error-budget rules in advance","So the response is automatic."],["Write blameless postmortems with owned actions","Include dates."]],
 donts:[["Tie OKRs to pay or ratings","It encourages safe goals."],["Assume a Scrum mandate","None is documented; teams choose."],["Turn DORA measures into individual targets","Our reading: use them as team signals."],["Assign blame in postmortems","It stops people reporting problems."]]},
"bp-amazon":{strat:[["Organize by ownership, not by project","Small teams own a service over time."],["Start from the customer announcement","Working backwards before building."],["Match decision depth to reversibility","Fast for reversible, careful for irreversible."],["Build it, run it","Teams operate what they launch."]],
 dos:[["Name a single owner","One leader whose focus is the goal."],["Write the narrative or announcement first","Test the idea on paper."],["Right-size the team","Small enough to stay close."],["Label decisions as reversible or not","Set review depth accordingly."]],
 donts:[["Copy the model wholesale","AWS says it may not suit every unit."],["Build before the announcement reads well","The idea may not be ready."],["Rush irreversible decisions","Slow down when you can’t undo."],["Assume Amazon uses PMBOK or Scrum","No public evidence either way."]]},
"bp-adobe":{strat:[["Let teams choose the method","Standardize reporting, not practice."],["Scale only when needed","Add program layers late."],["One system of work","Capture intake, resourcing and tracking together."]],
 dos:[["Separate method from reporting","Common measures over diverse methods."],["Add scaling layers late","When coordination is the bottleneck."],["Capture all work in one intake","Avoid hidden demand."],["Show capacity next to demand","Spot overload early."]],
 donts:[["Adopt SAFe because it’s popular","Adobe says smaller teams may prefer lighter options."],["Force one method on every team","Teams differ."],["Trust vendor figures unchecked","They come from marketing."],["Assume Adobe’s internal practice from product pages","It isn’t documented."]]},
"bp-accenture":{strat:[["One scaling framework","SAFe gives shared language across sites."],["Automate the pipeline","Shorten feedback loops."],["Distributed agile with working agreements","Plan for time zones."]],
 dos:[["Train all teams together","Shared language from day one."],["Automate before adding teams","The pipeline is the foundation."],["Synchronize cadence across sites","Plan together."],["Share dashboards","Visibility without extra reports."]],
 donts:[["Add teams before the pipeline is automated","Manual steps multiply."],["Scale without a common language","Terms will drift."],["Treat vendor case studies as proof","They are not independent."],["Ignore time zones","Agree overlap hours."]]},
"bp-ibm":{strat:[["Start from the user outcome","A Hill names who benefits and how."],["Deliver in small playbacks","Show working software often."],["One team from idea to operation","The Garage Method covers the full life."],["Use SAFe tooling where scale demands","Planning at scale, not by default."]],
 dos:[["Write a Hill before planning","Anchor on the outcome."],["Schedule regular playbacks","Early feedback."],["Recruit sponsor users","Give them a standing voice."],["Release a minimum viable product","Learn and iterate."]],
 donts:[["Plan features without the user outcome","You risk building the wrong thing."],["Present slides instead of working software","Show real use."],["Assume IBM’s internal PMO practice","Not documented in our sources."],["Adopt SAFe tooling before the need","Keep it light."]]},
"bp-nasa":{strat:[["Gate the life cycle","Key Decision Points with decision authorities."],["Tailor with approval","Requirements flex formally, not informally."],["Allow agile inside the gates","Software teams still produce required outputs."],["Manage risk continuously","Not only at the start."]],
 dos:[["Define decision criteria in advance","Reviews then decide on evidence."],["Tailor formally and get approval","Document what changed."],["Produce required outputs even when using agile","Reviews depend on them."],["Capture lessons learned","Publish them for reuse."]],
 donts:[["Skip reviews without approval","Only the decision authority can approve it."],["Treat risk as a one-off exercise","It needs continuous attention."],["Assume a PMBOK mapping","No source confirms it."],["Rely on an expired directive","Check the current revision."]]}
};
Object.entries(BP_EXTRA).forEach(([id,x])=>{
  const secs=TOPICS[id].sections;const at=secs.findIndex(s=>s.t==="steps");
  secs.splice(at,0,{t:"list",h:"Adoption strategy",i:x.strat},{t:"dd",h:"Dos and don’ts",dos:x.dos,donts:x.donts});
});

/* ---------- Chinese technology companies ---------- */
Object.assign(TOPICS, {

"bp-tencent":{group:"bestpractices",title:"Tencent",tagline:"Agile tooling built from its own teams, lean flow and internal “horse racing” between teams.",
bp:{hue:"#1B7FD6",mark:"Tc",headline:"Let teams compete, then scale what wins",fw:{"Scrum / Agile":2,"Kanban / flow":1,"OKRs":1,"DevOps / SRE":2}},
sections:[
{t:"p",x:"Tencent’s public material is thinner than that of most Western companies, and much of it is secondary. Three themes recur. Its TAPD platform (Tencent Agile Product Development) packages agile practices its own teams refined. Teams such as WeChat Pay are described as using lean, value-stream and kanban practices with a connected DevOps toolchain. And the “horse racing” mechanism lets several teams pursue the same direction while the market decides which survives."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework or mechanism","How Tencent uses it","Evidence"],rows:[
["Agile","TAPD is described as an agile R&D platform built from practices Tencent teams refined, covering idea intake to cross-department delivery.","Tencent Cloud material summarized by BestHub (secondary)"],
["Lean and Kanban","WeChat Pay is reported to use value-stream management, kanban, small batches, automation and transparent metrics.","BestHub summary of a Tencent Cloud Developer article (secondary)"],
["DevOps","A loosely coupled toolchain links code management and requirement planning; merges can be blocked if a change has no linked requirement.","BestHub summary (secondary)"],
["OKRs","Reported to be gradually replacing heavy reliance on short-term revenue KPIs in performance management.","Academic paper on Tencent’s reform (secondary)"],
["Horse racing","Several teams work on the same direction at once; leadership backs the ones the market favours. WeChat grew out of this.","Business press and a London Business School case"]]},
{t:"list",h:"Project management practices",i:[
["Internal competition","Parallel teams compete on the same problem, and leaders allocate resources to the winner."],
["Small, fast iterations","WeChat is described as built by iterating on a solid foundation and adding features progressively."],
["Requirements linked to code","A change should trace back to an agreed requirement before it merges."],
["Visible metrics","Teams are reported to share dashboards of OKRs, incidents, capacity and delivery flow."],
["Value-stream view","Work is managed as a flow from idea to production, with small batches."]]},
{t:"list",h:"Adoption strategy",i:[
["Productize the practices","Turn what works inside the company into a shared platform others can use."],
["Create competition, then consolidate","Let several teams try, then concentrate resources behind the winner."],
["Automate the guardrails","Use the toolchain to enforce traceability instead of manual checks."],
["Revisit the model as scale changes","Tencent executives have said silo culture has to change as it moves into AI and big data, and competition is reported to be reduced in places."]]},
{t:"dd",h:"Dos and don’ts",dos:[
["Link every change to a requirement","Automated checks make traceability cheap."],
["Work in small batches","Smaller changes ship and fail faster."],
["Use competition deliberately","Set clear criteria for what ‘winning’ means before teams start."],
["Share metrics openly","One dashboard for goals, incidents and flow."]],
donts:[
["Run parallel teams without a decision rule","Duplicated effort needs an end point and an arbiter."],
["Keep silos once teams must collaborate","Tencent reports silo culture is a problem for cross-business work such as AI."],
["Treat press accounts as Tencent policy","Most sources here are secondary commentary."],
["Copy horse racing without the resources","It is expensive, and it only suits some contexts."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Trace work to requirements","Require a requirement ID on every change."],
["Show the flow","Put work on a board with limits and a visible value stream."],
["Run a bounded trial","Where the best approach is unclear, run two small experiments with a stated end date."]]},
{t:"note",h:"Source quality",x:"We found no official Tencent document describing its project management method. Most evidence is from BestHub summaries of Tencent Cloud articles, news and one case study. Treat it as indicative."},
{t:"links",h:"Sources",i:[
["Innovation and agility at Tencent’s WeChat (London Business School)","Case study.","https://www.london.edu/faculty-and-research/academic-research/i/innovation-and-agility-at-tencents-wechat"],
["WeChat Pay’s lean development practices","Summary of a Tencent Cloud Developer article.","https://besthub.dev/articles/wechat-pay-s-lean-development-practices-achieving-efficiency-through-value-driven-delivery-040847a187a4"],
["Tencent’s R&D toolchain and DevOps practices","Summary of TAPD and the toolchain.","https://www.besthub.dev/articles/tencent-s-r-d-toolchain-and-devops-practices-boosting-development-efficiency-2ea3e41cd92c"],
["Tencent seeks to kill silo culture (SCMP)","On changing the culture that produced WeChat.","https://www.scmp.com/print/tech/apps-social/article/2172967/tencent-seeks-kill-silo-culture-gave-it-wechat-it-expands-ai-big"],
["Tencent’s AI horse race (TMTPost, 2026)","Recent account of internal competition.","https://en.tmtpost.com/post/7860552"]]}
],related:["kanban","scrum","okr"]},

"bp-alibaba":{group:"bestpractices",title:"Alibaba",tagline:"A published DevOps practice guide: agile teams, feature-based delivery and controlled releases.",
bp:{hue:"#E8590C",mark:"Ab",headline:"Start small, then replicate what works",fw:{"Scrum / Agile":1,"DevOps / SRE":2}},
sections:[
{t:"p",x:"Alibaba’s clearest public material is the Alibaba DevOps Practice Guide, written by the Alibaba Cloud Yunxiao team and based on the group’s engineering practice. It frames large-scale DevOps as a change to technology, process and organization, and pairs agile practices with DevOps. We found no first-party source on Alibaba’s use of OKRs, two-pizza teams or a “middle platform”, so those are not covered here."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How Alibaba describes it","Evidence"],rows:[
["DevOps","Collaboration modes map to agile organizations; engineering technologies map to agile development. Feature-centred continuous delivery and test automation are core.","Alibaba DevOps Practice Guide (Alibaba Cloud Yunxiao team)"],
["Agile / Scrum","Agile practices are implemented together with DevOps. Its Yunxiao product offers a Scrum workspace with product requirements, technical requirements and R&D tasks.","Alibaba Cloud blog and product documentation (vendor)"],
["Release management","Deployment is separated from release, so releases can happen on demand; strategies include downtime, canary and phased releases, ideally combined with feature switches.","Alibaba DevOps Practice Guide, release strategy"],
["Scaling approach","Start with a relatively independent unit, keep it as simple as possible, then replicate the successful experience.","Alibaba DevOps Practice Guide"]]},
{t:"list",h:"Project management practices",i:[
["Feature-centred delivery","Organize work and delivery around features rather than large releases."],
["Separate deploy and release","Ship code to production without exposing it, then release by switch."],
["Phased releases","Roll out gradually so a bad version can be rolled back quickly."],
["Automated testing","Treated as the foundation for fast, safe delivery."],
["Change in three dimensions","Technology, process and organization change together."]]},
{t:"list",h:"Adoption strategy",i:[
["Pilot with an independent unit","Choose a team that can move without many dependencies."],
["Keep it simple","The guide argues against adding complexity for its own sake."],
["Replicate and scale","Spread what worked, rather than imposing a design up front."],
["Measure capability","The guide includes a DevOps capability improvement model."]]},
{t:"dd",h:"Dos and don’ts",dos:[
["Pilot in a relatively independent team","Fewer dependencies mean faster learning."],
["Decouple deployment from release","Release on demand with feature switches."],
["Use phased or canary releases","Limit the blast radius of a fault."],
["Invest in test automation","It underpins fast delivery."]],
donts:[
["Add complexity for its own sake","The guide warns against it."],
["Rely on release policy alone","The guide notes policy cannot prevent all faults."],
["Treat the guide as Alibaba’s whole method","It is a DevOps guide, written by a cloud product team."],
["Assume Alibaba-wide OKR or team-size rules","We found no first-party source."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Pick a pilot team","Choose one with few outside dependencies."],
["Add feature switches","Deploy early, release when ready."],
["Roll out in phases","Start with a small share of users."],
["Write down what worked","Replicate it in the next team."]]},
{t:"note",h:"Source quality",x:"The guide is first-party but comes from Alibaba Cloud’s product team, so it mixes internal practice with product positioning."},
{t:"links",h:"Sources",i:[
["Alibaba DevOps Practice Guide: preface","Series overview.","https://alibabacloud.com/blog/alibaba-devops-practice-guide-preface_598551"],
["Release strategy (Part 22)","Downtime, canary and phased releases.","https://www.alibabacloud.com/blog/release-strategy---alibaba-devops-practice-part-22_598650"],
["Feature-centred continuous delivery (Part 8)","Delivery model.","https://www.alibabacloud.com/blog/feature-centered-continuous-delivery---alibaba-devops-practice-guide-part-8_598570"],
["Implementation of agile practices with DevOps","Agile with DevOps.","https://www.alibabacloud.com/blog/implementation-of-agile-practices-with-devops_596564"],
["Agile development (Alibaba Cloud Yunxiao)","Scrum workspace in the product.","https://help.aliyun.com/en/yunxiao/use-cases/agile-development/"]]}
],related:["scrum","kanban","kpi"]},

"bp-bytedance":{group:"bestpractices",title:"ByteDance",tagline:"“Context, not control”, OKRs made visible to everyone, and experimentation in the product cycle.",
bp:{logo:"bytedance",hue:"#0E9AA7",mark:"Bd",headline:"Share context, test everything",fw:{"OKRs":2}},
sections:[
{t:"p",x:"ByteDance does not publicize a named delivery framework. Public commentary describes a management approach built on “context, not control”: share the information people need to decide, rather than add committees and approvals. OKRs are central, and A/B testing is described as a routine step in product development. ByteDance’s Lark collaboration product grew from internal tooling."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework or mechanism","How ByteDance uses it","Evidence"],rows:[
["OKRs","Part of the working culture; Lark shows everyone’s OKRs on their profile to support transparency and cross-team collaboration.","CEIBS case study; Lark and Feishu pages (vendor)"],
["Context, not control","Share full context and documents so people can decide for themselves, with fewer top-down approvals. A control mode is used for urgent projects or critical decisions.","Commentary on Zhang Yiming’s talk; Lark blog (secondary)"],
["Experimentation","A/B testing is described as a mandatory step across the development chain, and test results are combined with human judgement.","BestHub summaries and 36Kr (secondary; figures vary)"],
["Scrum, SAFe, PMBOK","No public evidence of a company-wide adoption.","Not documented"]]},
{t:"list",h:"Project management practices",i:[
["Open goals","OKRs are visible across the company, so teams can see what others are working on."],
["Context over control","Leaders explain the situation and let teams decide."],
["Documented meetings","Meeting notes and documents are shared so people outside the room share the same context."],
["Test in production","Ideas are put in front of a share of users to see what works."],
["Judgement still counts","The Douyin name ranked second in a test but was chosen for brand fit."]]},
{t:"list",h:"Adoption strategy",i:[
["Make information the default","Publish goals, decisions and documents widely."],
["Reserve control for exceptions","Use tighter control only for urgent or critical work."],
["Let data inform, not decide","Combine experiment results with judgement."],
["Build the tool you use","Lark was originally an internal tool."]]},
{t:"dd",h:"Dos and don’ts",dos:[
["Share context before asking for decisions","Goals, constraints and data."],
["Make OKRs visible to everyone","Transparency lets teams align themselves."],
["Test ideas with small groups of users","Use the results as one input."],
["Switch to a control mode when stakes are high","Be explicit about when."]],
donts:[
["Replace judgement with test results","The Douyin naming case shows data is not the whole answer."],
["Assume context-sharing means no governance","Control mode still exists for urgent and critical decisions."],
["Copy it without a strong information culture","Open context only works if people read and use it."],
["Quote experiment counts as fact","Published figures vary widely between sources."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Publish the objectives","Make OKRs visible to every team."],
["Write decision memos","Share the context before the meeting."],
["Run a small test","Try an idea with a limited group and record the result."],
["Name your control triggers","State when you will take tighter control."]]},
{t:"note",h:"Source quality",x:"Most sources are commentary, one business school case and vendor pages for Lark. There is no primary ByteDance document on its project management method."},
{t:"links",h:"Sources",i:[
["ByteDance work tips (Lark blog)","Practices drawn from ByteDance, from Lark’s own blog.","https://www.larksuite.com/blog/bytedance-work-tips"],
["Case study on Lark and ByteDance (CEIBS)","On OKRs and ByteDance’s management approach.","https://repository.ceibs.edu/en/publications/%E9%A3%9E%E4%B9%A6%E4%BB%8E%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8%E8%B5%B7%E9%A3%9E"],
["Commentary on “Context, not Control” (Huxiu, 2020)","Chinese-language commentary on Zhang Yiming’s talk.","https://m.huxiu.com/article/399269.html"],
["How ByteDance embeds A/B testing in product development","BestHub summary.","https://besthub.dev/articles/how-bytedance-embeds-a-b-testing-into-every-stage-of-product-development-3c2b3e1b0576"],
["“Context, not Control” (36Kr, 2026)","Origin and limits of the principle.","https://eu.36kr.com/en/p/3875167002154249"]]}
],related:["okr","kpi","rapid"]}
});

/* ---------- Oracle and Meta ---------- */
Object.assign(TOPICS, {

"bp-oracle":{group:"bestpractices",title:"Oracle",tagline:"The Oracle Unified Method: a tailorable blend of iterative, agile and plan-driven practice.",
bp:{logo:"oracle",hue:"#C74634",mark:"Or",headline:"Tailor a method to the project",fw:{"Scrum / Agile":1,"Stage-gate / predictive":1,"Hybrid":2}},
sections:[
{t:"p",x:"Oracle’s published project approach is the Oracle Unified Method (OUM), used to implement Oracle applications. It is built on the Unified Process, which is iterative and incremental, and it draws on both agile and plan-driven thinking. A key idea is to use only the tasks a project needs. It replaced the older Application Implementation Method (AIM), and a lightweight variant exists for Oracle cloud applications. The only first-party document we could verify is the ERP Cloud white paper; much of the detail on OUM comes from third-party copies and commentary."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework","How Oracle uses it","Evidence"],rows:[
["Hybrid","OUM combines agile and plan-driven practice, citing the Agile Manifesto and work on balancing agility and discipline.","Oracle OUM white paper (third-party copies)"],
["Iterative and incremental","Built on the Unified Process; work is planned in iterations and delivered in increments to reduce risk.","PMI article; OUM white paper"],
["Agile / Scrum","Guidance for applying agile techniques; one OUM view covers Scrum.","Wikipedia summary; third-party copies of OUM material"],
["Phased, plan-driven","Phases group tasks chronologically, with a work breakdown structure to plan and track.","Oracle ERP Cloud white paper"],
["Cloud implementation","A lightweight OUM approach for Oracle cloud applications, with method guidance, a work breakdown structure and templates.","Oracle ERP Cloud implementation leading practices white paper"]]},
{t:"list",h:"Project management practices",i:[
["Tailor to the project","Pick the minimum set of tasks the project needs instead of running the whole method."],
["Layered planning","A coarse-grained implementation plan with iteration plans beneath it; keep the implementation plan and the current and next iteration plans active."],
["Iterate to reduce risk","Early iterations test the riskiest requirements and design choices."],
["Views of the method","Guidance is organized into views, including management views, each with a tailored work breakdown structure."],
["Add tasks as risk appears","Tasks are added when scope and risk are identified."]]},
{t:"list",h:"Adoption strategy",i:[
["Start from a common method","Give delivery teams one shared method and vocabulary."],
["Right-size per engagement","Use a lighter approach for cloud applications and a fuller one for complex implementations."],
["Blend, don’t pick a side","Combine plan-driven structure with agile iteration."],
["Move away from legacy methods","Oracle recommends OUM instead of AIM, though adoption has been described as slow."]]},
{t:"dd",h:"Dos and don’ts",dos:[
["Tailor the method","Select the tasks and deliverables that fit the project."],
["Plan at two levels","A coarse overall plan and a detailed plan for the next iteration."],
["Tackle high-risk items first","Use early iterations to reduce uncertainty."],
["Keep the next two iteration plans current","Not more; detail decays quickly."]],
donts:[
["Run every task of the method","The method warns against unnecessary tasks."],
["Plan every iteration in detail up front","Requirements will change."],
["Treat OUM as certifiable","It is a vendor method, not an independent standard."],
["Assume Primavera or other products are part of OUM","We could not confirm how they relate."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Choose the minimum task set","List what this project must produce."],
["Draft the coarse plan","Phases, milestones and a handful of iterations."],
["Plan the next iteration in detail","Review it at the end of each iteration."],
["Order by risk","Do the riskiest work in early iterations."]]},
{t:"note",h:"Source quality",x:"OUM material is mostly distributed through Oracle partners and third-party uploads. Version numbers vary, so check Oracle’s current documentation. Oracle’s own cloud white paper is the most reliable reference found."},
{t:"links",h:"Sources",i:[
["An iterative and incremental approach to planning ERP projects (PMI)","Using OUM to plan an ERP project.","https://www.pmi.org/learning/library/erp-oracle-unified-method-approach-5990"],
["Oracle ERP Cloud implementation leading practices (Oracle white paper)","OUM approach for Oracle cloud applications.","https://www.oracle.com/ar/a/ocom/docs/applications/erp/oracle-erp-cloud-implementation-leading-practices-wp.pdf"],
["Oracle Unified Method (Wikipedia)","Overview of scope and history.","https://en.wikipedia.org/wiki/Oracle_unified_method"]]}
],related:["pmbok","scrum","prince2"]},

"bp-meta":{group:"bestpractices",title:"Meta Platforms",tagline:"No named framework: quasi-continuous release, staged rollout and feature gating.",
bp:{logo:"meta",hue:"#0866FF",mark:"M",headline:"Release often, in small, reversible steps",fw:{"DevOps / SRE":2}},
sections:[
{t:"p",x:"Meta (formerly Facebook) does not publish a named project management framework. Its best-documented practice is how it ships: its engineering team has described a flexible approach that grew organically instead of following one rapid-iteration technique. Code goes to production in frequent batches, first to a small canary, with features switched on and off separately from the code. We found no first-party source for Meta’s use of Scrum, OKRs or another framework."},
{t:"table",h:"Frameworks and how they are adopted",head:["Framework or practice","How Meta describes it","Evidence"],rows:[
["Continuous release","Web code is released continuously. In the 2009 to 2017 accounts, tens to hundreds of commits were batched and pushed every few hours, not one by one.","Meta Engineering blog; InfoQ"],
["Staged rollout","A push goes first to a canary of about 2% of production, is monitored, and reaches everyone only if healthy.","InfoQ summary of the Meta Engineering article"],
["Feature gating","A gatekeeper separates deployment from release; a problem can be handled by switching a feature off instead of reverting.","Meta Engineering blog; InfoQ"],
["Code review","Pre-push code review is described as fundamental to development and release.","Interview with Chuck Rossi (DZone)"],
["Mobile releases","Mobile follows a slower cadence, weekly with cherry-picked changes; Android went from every 8 weeks to weekly over four years.","Rossi et al., FSE 2016"],
["Scrum, SAFe, PMBOK, OKRs","No public first-party evidence of company-wide adoption.","Not documented"]]},
{t:"list",h:"Project management practices",i:[
["Small, frequent releases","More frequent deployment pushes teams to automate release steps, which reduces developer workload."],
["Canary first","Expose a small share of traffic, watch, then widen."],
["Separate deploy from release","Ship the code dark, then turn the feature on gradually."],
["Review before push","Code review happens before a change reaches production."],
["Monitor continuously","Health signals decide whether a rollout continues."],
["Roll back at change level","Back out an individual change where possible, a whole release as a last resort."]]},
{t:"list",h:"Adoption strategy",i:[
["Grow the process organically","Add controls where the data shows they pay off, not up front."],
["Invest in release automation","The 2016 study found deployment frequency did not hurt productivity or quality, partly because automation improved."],
["Make release safe for non-specialists","A later Meta talk says release focus moved toward engineers who are not release specialists."],
["Use different cadences for different platforms","Web releases more often than mobile."]]},
{t:"dd",h:"Dos and don’ts",dos:[
["Automate the release path","Frequent releases become cheap and routine."],
["Roll out to a small canary first","Catch problems before everyone sees them."],
["Use feature flags","Switch a feature off without a new deployment."],
["Review code before it ships","Make it a standard step."]],
donts:[
["Call it textbook continuous deployment","Commentators note changes are batched, not each pushed immediately."],
["Ignore backward compatibility","Gating means old and new behaviour must coexist."],
["Assume the 2009–2017 process is current","Check Meta’s latest engineering posts."],
["Copy the pace without the tooling","Speed depends on automation and monitoring."]]},
{t:"steps",h:"What a project manager can copy",i:[
["Cut release size","Ship smaller batches more often."],
["Add a canary stage","Release to a small share first."],
["Introduce feature flags","Separate deployment from release."],
["Track rollback cost","If rollbacks are painful, release less risk at a time."]]},
{t:"note",h:"Source quality",x:"The main sources are Meta’s engineering blog and a peer-reviewed study of its release engineering, but most describe 2009 to 2017. We found nothing recent and first-party on Meta’s planning or goal-setting method."},
{t:"links",h:"Sources",i:[
["Rapid release at massive scale (Meta Engineering)","Meta’s own description of the web release process.","https://engineering.fb.com/2017/08/31/web/rapid-release-at-massive-scale/"],
["Facebook release at scale (InfoQ)","Summary of the article, with canary and gatekeeper details.","https://www.infoq.com/news/2017/09/facebook-release-scale"],
["Continuous deployment at Facebook and OANDA (Rossi et al., FSE 2016)","Study of release frequency, productivity and quality.","https://www.eecg.utoronto.ca/~stumm/Papers/Rossi-FSE-16.pdf"]]}
],related:["kanban","kpi","risk"]}
});

/* List the organizations alphabetically everywhere (sidebar, overview, matrix, previous/next). */
{
  const bp=Object.keys(TOPICS).filter(k=>TOPICS[k].group==="bestpractices")
    .sort((a,b)=>TOPICS[a].title.localeCompare(TOPICS[b].title,"en",{sensitivity:"base"}));
  const saved=bp.map(k=>[k,TOPICS[k]]);
  bp.forEach(k=>delete TOPICS[k]);
  saved.forEach(([k,t])=>{TOPICS[k]=t;});
}
