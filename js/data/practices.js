"use strict";
/* ---------- Project management practices of leading organizations ----------
   Focus: how each organization manages projects and which PM frameworks it adopts.
   Paraphrased from public sources, listed on each page. Where an organization does not publish
   how it uses a framework, the page says so instead of guessing.
   bp.fw rates each framework: 2 = documented as used; 1 = supported, optional, tailored or only partly documented. */
const BP_FW = ["Waterfall","Scrum / Agile","SAFe / scaling","Kanban / flow","Stage-gate / predictive","Hybrid","OKRs","DevOps / SRE"];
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

/* ===== round 3: more organizations and scholarly references (generated; see tests) ===== */
Object.assign(TOPICS, {
 "bp-spacex": {
  "group": "bestpractices",
  "title": "SpaceX",
  "tagline": "No named framework: rapid iterative hardware development with flight testing, under fixed-price NASA milestone contracts.",
  "bp": {
   "logo": "spacex",
   "hue": "#2F4B7C",
   "mark": "SX",
   "headline": "Build, fly, fail, and iterate fast",
   "fw": {
    "Stage-gate / predictive": 1,
    "Hybrid": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "SpaceX does not publish a named project management framework such as PMBOK, PRINCE2 or SAFe. What it describes in its own materials is an iterative approach that emphasizes rapid designing, testing and process optimization, flying hardware in the flight environment as often as possible. Its public Starship pages call this a rapid iterative development process. For NASA work, payment follows milestones and design certification reviews under fixed-price contracts, which is a predictive, gated overlay on that iteration. We found no first-party evidence of Scrum, SAFe, OKRs or a PMO standard, and internal planning, staffing and requirements processes are not documented in the sources we could open."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How SpaceX uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Iterative hardware development",
      "Builds and flies successive vehicle versions, using frequent and often destructive tests to learn quickly, instead of extensive up-front analysis.",
      "SpaceX web pages (as quoted in search results); company EU prospectus (June 2026)"
     ],
     [
      "Test like you fly",
      "Puts flight hardware in the flight environment as often as possible; deliberate failure testing is described by commentators.",
      "SpaceX web pages; trade commentary (secondary)"
     ],
     [
      "Milestone-based NASA contracts",
      "NASA pays fixed prices tied to milestones such as design certification and readiness reviews; the contractor bears technical and schedule risk.",
      "NASA Office of Inspector General audit reports"
     ],
     [
      "Space Act Agreements",
      "In early commercial crew development NASA used Space Act Agreements, which limit NASA’s ability to dictate design and safety requirements.",
      "NASA Office of Inspector General audit reports"
     ],
     [
      "Vertical integration",
      "Described by press and academic sources as in-house design and manufacture of most hardware; we did not open a first-party statement.",
      "Secondary sources only"
     ],
     [
      "Scrum, SAFe, PMBOK, OKRs",
      "No public first-party evidence of company-wide adoption.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Build-fly-learn loops",
      "Each vehicle version feeds lessons into the next, with test flights treated as data collection."
     ],
     [
      "Hardware-rich testing",
      "Accept the loss of test articles when the learning is worth more than the hardware."
     ],
     [
      "Flight-environment testing",
      "Prefer testing the full system in realistic conditions over long component-by-component sequences."
     ],
     [
      "Milestone-gated payments",
      "Customer milestones and certification reviews set the formal checkpoints for contracted work."
     ],
     [
      "Fixed-price risk transfer",
      "Under firm-fixed-price terms the contractor carries cost and schedule risk unless scope changes."
     ],
     [
      "Public flight-test reporting",
      "Each Starship flight has its own public page summarizing objectives and outcomes."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Method follows the risk",
      "Iterate fast on development vehicles, and use formal certification reviews where a customer must be assured of crew safety."
     ],
     [
      "No imposed standard framework",
      "No named company-wide method is documented; practice is described as an operating model, not a framework."
     ],
     [
      "Contract structure shapes process",
      "NASA’s move from Space Act Agreements to fixed-price contracts defines which gates SpaceX must pass."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Test early with real hardware",
      "Failures found on a test stand or test flight are cheaper than failures in service."
     ],
     [
      "Define the learning goal per test",
      "Each flight should answer specific questions."
     ],
     [
      "Tie payments to verifiable milestones",
      "Acceptance criteria avoid disputes about progress."
     ],
     [
      "Keep formal reviews for safety-critical gates",
      "Certification protects crews even in a fast-moving program."
     ]
    ],
    "donts": [
     [
      "Copy fail-fast without the budget",
      "Commentators estimate large costs per test vehicle; a small project cannot absorb that."
     ],
     [
      "Treat failure as free",
      "Industry observers question whether the pace stays cost-effective."
     ],
     [
      "Assume it is a codified framework",
      "SpaceX has not published one."
     ],
     [
      "Rely on blogs for process detail",
      "Many popular accounts are unsourced."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Shorten the test cycle",
      "Plan the smallest test that gives real-environment evidence, and run it sooner."
     ],
     [
      "Write learning objectives",
      "State what each test must prove before it starts."
     ],
     [
      "Use gates only where assurance is needed",
      "Keep fixed milestone reviews for external commitments and safety."
     ],
     [
      "Price the cost of failure",
      "Decide in advance how many failed attempts the plan can afford."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "The strongest evidence is first-party: SpaceX’s own Starship pages and prospectus, which we saw only through search-result excerpts because the pages load dynamically, and NASA Inspector General audits of the contract structure. We found no peer-reviewed study of SpaceX’s project management that we could verify; a ScienceDirect paper titled Failure is an option: How failure can lead to disruptive innovations appears to include a SpaceX case, but its authors and journal could not be confirmed, so it is not listed. Much online commentary is blog-level and was not used."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "SpaceX Starship flight 7 page",
      "SpaceX’s own wording on its rapid iterative development process.",
      "https://www.spacex.com/launches/starship-flight-7"
     ],
     [
      "SpaceX Starship progress updates",
      "SpaceX’s account of the iterative approach across Falcon, Dragon, Starlink and Starship.",
      "https://www.spacex.com/updates/starship-progress"
     ],
     [
      "NASA OIG IG-20-005: Management of Crew Transportation to the ISS",
      "Audit describing milestone payments and fixed-price risk allocation.",
      "https://oig.nasa.gov/docs/IG-20-005.pdf"
     ],
     [
      "NASA OIG IG-14-001: Management of the Commercial Crew Program",
      "Audit of the Space Act Agreement phase.",
      "https://oig.nasa.gov/docs/IG-14-001.pdf"
     ],
     [
      "Failure is an option (NPR, 2025)",
      "News story quoting analysts on the cost of Starship’s iterative approach (secondary).",
      "https://npr.org/2025/03/08/g-s1-52745/spacex-nasa-commercial-spacecraft"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "No peer-reviewed study found",
      "Searches of Project Management Journal, Google Scholar and other scholarly sources found no study of SpaceX’s own project management practices.",
      ""
     ]
    ]
   }
  ],
  "related": [
   "risk",
   "kpi",
   "pmo-governance"
  ]
 },
 "bp-tesla": {
  "group": "bestpractices",
  "title": "Tesla",
  "tagline": "No named framework: vertical integration, frequent software releases and a debated agile-style factory.",
  "bp": {
   "logo": "tesla",
   "hue": "#E31937",
   "mark": "T",
   "headline": "Vertical integration and software-speed iteration",
   "fw": {
    "Scrum / Agile": 1,
    "DevOps / SRE": 1,
    "Kanban / flow": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "Tesla does not publish a named project management framework. Its annual reports credit its engineering expertise and vertically integrated business model as differentiators, with design, development and manufacturing under one roof. Academic work describes frequent over-the-air software releases, about every 11.5 days for the Model S in a 2012 to 2016 study, which resembles continuous delivery. A 2022 discussion paper argues agile methods have partly reached the factory floor without a distinct Tesla Production System. We found no first-party documentation of Scrum, SAFe, PMBOK or OKRs."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How Tesla uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Vertical integration",
      "Designs and builds batteries, vehicles and charging in-house; a case study calls it a closed-loop supply chain.",
      "Company 10-K; peer-reviewed case study (2021)"
     ],
     [
      "Integral product architecture",
      "Combines highly integral product architecture with significant vertical integration.",
      "Peer-reviewed study (2019)"
     ],
     [
      "Frequent software releases",
      "The Model S received 117 software releases in about 1,344 days, on average a new version every 11.5 days.",
      "Peer-reviewed book chapter (2016)"
     ],
     [
      "Agile methods in manufacturing",
      "Agile and test-driven ideas are argued to have moved onto the assembly line, though not as a distinct production system.",
      "Discussion paper (2022), reviewed working paper"
     ],
     [
      "Gigafactory construction",
      "Built to produce batteries, cut supplier dependence and gain scale.",
      "Peer-reviewed case study (2021)"
     ],
     [
      "Scrum, SAFe, PMBOK, OKRs",
      "No public first-party evidence of company-wide adoption.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Own the critical stack",
      "Keep batteries, software and vehicle design in-house to control integration."
     ],
     [
      "Ship software in small increments",
      "Frequent updates let features and fixes reach cars after sale."
     ],
     [
      "Design for integration",
      "Tightly coupled architecture is matched by tightly coupled organization."
     ],
     [
      "Build capacity in step with demand",
      "Gigafactories scale battery production to relieve a supply bottleneck."
     ],
     [
      "Use constraints thinking",
      "A case study reads Tesla’s strategy through the theory of constraints."
     ],
     [
      "Regulatory-driven updates",
      "Some releases respond to safety or regulatory events."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Integrate where it is a bottleneck",
      "Bring a constraint, such as batteries, in-house instead of depending on a supplier."
     ],
     [
      "Software culture in a hardware firm",
      "Researchers describe Tesla as a digital firm with software-style cycles."
     ],
     [
      "No stated framework",
      "Methods appear to be chosen by engineering need; no company-wide standard is documented."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Match organization to architecture",
      "Integral products suit integrated teams."
     ],
     [
      "Release small and often",
      "Short cycles give fast feedback on fielded products."
     ],
     [
      "Identify the bottleneck first",
      "Invest where the constraint limits the whole system."
     ],
     [
      "Plan for regulators",
      "Updates can be forced by safety or legal events."
     ]
    ],
    "donts": [
     [
      "Call it textbook Agile or Scrum",
      "The documentation does not support naming a framework."
     ],
     [
      "Ignore the limits",
      "The 2021 case study lists grid overload and raw-material shortages."
     ],
     [
      "Assume factory agility is proven",
      "The 2022 paper only says indications exist."
     ],
     [
      "Copy vertical integration blindly",
      "It needs capital and deep engineering capability."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Map your bottleneck",
      "List what constrains delivery and decide whether to own it."
     ],
     [
      "Shorten release intervals",
      "Move toward small, regular releases with feedback."
     ],
     [
      "Align team structure to design",
      "Keep tightly coupled components under shared ownership."
     ],
     [
      "Track update causes",
      "Separate planned features from regulatory or safety fixes."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "Evidence is mostly second-hand. We verified two peer-reviewed sources (a 2021 Sustainability case study and a 2016 book chapter on Model S releases) plus a 2022 reviewed discussion paper, whose full text we could not read, only its abstract. The 2019 Journal of Engineering and Technology Management paper was confirmed via listings, not full text. Tesla’s own 10-K gives only high-level statements. None of these studies is about project management methods as such."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Tesla annual report on Form 10-K (FY2022)",
      "Tesla’s statement that its engineering and vertically integrated business model differentiate it.",
      "https://sec.gov/Archives/edgar/data/1318605/000095017023001409/tsla-20221231.htm"
     ],
     [
      "With software updates, Tesla upends product life cycle in the car industry (LSE Business Review, 2017)",
      "Summary of research on Model S software updates.",
      "https://blogs.lse.ac.uk/businessreview/2017/01/31/with-software-updates-tesla-upends-product-lifecycle-in-the-car-industry/"
     ],
     [
      "Agile Methods on the Shop Floor: Towards a Tesla Production System? (Weizenbaum Series 31)",
      "Discussion paper on agile methods in Tesla’s factories.",
      "https://www.weizenbaum-institut.de/media/Publikationen/Weizenbaum_Series/Weizenbaum_Series_31.pdf"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Vertically Integrated Supply Chain of Batteries, Electric Vehicles, and Charging Infrastructure: A Review of Three Milestone Projects from Theory of Constraints Perspective",
      "Naor, Coman and Wiznizer (2021). Sustainability 13(7). Case study of Tesla’s gigafactories and integrated supply chain against GM EV1 and Better Place.",
      "https://econpapers.repec.org/RePEc:gam:jsusta:v:13:y:2021:i:7:p:3632-:d:523605"
     ],
     [
      "Mirroring hypothesis and integrality: Evidence from Tesla Motors",
      "Chen, Chowdhury and Donada (2019). Journal of Engineering and Technology Management 54, 41-55. Links Tesla’s integral architecture to its vertical integration.",
      "https://econbiz.de/Record/mirroring-hypothesis-and-integrality-evidence-from-tesla-motors-chen-yurong/10012138812"
     ],
     [
      "The Ambivalent Characteristics of Connected, Digitised Products: Case Tesla Model S",
      "Lyyra and Koskinen (2016). Springer, Lecture Notes in Business Information Processing 259. Counts 117 Model S software releases over 1,344 days.",
      "https://link.springer.com/10.1007/978-3-319-43597-8_5"
     ]
    ]
   }
  ],
  "related": [
   "kanban",
   "risk",
   "kpi"
  ]
 },
 "bp-anthropic": {
  "group": "bestpractices",
  "title": "Anthropic",
  "tagline": "No named framework: threshold-based safety gates plus fast, small-pod product iteration.",
  "bp": {
   "logo": "anthropic",
   "hue": "#C96442",
   "mark": "An",
   "headline": "Safety gates, then fast small-pod iteration",
   "fw": {
    "Stage-gate / predictive": 2,
    "Scrum / Agile": 1,
    "DevOps / SRE": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "Anthropic does not publish a named project management framework such as Scrum, SAFe or PMBOK. Two practices are documented in its own words. For frontier-model risk, its Responsible Scaling Policy (RSP) ties capability thresholds to required safeguards, with published risk reports and named governance bodies. For products such as Claude Code, its engineers describe just-in-time planning, heavy prototyping, daily dogfooding and small autonomous pods instead of long roadmaps. Detailed internal release gates, staffing models and OKR use are not documented in the sources we found."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How Anthropic uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Capability-threshold gates (RSP)",
      "Defined capability thresholds trigger stronger safeguards. The company states it may pause development even where the policy does not require it. Version 3.4 took effect July 8, 2026.",
      "Company policy page"
     ],
     [
      "Risk governance and review",
      "Redacted Risk Reports are published; the Long-Term Benefit Trust can request external review of them; a separate noncompliance reporting and anti-retaliation policy exists.",
      "Company policy page"
     ],
     [
      "Just-in-time planning",
      "The Claude Code team replaced long pre-planned roadmaps and design docs with prototyping and early internal feedback, because six-month roadmaps went stale.",
      "Company-published talk summary (June 2026)"
     ],
     [
      "Continuous internal release",
      "About 60 to 100 internal releases a day and roughly one external release a day were reported in 2025.",
      "Press report (secondary, The Pragmatic Engineer)"
     ],
     [
      "Evaluation-driven agent building",
      "Advises the simplest workable design, adding complexity only when measured results improve, with sandbox testing and human oversight.",
      "Company engineering blog (Dec 2024)"
     ],
     [
      "Scrum, SAFe, PMBOK, OKRs",
      "No public first-party evidence of company-wide adoption.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Threshold-triggered safeguards",
      "If evaluations show a model reaches a defined capability level, a stronger set of protections must be in place."
     ],
     [
      "Published risk reports",
      "Redacted reports show where material was withheld, and external reviewers can examine unredacted sections."
     ],
     [
      "Prototype before documenting",
      "Build many quick prototypes, share them internally and keep the ones that work."
     ],
     [
      "Dogfooding",
      "Everyone on the team, including cross-functional partners, must use the products they build."
     ],
     [
      "Pod autonomy",
      "Flat teams of small pods choose their own triage, standup and planning rituals."
     ],
     [
      "Measure the process",
      "The team tracks onboarding ramp time, pull request cycle time and share of AI-assisted commits, noting that throughput is not success."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Revise the policy in versions",
      "The RSP has been rewritten and re-versioned repeatedly, so rules change as evidence changes."
     ],
     [
      "Start informal, then add process",
      "Early Claude Code work had no formal process; teams were told they may question and remove rituals that no longer serve a purpose."
     ],
     [
      "Roll out internally first",
      "Claude Code was used inside the company from November 2024, reaching about half of engineers within five days, before public release."
     ],
     [
      "Re-balance human review",
      "Humans keep review of security, trust boundaries and product taste while automation handles style and tests; the team says it will revisit this as models improve."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Tie risk controls to measurable triggers",
      "A threshold makes the decision to add safeguards explicit."
     ],
     [
      "Keep plans short-cycle when the tools change fast",
      "Anthropic reports its roadmap was stale within months."
     ],
     [
      "Give the agent a way to check its work",
      "Its best-practices guide says sessions fail when Claude cannot verify results."
     ],
     [
      "Prune rituals regularly",
      "Pick the noisiest workflow and ask whether it still serves its purpose."
     ]
    ],
    "donts": [
     [
      "Treat the RSP as a binding external standard",
      "It is a voluntary company policy that the company itself revises."
     ],
     [
      "Copy the no-design-doc approach everywhere",
      "It is described for a small, fast product team, not for regulated or safety-critical delivery."
     ],
     [
      "Equate commit volume with success",
      "The team itself cautions that throughput is not the same as success."
     ],
     [
      "Assume the 2024 to 2025 posts are current",
      "The agents post itself says much of its tooling has changed."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Define gate triggers",
      "Write down which test results require extra controls before the next phase."
     ],
     [
      "Replace long roadmaps with short planning cycles",
      "Review the plan against real feedback every few weeks."
     ],
     [
      "Dogfood early",
      "Put an internal version in users’ hands and act on their feedback."
     ],
     [
      "Track cycle-time metrics",
      "Watch review and build bottlenecks, not only output counts."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "Strong for the RSP: the policy and its version history are first-party, and independent analysts have assessed it. Product-process evidence is thinner: one company-published talk summary, one engineering blog on agents (not a team process), and a partly paywalled press article. Critics argue that voluntary frameworks have vague thresholds and cannot replace public rules; the Federation of American Scientists review (2024) predates the 2026 rewrite. We found no peer-reviewed study of Anthropic’s own project management. Our page fetch of the RSP did not explain how evaluations gate each release."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Anthropic’s Responsible Scaling Policy",
      "Company policy page with version history, risk reports and governance changes (company statement).",
      "https://www.anthropic.com/responsible-scaling-policy"
     ],
     [
      "Building effective agents",
      "Company engineering blog by Erik S. and Barry Zhang, December 2024 (company statement).",
      "https://www.anthropic.com/engineering/building-effective-agents"
     ],
     [
      "Running an AI-native engineering org",
      "Summary of Fiona Fung’s June 2026 talk on just-in-time planning and pods (company-published).",
      "https://claude.com/resources/articles/running-an-ai-native-engineering-org"
     ],
     [
      "Best practices for Claude Code",
      "Official documentation on verification and setup (company documentation).",
      "https://code.claude.com/docs/en/best-practices"
     ],
     [
      "How Claude Code is built",
      "Gergely Orosz, The Pragmatic Engineer, September 2025 (third-party press, partly paywalled).",
      "https://newsletter.pragmaticengineer.com/p/how-claude-code-is-built"
     ],
     [
      "Scaling AI Safely: Can Preparedness Frameworks Pull Their Weight?",
      "Jack Titus, Federation of American Scientists, March 2024 (third-party policy analysis, not peer reviewed).",
      "https://fas.org/publication/scaling-ai-safety/"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "No peer-reviewed study found",
      "Searches of Project Management Journal, Google Scholar and other scholarly sources found no study of Anthropic’s own project management practices.",
      ""
     ]
    ]
   }
  ],
  "related": [
   "risk",
   "pmo-governance",
   "kpi"
  ]
 },
 "bp-palantir": {
  "group": "bestpractices",
  "title": "Palantir",
  "tagline": "Embedded engineers, time-boxed bootcamps and continuous delivery, with no named PM framework.",
  "bp": {
   "logo": "palantir",
   "hue": "#4A5568",
   "mark": "Pl",
   "headline": "Embed engineers with customers, deliver fast",
   "fw": {
    "Hybrid": 1,
    "DevOps / SRE": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "Palantir does not publish a named project management framework such as Scrum, SAFe or PRINCE2. Its distinctive, publicly described delivery model is forward deployed engineering: engineers embedded with customers, paired with a deployment-strategy role, with product teams generalizing what they build. Its 10-K says it embeds directly with customers and uses AIP bootcamps to deliver real workflows on customer data in days. Apollo, its continuous-delivery product, handles releases to many environments. What is not documented is any internal planning, estimation or governance method for customer projects; most detail comes from commentary and job pages."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How Palantir uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Forward deployed engineering",
      "Engineers called Deltas work on many capabilities for one customer, while Devs work on one capability for many customers; Echoes focus on the customer’s mission and adoption.",
      "Company blog (Dev versus Delta), via First Round Review; Echo detail from secondary sources"
     ],
     [
      "AIP bootcamps",
      "Short sessions of about one to five days where customers build a use case with Palantir staff; the 10-K says workflows run on actual customer data in days.",
      "Company 10-K; company marketing"
     ],
     [
      "Embedding with customers",
      "The 10-K says Palantir embeds directly with customers, and its research and development uses this to spot new opportunities.",
      "Company 10-K (FY2025)"
     ],
     [
      "Apollo continuous delivery",
      "Release channels such as CANARY and STABLE promote releases automatically against developer-defined criteria; operators set change constraints.",
      "Company documentation"
     ],
     [
      "Land and expand",
      "Contracts grow across divisions and users within existing accounts; the 10-K does not use the phrase.",
      "Company 10-K (FY2025)"
     ],
     [
      "Scrum, SAFe, PMBOK, OKRs",
      "No public first-party evidence of adoption.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Embed on site",
      "Engineers work inside the customer’s organization to build the last mile of the product."
     ],
     [
      "Pair technical and mission roles",
      "Delta engineers build while Echo roles handle stakeholders and adoption."
     ],
     [
      "Time-box the proof",
      "A bootcamp limits the first deployment to days, on real data."
     ],
     [
      "Feed field work back to product",
      "Product engineers generalize patterns the field teams built, according to analysts and a company post."
     ],
     [
      "Release by channel",
      "Apollo promotes builds through canary and stable channels with set rules."
     ],
     [
      "Fund early work",
      "Everest Group notes Palantir will pay for engineering time upfront to win a significant customer."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Prove value first",
      "Customers see a working use case on their own data before a larger commitment."
     ],
     [
      "Expand horizontally and vertically",
      "Growth goes to more divisions, functions and users inside existing customers."
     ],
     [
      "Platform first, services second",
      "A common platform lets embedded work become reusable instead of bespoke."
     ],
     [
      "Lower the barrier",
      "A Developer Tier gives limited access to Foundry and AIP."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Time-box a first deployment",
      "Bootcamps show value quickly on real data."
     ],
     [
      "Embed delivery staff near the users",
      "It surfaces real operational needs."
     ],
     [
      "Turn recurring field work into product",
      "It avoids the services trap that a16z describes."
     ],
     [
      "Match method to deal size",
      "a16z notes bespoke embedding suits high-value, high-stakes work."
     ]
    ],
    "donts": [
     [
      "Assume a bootcamp equals production",
      "A practitioner blog argues five days cannot cover production data volumes, access controls or measured results."
     ],
     [
      "Treat outsiders as accepted by default",
      "The Norwegian police study found Palantir engineers were seen as outsiders."
     ],
     [
      "Quote conversion rates as fact",
      "Figures such as 70 to 75 percent come from third-party sites, not Palantir."
     ],
     [
      "Copy the model without a platform",
      "Analysts say it needs an extensible platform and long engagements."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Run a short proof on real data",
      "Agree a narrow use case and a deadline."
     ],
     [
      "Pair a builder with a stakeholder lead",
      "Split technical delivery from adoption and communication."
     ],
     [
      "Release through channels",
      "Promote a change from canary to stable only when set criteria pass."
     ],
     [
      "Harvest reusable parts",
      "After each engagement, move repeatable work into shared tooling."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "First-party evidence is real but narrow: the 10-K, Apollo documentation, bootcamp material and a company blog on Dev versus Delta. Most delivery-method detail comes from commentary, including an a16z partner’s opinion piece with no outcome data and consultancy and vendor-adjacent pages. Peer-reviewed work on Palantir is about policing and platforms, not project management, though it is relevant for risks. We could not open the company blog or the journal pages directly (403 errors) and relied on search results for those details."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Palantir Form 10-K, fiscal 2025",
      "Company filing: embedding with customers, AIP bootcamps, account expansion (company statement).",
      "https://www.sec.gov/Archives/edgar/data/0001321655/000132165526000011/pltr-20251231.htm"
     ],
     [
      "Apollo documentation",
      "Company documentation on release channels and rollout constraints (company statement).",
      "https://www.palantir.com/docs/apollo/core/introduction/index.html"
     ],
     [
      "Dev versus Delta: Demystifying engineering roles at Palantir",
      "Company blog on engineering roles (company statement; page not opened).",
      "https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87"
     ],
     [
      "So you want to hire a forward deployed engineer",
      "First Round Review article on Palantir’s FDE model (third-party press).",
      "https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/"
     ],
     [
      "The Palantirization of Everything",
      "Marc Andrusko, a16z, January 2026 (investor opinion, not a rigorous study).",
      "https://a16z.com/the-palantirization-of-everything/"
     ],
     [
      "Palantir’s commercial business scales with help of AI boot camps",
      "Constellation Research coverage (analyst press).",
      "https://www.constellationr.com/insights/news/palantirs-commercial-business-scales-help-ai-boot-camps"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Resistance to platformization: Palantir in the Norwegian police",
      "Gundhus and Wathne (2024). Information, Communication & Society. Case study of a Gotham project that was not operational by its 2018 target and was ended in 2020; useful as a delivery-risk counterexample.",
      "https://doi.org/10.1080/1369118X.2024.2325533"
     ],
     [
      "In Palantir we trust? Regulation of data analysis platforms in public security",
      "Ulbricht and Egbert (2024). Big Data & Society. In-depth case study of Palantir’s platform in Hesse, Germany, relevant to governance of deployments.",
      "https://journals.sagepub.com/doi/10.1177/20539517241255108"
     ],
     [
      "Palantir Technologies: Enabling AI and Data Science Transformation for Organizations",
      "Davis (2024). INSEAD teaching case no. 6902. Business-school case on scaling AI deployments; not empirical research.",
      "https://publishing.insead.edu/case/palantir-technologies-enabling-ai-and-data-science-transformation-organizations"
     ]
    ]
   }
  ],
  "related": [
   "risk",
   "pmo-governance",
   "strategic-cascade"
  ]
 },
 "bp-nvidia": {
  "group": "bestpractices",
  "title": "Nvidia",
  "tagline": "No named framework: full-stack co-design, verification-led schedules and fabless supply planning.",
  "bp": {
   "logo": "nvidia",
   "hue": "#5E8F00",
   "mark": "Nv",
   "headline": "Co-design the full stack, verify early",
   "fw": {
    "Hybrid": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "Nvidia does not publish a named project management framework such as PMBOK, Scrum, SAFe or a formal stage-gate model. What it does describe is a full-stack approach: chips, systems, software and algorithms are developed together, with a feedback loop between silicon design, software optimization and systems engineering. Its annual report calls product transitions complex and describes a fabless model that depends on foundries such as TSMC and Samsung, long manufacturing lead times and large advance supply commitments. Public accounts of tape-out gates, internal phase reviews, CUDA release governance or sprint practice are not documented in the sources we found."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How Nvidia uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Full-stack co-design",
      "Hardware, software and systems teams work in a continuous feedback loop; each chip generation helps build the next. Nvidia’s chief scientist has said hardware and software must be planned together.",
      "Company blog (2023 to 2026); company 10-K (FY2026)"
     ],
     [
      "Verification as the schedule driver",
      "Nvidia is putting its Vera CPU into its own verification and simulation tooling (Cadence Jasper, Synopsys VCS), saying faster verification catches problems earlier and cuts costly late revisions. Chief scientist Bill Dally is quoted calling verification the long pole in the schedule.",
      "Company blog; press report (secondary)"
     ],
     [
      "Tape-out milestones",
      "Press reports state that the Rubin GPU and Vera CPU have taped out and are in fab at TSMC, with platforms on track for 2026. Internal gate criteria are not published.",
      "Press report (secondary)"
     ],
     [
      "Fabless supply risk management",
      "The 10-K lists dependence on third-party foundries, long lead times (sometimes over 12 months), non-cancellable orders placed ahead of lead times and long-term capacity commitments as risks.",
      "Company 10-K (SEC filing)"
     ],
     [
      "Scrum, SAFe, PMBOK, stage-gate",
      "No first-party evidence of company-wide adoption of a named framework.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Co-design across disciplines",
      "Chip, software and systems engineers share requirements and feedback instead of handing work over in sequence."
     ],
     [
      "Early and heavy verification",
      "Verification effort is treated as a main schedule risk, and Nvidia invests in faster simulation and formal tools to find defects before tape-out."
     ],
     [
      "Use own products to build products",
      "Nvidia reports using its own CPUs and AI methods in chip design workflows, which shortens its internal feedback cycle."
     ],
     [
      "Roadmap with launches in public",
      "Architectures such as Blackwell and Rubin are announced with expected shipment windows, which makes the roadmap an external commitment."
     ],
     [
      "Plan supply ahead of demand",
      "Capacity is secured and inventory built ahead of expected demand, accepting write-down risk."
     ],
     [
      "Platform view of software",
      "CUDA is positioned as part of one platform with the hardware, so software and chip roadmaps are coupled."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Adopt what shortens the critical path",
      "Public statements focus on tools that speed verification and design, not on a management method."
     ],
     [
      "Keep a single integrated roadmap",
      "The full-stack approach means methods are chosen to fit the coupled chip, system and software schedule, not a company-wide template."
     ],
     [
      "Share through technical forums",
      "Practices surface mainly in Hot Chips talks, EDA vendor case material and blogs, not in management publications."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Involve software early in chip decisions",
      "Nvidia’s stated co-design approach ties hardware features to software needs."
     ],
     [
      "Treat verification as a schedule risk",
      "Late bugs force re-spins that add months."
     ],
     [
      "Disclose supply risk explicitly",
      "The 10-K names lead times, commitments and concentration."
     ],
     [
      "Use your own output as a test bed",
      "Internal use creates a fast feedback loop."
     ]
    ],
    "donts": [
     [
      "Assume Nvidia uses Scrum or SAFe",
      "No first-party source says so."
     ],
     [
      "Treat press tape-out reports as gate data",
      "They confirm milestones, not the review process."
     ],
     [
      "Copy the pace without the supply position",
      "Large advance commitments carry inventory risk, as a $4.5 billion H20 charge in the 10-K shows."
     ],
     [
      "Generalize from engineering blogs",
      "They are selective and promotional."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Map the critical path",
      "Identify the longest verification or validation task and fund it first."
     ],
     [
      "Create cross-discipline feedback loops",
      "Put hardware, software and systems owners in one review rhythm."
     ],
     [
      "Dogfood your tooling",
      "Run internal workloads on your own product to find issues early."
     ],
     [
      "Write supply risk into the plan",
      "Record lead times and commitments as risks with owners."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "Evidence is moderate for engineering practice and weak for project management as such. The 10-K and company blog are first-party, but they describe strategy and tooling, not governance. Tape-out news and the Dally quote are secondary. The Siemens verification study is a vendor survey and not about Nvidia’s own process. We found no peer-reviewed study of Nvidia’s project management and could not use Google Scholar directly."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "NVIDIA Harnesses Vera CPU to Speed Up Design of Next-Generation CPUs and GPUs",
      "Company blog on verification workloads and the design feedback loop.",
      "https://blogs.nvidia.com/blog/vera-cpu-eda/"
     ],
     [
      "NVIDIA Form 10-K, fiscal 2026 (SEC)",
      "Company filing: full-stack approach, fabless model, lead times, purchase commitments.",
      "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm"
     ],
     [
      "Heeding Huang’s Law (NVIDIA blog)",
      "Company blog on Bill Dally’s Hot Chips talk about hardware and software co-design.",
      "https://blogs.nvidia.com/blog/huangs-law-dally-hot-chips"
     ],
     [
      "Nvidia’s Rubin GPU and Vera CPU taped out (Tom’s Hardware)",
      "Press report (secondary) of tape-out and fab status.",
      "https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidias-rubin-gpu-and-vera-cpu-data-center-ai-platforms-begin-tape-out-both-chips-in-fab-and-on-track-for-2026"
     ],
     [
      "The 2026 Functional Verification Study (Siemens)",
      "Vendor-run industry survey on verification and first-silicon success; not specific to Nvidia.",
      "https://blogs.sw.siemens.com/verificationhorizons/2026/09/08/the-2026-functional-verification-study/"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Does SoC Hardware Development Become Agile by Saying So: A Literature Review and Mapping Study",
      "Rautakoura and Hämäläinen (2023). ACM Transactions on Embedded Computing Systems. Reviews agile methods in SoC projects, useful context for comparable chip programs; it does not study Nvidia.",
      "https://doi.org/10.1145/3578554"
     ]
    ]
   }
  ],
  "related": [
   "risk",
   "dependencies",
   "kpi"
  ]
 },
 "bp-amd": {
  "group": "bestpractices",
  "title": "AMD",
  "tagline": "No named framework: roadmap-led chip programs and an open, CI-driven software stack.",
  "bp": {
   "logo": "amd",
   "hue": "#C8102E",
   "mark": "AMD",
   "headline": "Long roadmaps, open software releases",
   "fw": {
    "DevOps / SRE": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "AMD does not publish a named project management framework for chip development. Public material shows a multi-generation roadmap run by lead architects, with work on a core generation starting years before launch, and a fabless supply model that relies on TSMC and other third parties. For its ROCm software stack AMD documents more: GitHub pull-request workflow, public CI, nightly builds and a move to a unified build system called TheRock. We found no first-party evidence of PMBOK, SAFe, Scrum or a formal stage-gate model, and no description of internal tape-out gate reviews."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How AMD uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Multi-generation roadmap",
      "The chief architect of Zen has said he runs the Zen roadmap, with lead architects per generation, and that work on Zen 5 began years ahead of launch.",
      "Trade press interview (secondary), AnandTech 2021"
     ],
     [
      "Fabless supply model",
      "AMD uses third-party foundries for all its wafers; TSMC makes wafers for microprocessors and GPUs at 7 nm and below. Some suppliers are not bound by long-term commitments and may lengthen lead times.",
      "Company 10-K (SEC filings)"
     ],
     [
      "Open-source CI and PR workflow",
      "ROCm is developed on GitHub with pull requests, discussions for feature proposals, and CI that tests each pull request in TheRock.",
      "Company docs and engineering blog"
     ],
     [
      "Scheduled releases",
      "The ROCm 7.9 preview notes describe a shift to public release candidates, nightly builds and a fixed release cycle.",
      "Company release notes"
     ],
     [
      "Scrum, SAFe, PMBOK, stage-gate",
      "No first-party evidence of company-wide adoption.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Roadmap ownership by architects",
      "Named lead architects carry a design from planning through silicon and post-silicon work."
     ],
     [
      "Start next generation early",
      "Because projects take years, architects work on later generations in parallel with the current one."
     ],
     [
      "Respin for roadmap flexibility",
      "AMD has used refreshes such as a 3 nm Zen 5 variant to adapt the roadmap, per press interview."
     ],
     [
      "Public CI for software",
      "Each ROCm pull request is tested automatically, with nightly builds available to developers."
     ],
     [
      "Repository consolidation",
      "ROCm libraries are being merged into shared repositories to streamline development, CI and integration."
     ],
     [
      "Disclosed supply and roadmap risk",
      "The 10-K states AMD cannot guarantee its roadmap will yield products customers value, and that frequent transitions complicate supply planning."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Move toward open development",
      "AMD describes a transition to a fully open model for ROCm, using preview releases to prepare."
     ],
     [
      "Replace monolithic releases",
      "A modular build system (TheRock) replaces the earlier all-at-once release process."
     ],
     [
      "Learn from past slips",
      "Press coverage notes earlier delays, such as the 10 nm era, and the importance of meeting promised timelines; this is third-party interpretation."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Put one owner on the roadmap",
      "A named architect gives continuity across generations."
     ],
     [
      "Overlap generations",
      "Early work on later cores keeps the roadmap on time."
     ],
     [
      "Automate integration testing",
      "Per-pull-request CI catches cross-component breaks."
     ],
     [
      "Document release process publicly",
      "Public release notes build trust with developers."
     ]
    ],
    "donts": [
     [
      "Claim AMD runs a named framework",
      "No first-party source says so."
     ],
     [
      "Treat press interviews as process documents",
      "They show intent and anecdotes, not governance."
     ],
     [
      "Rely on one foundry without a plan",
      "The 10-K flags dependence on third-party capacity."
     ],
     [
      "Quote unverified release claims",
      "Some web reports about ROCm versions could not be corroborated."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Name a roadmap owner",
      "Give one person accountability across generations."
     ],
     [
      "Run overlapping tracks",
      "Start discovery for the next release while the current one ships."
     ],
     [
      "Add CI to every change",
      "Test each pull request across dependent components."
     ],
     [
      "Record supplier risk",
      "List capacity, lead time and concentration in the risk log."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "Evidence is moderate for the ROCm software process, from AMD’s own docs and blog, and thin for chip-program management, which rests on press interviews and 10-K risk language. We could not read the full AMD 10-K text (the PDF returned no text) and relied on search summaries of it. The AnandTech page could not be re-fetched, so interview claims rely on search summaries. No peer-reviewed study of AMD’s project management was found, and Google Scholar was not accessed directly."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "ROCm 7.9 Technology Preview: ROCm Core SDK and TheRock Build System",
      "AMD blog on the TheRock build system, CI and nightly builds.",
      "https://rocm.blogs.amd.com/software-tools-optimization/therock/README.html"
     ],
     [
      "ROCm 7.0.0 release notes",
      "AMD documentation on repository consolidation and public changelogs.",
      "https://rocm.docs.amd.com/en/docs-7.0.0/about/release-notes.html"
     ],
     [
      "AMD Form 10-K, fiscal 2025 (SEC)",
      "Company filing with foundry dependence and roadmap risk factors.",
      "https://www.sec.gov/Archives/edgar/data/2488/000000248826000018/amd-20251227.htm"
     ],
     [
      "AnandTech Interviews Mike Clark, AMD’s Chief Architect of Zen",
      "Trade press interview (secondary) on roadmap ownership and long timelines.",
      "https://www.anandtech.com/show/17031"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Does SoC Hardware Development Become Agile by Saying So: A Literature Review and Mapping Study",
      "Rautakoura and Hämäläinen (2023). ACM Transactions on Embedded Computing Systems. Reviews agile methods in SoC projects, useful context for comparable chip programs; it does not study AMD.",
      "https://doi.org/10.1145/3578554"
     ]
    ]
   }
  ],
  "related": [
   "risk",
   "dependencies",
   "kpi"
  ]
 },
 "bp-samsung": {
  "group": "bestpractices",
  "title": "Samsung",
  "tagline": "Six Sigma quality gates and a late shift toward agile, with little documented project method.",
  "bp": {
   "logo": "samsung",
   "hue": "#1428A0",
   "mark": "Sa",
   "headline": "Quality discipline first, agile added later",
   "fw": {
    "Stage-gate / predictive": 1,
    "Scrum / Agile": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "Samsung Electronics does not publish a named company-wide project management framework. The best-documented method is quality: Samsung rolled out Six Sigma DMAIC from 1999, and its semiconductor division publishes a quality handbook built on a PDCA cycle with ISO 9001 and IATF 16949 certification. Trade press reports a move from waterfall toward agile for Galaxy phone development, and Samsung SDS (a separate group IT company) documents its own Scrum and XP rollout. We found no first-party description of Samsung Electronics’ stage-gate model, its Value Innovation Program (VIP) internals, or its technology-node ramp governance."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How Samsung uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Six Sigma / DMAIC",
      "Rolled out from 1999 with outside consultants, then applied in manufacturing, design and support functions; thousands of projects and belt-certified staff are reported.",
      "Secondary article (iSixSigma, updated 2025); figures not independently verified"
     ],
     [
      "Quality management system",
      "Semiconductor division describes a PDCA-based QMS, process KPIs, joint improvement projects with customers and suppliers, and ISO 9001 and IATF 16949 certification.",
      "Company quality handbook and web page"
     ],
     [
      "Agile for phones",
      "Reported move from waterfall toward agile to shorten Galaxy development, with continuous testing and shorter cycles.",
      "Trade press (Techwell, 2015), not confirmed by Samsung"
     ],
     [
      "Scrum and XP (Samsung SDS)",
      "The IT services affiliate describes a phased agile rollout from 2008. This is a different company from Samsung Electronics.",
      "Samsung SDS slides and web pages (company statements)"
     ],
     [
      "Value Innovation Program (VIP)",
      "A VIP Center sits in the quality innovation organization and runs a university product-planning program. Its internal stage-gates are not documented.",
      "Samsung Newsroom Korea (company)"
     ],
     [
      "Co-innovation portfolio",
      "A case study finds Samsung runs many near-term (harvesting) and long-term (planting) innovation projects and shares early risk with external partners.",
      "Peer-reviewed case study (2019)"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "DMAIC improvement projects",
      "Define, Measure, Analyze, Improve, Control is used as a repeatable project structure for quality problems."
     ],
     [
      "PDCA quality cycle",
      "The semiconductor quality handbook frames quality management as a Plan-Do-Check-Act loop with KPIs per process."
     ],
     [
      "Certified quality systems",
      "Fabs and plants are audited against ISO 9001 and IATF 16949."
     ],
     [
      "Joint improvement projects",
      "Quality improvements are run together with customers and suppliers."
     ],
     [
      "Shorter phone cycles",
      "Trade press describes closer collaboration and continuous testing to shorten Galaxy schedules."
     ],
     [
      "Planting and harvesting portfolio",
      "Projects are balanced between short-term product payoff and long-term capability building."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Top-down campaign",
      "The Six Sigma rollout is reported to have started with top management support and mass belt training."
     ],
     [
      "Outside expertise first",
      "Samsung hired a consulting firm to introduce Six Sigma, according to the secondary article."
     ],
     [
      "Phased agile waves",
      "Samsung SDS describes starting with a few projects in 2008 and expanding in later waves."
     ],
     [
      "Partner co-innovation",
      "Early-stage risk is shared with external partners, per the 2019 case study."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Tie improvement projects to measurable KPIs",
      "The quality handbook links process KPIs to the PDCA cycle."
     ],
     [
      "Train at scale before expecting culture change",
      "Six Sigma reportedly reached about one in three employees within three years."
     ],
     [
      "Phase an agile rollout",
      "Pilot projects first, then expand in waves, as Samsung SDS describes."
     ],
     [
      "Involve customers and suppliers in improvement",
      "Joint projects are part of the published QMS."
     ]
    ],
    "donts": [
     [
      "Treat Samsung SDS agile as Samsung Electronics practice",
      "They are separate companies; evidence differs."
     ],
     [
      "Quote Six Sigma savings as proven",
      "The savings figures come from a secondary article."
     ],
     [
      "Assume a published stage-gate model",
      "None was found for Samsung Electronics."
     ],
     [
      "Generalize from Galaxy phones to every division",
      "Memory, foundry and appliances may work differently; this is not documented."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Use DMAIC for recurring defects",
      "Structure each fix as Define, Measure, Analyze, Improve, Control."
     ],
     [
      "Set process KPIs under a PDCA loop",
      "Review them on a fixed cadence."
     ],
     [
      "Roll out agile in waves",
      "Start with a few teams, learn, then widen."
     ],
     [
      "Share risk with partners early",
      "Co-fund or co-develop uncertain technology."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "Evidence is thin and mostly secondary. The strongest items are Samsung’s own semiconductor quality pages and one peer-reviewed case study on innovation management, which is about strategy more than project method. The Six Sigma figures and the Galaxy agile story come from secondary or trade sources. Samsung SDS material concerns a different company. We could not find first-party material on VIP internals, stage-gates or node ramp governance. The Springer article page redirected to a login check, so its details were taken from search-result summaries."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Samsung Semiconductor quality management",
      "Company page on certifications and quality system.",
      "https://semiconductor.samsung.com/support/quality-support/quality-management/"
     ],
     [
      "Samsung Semiconductor Quality Handbook",
      "Company handbook describing PDCA-based QMS.",
      "https://download.semiconductor.samsung.com/resources/others/quality_handbook_200508.pdf"
     ],
     [
      "How the Six Sigma DMAIC process made Samsung an industry leader (iSixSigma)",
      "Secondary article on the 1999 rollout.",
      "https://www.isixsigma.com/dmaic-methodology/how-the-six-sigma-dmaic-process-made-samsung-into-an-industry-leader/"
     ],
     [
      "Samsung Moving from Waterfall to Agile to Shorten Galaxy Development (Techwell)",
      "Trade-press report, 2015.",
      "https://techwell.com/techwell-insights/2015/08/samsung-moving-waterfall-agile-shorten-galaxy-development"
     ],
     [
      "Samsung SDS Agile Approach",
      "Affiliate company description of its agile approach.",
      "https://samsungsds.com/en/agile/agile.html"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Planting and harvesting innovation: an analysis of Samsung Electronics",
      "Jang, Lee, Kim and Choi (2019). International Journal of Quality Innovation. Qualitative case study of how Samsung manages innovation projects across their life cycle.",
      "https://link.springer.com/article/10.1186/s40887-019-0032-x"
     ]
    ]
   }
  ],
  "related": [
   "kpi",
   "risk",
   "pmo-governance"
  ]
 },
 "bp-micron": {
  "group": "bestpractices",
  "title": "Micron Technology",
  "tagline": "Phase-gated product introduction and fab program offices, documented mainly through job postings.",
  "bp": {
   "hue": "#0A6FB7",
   "mark": "Mi",
   "headline": "Phase gates from NPI to volume",
   "fw": {
    "Stage-gate / predictive": 2
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "Micron Technology, the memory-chip maker, does not publish a named project management framework. Its job postings describe phase-gated new product introduction (NPI) with Plan, Learn, Setup, Pilot and Qualify deliverables, program offices at fabs, and hand-off to manufacturing at volume ramp. Its public quality pages describe a corporate quality management system with internal audits and improvement projects. We found no first-party mention of Scrum, SAFe, PMBOK or Six Sigma, and no scholarly study of Micron’s own project practices."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How Micron uses it",
     "Evidence"
    ],
    "rows": [
     [
      "Phased NPI gates",
      "Program managers drive phase-gate deliverables (Plan, Learn, Setup, Pilot, Qualify) to reach readiness for high-volume manufacturing.",
      "Job posting (secondary to process documents)"
     ],
     [
      "Phase gate reviews",
      "Cross-functional reviews and executive updates, with inspection readiness set before each gate.",
      "Job posting"
     ],
     [
      "Fab program offices",
      "A strategic program management office tracks roadmaps, metrics, risks, scope changes and reviews to meet yield business plans.",
      "Job posting"
     ],
     [
      "Quality management system",
      "A corporate QMS group runs a roadmap, metrics, processes, training, internal audits and improvement projects; a Global Quality Management Office tracks ISO standards.",
      "Company quality page"
     ],
     [
      "Agile, SAFe, PMBOK, Six Sigma",
      "No public first-party evidence found.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Gated NPI stages",
      "Work moves through named phases with deliverables checked at each gate."
     ],
     [
      "Qualification builds",
      "Product readiness is tied to qualification builds before release."
     ],
     [
      "Program health reporting",
      "Postings describe a single source of truth for portfolio status."
     ],
     [
      "Hand-off at ramp",
      "NPI programs are handed to sustaining teams and manufacturing or supply chain at volume ramp."
     ],
     [
      "Risk and scope control",
      "Program offices identify risks with site leadership and manage changes to scope and plan."
     ],
     [
      "Benchmarking across sites",
      "Fab program staff adopt best-known methods and compare with peer sites."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Central offices, site networks",
      "A strategic program office network links sites so methods and metrics are shared."
     ],
     [
      "Quality system as backbone",
      "The corporate QMS sets processes, training and audits that programs must follow."
     ],
     [
      "Standards-driven",
      "Certification roadmaps bring new or revised standards into the QMS."
     ],
     [
      "Industry benchmarking",
      "Micron hosted a SEMI quality benchmark consortium meeting on change management and NPI risk."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Define named phases with deliverables",
      "Micron postings show gates tied to readiness for volume."
     ],
     [
      "Set readiness criteria before each gate",
      "Inspection and metrology readiness is checked ahead of reviews."
     ],
     [
      "Plan the hand-off to manufacturing",
      "Ramp hand-off is an explicit program duty."
     ],
     [
      "Audit processes internally",
      "The QMS relies on a network of internal auditors."
     ]
    ],
    "donts": [
     [
      "Treat job ads as process documents",
      "They show intent, not the actual procedure."
     ],
     [
      "Assume Six Sigma or agile use",
      "Neither appears in Micron’s public quality page."
     ],
     [
      "Reuse generic fab-ramp advice as Micron fact",
      "McKinsey’s ramp article is not about Micron."
     ],
     [
      "Ignore yield in program goals",
      "Fab program roles are framed around yield and cost targets."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Name your phases",
      "Use clear stages such as Plan, Learn, Setup, Pilot, Qualify."
     ],
     [
      "Write gate criteria",
      "List what must be ready, such as measurement and inspection, before a review."
     ],
     [
      "Create a program health view",
      "Keep one portfolio status source."
     ],
     [
      "Plan the ramp hand-off",
      "Assign who owns the product after launch."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "This page covers Micron Technology, the memory-chip maker. Evidence is weak: the phase-gate details come from recruiting job postings reached through search summaries, not from Micron process documents, and the quality page is a short general description. A generic McKinsey article on fab ramps is not about Micron and is not used as evidence. No peer-reviewed or case-study source on Micron’s project management was found."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Micron quality management systems",
      "Company page on its corporate QMS.",
      "https://www.micron.com/about/our-commitment/operating-thoughtfully/quality/quality-management-systems"
     ],
     [
      "Micron program manager job posting (Built In)",
      "Lists phase-gate deliverables for NPI.",
      "https://www.builtinla.com/job/program-manager/11697477"
     ],
     [
      "Micron Yield PMO engineer job posting (Built In)",
      "Describes a fab strategic program management office.",
      "https://www.builtinchicago.org/job/yield-pmo-engineer-spmo-strategic-program-management-office/8805139"
     ],
     [
      "SEMI: Quality Benchmark Consortium meets at Micron",
      "Industry blog on NPI and change-management risk.",
      "https://www.semi.org/en/blogs/collaborating-to-advance-quality-semi-quality-benchmark-consortium-meets-at-micron-technology"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "No peer-reviewed study found",
      "Searches of Project Management Journal, Google Scholar and other scholarly sources found no study of Micron’s own project management practices.",
      ""
     ]
    ]
   }
  ],
  "related": [
   "risk",
   "kpi",
   "pmo-governance"
  ]
 },
 "bp-cisco": {
  "group": "bestpractices",
  "title": "Cisco",
  "tagline": "SAFe and Scrum documented in Cisco IT; services sold on a lifecycle model.",
  "bp": {
   "logo": "cisco",
   "hue": "#049FD9",
   "mark": "Ci",
   "headline": "Agile at scale in IT, lifecycle in services",
   "fw": {
    "Scrum / Agile": 2,
    "SAFe / scaling": 2,
    "Kanban / flow": 1,
    "DevOps / SRE": 1,
    "Stage-gate / predictive": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "Cisco’s best-documented internal practice comes from Cisco IT, which moved large projects from waterfall to the Scaled Agile Framework (SAFe) and used Scrum with extreme programming practices on smaller ones, aiming at continuous delivery. Its customer-facing services are organized around a network lifecycle (PPDIOO: prepare, plan, design, implement, operate, optimize), which third parties simplify to Plan-Build-Manage. Cisco’s product development methodology is only mentioned in passing in public sources, and we found no public description of its phases. Company-wide adoption of one framework, PMBOK or PMI-aligned practice is not documented."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How Cisco uses it",
     "Evidence"
    ],
    "rows": [
     [
      "SAFe",
      "Subscription Billing Platform moved from waterfall to SAFe in 2015 with three agile release trains (capabilities, defects and fixes, projects). Cisco says some SAFe elements, such as the program level, can be dropped for loosely integrated components.",
      "Company IT case study (2016)"
     ],
     [
      "Scrum and XP",
      "A WebEx app for Samsung tablets used three sprints and test-driven development with continuous integration.",
      "Company IT case study (2016)"
     ],
     [
      "Kanban board",
      "Teams used a daily 15-minute meeting and a Kanban board visible to remote members.",
      "Company IT case study (2016)"
     ],
     [
      "PPDIOO lifecycle (services)",
      "Cisco’s lifecycle approach covers six phases for networks. Plan-Build-Manage is a three-phase simplification described by third-party sources, not a Cisco-defined model we could confirm.",
      "Company white paper; third-party guide (secondary)"
     ],
     [
      "Product development methodology",
      "Cisco’s Secure Development Lifecycle is described as part of its Product Development Methodology and works with both Agile and waterfall. Phases not found.",
      "Company security page seen only in a search summary (not re-verified)"
     ],
     [
      "DevOps training",
      "Cisco offers a DevOps course and certification covering CI/CD pipelines. This is a product-training offer, not proof of internal practice.",
      "Company training page (vendor marketing)"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Agile release trains",
      "Cisco IT organized the large billing platform into trains that deliver small features regularly to integration and testing."
     ],
     [
      "Sprint-based rollouts",
      "Scrum sprints of 3, 3 and 5 weeks were used for regional rollouts of the WebEx app."
     ],
     [
      "Daily short meetings",
      "One 15-minute call replaced several longer calls for distributed teams."
     ],
     [
      "Test automation",
      "Cisco reports frequent regression testing was not feasible without automation."
     ],
     [
      "Stable full-time teams",
      "Most members work full time on one team, with same-country teams preferred."
     ],
     [
      "Outcome metrics",
      "Cisco tracks on-time delivery of planned capabilities and defect measures."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Start with pilot projects",
      "Two named projects were used as the first agile cases."
     ],
     [
      "Agile for all, including the largest",
      "The stated intent was to move even large, distributed teams off waterfall."
     ],
     [
      "Tailor the framework",
      "SAFe levels may be dropped where components are loosely integrated."
     ],
     [
      "Train the people",
      "Cisco talks list Scrum Master, Product Owner and SAFe training."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Pilot on a real project first",
      "Cisco learned from the billing and WebEx cases before scaling."
     ],
     [
      "Keep teams in one country where possible",
      "Cisco saw dispersed developers act as separate teams."
     ],
     [
      "Invest in test automation",
      "Frequent regression testing depends on it."
     ],
     [
      "Tailor SAFe to the architecture",
      "Drop levels you do not need."
     ]
    ],
    "donts": [
     [
      "Assume the results transfer",
      "Cisco itself says many factors may have contributed and results are not guaranteed."
     ],
     [
      "Treat Plan-Build-Manage as a Cisco standard",
      "It comes from third-party sources."
     ],
     [
      "Equate DevNet training with internal practice",
      "The training is a vendor offer."
     ],
     [
      "Generalize from 2015 to 2016 cases",
      "Current Cisco practice is not documented here."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Move one large project to release trains",
      "Split work by type, for example features, fixes and projects."
     ],
     [
      "Use sprints for regional rollouts",
      "Sequence rollouts by region."
     ],
     [
      "Set measurable goals",
      "Track on-time delivery and defect trends before and after."
     ],
     [
      "Document lessons",
      "Record team structure and tooling lessons, as Cisco did."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "The SAFe and Scrum evidence is first-party (a 2016 Cisco IT case study, which discloses that results are Cisco’s own) plus a SAFe vendor case study. It is dated and covers a few projects in IT, not Cisco overall. The Plan-Build-Manage mapping is third-party. We found no public description of Cisco’s product development phases, no Cisco-published PMI-related content and no peer-reviewed study of Cisco’s practice."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "Cisco IT: continuous delivery and agile development (2016)",
      "Cisco’s own account of SAFe and Scrum in two IT projects.",
      "https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cs-boit-06172016-agile-development.html"
     ],
     [
      "Cisco Lifecycle Services white paper",
      "Cisco’s six-phase lifecycle approach.",
      "https://www.cisco.com/c/dam/global/es_mx/assets/serviciospartners/other_files/pdf/lifecycle_services_white_paper.pdf"
     ],
     [
      "A guide to network lifecycle management (TechTarget)",
      "Third-party mapping of Plan-Build-Manage to the six phases.",
      "https://techtarget.com/searchnetworking/tip/A-guide-to-network-lifecycle-management"
     ],
     [
      "Cisco IT: adopting agile development, a SAFe case study (Scaled Agile)",
      "Vendor case study of the same SAFe work.",
      "https://scaledagile.com/blog/topic/saas/"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "No peer-reviewed study found",
      "Searches of Project Management Journal, Google Scholar and other scholarly sources found no study of Cisco’s own project management practices.",
      ""
     ]
    ]
   }
  ],
  "related": [
   "safe",
   "scrum",
   "kanban",
   "itil"
  ]
 },
 "bp-sap": {
  "group": "bestpractices",
  "title": "SAP",
  "tagline": "Sells SAP Activate, a six-phase agile-ready method; its own internal method is not documented.",
  "bp": {
   "logo": "sap",
   "hue": "#0A6ED1",
   "mark": "SAP",
   "headline": "Activate: phased, fit-to-standard delivery",
   "fw": {
    "Hybrid": 2,
    "Scrum / Agile": 2,
    "SAFe / scaling": 1
   }
  },
  "sections": [
   {
    "t": "p",
    "x": "SAP’s main published project method is SAP Activate, which it provides to customers and partners for implementing its solutions. It has six phases (Discover, Prepare, Explore, Realize, Deploy, Run), combines fit-to-standard workshops with iterative, backlog-driven building, and can be run agile or waterfall. SAP Cloud ALM supports it with roadmap task lists, sprints and milestones. We found no source describing how SAP SE itself runs its internal development with SAFe or another scaled framework, so that is not documented here. Evidence on SAP projects in practice comes from customer case studies and academic work, mostly on ERP implementations in general."
   },
   {
    "t": "table",
    "h": "Frameworks and how they are adopted",
    "head": [
     "Framework or practice",
     "How SAP describes it",
     "Evidence"
    ],
    "rows": [
     [
      "SAP Activate phases",
      "Six phases from Discover to Run. Core delivery runs from Prepare to Deploy, and full agile sprints can be run in Explore.",
      "Company product and learning pages"
     ],
     [
      "Fit-to-standard",
      "The Explore phase uses workshops on SAP Best Practices content to find fit and capture delta requirements, which go into the backlog.",
      "Company learning pages"
     ],
     [
      "Agile or waterfall",
      "Activate is modular and can be adapted to the customer’s agile maturity. Realize builds iteratively from the backlog.",
      "Company learning pages"
     ],
     [
      "SAP Cloud ALM",
      "Generates task lists from the selected Activate roadmap and supports timelines, sprints, user stories and Gantt view.",
      "Company support portal"
     ],
     [
      "Activate with SAFe",
      "A SAP community blog discusses using Activate in a scaled agile environment (SAFe 4.6). Customers such as SBB combine Activate and SAFe.",
      "SAP community blog; vendor case study (Scaled Agile)"
     ],
     [
      "SAP SE internal SAFe or Scrum",
      "No first-party source found.",
      "Not documented"
     ]
    ]
   },
   {
    "t": "list",
    "h": "Project management practices",
    "i": [
     [
      "Phase gates with agile inside",
      "Prepare to Deploy are core phases, with a full integration and user acceptance test required before Deploy."
     ],
     [
      "Fit-to-standard workshops",
      "Start from SAP’s Best Practices and record only deltas."
     ],
     [
      "Backlog-driven build",
      "Requirements from Explore feed the product backlog that Realize works through."
     ],
     [
      "Roadmap-based task lists",
      "Cloud ALM turns the chosen roadmap into trackable tasks."
     ],
     [
      "Hypercare",
      "Sustainment and hypercare sit in the Deploy phase."
     ],
     [
      "Tailorable method",
      "Activate adapts to customer needs and agile maturity."
     ]
    ]
   },
   {
    "t": "list",
    "h": "Adoption strategy",
    "i": [
     [
      "Provide a standard method",
      "SAP ships one roadmap-based method with its products and cloud offerings."
     ],
     [
      "Tie tooling to the method",
      "Cloud ALM and the roadmap viewer carry the same guidance."
     ],
     [
      "Support scaling frameworks",
      "SAP community content shows Activate combined with SAFe for large programs."
     ],
     [
      "Teach it",
      "SAP Learning offers courses on Activate and Cloud ALM."
     ]
    ]
   },
   {
    "t": "dd",
    "h": "Dos and don’ts",
    "dos": [
     [
      "Use fit-to-standard",
      "Start from standard content to limit custom change."
     ],
     [
      "Plan full integration and acceptance testing",
      "Activate requires it before Deploy."
     ],
     [
      "Tailor to agile maturity",
      "The method is built to flex."
     ],
     [
      "Secure sponsorship and change support",
      "The ERP literature repeatedly lists management support and user training as success factors."
     ]
    ],
    "donts": [
     [
      "Treat SAP’s pages as independent evidence",
      "They are vendor material."
     ],
     [
      "Assume SAP uses SAFe internally",
      "No source found."
     ],
     [
      "Quote vendor defect figures as proof",
      "Figures in SAFe-for-SAP papers are vendor-published."
     ],
     [
      "Ignore the Run phase",
      "Sustainment is part of the method."
     ]
    ]
   },
   {
    "t": "steps",
    "h": "What a project manager can copy",
    "i": [
     [
      "Map your project to the six phases",
      "Use them as gates around agile iterations."
     ],
     [
      "Run fit-to-standard workshops",
      "Capture only deltas in the backlog."
     ],
     [
      "Load a roadmap into a tracking tool",
      "Generate tasks from it."
     ],
     [
      "Define the test and go-live gates early",
      "Integration and acceptance tests precede deployment."
     ]
    ]
   },
   {
    "t": "note",
    "h": "Source quality",
    "x": "The method description is entirely from SAP’s own pages, so it shows intended practice, not results. The scaled-agile material comes from a community blog and a SAFe vendor’s case studies. The scholarly sources study ERP and SAP implementations in general, not SAP SE’s own project management, and one is a preprint. We found no evidence about SAP SE’s internal agile adoption."
   },
   {
    "t": "links",
    "h": "Sources",
    "i": [
     [
      "SAP Activate (SAP)",
      "SAP’s product page for the methodology.",
      "https://www.sap.com/products/erp/activate-methodology.html"
     ],
     [
      "Discovering SAP Activate (SAP Learning)",
      "Phase-by-phase description.",
      "https://learning.sap.com/courses/discovering-sap-activate-agile-project-delivery/discovering-sap-activate_b99eb8ed-8a51-4975-9a29-6d3596d33bd3"
     ],
     [
      "SAP Cloud ALM for implementation (SAP Support)",
      "Tool features built around Activate roadmaps.",
      "https://support.sap.com/en/alm/sap-cloud-alm/implementation.html"
     ],
     [
      "Using SAP Activate in a scaled agile environment (SAP Community blog)",
      "Practitioner blog on combining Activate with SAFe.",
      "https://blogs.sap.com/2019/05/28/using-sap-activate-in-scaled-agile-environment/"
     ],
     [
      "Swiss Federal Railways (SBB): SAP Activate and SAFe (Scaled Agile)",
      "Vendor case study of a customer program.",
      "https://scaledagile.com/case_study/swiss-federal-railways-sbb/"
     ]
    ]
   },
   {
    "t": "links",
    "h": "Scholarly references",
    "i": [
     [
      "Success and failure factors of adopting SAP in ERP system implementation",
      "Gargeya and Brady (2005). Business Process Management Journal 11(5). Content analysis of SAP cases on what drives success and failure.",
      "https://emerald.com/insight/content/doi/10.1108/14637150510619858/full/html"
     ],
     [
      "ERP implementation: a compilation and analysis of critical success factors",
      "Finney and Corbett (2007). Business Process Management Journal. Compiles critical success factors from the ERP literature.",
      "https://www.doi.org/10.1108/14637150710752272"
     ],
     [
      "Choosing agile or plan-driven enterprise resource planning (ERP) implementations -- A study on 21 implementations from 20 companies",
      "Gren, Wong and Kristoffersson (2019 preprint; STPIS 2018 workshop). arXiv. Compares agile and plan-driven ERP implementations.",
      "https://arxiv.org/abs/1906.05220"
     ]
    ]
   }
  ],
  "related": [
   "safe",
   "scrum",
   "pmbok",
   "raid-map"
  ]
 }
});
/* Scholarly references for the earlier organizations: only items whose title, authors and venue were seen in a source. */
const BP_REFS = {
 "bp-accenture": [
  [
   "No peer-reviewed study found",
   "Searches of Project Management Journal, Google Scholar and other scholarly sources found no study of Accenture’s own project management practices.",
   ""
  ]
 ],
 "bp-adobe": [
  [
   "Reinventing Adobe",
   "Gupta, S. and Barley, L. (2014). Harvard Business School case 514-066. Teaching case on Adobe’s shift from boxed software to the Creative Cloud subscription model; relevant to its product delivery strategy, not to PM methods as such.",
   "https://store.hbr.org/product/reinventing-adobe/514066"
  ],
  [
   "Adobe in 2023: Transforming Marketing Through Digital Experience",
   "Burgelman, R. A. and Joshi, R. (2024). Stanford Graduate School of Business case SM379. Traces Adobe’s strategy and disciplined execution from 2010 to 2023; strategy-level context rather than project management practice.",
   "https://www.gsb.stanford.edu/faculty-research/case-studies/adobe-2023-transforming-marketing-through-digital-experience"
  ]
 ],
 "bp-alibaba": [
  [
   "Alibaba’s IT Platform and Electronic Commerce Synergy in Driving “Singles’ Day”",
   "Wu, J.-H., Li, Q. and Wei, K. K. (2016). Journal of Organizational Computing and Electronic Commerce, 26(3), 193-202. Interview-based case on how Alibaba’s IT platform supports the Singles’ Day event; platform and delivery context, not a PM-framework study.",
   "https://doi.org/10.1080/10919392.2016.1194050"
  ]
 ],
 "bp-amazon": [
  [
   "Disciplined innovation: a case study of the Amazon Working Backwards approach to internal corporate venturing",
   "Ates, A. and Suppayah, K. (2024). Research-Technology Management, 67(3), 23-33. Peer-reviewed case study of Amazon’s Working Backwards product-development approach, tested at a Fortune 500 energy group.",
   "https://doi.org/10.1080/08956308.2024.2326805"
  ],
  [
   "Inside Day 1: How Amazon Uses Agile Team Structures and Adaptive Practices to Innovate on Behalf of Customers",
   "Galetti, B., Golden III, J. and Brozovich, S. (SHRM People + Strategy Journal). Written by Amazon authors (not independent); describes small single-threaded agile teams and how Amazon reviews its team structures.",
   "https://www.shrm.org/executive-network/insights/people-strategy/inside-day-1-how-amazon-uses-agile-team-structures-adaptive-practices-to-innovate-behalf-customers"
  ]
 ],
 "bp-atlassian": [
  [
   "Atlassian: Sales",
   "Saucedo, Bowman and Lattin (2017). Stanford GSB case, Harvard Business Review Press (item E625). Covers how Atlassian developed and sold JIRA and built its no-touch, low-price sales model; relevant to its product delivery strategy but not to its internal project management methods.",
   "https://store.hbr.org/product/atlassian-sales/E625"
  ]
 ],
 "bp-bytedance": [
  [
   "Business Model Innovation and Experimentation in Transforming Economies: ByteDance and TikTok",
   "Ma and Hu (2021). Management and Organization Review 17(Special Issue 2), 382-388. Case note on how ByteDance experimented with business model elements in its home market before TikTok went global; strategy-level, not a study of its project management.",
   "https://www.cambridge.org/core/journals/management-and-organization-review/article/business-model-innovation-and-experimentation-in-transforming-economies-bytedance-and-tiktok/057C8387EC953C14ED10AA8996F53947"
  ]
 ],
 "bp-google": [
  [
   "Why Google Stores Billions of Lines of Code in a Single Repository",
   "Potvin and Levenberg (2016). Communications of the ACM 59, 78-87. Describes Google's monorepo and trunk-based development, which underpins how its engineering teams integrate and deliver work.",
   "https://research.google/pubs/why-google-stores-billions-of-lines-of-code-in-a-single-repository/"
  ]
 ],
 "bp-ibm": [
  [
   "Hybrid Project Management: Agile with Discipline",
   "Adelakun, Garcia, Tabaka and Ismail (2017). CONF-IRM 2017 Proceedings, AIS Electronic Library. Case study with manager interviews at the IBM Center of Excellence in Chicago, describing a hybrid of waterfall elements within an agile framework.",
   "https://aisel.aisnet.org/confirm2017/14"
  ]
 ],
 "bp-meta": [
  [
   "Continuous Deployment at Facebook and OANDA",
   "Savor, Douglas, Gentili, Williams, Beck and Stumm (2016). ICSE 2016 Companion (38th International Conference on Software Engineering), pp. 21-30. Compares Facebook’s continuous deployment with OANDA’s and reports it did not harm productivity or quality as the team and code base grew.",
   "https://dblp.dagstuhl.de/rec/conf/icse/SavorDGWBS16.html"
  ],
  [
   "Conveyor: One-Tool-Fits-All Continuous Software Deployment at Meta",
   "Grubic et al. (2023). USENIX OSDI 2023. Describes Meta’s deployment tool covering over 30,000 pipelines, most fully automated, a delivery-side view of how Meta ships software.",
   "https://usenix.org/system/files/osdi23-grubic.pdf"
  ]
 ],
 "bp-microsoft": [
  [
   "How Microsoft Builds Software",
   "Cusumano and Selby (1997). Communications of the ACM, 40(6), 53-61. Describes Microsoft’s synchronize-and-stabilize approach (milestones, daily builds) to balancing flexibility and structure in product development.",
   "https://doi.org/10.1145/255656.255698"
  ],
  [
   "Synchronize-and-stabilize: an approach for balancing flexibility and structure in software product development",
   "MIT Sloan School of Management working paper no. 3930-96 (1996), based on the book Microsoft Secrets (Cusumano and Selby, 1995). Early account of Microsoft’s product development process.",
   "https://dspace.mit.edu/handle/1721.1/2636"
  ]
 ],
 "bp-nasa": [
  [
   "History, Practices, and Future of Earned Value Management in Government: Perspectives from NASA",
   "Kwak and Anbari (2012). Project Management Journal, 43. Examines NASA’s use of earned value management and its project management training and consistency across the agency.",
   "https://journals.sagepub.com/doi/10.1002/pmj.20272"
  ],
  [
   "Organizational Behavior and Disaster: A Study of Conflict at NASA",
   "Dimitroff, Schmidt and Bond (2005). Project Management Journal, 36(2). Argues that management conflict compromised safety, part of the triple constraint, in NASA disasters.",
   "https://journals.sagepub.com/doi/abs/10.1177/875697280503600204"
  ],
  [
   "Columbia Accident Investigation Board Report, Volume I",
   "Columbia Accident Investigation Board (2003). NASA. Official investigation that gave the organizational and management causes of the Columbia accident as much weight as the physical cause.",
   "https://www.nasa.gov/wp-content/uploads/static/history/columbia/reports/CAIBreportv1.pdf"
  ]
 ],
 "bp-oracle": [
  [
   "ERP Implementation in Kuwait O&G: Issues, Problems, and Concerns",
   "Albataineh, F. (2013). In F. Albadri (Ed.), Cases on Enterprise Information Systems and Implementation Stages, IGI Global. Practitioner case by an Oracle Systems consultant on an Oracle E-Business Suite implementation; it concerns client project governance and failure risks, not Oracle's own internal practices.",
   "https://www.igi-global.com/chapter/erp-implementation-kuwait/70300"
  ]
 ],
 "bp-tencent": [
  [
   "Innovation and Agility at Tencent's WeChat",
   "Birkinshaw, J., de Diego, E., & Ke, D. L.-H. (2019). London Business School case study. Interview-based case on how a semi-independent team and a balance of bottom-up and top-down direction produced WeChat.",
   "https://publishing.london.edu/cases/innovation-and-agility-at-tencents-wechat-cs-19-013/"
  ],
  [
   "Effective Organizational Improvisation in Information Systems Development: Insights from the Tencent Messaging System Development",
   "Du, W., Wu, J., Liu, S., & Hackney, R. A. (2018/2019). Information & Management. Case study proposing a four-phase model of continuous iteration between improvisational search and build in Tencent's messaging products.",
   ""
  ],
  [
   "What Enables a Chinese Firm to Create New-to-the-World Innovations?",
   "Murmann, J. P., & Zhu, J. (2021). Strategy Science. Historical case study of intrafirm competition between Tencent's QQ and WeChat teams.",
   "https://doi.org/10.1287/stsc.2021.0142"
  ]
 ],
 "bp-toyota": [
  [
   "Toyota's Principles of Set-Based Concurrent Engineering",
   "Sobek, D. K. II, Ward, A. C., & Liker, J. K. (1999). MIT Sloan Management Review. Explains how Toyota keeps design options open and narrows them gradually to speed vehicle development.",
   "https://sloanreview.mit.edu/article/toyotas-principles-of-setbased-concurrent-engineering"
  ],
  [
   "The Toyota Way in Services: The Case of Lean Product Development",
   "Liker, J. K., & Morgan, J. M. (2006). Academy of Management Perspectives. Argues that Toyota's product development system offers lessons for lean in services and knowledge work.",
   "https://conformabledecoders.media.mit.edu/courses/2023/decoders2.0/Papers/David%20Sadat/The%20Toyota%20Way%20in%20Services_The%20Case%20of%20Lean%20Product%20Development.pdf"
  ]
 ]
};
Object.entries(BP_REFS).forEach(([id, i]) => TOPICS[id].sections.push({t: "links", h: "Scholarly references", i}));
/* ===== end round 3 ===== */

/* List the organizations alphabetically everywhere (sidebar, overview, matrix, previous/next). */
{
  const bp=Object.keys(TOPICS).filter(k=>TOPICS[k].group==="bestpractices")
    .sort((a,b)=>TOPICS[a].title.localeCompare(TOPICS[b].title,"en",{sensitivity:"base"}));
  const saved=bp.map(k=>[k,TOPICS[k]]);
  bp.forEach(k=>delete TOPICS[k]);
  saved.forEach(([k,t])=>{TOPICS[k]=t;});
}
