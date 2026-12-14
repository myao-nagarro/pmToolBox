"use strict";
/* ---------- Waterfall as a philosophy, and the V-Model framework ----------
   The Waterfall page moves to the Philosophy category and is rebuilt on the Agile page's pattern (what, why, how, dos and don'ts,
   frameworks that apply it, sources). Its roles and artefacts move to the new V-Model page in Frameworks, which follows the Scrum page's
   pattern (roles, the structure, artefacts, principles, anti-patterns, sources). Applied to English data at load and to Chinese in i18n-apply.js.
   Texts are pairs [English, Chinese] (class PhPair from philosophy.js). Explanations are this toolbox's own summary of the commonly taught
   description; the sources were chosen as primary or well known, and their links or DOIs were checked to resolve. */
const PW = {
  intro: ph("Waterfall is a plan-driven philosophy: understand and agree the whole of the work first, then carry it out phase by phase, checking at a gate before moving on. It treats change as something to control rather than welcome. It is called waterfall because the work flows down through the phases like water over steps. Royce’s 1970 paper is often named as its source, although he presented the simple sequence as a risky starting point (see the note below). Frameworks such as the V-Model, PRINCE2 and the predictive approach of the PMBOK Guide put the philosophy into practice.",
    "瀑布是一种以计划驱动的理念：先把全部工作理解清楚并达成一致，再按阶段逐步执行，每个阶段在关口处检查后才进入下一阶段。它把变化视为需要控制的对象，而不是需要欢迎的对象。之所以叫瀑布，是因为工作像水一样逐级流经各个阶段。人们常把 Royce 1970 年的论文视为其来源，不过他把这种简单的顺序流程当作有风险的起点（见下方说明）。V 模型、PRINCE2 以及《PMBOK 指南》的预测型方法等框架，都是把这一理念付诸实践的方式。"),
  why: { h: ph("Why it exists", "为何需要它"), i: [
    [ph("When the future is knowable", "当未来可以预知时"), ph("If requirements are stable and well understood, careful up-front planning is the cheapest way to avoid rework.", "如果需求稳定且被充分理解，事先周密计划是避免返工成本最低的办法。")],
    [ph("Where change is physically costly", "当变更的代价很高时"), ph("In construction, hardware and safety-critical systems, rework after building can be very expensive or impossible, so thinking first pays.", "在建筑、硬件和安全关键系统中，建成之后再返工可能代价极高甚至不可能，所以先想清楚是值得的。")],
    [ph("Where contracts and audit need a fixed scope", "当合同和审计需要固定范围时"), ph("Fixed-price contracts, procurement rules and regulators ask for an agreed scope, approvals and documents.", "固定价格合同、采购规则和监管机构都要求有已商定的范围、审批和文档。")],
    [ph("Where specialists work in turn", "当专家需要依次介入时"), ph("A sequence lets analysts, architects, builders and testers each work in their own phase, with documents as the handoff.", "按顺序推进，让分析师、架构师、建造者和测试人员各自在自己的阶段工作，以文档作为交接。")],
    [ph("Roots", "渊源"), ph("Large engineering and defense projects of the 1950s to 1970s, described by Benington (1956) and Royce (1970), shaped the model.", "20 世纪 50 至 70 年代的大型工程和国防项目塑造了这一模型，Benington（1956）和 Royce（1970）都曾对其作过描述。")]] },
  how: { h: ph("How to apply it", "如何落实"), i: [
    [ph("Agree the scope first", "先商定范围"), ph("Settle scope and success measures with the sponsor and customer before design starts.", "在设计开始前，与发起人和客户确定范围和成功标准。")],
    [ph("Write testable requirements and baseline them", "编写可测试的需求并建立基线"), ph("Get them approved, so that scope, schedule and cost have an agreed starting point.", "取得批准，使范围、进度和成本有一个已商定的起点。")],
    [ph("Plan the whole work", "规划全部工作"), ph("Break it down, schedule it, set a budget, list the risks and define gates with entry and exit criteria.", "对其进行分解、排定进度、设定预算、列出风险，并用准入和准出标准定义关口。")],
    [ph("Design before you build", "先设计再建造"), ph("Review the design at a gate with named approvers.", "由指定的批准人在关口处评审设计。")],
    [ph("Plan verification early", "尽早规划验证工作"), ph("Write test plans alongside the requirements and design. This is the idea behind the V-Model.", "在编写需求和设计的同时编写测试计划。这正是 V 模型背后的思想。")],
    [ph("Control change", "控制变更"), ph("Send every change through a change board and update the baseline when it is approved.", "每项变更都经变更委员会处理，批准后更新基线。")],
    [ph("Build, integrate and test against the design", "按设计建造、集成和测试"), ph("Check each phase at its gate before the next starts.", "在每个阶段的关口检查，通过后才开始下一阶段。")],
    [ph("Hand over and learn", "交接并总结"), ph("Obtain acceptance, hand over to operations and record lessons learned.", "取得验收，移交运维，并记录经验教训。")]] },
  dos: [
    [ph("Make requirements testable", "让需求可测试"), ph("A requirement that cannot be checked cannot be accepted.", "无法检验的需求就无法验收。")],
    [ph("Plan testing and acceptance early", "尽早规划测试和验收"), ph("Test design done with the requirements finds gaps while they are cheap to fix.", "与需求同步进行的测试设计，能在修正成本还低时发现缺口。")],
    [ph("Keep gates meaningful", "让关口真正有意义"), ph("Name the approver and the exit criteria, and be willing to say no.", "指明批准人和准出标准，并敢于说“不”。")],
    [ph("Keep traceability", "保持可追溯性"), ph("Link each requirement to its design element and test case.", "把每项需求与其设计要素和测试用例关联起来。")],
    [ph("Build in feedback where you can", "尽可能内建反馈"), ph("Royce himself recommended iterating between adjacent phases, involving the customer and building a pilot first.", "Royce 本人就建议在相邻阶段之间迭代、让客户参与，并先做一个试点版本。")]],
  donts: [
    [ph("Do not use it for unclear or fast-changing needs", "不要把它用于不清晰或快速变化的需求"), ph("Consider agile, incremental delivery or a hybrid instead.", "可以考虑敏捷、增量交付或混合式做法。")],
    [ph("Do not let gates become paperwork", "不要让关口沦为文书工作"), ph("A gate nobody can fail adds delay without adding control.", "无人能够否决的关口只会增加延误，而不会增强控制。")],
    [ph("Do not leave all testing to the end", "不要把全部测试都留到最后"), ph("Late testing is where misunderstandings in requirements surface at the highest cost.", "测试过晚，需求中的误解会在代价最高的时候才暴露出来。")],
    [ph("Do not treat the baseline as untouchable", "不要把基线当作不可触碰"), ph("Have a change process that works, so that real changes are handled rather than ignored.", "要有行之有效的变更流程，让真正的变更得到处理而不是被忽视。")],
    [ph("Do not claim that waterfall means no iteration", "不要声称瀑布就是没有迭代"), ph("The sequence is a plan, and many waterfall projects loop back between phases.", "顺序只是计划，许多瀑布项目在阶段之间也会回头迭代。")]],
  note: ph("The phases, principles, strengths and limits are the commonly taught description of waterfall. The explanations of why and how, and the dos and don’ts, are this toolbox’s own summary rather than quotations. Compare them with the sources below before relying on them.",
    "阶段、原则、优势和局限是瀑布的常见教学描述。关于“为何”“如何”以及应做和不应做的说明，是本工具箱自行归纳，并非引用原文。在依据这些内容行事之前，请对照下面的来源核实。"),
  frameworks: { h: ph("Frameworks and practices that apply it", "落实它的框架和实践"), first: [
    [ph("V-Model", "V 模型"), ph("The framework that makes the sequence work: it pairs each design phase with a matching test level, so test planning starts early. See the V-Model page.", "让这种顺序行之有效的框架：它把每个设计阶段与相应的测试层级配对，使测试规划尽早开始。详见 V 模型页面。")]],
    more: [
      [ph("PRINCE2", "PRINCE2"), ph("A stage-based method built on business justification and tolerances; its management stages end with a decision to continue, and it can be tailored for agile delivery.", "一种基于商业论证和容差的分阶段方法；各管理阶段以“是否继续”的决策结束，并可裁剪以适应敏捷交付。")],
      [ph("PMBOK Guide", "PMBOK 指南"), ph("PMI’s Guide covers predictive, adaptive and hybrid delivery; its predictive approach resembles waterfall.", "PMI 的指南涵盖预测型、适应型和混合式交付；其预测型方法与瀑布相近。")]] },
  extraSources: [
    [ph("NASA Systems Engineering Handbook", "NASA 系统工程手册"), ph("NASA’s guide to a life cycle of phases separated by formal reviews, a well-documented example of sequential, gated engineering.", "NASA 关于以正式评审分隔各阶段的生命周期的指南，是顺序式、带关口的工程方法的一个有据可查的例子。"), "https://www.nasa.gov/reference/systems-engineering-handbook/"]]
};

const PV = {
  title: ph("V-Model", "V 模型"),
  tagline: ph("A framework that pairs each development phase with a matching test level, planned at the same time, to run sequential projects with verification and validation built in.", "一种把每个开发阶段与相应测试层级配对、并同步规划的框架，使顺序式项目内建验证与确认。"),
  intro: ph("The V-model arranges a project as a V. On the left arm, requirements and designs are defined from the whole system down to its parts. At the bottom the parts are built. On the right arm they are integrated and checked, from the parts back up to the whole. Each test level on the right is planned when its matching document on the left is written, so test planning starts early. It is the best-known way to run a waterfall-style project with verification and validation built in, and is common in systems engineering and in safety-related or regulated work. The framework gives the structure and the checks; the Waterfall philosophy gives the reasons for working this way.",
    "V 模型把项目安排成一个 V 字形。在左臂，需求和设计从整个系统逐级定义到各个组成部分；在底部，各部分被构建出来；在右臂，它们被集成并接受检查，从部分逐级回到整体。右臂的每个测试层级，都在其对应的左臂文档编写时就开始规划，所以测试规划从很早就开始。它是运行瀑布式项目并内建验证与确认的最知名方式，常见于系统工程以及与安全相关或受监管的工作。该框架提供结构和检查，瀑布理念则提供这样工作的理由。"),
  levels: { h: ph("Phases and matching test levels", "阶段与对应的测试层级"), head: [ph("Left arm: what is defined", "左臂：定义的内容"), ph("Right arm: how it is checked", "右臂：如何检查"), ph("Checked against", "检查依据")], rows: [
    [ph("User or business requirements", "用户或业务需求"), ph("Acceptance testing", "验收测试"), ph("The user need and the contract", "用户需求和合同")],
    [ph("System requirements and specification", "系统需求与规格"), ph("System testing", "系统测试"), ph("The system specification", "系统规格说明")],
    [ph("Architecture (high-level design)", "架构（概要设计）"), ph("Integration testing", "集成测试"), ph("The architecture and its interfaces", "架构及其接口")],
    [ph("Detailed (module) design", "详细（模块）设计"), ph("Unit or component testing", "单元或组件测试"), ph("The module design", "模块设计")],
    [ph("Implementation (the bottom of the V)", "实现（V 的底部）"), ph("Reviews of code or construction", "对代码或构建的评审"), ph("Standards and the detailed design", "标准和详细设计")]] },
  steps: { h: ph("How a project moves through the V", "项目如何走过这个 V"), i: [
    [ph("1. Agree the user requirements", "1. 商定用户需求"), ph("Write the acceptance tests with them.", "同时编写验收测试。")],
    [ph("2. Specify the system", "2. 明确系统规格"), ph("Write the system test plan from the specification.", "依据规格说明编写系统测试计划。")],
    [ph("3. Design the architecture", "3. 设计架构"), ph("Write the integration test plan for the interfaces.", "为接口编写集成测试计划。")],
    [ph("4. Design the modules", "4. 设计模块"), ph("Write the unit tests for each module.", "为每个模块编写单元测试。")],
    [ph("5. Build", "5. 构建"), ph("Implement the modules at the bottom of the V.", "在 V 的底部实现各模块。")],
    [ph("6. Climb the right arm", "6. 攀升右臂"), ph("Run unit, integration, system and acceptance tests in turn, each against its matching left-arm document.", "依次运行单元、集成、系统和验收测试，每一级都对照其对应的左臂文档。")],
    [ph("7. Trace defects back", "7. 把缺陷追溯回去"), ph("A failure on the right arm points to the matching left-arm document, which may need correcting.", "右臂上的失败会指向对应的左臂文档，该文档可能需要纠正。")]] },
  pillars: { h: ph("Principles", "原则"), i: [
    [ph("Verification", "验证"), ph("“Are we building the product right?” Checking work against its specification, from unit tests up to system tests.", "“我们是否把产品做对了？”依据规格说明检查工作成果，从单元测试到系统测试。")],
    [ph("Validation", "确认"), ph("“Are we building the right product?” Checking the result against what users need, mainly in acceptance testing.", "“我们做的是不是对的产品？”对照用户的需要检查结果，主要在验收测试中进行。")],
    [ph("Plan tests when you write the requirement", "写需求时就规划测试"), ph("Each right-arm test level is designed alongside its left-arm document, which exposes unclear requirements early.", "右臂的每个测试层级都与其左臂文档同步设计，从而尽早暴露不清晰的需求。")],
    [ph("Traceability in both directions", "双向可追溯"), ph("Every requirement links to a design element and a test, and every test links back to a requirement.", "每项需求都关联到一个设计要素和一项测试，每项测试也都能追溯到某项需求。")],
    [ph("Tailor the V", "裁剪 V 模型"), ph("The number of levels and the documents depend on the size and risk of the project.", "层级的数量和文档取决于项目的规模和风险。")]] },
  variants: { h: ph("Variations", "变体"), i: [
    [ph("Systems engineering Vee", "系统工程中的 Vee 图"), ph("Forsberg and Mooz (1991) drew the Vee for system development: decomposition and definition on the left, integration and verification on the right.", "Forsberg 和 Mooz（1991）为系统开发画出了 Vee 图：左侧是分解与定义，右侧是集成与验证。")],
    [ph("V-Modell XT", "V-Modell XT"), ph("The German federal government’s process model, built on the same pairing of development and checking, with defined roles, products and tailoring.", "德国联邦政府的过程模型，建立在同样的开发与检查配对之上，并定义了角色、产品和裁剪方式。")],
    [ph("W-model", "W 模型"), ph("A common extension that adds testing activities alongside every development activity, so that reviews start with the first document.", "一种常见的扩展，在每项开发活动旁增加测试活动，让评审从第一份文档开始。")]] },
  fits: { h: ph("When it fits", "适用场景"), i: [
    [ph("Good fit", "适合"), ph("Stable requirements, safety-related or regulated work, systems engineering, and projects where checking and traceability matter more than speed of change.", "需求稳定、与安全相关或受监管的工作、系统工程，以及检查和可追溯比应对变化的速度更重要的项目。")],
    [ph("Watch out", "注意"), ph("Uncertain or fast-changing needs. Consider incremental delivery, or an agile approach with a V-shaped check at release.", "需求不确定或快速变化时，可考虑增量交付，或在发布时加入 V 形检查的敏捷做法。")]] },
  anti: { h: ph("Common anti-patterns", "常见反模式"), i: [
    [ph("Testing only at the end", "只在最后才测试"), ph("Designing tests when coding ends throws away the point of the V: finding unclear requirements early.", "等编码结束才设计测试，就丢掉了 V 模型的要义：尽早发现不清晰的需求。")],
    [ph("The V as a one-way waterfall", "把 V 当作单向瀑布"), ph("If defects found on the right arm never lead to corrections on the left arm, the V is a straight line.", "如果右臂发现的缺陷从不引发对左臂的纠正，V 就只是一条直线。")],
    [ph("Skipping levels under schedule pressure", "进度紧张时跳过层级"), ph("Cutting unit or integration testing pushes defects up to acceptance, where they cost more.", "削减单元或集成测试，会把缺陷推到验收阶段，那里的代价更高。")],
    [ph("No traceability", "没有可追溯性"), ph("Nobody can show which requirement a test covers, or which tests a change affects.", "没有人能说明某项测试覆盖了哪项需求，或某项变更影响了哪些测试。")],
    [ph("Left-arm documents nobody reviews", "无人评审的左臂文档"), ph("Tests built on an unreviewed specification may check the wrong thing.", "基于未经评审的规格说明所设计的测试，可能检查的是错误的东西。")]] },
  note: ph("The pairing of phases with test levels is the commonly taught description of the V-model, for example in the ISTQB glossary and in systems engineering guides such as NASA’s. The number and names of the levels vary between sources. The roles and key artefacts on this page moved here from the Waterfall page. The anti-patterns are this toolbox’s own judgement.",
    "把阶段与测试层级配对，是 V 模型的常见教学描述，例如 ISTQB 术语表和 NASA 等系统工程指南中都是如此。不同来源中层级的数量和名称有所不同。本页的角色和主要工件是从瀑布页面移过来的。反模式是本工具箱自己的判断。"),
  sources: [
    [ph("NASA Systems Engineering Handbook", "NASA 系统工程手册"), ph("NASA’s guide to the systems engineering life cycle, which shows development decomposed on one side and verification and validation on the other.", "NASA 关于系统工程生命周期的指南，其中一侧是逐级分解的开发，另一侧是验证与确认。"), "https://www.nasa.gov/reference/systems-engineering-handbook/"],
    [ph("V-model (ISTQB Glossary)", "V 模型（ISTQB 术语表）"), ph("The testing community’s definition of the V-model and its test levels.", "测试界对 V 模型及其测试层级的定义。"), "https://glossary.istqb.org/en_US/term/v-model"]],
  refs: [
    [ph("Forsberg, K. and Mooz, H. (1991). The Relationship of System Engineering to the Project Cycle. INCOSE International Symposium, 1(1).", "Forsberg, K. 和 Mooz, H.（1991）。The Relationship of System Engineering to the Project Cycle。INCOSE 国际研讨会，1(1)。"), ph("Presents the Vee view of system development.", "提出系统开发的 Vee 视图。"), "https://doi.org/10.1002/j.2334-5837.1991.tb01484.x"],
    [ph("Boehm, B. W. (1984). Verifying and Validating Software Requirements and Design Specifications. IEEE Software, 1(1).", "Boehm, B. W.（1984）。Verifying and Validating Software Requirements and Design Specifications。《IEEE Software》，1(1)。"), ph("The source of the usual short definitions of verification and validation.", "对验证和确认的常用简短定义的出处。"), "https://doi.org/10.1109/MS.1984.233702"],
    [ph("Royce, W. W. (1970). Managing the Development of Large Software Systems. Proceedings of IEEE WESCON.", "Royce, W. W.（1970）。Managing the Development of Large Software Systems。IEEE WESCON 会议论文集。"), ph("The sequential model that the V-model refines; Royce also calls for planning tests early.", "V 模型所改进的顺序模型；Royce 同样主张尽早规划测试。"), ""]]
};
const PV_COMPARE = [
  ph("V-Model", "V 模型"), "v-model",
  ph("Systems and safety-related work with stable requirements and strong verification needs", "需求稳定、验证要求高的系统和与安全相关的工作"),
  ph("Sequential phases, each paired with a matching test level planned at the same time", "顺序推进的阶段，每个阶段都与同步规划的相应测试层级配对"),
  ph("Project manager, architect, test manager, independent verification and validation", "项目经理、架构师、测试经理、独立验证与确认"),
  ph("Formal change control against the baselines", "依据基线的正式变更控制")];


/* V-Model column of "Roles across frameworks" (replaces the Waterfall column; same row order). */
const PV_ROLEMAP = {
  label: ph("V-Model", "V 模型"),
  rows: [
    ph("Sponsor or customer who approves the requirements, funds each level and owns acceptance", "发起人或客户，批准需求、为各层级提供资金并负责验收"),
    ph("Steering committee or review board that signs off each level of the V", "指导委员会或评审委员会，为 V 模型的每个层级签字确认"),
    ph("≈ Business analysts and user representatives, who write the requirements and the acceptance tests that check them", "≈ 业务分析师和用户代表，负责编写需求以及用于检验需求的验收测试"),
    ph("Contractor or vendor project lead named in the contract", "合同中指定的承包商或供应商项目负责人"),
    ph("Project manager", "项目经理"),
    ph("– Not defined; a process group or quality office may set the method", "– 未定义；可由流程组或质量办公室制定方法"),
    ph("Level lead (requirements, architecture, design, build, or one of the test levels)", "层级负责人（需求、架构、设计、构建，或某一测试层级）"),
    ph("Analysts, designers and developers down the left arm; testers up the right arm, each level paired with its tests", "V 形左侧的分析师、设计师和开发人员；右侧的测试人员，每个层级都有与之配对的测试"),
    ph("Quality assurance, verification and validation; independent V&V on large programmes", "质量保证、验证与确认；大型项目群还有独立验证与确认（IV&V）"),
    ph("Project office and configuration manager, who keep the traceability between each level and its tests", "项目办公室和配置管理员，维护各层级与其测试之间的可追溯性"),
    ph("Change control board, which also decides which tests must be repeated", "变更控制委员会，同时决定哪些测试必须重做"),
    ph("Chief architect or systems engineer who owns the architecture and the integration plan", "首席架构师或系统工程师，负责架构和集成计划")
  ]
};

function applyVModel(T, CMP, lang) {
  const w = T.waterfall; if (!w || T["v-model"] || !w.sections || w.sections.length < 12) return;
  const R = o => phPick(o, lang), links = (h, items) => ({ t: "links", h: lang ? h[1] : h[0], i: R(items) });
  const rm = T["role-map"].sections.find(s => s.t === "rolemap");
  rm.cols[0] = R(PV_ROLEMAP.label); rm.links[0] = "v-model";
  rm.rows.forEach((r, i) => { r[2] = R(PV_ROLEMAP.rows[i]); });
  T["role-map"].related = T["role-map"].related.map(x => x === "waterfall" ? "v-model" : x);
  const [intro, phases, principles, roles, artefacts, compare, variants, raid, limits, fits, misread, sources] = w.sections;
  const dd = (dos, donts) => ({ t: "dd", h: lang ? "应做与不应做" : "Dos and don’ts", dos: R(dos), donts: R(donts) });
  const list = (s, kind) => ({ t: kind || "list", h: R(s.h), i: R(s.i) });
  /* Waterfall: the philosophy */
  const frameworks = { t: "list", h: R(PW.frameworks.h), i: R(PW.frameworks.first).concat(variants.i.slice(1), R(PW.frameworks.more)) };
  sources.i = sources.i.concat(R(PW.extraSources));
  w.sections = [{ t: "p", x: R(PW.intro) }, principles, list(PW.why), phases, list(PW.how, "steps"), compare, frameworks, raid, limits, fits, dd(PW.dos, PW.donts), misread,
    { t: "note", h: lang ? "来源质量" : "Source quality", x: R(PW.note) }, sources];
  w.group = "philosophy";
  /* V-Model: the framework */
  T["v-model"] = { group: "frameworks", title: R(PV.title), tagline: R(PV.tagline), sections: [
    { t: "p", x: R(PV.intro) }, roles, { t: "table", h: R(PV.levels.h), head: R(PV.levels.head), rows: R(PV.levels.rows) }, list(PV.steps, "steps"), list(PV.pillars), artefacts, list(PV.variants), list(PV.fits), list(PV.anti),
    { t: "note", h: lang ? "来源质量" : "Source quality", x: R(PV.note) }, links(["Sources", "来源"], PV.sources), links(["Scholarly references", "学术参考文献"], PV.refs)],
    related: ["waterfall", "pmbok", "prince2", "raci", "pmo-governance", "agile"] };
  w.related = [...new Set(["v-model", "agile", "lean", ...(w.related || [])])].filter(r => r !== "risk");
  ["pmbok", "prince2"].forEach(id => { if (T[id] && T[id].related && !T[id].related.includes("v-model")) T[id].related.push("v-model"); });
  if (T.agile && T.agile.related && !T.agile.related.includes("v-model")) T.agile.related.push("v-model");
  if (CMP) { const row = PV_COMPARE.map(R); CMP.splice(Math.min(1, CMP.length), 0, row); }
}
applyVModel(TOPICS, COMPARE, 0);
