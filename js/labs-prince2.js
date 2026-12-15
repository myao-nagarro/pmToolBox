"use strict";
/* ---------- PRINCE2 page: the seven processes and the roles as one interactive diagram ----------
   The drawing is this toolbox's own simplified layout of the PRINCE2 process model. It uses the AXELOS/PeopleCert diagram reproduced by pr2.dk
   (August 2019, based on the 2017 edition) and the process pages of prince2.wiki as references for the order of the processes and the names of
   their activities, without copying either. Activity names follow prince2.wiki, which does not state its edition and appears to follow
   PRINCE2 7; several names differ from the 2017 diagram. The descriptions are this toolbox's own words.
   Which role leads, takes part in, or is told about each activity is this toolbox's summary of the role descriptions, not an official table:
   check it against the PRINCE2 manual. PRINCE2® is a registered trade mark of AXELOS Limited, now PeopleCert. */
const P2P = p => p[LANG === "zh" ? 1 : 0];
const P2T = {
  hint: ["Pick a role to see how it relates to each process and activity, and select a process to open its activities. Everything stays on this screen.", "选择一个角色，查看它与各流程和活动的关系；选择一个流程即可展开它的活动。所有内容都显示在这一屏之内。"],
  roles: ["Role", "角色"],
  view: ["View", "视图"], vDiagram: ["Diagram", "图示"], vTable: ["Table", "表格"], tAct: ["Activity", "活动"], tAll: ["All processes", "全部流程"],
  tHint: ["Every activity with how each role is involved. Pick a role to highlight its column, collapse or expand a process, and select an activity to read its description.", "列出每项活动以及各角色的参与方式。选择角色可高亮其所在列，可折叠或展开流程，选择活动可阅读其说明。"],
  tLg: ["● Leads  ○ Takes part  · Informed", "● 主导  ○ 参与  · 知情"],
  aria: ["PRINCE2 process diagram. Each process is a button.", "PRINCE2 流程图。每个流程都是一个按钮。"],
  activities: ["Activities", "活动"], purpose: ["Purpose", "目的"], outputs: ["Key products", "主要成果"], trigger: ["Starts when", "何时开始"],
  leads: ["Led by", "主要负责"], takes: ["Takes part", "参与"], informed: ["Informed", "知情"],
  L: ["Leads", "主导"], C: ["Takes part", "参与"], I: ["Informed", "知情"], N: ["Not involved", "不涉及"],
  lg: ["Leads: accountable for or carries out the activity. Takes part: gives input, reviews or approves. Informed: receives the result. Numbers give the usual order; 2.a and 2.b happen at the same time or are alternatives.", "主导：对该活动负责或执行该活动。参与：提供输入、评审或批准。知情：接收结果。编号表示通常的顺序；2.a 与 2.b 表示同时进行或可相互替代。"],
  badge: ["Number of activities in this process that the role leads, takes part in or is told about.", "该角色在此流程中主导、参与或知情的活动数量。"],
  pick: ["Pick a process.", "请选择一个流程。"], clear: ["Clear", "清除"], next: ["Next process", "下一个流程"], prev: ["Previous process", "上一个流程"],
  inProc: ["In this process", "在本流程中"], roleHere: ["{r} in this process", "{r}在本流程中"], rolePlay: ["What {r} does across the process model", "{r}在整个流程模型中的作用"],
  who: ["Who is involved", "谁参与"], process: ["Process", "所属流程"], openAct: ["Open an activity", "打开一项活动"], none: ["Not involved in any activity of this process.", "不涉及本流程的任何活动。"],
  mxLg: ["X marks how the selected role is involved in at least one activity of the process. Hover an X for the number of activities; select a process to see them.", "X 表示所选角色至少在该流程的一项活动中以相应方式参与。把鼠标悬停在 X 上可看到活动数量；选择流程可查看具体活动。"], mxProc: ["Process", "流程"], mxCell: ["{r}: {l} ({n} of {t} activities)", "{r}：{l}（{t} 项活动中的 {n} 项）"], 
  flow: ["Flow", "流转"], countLine: ["leads {l}, takes part {c}, informed {i}", "主导 {l}，参与 {c}，知情 {i}"],
  note: ["Roles and activity names are a summary for learning; check them against the PRINCE2 manual.", "角色和活动名称是为学习而作的归纳，请对照 PRINCE2 手册核实。"],
  stage_pre: ["Pre-project", "项目前期"], stage_init: ["Initiation stage", "启动阶段"], stage_del: ["Delivery stages", "交付阶段"], stage_fin: ["Final stage", "最终阶段"], stage_all: ["Throughout the project", "贯穿整个项目"]
};
const P2S = (k, v) => { const s = P2P(P2T[k]); return v ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s; };
/* Roles inside the project management team. */
const P2_ROLES = [
  { id: "EX", n: ["Executive", "执行人"], w: ["Owns the business case, chairs the Project Board and is the single point of accountability for the project.", "负责商业论证，主持项目委员会，是项目唯一的问责人。"],
    k: ["Decides at every Board authorization; appoints the Project Manager and keeps the business justification valid.", "在每个委员会授权点做出决定；任命项目经理，并确保商业理由持续成立。"] },
  { id: "SU", n: ["Senior User", "高级用户"], w: ["Speaks for the people who will use the products and realize the benefits; specifies the need and checks the products meet it.", "代表将使用成果并实现收益的人；说明需要，并检查成果是否满足需要。"],
    k: ["Provides user requirements and acceptance criteria and takes part in Board decisions.", "提供用户需求和验收标准，并参与委员会决策。"] },
  { id: "SS", n: ["Senior Supplier", "高级供应商"], w: ["Speaks for those who design, build and supply the products; commits supplier resources.", "代表设计、构建和供应成果的一方；承诺供应方资源。"],
    k: ["Confirms that plans and products are technically feasible and that resources are available.", "确认计划和成果在技术上可行，且资源可用。"] },
  { id: "PM", n: ["Project Manager", "项目经理"], w: ["Runs the project day to day within the tolerances the Board sets, and reports to the Board.", "在委员会设定的容差内负责项目的日常管理，并向委员会汇报。"],
    k: ["Leads most management activities: planning, controlling the stage, reporting and closing.", "主导大多数管理活动：规划、控制阶段、汇报和收尾。"] },
  { id: "TM", n: ["Team Manager", "团队经理"], w: ["Leads the specialist team that delivers work packages and reports progress to the Project Manager.", "带领专业团队交付工作包，并向项目经理汇报进展。"],
    k: ["Leads Managing Product Delivery and supports planning and work package control.", "主导“管理产品交付”，并支持规划和工作包控制。"] },
  { id: "PA", n: ["Project Assurance", "项目保证"], w: ["Gives an independent check, for the Board, that the project is on track, and that products and records are sound.", "为委员会提供独立检查，确认项目进展正常、成果和记录可靠。"],
    k: ["Reviews plans, products and documents and advises the Board; it does not run the project.", "评审计划、成果和文件并向委员会提供建议；不负责运行项目。"] },
  { id: "PS", n: ["Project Support", "项目支持"], w: ["Provides administration, configuration management and help with tools and records for the Project Manager.", "为项目经理提供行政、配置管理以及工具和记录方面的帮助。"],
    k: ["Keeps the logs, registers, plans and records up to date.", "保持日志、登记册、计划和记录为最新。"] },
  { id: "CA", n: ["Change Authority", "变更授权人"], w: ["Decides on requests for change, within the limits the Board delegates.", "在委员会授权的限度内，对变更请求做出决定。"],
    k: ["Is consulted when changes are assessed and corrective actions are decided.", "在评估变更和决定纠正措施时被征求意见。"] }
];
/* Processes in flow order. st: lifecycle band. */
const P2_PROC = [
  { id: "SU", c: "SU", n: ["Starting up a Project", "启动项目"], st: "pre",
    p: ["Decide, quickly and cheaply, whether there is a viable and worthwhile project before committing to initiation.", "在投入启动之前，快速且低成本地判断是否存在一个可行且值得做的项目。"],
    o: ["Project brief with the outline business case, project product description, project approach, team structure and the initiation stage plan.", "含有初步商业论证、项目产品描述、项目方法、团队结构和启动阶段计划的项目简报。"],
    t: ["A project mandate from corporate, programme management or the customer.", "来自企业、项目集管理层或客户的项目授权书（mandate）。"] },
  { id: "DP", c: "DP", n: ["Directing a Project", "指导项目"], st: "all",
    p: ["Lets the Project Board stay accountable by making the key decisions and keeping control, while the Project Manager manages day to day.", "让项目委员会通过做出关键决策和保持控制来承担责任，而日常管理交给项目经理。"],
    o: ["Board decisions: authority to initiate, to deliver, to start each stage or exception plan, and to close; ad hoc direction between them.", "委员会的决定：批准启动、批准交付、批准每个阶段或例外计划，以及批准收尾；两者之间的临时指导。"],
    t: ["It runs from the start of the project until closure; the Board acts at defined decision points and when the Project Manager escalates.", "它从项目开始一直持续到收尾；委员会在规定的决策点以及项目经理上报时采取行动。"] },
  { id: "IP", c: "IP", n: ["Initiating a Project", "初始化项目"], st: "init",
    p: ["Lay a firm foundation so that everyone understands what the project must deliver, why, how, at what cost and who decides, before major spending.", "在大笔支出之前打好基础，让所有人都明白项目要交付什么、为什么、如何做、成本多少以及由谁决策。"],
    o: ["The project initiation documentation (PID): full business case, project plan, management approaches, controls, team structure and role descriptions.", "项目初始化文档（PID）：完整的商业论证、项目计划、管理方法、控制措施、团队结构和角色说明。"],
    t: ["The Board authorizes initiation.", "委员会批准启动。"] },
  { id: "CS", c: "CS", n: ["Controlling a Stage", "控制阶段"], st: "del",
    p: ["The Project Manager assigns work, watches progress, deals with issues and risks, reports to the Board and acts to keep the stage within tolerance.", "项目经理分配工作、监控进展、处理问题和风险、向委员会汇报，并采取行动使阶段保持在容差之内。"],
    o: ["Authorized work packages, highlight reports, updated registers, issue reports and, if tolerance is forecast to be exceeded, an exception report.", "已批准的工作包、亮点报告、更新后的登记册、问题报告，以及在预测将超出容差时的例外报告。"],
    t: ["The Board authorizes a stage (or an exception plan); it repeats for every delivery stage.", "委员会批准一个阶段（或例外计划）；每个交付阶段都会重复。"] },
  { id: "MP", c: "MP", n: ["Managing Product Delivery", "管理产品交付"], st: "del",
    p: ["Controls the link between the Project Manager and the Team Manager: the work is accepted, carried out and handed back to the agreed quality and tolerance.", "控制项目经理与团队经理之间的衔接：工作被接受、执行，并按约定的质量和容差交还。"],
    o: ["Approved products, checkpoint reports, quality records and the notice that a work package is complete.", "经批准的成果、检查点报告、质量记录，以及工作包已完成的通知。"],
    t: ["The Project Manager authorizes a work package.", "项目经理批准一个工作包。"] },
  { id: "SB", c: "SB", n: ["Managing a Stage Boundary", "管理阶段边界"], st: "del",
    p: ["Gives the Board enough information to judge the stage just ended, approve the next one and confirm that the project is still justified.", "为委员会提供足够的信息，以评判刚结束的阶段、批准下一阶段，并确认项目仍然合理。"],
    o: ["End stage report, next stage plan or exception plan, and the updated project plan and business case.", "阶段结束报告、下一阶段计划或例外计划，以及更新后的项目计划和商业论证。"],
    t: ["The end of a stage is approaching, or an exception has been raised.", "阶段临近结束，或提出了例外。"] },
  { id: "CP", c: "CP", n: ["Closing a Project", "收尾项目"], st: "fin",
    p: ["Confirms acceptance of the project product, hands it over, reviews how the project went and closes it in an orderly way, including an early close.", "确认项目产品已被接受、完成移交、回顾项目成效，并有序收尾，包括提前终止。"],
    o: ["End project report, lessons report, follow-on action recommendations and the closure recommendation to the Board.", "项目结束报告、经验教训报告、后续行动建议，以及向委员会提出的收尾建议。"],
    t: ["The project end is approaching, or the Board calls for premature closure.", "项目临近结束，或委员会要求提前收尾。"] }
];
/* Activities: [id, process, [name], [description], "ROLE:LEVEL ..."]. Level: L leads, C takes part, I informed. */
const P2_ACT_RAW = [
  ["su1", "SU", ["Appoint the Executive and the Project Manager", "任命执行人和项目经理"], ["Commissioning (corporate, programme management or the customer) names the Executive, who appoints the Project Manager. Both must be in place before any planning.", "委托方（企业、项目集管理层或客户）任命执行人，再由执行人任命项目经理。在开始任何规划之前，这两人必须就位。"], "EX:L PM:C"],
  ["su2", "SU", ["Capture previous lessons", "收集既往经验教训"], ["Gather lessons from earlier, similar projects so that this one starts with what is already known.", "收集以往类似项目的经验教训，使本项目从已有知识起步。"], "PM:L EX:C PS:C"],
  ["su3", "SU", ["Design and appoint the project management team", "设计并任命项目管理团队"], ["Decide who fills the Board, assurance, change authority and support roles, and appoint them.", "确定由谁担任委员会、保证、变更授权和支持角色，并予以任命。"], "EX:L PM:C SU:C SS:C PS:C"],
  ["su4", "SU", ["Prepare the outline business case and project product description", "编制初步商业论证和项目产品描述"], ["Set out in outline why the project is worth doing, and describe the project product and what will make it acceptable.", "概要说明为何值得做这个项目，并描述项目产品以及使其可被接受的标准。"], "EX:L PM:C SU:C"],
  ["su5", "SU", ["Select the project approach and assemble the project brief", "选择项目方法并汇编项目简报"], ["Choose how the work will be done (for example build or buy, agile or predictive) and pull the brief together.", "选择工作的方式（例如自建或采购、敏捷或预测型），并汇编项目简报。"], "PM:L EX:C SU:C SS:C"],
  ["su6", "SU", ["Plan the initiation stage", "规划启动阶段"], ["Write the plan for the initiation stage that the Board will be asked to authorize.", "编写将提请委员会批准的启动阶段计划。"], "PM:L EX:C PS:C"],
  ["dp1", "DP", ["Authorize initiation", "批准启动"], ["The Board agrees to move into initiation, on the strength of the project brief and the initiation stage plan.", "委员会依据项目简报和启动阶段计划，同意进入启动。"], "EX:L SU:C SS:C PM:C PA:C"],
  ["dp2", "DP", ["Authorize the project", "批准项目"], ["After reviewing the project initiation documentation, the Board confirms the project is justified and gives authority to deliver it.", "委员会在评审项目初始化文档后，确认项目合理并授权交付。"], "EX:L SU:C SS:C PM:C PA:C"],
  ["dp3", "DP", ["Authorize a stage or exception plan", "批准阶段计划或例外计划"], ["At each stage boundary the Board reviews progress and the business case, then approves the next stage plan, or an exception plan after a forecast tolerance breach.", "在每个阶段边界，委员会评审进展和商业论证，然后批准下一阶段计划，或在预测容差将被突破时批准例外计划。"], "EX:L SU:C SS:C PM:C PA:C"],
  ["dp4", "DP", ["Give ad hoc direction", "给予临时指导"], ["Between decision points the Board gives guidance, answers escalations and decides on the Project Manager’s requests, such as a change or a forecast breach.", "在决策点之间，委员会提供指导、处理上报事项，并对项目经理的请求（如变更或预测的突破）做出决定。"], "EX:L SU:C SS:C PM:C PA:C"],
  ["dp5", "DP", ["Authorize project closure", "批准项目收尾"], ["Once the product is accepted, the Board confirms that the objectives were met (or that closing early is right) and agrees follow-on actions and benefit reviews.", "项目产品被接受后，委员会确认目标已达成（或提前收尾是正确的），并同意后续行动和收益评审。"], "EX:L SU:C SS:C PM:C PA:C"],
  ["ip1", "IP", ["Agree the tailoring requirements", "商定裁剪要求"], ["Adapt PRINCE2 to the size, risk and context of this project, and agree the tailoring with the Board and assurance.", "根据本项目的规模、风险和环境裁剪 PRINCE2，并与委员会和保证角色商定。"], "PM:L EX:C PA:C"],
  ["ip2", "IP", ["Agree the management approaches", "商定管理方法"], ["Define how risk, issues and change, quality, communication, benefits and other aspects will be managed; the Board approves them.", "确定风险、问题与变更、质量、沟通、收益等方面的管理方式，并由委员会批准。"], "PM:L EX:C SU:C SS:C PA:C PS:C CA:C"],
  ["ip3", "IP", ["Set up the project controls", "建立项目控制措施"], ["Decide how the project will be controlled: reporting, decision making, the delivery method and the tolerances at each level.", "确定项目如何受控：汇报、决策、交付方式以及各层级的容差。"], "PM:L EX:C PA:C PS:C"],
  ["ip4", "IP", ["Prepare the project plan", "编制项目计划"], ["Plan the timescale, resources and cost of the whole project, using product-based planning, for the Board to approve.", "采用基于产品的规划，为整个项目规划时间、资源和成本，供委员会批准。"], "PM:L SU:C SS:C TM:C PA:C PS:C"],
  ["ip5", "IP", ["Prepare the full business case", "编制完整商业论证"], ["Update the outline business case with the time, cost and risk now known, so that the Board can judge whether the project is justified.", "根据现已明确的时间、成本和风险更新初步商业论证，让委员会判断项目是否合理。"], "EX:L PM:C SU:C"],
  ["ip6", "IP", ["Assemble the project initiation documentation", "汇编项目初始化文档", ], ["Gather the approaches, plan, business case and controls into the PID: the agreement between the Project Manager and the Board.", "把各项方法、计划、商业论证和控制措施汇编成 PID，即项目经理与委员会之间的约定。"], "PM:L EX:C PA:C PS:C"],
  ["ip7", "IP", ["Request project authorization", "申请项目授权"], ["Ask the Board for authority to deliver, handing it the full business case, the PID and the plan.", "向委员会申请交付授权，并提交完整的商业论证、PID 和计划。"], "PM:L EX:I SU:I SS:I PA:C"],
  ["cs1", "CS", ["Authorize a work package", "批准工作包"], ["Give a Team Manager the go-ahead for a defined piece of work, with its products, quality criteria, tolerances and reporting.", "批准团队经理开展一项明确的工作，包括其成果、质量标准、容差和汇报要求。"], "PM:L TM:C PS:C"],
  ["cs2", "CS", ["Review work package status", "审查工作包状态"], ["Check each work package’s progress against the plan, usually through checkpoint reports.", "对照计划检查每个工作包的进展，通常通过检查点报告进行。"], "PM:L TM:C PS:C"],
  ["cs3", "CS", ["Receive completed work packages", "接收完成的工作包"], ["Confirm that finished products meet their quality criteria, and update the records and the stage plan.", "确认完成的成果符合其质量标准，并更新记录和阶段计划。"], "PM:L TM:C PA:C PS:C"],
  ["cs4", "CS", ["Review stage status", "审查阶段状态"], ["Compare actual progress, cost and risk with the stage plan and tolerances, and decide whether action is needed.", "把实际的进度、成本和风险与阶段计划及容差相比较，并判断是否需要采取行动。"], "PM:L PS:C"],
  ["cs5", "CS", ["Capture issues and risks", "记录问题和风险"], ["Record each new issue or risk, assess its impact and decide who deals with it.", "记录每个新的问题或风险，评估其影响，并确定由谁处理。"], "PM:L TM:C PA:C PS:C CA:C"],
  ["cs6", "CS", ["Take corrective action", "采取纠正措施"], ["Deal with deviations that can be handled within the stage tolerances.", "处理可在阶段容差之内解决的偏差。"], "PM:L TM:C PS:C CA:C"],
  ["cs7", "CS", ["Escalate issues and risks", "上报问题和风险"], ["When a tolerance is forecast to be breached, raise it to the Board with options and a recommendation, usually as an exception report.", "当预测容差将被突破时，连同备选方案和建议向委员会上报，通常以例外报告的形式。"], "PM:L EX:C SU:C SS:C PA:C"],
  ["cs8", "CS", ["Report highlights", "报告亮点", ], ["Summarize the stage’s progress, issues, risks and forecasts for the Board in a highlight report.", "用亮点报告向委员会概述阶段的进展、问题、风险和预测。"], "PM:L EX:I SU:I SS:I PS:C"],
  ["mp1", "MP", ["Accept a work package", "接受工作包"], ["The Team Manager and the Project Manager agree what is to be delivered, the constraints and the reporting; the Team Manager plans the work.", "团队经理与项目经理就交付内容、约束和汇报方式达成一致，团队经理据此规划工作。"], "TM:L PM:C PS:C"],
  ["mp2", "MP", ["Execute a work package", "执行工作包"], ["The team builds the products, manages its own risks and issues and keeps the Project Manager informed.", "团队构建成果，管理自身的风险和问题，并让项目经理保持知情。"], "TM:L PA:C PM:I"],
  ["mp3", "MP", ["Evaluate a work package", "评估工作包"], ["The Team Manager checks progress against the work package and reports it, for example in a checkpoint report.", "团队经理对照工作包检查进展并上报，例如通过检查点报告。"], "TM:L PM:I PA:C"],
  ["mp4", "MP", ["Notify work package completion", "通知工作包完成"], ["Confirm that the products are approved and tell the Project Manager that the work package is complete.", "确认成果已获批准，并通知项目经理工作包已完成。"], "TM:L PM:C PS:I"],
  ["sb1", "SB", ["Prepare the next stage plan", "编制下一阶段计划"], ["Plan the next stage with product-based planning, with help from Team Managers and specialists.", "采用基于产品的规划来规划下一阶段，团队经理和专家提供帮助。"], "PM:L TM:C SU:C SS:C PA:C PS:C"],
  ["sb2", "SB", ["Prepare the exception plan", "编制例外计划"], ["When the stage or project is forecast to leave tolerance, produce a plan that replaces the rest of the current plan.", "当阶段或项目预测将超出容差时，编制一份替代当前计划剩余部分的计划。"], "PM:L EX:C SU:C SS:C TM:C PS:C"],
  ["sb3", "SB", ["Update the project plan", "更新项目计划"], ["Record what the stage achieved and revise the forecasts for the rest of the project.", "记录阶段取得的成果，并修订项目剩余部分的预测。"], "PM:L PS:C"],
  ["sb4", "SB", ["Update the business case", "更新商业论证"], ["Reflect changes in cost, benefits and risk, and check that the business justification still holds.", "反映成本、收益和风险的变化，并检查商业理由是否依然成立。"], "PM:L EX:C SU:C"],
  ["sb5", "SB", ["Evaluate the stage", "评估阶段"], ["Compare the stage with its plan and write the end stage report with the lessons learned.", "把阶段与其计划相比较，并编写含有经验教训的阶段结束报告。"], "PM:L PA:C PS:C"],
  ["sb6", "SB", ["Request the next stage", "申请下一阶段"], ["Ask the Board to close the current stage and authorize the next, with the end stage report and the next stage or exception plan.", "连同阶段结束报告和下一阶段计划（或例外计划），请求委员会结束当前阶段并批准下一阶段。"], "PM:L EX:I SU:I SS:I PA:C"],
  ["cp1", "CP", ["Prepare planned closure", "准备计划内收尾"], ["Check that all products are complete, close the logs, archive records and draft the closure notification.", "检查所有成果均已完成，关闭日志，归档记录，并起草收尾通知。"], "PM:L TM:C PA:C PS:C"],
  ["cp2", "CP", ["Prepare premature closure", "准备提前收尾"], ["If the Board stops the project early, salvage what has value and decide what to finish or make safe.", "如果委员会提前终止项目，就保全有价值的成果，并决定哪些要完成或妥善处理。"], "PM:L EX:C PS:C"],
  ["cp3", "CP", ["Confirm project acceptance", "确认项目验收"], ["Hand the products over to those who will operate and maintain them, and confirm acceptance and follow-on actions.", "把成果移交给运营和维护方，并确认验收和后续行动。"], "PM:L SU:C SS:C TM:C PS:C"],
  ["cp4", "CP", ["Evaluate the project", "评估项目"], ["Assess how the project performed against its plans and baselines, and write the end project report and the lessons report.", "对照计划和基线评估项目的表现，并编写项目结束报告和经验教训报告。"], "PM:L EX:C SU:C PS:C"],
  ["cp5", "CP", ["Request project closure", "申请项目收尾"], ["Tell the Board what was achieved and ask it to authorize closure.", "向委员会说明取得的成果，并请求批准收尾。"], "PM:L EX:I SU:I SS:I PA:C"]
];
/* Order of the activities within a process, as this toolbox reads it: a letter marks activities that happen at the same time or are alternatives. */
const P2_NO = { su1: "1", su2: "2.a", su3: "2.b", su4: "3.a", su5: "3.b", su6: "4", dp1: "1", dp2: "2", dp3: "3.a", dp4: "3.b", dp5: "4",
  ip1: "1", ip2: "2.a", ip3: "2.b", ip4: "3", ip5: "4", ip6: "5", ip7: "6", cs1: "1", cs2: "2.a", cs3: "2.b", cs5: "2.c", cs4: "3", cs6: "4.a", cs7: "4.b", cs8: "5",
  mp1: "1", mp2: "2.a", mp3: "2.b", mp4: "3", sb1: "1.a", sb2: "1.b", sb3: "2.a", sb4: "2.b", sb5: "3", sb6: "4", cp1: "1.a", cp2: "1.b", cp3: "2", cp4: "3", cp5: "4" };
const p2Key = no => no.split(".").map((x, i) => i ? x.charCodeAt(0) : +x);
const P2_ACT = P2_ACT_RAW.map(([id, proc, n, d, r]) => ({ id, proc, no: P2_NO[id], n, d, r: Object.fromEntries(r.split(" ").map(x => x.split(":"))) }));
const p2Proc = id => P2_PROC.find(p => p.id === id), p2Role = id => P2_ROLES.find(r => r.id === id), p2Act = id => P2_ACT.find(a => a.id === id);
const p2ActsOf = pid => P2_ACT.filter(a => a.proc === pid).sort((a, b) => { const x = p2Key(a.no), y = p2Key(b.no); return x[0] - y[0] || (x[1] || 0) - (y[1] || 0); });
const p2An = a => `${a.no} ${P2P(a.n)}`;
const p2Count = (role, pid) => { const c = { L: 0, C: 0, I: 0 }; p2ActsOf(pid).forEach(a => { const l = a.r[role]; if (l) c[l]++; }); return c; };
const p2Level = (role, pid) => { const c = p2Count(role, pid); return c.L ? "L" : c.C ? "C" : c.I ? "I" : "N"; };
const p2Wrap = (s, max) => { if (LANG === "zh" || s.length <= max) return [s]; const out = []; let cur = ""; s.split(" ").forEach(w => { if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }); if (cur) out.push(cur); return out; };
const p2Text = (x, y, s, max, cls) => { const lines = p2Wrap(s, max), y0 = y - (lines.length - 1) * 9; return `<text class="${cls || ""}" x="${x}" y="${y0}" text-anchor="middle" dominant-baseline="central">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? 18 : 0}">${esc(l)}</tspan>`).join("")}</text>`; };
const p2Node = (id, x, y, w, h, max) => { const p = p2Proc(id), cx = x + w / 2, cy = y + h / 2;
  return `<g class="p2-n p2-${id}" data-p2="${id}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(P2P(p.n))}"><title>${esc(P2P(p.n))}</title><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${id === "DP" ? 20 : 16}"/>${p2Text(cx, cy, P2P(p.n) + (LANG === "zh" ? "" : ""), max)}<g class="p2-bd" data-bd="${id}" transform="translate(${x + w - 6},${y + 4})"><circle r="11"/><text text-anchor="middle" dominant-baseline="central"></text></g></g>`; };
function p2HTML(s) {
  const line = (a, b, c, d, m) => `<path class="p2-ar" d="M${a} ${b}L${c} ${d}" ${m ? 'marker-end="url(#p2Ah)"' : ""}/>`;
  const band = (x, w, k) => `<rect class="p2-band" x="${x}" y="20" width="${w}" height="312" rx="18"/><text class="p2-bl" x="${x + 10}" y="38">${esc(P2S("stage_" + k))}</text>`;
  const svg = `<svg class="p2-svg" viewBox="0 0 800 340" role="group" aria-label="${esc(P2S("aria"))}">
    <defs><marker id="p2Ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="p2-ah"/></marker></defs>
    ${band(8, 140, "pre")}${band(154, 174, "init")}${band(334, 292, "del")}${band(632, 160, "fin")}
    ${[80, 242, 410, 554, 712].map(x => `<path class="p2-dp" d="M${x} 92V150"/>`).join("")}
    ${line(136, 181, 170, 181, 1)}${line(314, 181, 350, 181, 1)}${line(470, 181, 494, 181, 1)}${line(614, 181, 648, 181, 1)}
    <path class="p2-ar" d="M520 150Q480 108 440 150" marker-end="url(#p2Ah)"/>
    <path class="p2-ar" d="M410 212V252" marker-start="url(#p2Ah)" marker-end="url(#p2Ah)"/>
    ${p2Node("DP", 20, 52, 760, 40, 60)}${p2Node("SU", 24, 150, 112, 62, 12)}${p2Node("IP", 170, 150, 144, 62, 14)}${p2Node("CS", 350, 150, 120, 62, 12)}${p2Node("SB", 494, 150, 120, 62, 12)}${p2Node("CP", 648, 150, 128, 62, 12)}${p2Node("MP", 350, 252, 120, 62, 12)}
  </svg>`;
  const roles = `<div class="p2-rolebar"><span class="p2-rl">${esc(P2S("roles"))}</span><div class="seg p2-roles" role="group" aria-label="${esc(P2S("roles"))}">${P2_ROLES.map(r => `<button type="button" class="p2-role" data-p2r="${r.id}" aria-pressed="${r.id === "EX"}">${esc(P2P(r.n))}</button>`).join("")}</div></div>`;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="prince2" class="p2"><p class="sec-sub">${esc(P2S("hint"))}</p>${roles}
    <div class="p2-grid"><div class="p2-left"><div class="p2-wrap">${svg}</div><div class="p2-acts" aria-live="polite"></div><p class="p2-lg">${esc(P2S("lg"))}</p></div><div class="p2-panel" aria-live="polite"></div></div>
    <div class="p2-tblw" hidden></div>
    <div class="p2-viewbar"><span class="p2-rl">${esc(P2S("view"))}</span><div class="seg p2-views" role="group" aria-label="${esc(P2S("view"))}"><button type="button" data-p2v="diagram" aria-pressed="true">${esc(P2S("vDiagram"))}</button><button type="button" data-p2v="table" aria-pressed="false">${esc(P2S("vTable"))}</button></div></div></div></section>`;
}
const p2LvlTxt = l => P2S(l);
const p2Chip = (a, role, sel) => { const l = role ? (a.r[role] || "N") : ""; return `<button type="button" class="chip p2-act${l ? " lv-" + l : ""}" data-p2a="${a.id}" aria-pressed="${sel === a.id}">${esc(p2An(a))}${l && l !== "N" ? `<span class="p2-tag">${esc(p2LvlTxt(l))}</span>` : ""}</button>`; };
/* Lifecycle position of a process: four segments (pre-project, initiation, delivery, final), lit where the process runs, plus the stage name */
const p2Stage = p => { const ks = ["pre", "init", "del", "fin"]; return `<span class="p2-stg"><span class="p2-seg" aria-hidden="true">${ks.map(k => `<i class="${p.st === "all" || p.st === k ? "on" : ""}" title="${esc(P2S("stage_" + k))}"></i>`).join("")}</span><span class="p2-stn">${esc(P2S("stage_" + p.st))}</span></span>`; };
function p2Table(box) {
  const S = box.__s, role = S.r, procs = P2_PROC;
  const mark = l => l === "L" ? "●" : l === "C" ? "○" : l === "I" ? "·" : "";
  const rr = role && p2Role(role), rdesc = rr ? `<div class="p2-rd" aria-live="polite"><h3>${esc(P2P(rr.n))}</h3><p>${esc(P2P(rr.w))}</p><p>${esc(P2P(rr.k))}</p></div>` : "";
  const head = `<tr><th scope="col" class="p2-t-a">${esc(P2S("tAct"))}</th>${P2_ROLES.map(r => `<th scope="col" class="${r.id === role ? "me" : ""}"><button type="button" class="p2-rb" data-p2r="${r.id}">${esc(P2P(r.n))}</button></th>`).join("")}</tr>`;
  const rows = procs.map(p => `<tr class="p2-grp p2-${p.id}"><th scope="rowgroup" colspan="${P2_ROLES.length + 1}"><div class="p2-gh"><button type="button" class="p2-gb" data-p2c="${p.id}" aria-expanded="${!S.c.has(p.id)}"><span class="p2-chev" aria-hidden="true"></span><b>${p.c}</b> ${esc(P2P(p.n))}</button>${p2Stage(p)}</div></th></tr>` + (S.c.has(p.id) ? "" : p2ActsOf(p.id).map(a => {
    const open = S.x.has(a.id);
    return `<tr class="p2-ar-row p2-${p.id}"><th scope="row" class="p2-t-a"><button type="button" class="p2-rb" data-p2x="${a.id}" aria-expanded="${open}">${esc(p2An(a))}</button>${open ? `<p class="p2-t-d">${esc(P2P(a.d))}</p>` : ""}</th>${P2_ROLES.map(r => { const l = a.r[r.id] || ""; return `<td class="${r.id === role ? "me" : ""}${l ? " lv-" + l : ""}" title="${esc(P2P(r.n) + ": " + P2S(l || "N"))}">${l ? `<span aria-hidden="true">${mark(l)}</span><span class="sr">${esc(P2S(l))}</span>` : `<span class="sr">${esc(P2S("N"))}</span>`}</td>`; }).join("")}</tr>`;
  }).join(""))).join("");
  box.querySelector(".p2-tblw").innerHTML = `<p class="sec-sub">${esc(P2S("tHint"))}</p>${rdesc}<div class="p2-tw"><table class="p2-tbl"><colgroup><col class="p2-c0">${P2_ROLES.map(() => "<col>").join("")}</colgroup><thead>${head}</thead><tbody>${rows}</tbody></table></div><div class="p2-fh" hidden></div><p class="p2-lg">${esc(P2S("tLg"))}</p>`;
  p2Float();
}
/* Floating header: a copy of the header row is fixed under the site header while the table is scrolled past it (works even where CSS sticky is blocked) */
function p2Float() {
  const w = document.querySelector(".p2-tblw:not([hidden])"), fh = w && w.querySelector(".p2-fh"); if (!fh) return;
  const tbl = w.querySelector(".p2-tbl"), th = tbl.tHead, top = (document.querySelector(".top") || { offsetHeight: 56 }).offsetHeight;
  const tr = tbl.getBoundingClientRect(), hr = th.getBoundingClientRect(), tw = tbl.parentNode, on = window.innerWidth >= 700 && tw.scrollWidth <= tw.clientWidth + 1 && hr.top < top - 1 && tr.bottom > top + hr.height;
  fh.hidden = !on; if (!on) return;
  if (fh.__w !== tr.width || !fh.firstChild) { fh.__w = tr.width; fh.innerHTML = `<table class="p2-tbl" aria-hidden="true"><colgroup>${[...th.rows[0].cells].map(c => `<col style="width:${c.getBoundingClientRect().width}px">`).join("")}</colgroup>${th.outerHTML}</table>`; fh.querySelectorAll("button").forEach(b => b.tabIndex = -1); }
  fh.style.cssText = `left:${tr.left}px;top:${top}px;width:${tr.width}px`;
}
window.addEventListener("scroll", p2Float, { passive: true }); window.addEventListener("resize", p2Float);
function p2Draw(box) {
  if (box.__s.view === "table") { p2Table(box); }
  box.querySelector(".p2-grid").hidden = box.__s.view === "table"; box.querySelector(".p2-tblw").hidden = box.__s.view !== "table";
  box.querySelectorAll("[data-p2v]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.p2v === (box.__s.view || "diagram"))));
  box.querySelector(".p2-rolebar").querySelectorAll("[data-p2r]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.p2r === (box.__s.r || ""))));
  if (box.__s.view === "table") return;
  const S = box.__s, role = S.r, pr = S.p && p2Proc(S.p), ac = S.a && p2Act(S.a);
  box.querySelectorAll(".p2-n").forEach(n => {
    const id = n.dataset.p2, lv = role ? p2Level(role, id) : "";
    n.setAttribute("aria-pressed", String(id === S.p || (ac && ac.proc === id)));
    n.classList.remove("lv-L", "lv-C", "lv-I", "lv-N"); if (lv) n.classList.add("lv-" + lv);
    const bd = n.querySelector(".p2-bd");
    if (role) { const c = p2Count(role, id), t = c.L + c.C + c.I; bd.classList.toggle("on", t > 0); bd.querySelector("text").textContent = String(t); bd.querySelector("title") || bd.insertAdjacentHTML("afterbegin", `<title>${esc(P2S("badge"))}</title>`); } else bd.classList.remove("on");
  });
  box.querySelectorAll("[data-p2r]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.p2r === (role || ""))));
  const strip = box.querySelector(".p2-acts"), lg = box.querySelector(".p2-lg");
  lg.hidden = !role;
  const procSel = pr || (ac && p2Proc(ac.proc));
  strip.innerHTML = procSel ? `<h3>${esc(P2P(procSel.n))}: ${esc(P2S("activities"))}</h3><div class="p2-chips">${p2ActsOf(procSel.id).map(a => p2Chip(a, role, S.a)).join("")}</div>` : `<p class="venn-hint">${esc(P2S("pick"))}</p>`;
  const panel = box.querySelector(".p2-panel");
  strip.className = "p2-acts" + (procSel ? " p2-" + procSel.id : ""); panel.className = "p2-panel" + (procSel ? " p2-" + procSel.id : "");
  const roleBtn = id => `<button type="button" class="chip tonal p2-rel" data-p2r="${id}">${esc(P2P(p2Role(id).n))}</button>`;
  const lvlRow = a => P2_ROLES.map(r => { const l = a.r[r.id] || "N"; return `<div class="p2-lr lv-${l}${r.id === role ? " me" : ""}"><dt><button type="button" class="p2-rb" data-p2r="${r.id}">${esc(P2P(r.n))}</button></dt><dd>${esc(P2S(l))}</dd></div>`; }).join("");
  let h = "";
  if (ac) {
    const p = p2Proc(ac.proc);
    h = `<p class="pl-no"><button type="button" class="chip tonal p2-rel" data-p2="${p.id}">${esc(P2P(p.n))}</button></p><h3>${esc(p2An(ac))}</h3><p>${esc(P2P(ac.d))}</p><h4>${esc(P2S("who"))}</h4><dl class="p2-lv">${lvlRow(ac)}</dl>`;
  } else if (pr) {
    const lead = P2_ROLES.filter(r => p2Count(r.id, pr.id).L), take = P2_ROLES.filter(r => !p2Count(r.id, pr.id).L && p2Count(r.id, pr.id).C);
    const i = P2_PROC.indexOf(pr);
    const mine = role ? `<h4>${esc(P2S("roleHere", { r: P2P(p2Role(role).n) }))}</h4>${p2ActsOf(pr.id).filter(a => a.r[role]).length ? `<ul class="p2-mine">${p2ActsOf(pr.id).filter(a => a.r[role]).map(a => `<li class="lv-${a.r[role]}"><button type="button" class="p2-rb" data-p2a="${a.id}">${esc(p2An(a))}</button><span>${esc(P2S(a.r[role]))}</span></li>`).join("")}</ul>` : `<p>${esc(P2S("none"))}</p>`}` : "";
    h = `<p class="pl-no"><span class="p2-code">${esc(pr.c)}</span></p><h3>${esc(P2P(pr.n))}</h3><p>${esc(P2P(pr.p))}</p>
      <dl class="pl-d"><div><dt>${esc(P2S("trigger"))}</dt><dd>${esc(P2P(pr.t))}</dd></div><div><dt>${esc(P2S("outputs"))}</dt><dd>${esc(P2P(pr.o))}</dd></div>
      <div><dt>${esc(P2S("leads"))}</dt><dd>${lead.map(r => roleBtn(r.id)).join(" ")}</dd></div>${take.length ? `<div><dt>${esc(P2S("takes"))}</dt><dd>${take.map(r => roleBtn(r.id)).join(" ")}</dd></div>` : ""}</dl>${mine}
      <div class="pl-nav"><button type="button" class="btn small outlined" data-p2-move="-1">${esc(P2S("prev"))}</button><button type="button" class="btn small tonal" data-p2-move="1">${esc(P2S("next"))}</button></div>`;
  } else if (role) {
    const r = p2Role(role);
    const cols = [["L", "leads"], ["C", "takes"], ["I", "informed"]];
    const cell = (p, lv) => { const c = p2Count(role, p.id), n = c[lv], tot = p2ActsOf(p.id).length;
      return `<td class="${n ? "on" : ""}" title="${esc(P2S("mxCell", { r: P2P(r.n), l: P2S(lv), n, t: tot }))}">${n ? `<span aria-hidden="true">X</span><span class="sr">${esc(P2S("mxCell", { r: P2P(r.n), l: P2S(lv), n, t: tot }))}</span>` : ""}</td>`; };
    h = `<h3>${esc(P2P(r.n))}</h3><p>${esc(P2P(r.w))}</p><p>${esc(P2P(r.k))}</p><h4>${esc(P2S("rolePlay", { r: P2P(r.n) }))}</h4>
      <div class="p2-mxw"><table class="p2-mx"><thead><tr><th scope="col">${esc(P2S("mxProc"))}</th>${cols.map(([lv, k]) => `<th scope="col">${esc(P2S(k))}</th>`).join("")}</tr></thead>
      <tbody>${P2_PROC.map(p => `<tr><th scope="row"><button type="button" class="p2-rb" data-p2="${p.id}"><b>${p.c}</b> ${esc(P2P(p.n))}</button></th>${cols.map(([lv]) => cell(p, lv)).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="p2-note">${esc(P2S("mxLg"))}</p>`;
  } else h = `<p class="venn-hint">${esc(P2S("hint"))}</p><p class="p2-note">${esc(P2S("note"))}</p>`;
  panel.innerHTML = h + ((pr || ac) ? `<p class="p2-clear"><button type="button" class="btn small outlined" data-p2-clear>${esc(P2S("clear"))}</button></p>` : "");
}
function p2Init(root) { root.querySelectorAll(".p2").forEach(b => { if (!b.__i) { b.__i = 1; b.__s = { p: null, a: null, r: "EX", view: "diagram", c: new Set(), x: new Set() }; p2Draw(b); } }); }
document.addEventListener("click", e => {
  const box = e.target.closest && e.target.closest(".p2"); if (!box) return;
  const t = e.target.closest("[data-p2],[data-p2a],[data-p2r],[data-p2-move],[data-p2-clear],[data-p2v],[data-p2c],[data-p2x]"); if (!t) return;
  const S = box.__s;
  if (t.dataset.p2v) S.view = t.dataset.p2v;
  else if (t.dataset.p2c) { S.c.has(t.dataset.p2c) ? S.c.delete(t.dataset.p2c) : S.c.add(t.dataset.p2c); }
  else if (t.dataset.p2x) { S.x.has(t.dataset.p2x) ? S.x.delete(t.dataset.p2x) : S.x.add(t.dataset.p2x); }
  else if (t.dataset.p2r !== undefined) S.r = t.dataset.p2r;
  else if (t.dataset.p2Clear !== undefined) { S.p = null; S.a = null; S.r = "EX"; }
  else if (t.dataset.p2Move !== undefined) { const i = P2_PROC.findIndex(x => x.id === S.p); S.p = P2_PROC[(i + +t.dataset.p2Move + P2_PROC.length) % P2_PROC.length].id; S.a = null; }
  else if (t.dataset.p2a) { const a = p2Act(t.dataset.p2a); S.p = a.proc; S.a = S.a === a.id ? null : a.id; }
  else if (t.dataset.p2) { S.a = null; S.p = S.p === t.dataset.p2 && t.classList.contains("p2-n") ? null : t.dataset.p2; }
  p2Draw(box);
});
document.addEventListener("keydown", e => {
  const box = e.target.closest && e.target.closest(".p2"); if (!box) return;
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("p2-n")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  else if (e.key === "Escape" && (box.__s.a || box.__s.p)) { if (box.__s.a) box.__s.a = null; else box.__s.p = null; p2Draw(box); }
});
