"use strict";
/* ---------- Stage-Gate framework page (Frameworks) ----------
   Follows the V-Model and Scrum pages (what it is, structure, principles, variations, fit, anti-patterns, sources, scholarly references).
   Texts are pairs [English, Chinese] (class PhPair from philosophy.js); applied to English data at load and to Chinese in i18n-apply.js.
   Facts about the model come from Robert G. Cooper's own overview page, the Wellspring interview with Cooper, the PDMA Knowledge Hub and
   Wikipedia (read through a summarising fetch, so quotations were not copied). The scholarly references were confirmed in Crossref (title,
   authors, venue, DOI) but their full text was not read. "When it fits" and the anti-patterns are this toolbox's own editorial judgment. */
const PSG = {
  title: ph("Stage-Gate", "Stage-Gate（阶段—关口）"),
  tagline: ph("A framework that splits a new-product or innovation project into stages of work, each ending in a gate where senior managers decide to go, kill, hold or recycle.", "一种把新产品或创新项目分成若干工作阶段的框架，每个阶段以一个关口结束，由高层管理者决定继续、终止、搁置或返工。"),
  intro: ph("Stage-Gate was created by Robert G. Cooper from his research on why new products succeed or fail. A project passes through stages, where a cross-functional team does the work and gathers information, and gates, where gatekeepers decide whether the project deserves the next, larger investment. The aim is to commit money step by step, stop weak projects early and keep the strong ones moving. Stage-Gate® is a registered trademark; the name describes the idea, and many companies run their own variation of it.",
    "Stage-Gate 由 Robert G. Cooper 根据其对新产品成败原因的研究创立。项目依次经过若干阶段和关口：在阶段中，跨职能团队开展工作并收集信息；在关口处，决策者判断项目是否值得进入下一个、投入更大的阶段。其目的是分步投入资金、尽早终止薄弱项目，并让优质项目快速推进。Stage-Gate® 是注册商标；这一名称描述的是一种理念，许多公司运行的是自己的变体。"),
  stages: { h: ph("Stages and gates", "阶段与关口"), i: [
    [ph("Discovery and ideation", "发现与创意"), ph("Before the numbered stages: finding and capturing ideas. The first gate screens them.", "在编号阶段之前：寻找并收集创意。第一个关口负责筛选。")],
    [ph("Stage 1: Concept", "阶段 1：概念"), ph("A quick preliminary assessment of the market, the technical feasibility and the business. Older descriptions call this stage Scoping.", "对市场、技术可行性和商业前景做一次快速的初步评估。较早的说法把这一阶段称为“范围界定”（Scoping）。")],
    [ph("Stage 2: Build the business case", "阶段 2：建立商业论证"), ph("Define the product, the project plan and the business case with customer input. Gate 3 is a major commitment point.", "借助客户输入，明确产品、项目计划和商业论证。关口 3 是一个重大的承诺节点。")],
    [ph("Stage 3: Development", "阶段 3：开发"), ph("Design and build the product, with a prototype or equivalent, and plan testing and launch.", "设计并构建产品，产出原型或同等成果，并规划测试与发布。")],
    [ph("Stage 4: Testing and validation", "阶段 4：测试与确认"), ph("Verify and validate the product, the production process and market acceptance.", "验证并确认产品、生产过程和市场接受度。")],
    [ph("Stage 5: Launch", "阶段 5：发布"), ph("Full production and market launch, followed by a formal post-launch review.", "全面投产和市场发布，随后进行正式的发布后评审。")]] },
  gates: { h: ph("How a gate works", "关口如何运作"), i: [
    [ph("Deliverables", "交付物"), ph("The team brings the results of the previous stage, agreed in advance.", "团队带来上一阶段的成果，其要求事先已经商定。")],
    [ph("Criteria", "标准"), ph("Gates look at readiness (was the work done well?) and business value; Cooper’s method uses scorecards and expected commercial value. Many descriptions split criteria into must-meet knock-outs and scored should-meet items.", "关口既看准备度（工作是否做得好），也看商业价值；Cooper 的方法使用评分卡和预期商业价值。许多描述把标准分为必须满足的否决项和需要评分的应满足项。")],
    [ph("Decision: go, kill, hold or recycle", "决定：继续、终止、搁置或返工"), ph("A go also confirms resources, timeline, deliverables and the date of the next gate.", "“继续”还要确认资源、时间表、交付物和下一个关口的日期。")],
    [ph("Gatekeepers", "关口决策者"), ph("Senior managers from the functions that control the needed resources, a defined group for each gate. The project team attends.", "来自掌控所需资源的各职能的高层管理者，每个关口有固定的决策小组。项目团队出席。")]] },
  evolution: { h: ph("Variations and evolution", "变体与演进"), i: [
    [ph("Scaled versions", "按规模裁剪的版本"), ph("Cooper reports creating lighter variants (XPress, Lite) because one process does not suit every project; the sources read here do not say exactly where the thresholds lie.", "Cooper 表示创建了更轻量的变体（XPress、Lite），因为一种流程并不适合所有项目；本页所读来源并未说明具体的界限。")],
    [ph("Portfolio management", "组合管理"), ph("Cooper later added portfolio management, including strategic buckets, so that gate decisions are made among competing projects.", "Cooper 后来加入了组合管理（包括战略桶），使关口决策在相互竞争的项目之间做出。")],
    [ph("Agile–Stage-Gate hybrid", "敏捷与 Stage-Gate 混合模式"), ph("Teams run sprints or build-test cycles inside the stages and keep the gates for investment decisions. Cooper and Sommer (2016) describe the idea and call for more research on it.", "团队在阶段内部运行冲刺或构建—测试循环，并保留关口作为投资决策点。Cooper 和 Sommer（2016）介绍了这一想法，并呼吁对其开展更多研究。")],
    [ph("Next generation: adaptable, agile, accelerated", "新一代：适应、敏捷、加速"), ph("Cooper proposes a “Triple A” version and, in later work, a fifth-generation model with in-stage sprints and flexible gates.", "Cooper 提出“三 A”版本，并在后续研究中提出带有阶段内冲刺和灵活关口的第五代模型。")]] },
  fits: { h: ph("When it fits", "适用场景"), i: [
    [ph("Good fit", "适合"), ph("Product development where investment grows with each step, so that an early stop saves real money: physical products, regulated or capital-heavy work, and renovation or improvement projects. This fit is our editorial judgment; Cooper himself says it suits improvement work better than game-changing innovation.", "投入随每一步增加、尽早终止能节省真金白银的产品开发：实体产品、受监管或资本密集的工作，以及改进和更新类项目。这一判断是本工具箱的编辑意见；Cooper 本人表示它更适合改进类工作，而不是颠覆性创新。")],
    [ph("Watch out", "注意"), ph("High uncertainty, where the plan changes weekly. Use shorter cycles, conditional go decisions or the hybrid with agile teams.", "高度不确定、计划每周都在变化的情况。可采用更短的周期、有条件继续的决定，或与敏捷团队结合的混合模式。")]] },
  anti: { h: ph("Common anti-patterns", "常见反模式"), i: [
    [ph("Gates as rubber stamps", "关口沦为橡皮图章"), ph("If no project is ever killed, the gate adds delay but no control.", "如果从未有项目被终止，关口只增加了延误，却没有增加控制。")],
    [ph("Gate theatre", "关口表演"), ph("Teams spend more effort on the presentation to pass the gate than on the work; the PDMA material describes projects aiming at “getting through the gate”.", "团队花在通过关口的汇报上的精力超过了工作本身；PDMA 的资料就描述了项目以“通过关口”为目标的现象。")],
    [ph("One process for every project", "一套流程套用所有项目"), ph("Small or low-risk projects drown in deliverables meant for large ones.", "小型或低风险项目被本为大项目设计的交付物压垮。")],
    [ph("Perpetual go", "永远“继续”"), ph("Projects keep being approved with little evidence, so the funnel never narrows.", "项目在证据很少的情况下不断获得批准，漏斗从未收窄。")],
    [ph("An outdated process", "过时的流程"), ph("Cooper says companies should review the system every three to four years rather than run an old version.", "Cooper 认为公司应每三到四年复查一次这套体系，而不是沿用旧版本。")]] },
  note: ph("The stages, the gate components and the variations are taken from Cooper’s own overview, a Wellspring interview with him and the PDMA Knowledge Hub; the page was written from summaries of these pages, so check the details against them. Stage names and counts differ between eras and sources. The sources did not show Cooper’s funnel and front-end-loading arguments, his benefit statistics, or how PMBOK and PRINCE2 treat stage gates, so those are not described here. “When it fits” and the anti-patterns are editorial.",
    "阶段、关口构成和变体取自 Cooper 本人的概述、Wellspring 对他的访谈以及 PDMA 知识中心；本页依据这些页面的摘要写成，请对照原文核实细节。阶段名称和数量在不同时期、不同来源中有所不同。所读来源没有呈现 Cooper 关于漏斗和前端加载的论述、他的效益统计，也没有呈现 PMBOK 和 PRINCE2 如何看待阶段关口，因此这里不作介绍。“适用场景”和反模式为编辑意见。"),
  sources: [
    [ph("The Stage-Gate Model: An Overview (Stage-Gate International)", "The Stage-Gate Model: An Overview（Stage-Gate International）"), ph("Cooper’s overview of stages, gates, gatekeepers and the trademark.", "Cooper 对阶段、关口、决策者和商标的概述。"), "https://stage-gate.com/blog/the-stage-gate-model-an-overview"],
    [ph("Stage-Gate: the origin, status quo and its future (Wellspring)", "Stage-Gate: the origin, status quo and its future（Wellspring）"), ph("An interview with Cooper on how the model began, its criticisms and the next generation.", "对 Cooper 的访谈，谈这一模型的起源、批评意见和下一代。"), "https://www.wellspring.com/blog/stage-gate-the-origin-status-quo-and-its-future"],
    [ph("New Product Governance in a Time-Compressed World (PDMA Knowledge Hub)", "New Product Governance in a Time-Compressed World（PDMA 知识中心）"), ph("The product development community’s view of gates, gatekeepers, criticisms and a conditional go.", "产品开发界对关口、决策者、批评意见和有条件继续的看法。"), "https://community.pdma.org/knowledgehub/bok/product-innovation-process/new-product-governance-in-a-time-compressed-world"],
    [ph("Phase-gate process (Wikipedia)", "Phase-gate process（维基百科）"), ph("Background on phase-gate processes in engineering and NASA; a secondary source with some uncited claims.", "关于工程和 NASA 中阶段—关口流程的背景；属于二手来源，部分论断没有引证。"), "https://en.wikipedia.org/wiki/Phase-gate_process"]],
  refs: [
    [ph("Stage-gate systems: A new tool for managing new products", "Stage-gate systems: A new tool for managing new products"), ph("Cooper, R. G. (1990). Business Horizons, 33(3), 44–54. The early, commonly cited article on the system.", "Cooper, R. G.（1990）。《Business Horizons》，33(3)，44–54。关于该体系的早期常被引用的文章。"), "https://doi.org/10.1016/0007-6813(90)90040-I"],
    [ph("Perspective: The Stage-Gate® Idea-to-Launch Process—Update, What’s New, and NexGen Systems", "Perspective: The Stage-Gate® Idea-to-Launch Process—Update, What’s New, and NexGen Systems"), ph("Cooper, R. G. (2008). Journal of Product Innovation Management, 25(3), 213–232. An update of the model and its next-generation ideas.", "Cooper, R. G.（2008）。《Journal of Product Innovation Management》，25(3)，213–232。对模型的更新及其下一代构想。"), "https://doi.org/10.1111/j.1540-5885.2008.00296.x"],
    [ph("What’s Next?: After Stage-Gate", "What’s Next?: After Stage-Gate"), ph("Cooper, R. G. (2014). Research-Technology Management, 57(1), 20–31. On adapting the model to faster, more flexible development.", "Cooper, R. G.（2014）。《Research-Technology Management》，57(1)，20–31。谈如何让模型适应更快速、更灵活的开发。"), "https://doi.org/10.5437/08956308X5606963"],
    [ph("The Agile–Stage-Gate Hybrid Model: A Promising New Approach and a New Research Opportunity", "The Agile–Stage-Gate Hybrid Model: A Promising New Approach and a New Research Opportunity"), ph("Cooper, R. G. and Sommer, A. F. (2016). Journal of Product Innovation Management, 33(5), 513–526. Describes the hybrid and calls for more research.", "Cooper, R. G. 和 Sommer, A. F.（2016）。《Journal of Product Innovation Management》，33(5)，513–526。介绍混合模式并呼吁更多研究。"), "https://doi.org/10.1111/jpim.12314"],
    [ph("The 5th-Generation Stage-Gate Idea-to-Launch Process", "The 5th-Generation Stage-Gate Idea-to-Launch Process"), ph("Cooper, R. G. (2022). IEEE Engineering Management Review, 50(4), 43–55. Cooper’s fifth-generation model.", "Cooper, R. G.（2022）。《IEEE Engineering Management Review》，50(4)，43–55。Cooper 的第五代模型。"), "https://doi.org/10.1109/EMR.2022.3222937"]]
};
const PSG_COMPARE = [
  ph("Stage-Gate", "Stage-Gate"), "stage-gate",
  ph("New-product and innovation projects where investment grows at each step and weak projects should stop early", "投入逐步增加、薄弱项目应尽早终止的新产品和创新项目"),
  ph("Stages of work, each ending in a gate with a go, kill, hold or recycle decision", "一系列工作阶段，每个阶段以带有继续、终止、搁置或返工决定的关口结束"),
  ph("Cross-functional project team, gatekeepers (senior managers), project leader", "跨职能项目团队、关口决策者（高层管理者）、项目负责人"),
  ph("Decided at gates against agreed criteria; the hybrid allows change inside a stage", "在关口依据商定的标准决定；混合模式允许在阶段内部变化")];
const PSG_GLOSS = [
  ["Gate", "A decision point at the end of a stage where gatekeepers judge the deliverables and decide whether to commit to the next stage.", "T", "At gate 3 the steering group reviews the business case and approves the development budget."],
  ["Gatekeepers", "The senior managers who make the go, kill, hold or recycle decision at a gate and who control the resources the project needs.", "T", "The heads of marketing, engineering and operations sit as gatekeepers for the new coffee-machine project."],
  ["Go / kill / hold / recycle", "The four possible gate decisions: continue, stop, pause until conditions change, or send the project back to redo work.", "T", "The gate says recycle: the team must repeat the customer tests before it can move on."],
  ["Must-meet and should-meet criteria", "Gate criteria in two kinds: must-meet items are yes or no knock-outs, should-meet items are scored.", "T", "Legal approval is a must-meet; market attractiveness is scored from 1 to 10."],
  ["Business case", "The document that sets out the product, the market, the costs and the expected return, used to justify continued investment.", "T", "The team builds the business case in stage 2 and presents it at gate 3."],
  ["Agile–Stage-Gate hybrid", "A way of working in which agile teams run sprints inside the stages while the gates stay as investment decisions.", "T", "The team runs three two-week sprints inside the development stage before the next gate."]];
const PSG_GLOSS_ZH = [
  ["关口", "位于阶段末尾的决策点，决策者评审交付物，并决定是否承诺进入下一阶段。", "在关口 3，指导小组评审商业论证并批准开发预算。"],
  ["关口决策者", "在关口做出继续、终止、搁置或返工决定的高层管理者，他们掌控项目所需的资源。", "市场、工程和运营负责人担任新咖啡机项目的关口决策者。"],
  ["继续／终止／搁置／返工", "关口的四种可能决定：继续、停止、暂停到条件改变、或把项目退回重做。", "关口决定返工：团队必须重做客户测试才能继续。"],
  ["必须满足与应满足标准", "关口标准分两类：必须满足的是“是／否”的否决项，应满足的则需评分。", "法律批准是必须满足项；市场吸引力按 1 到 10 评分。"],
  ["商业论证", "阐明产品、市场、成本和预期回报的文件，用于证明继续投资的合理性。", "团队在阶段 2 编制商业论证，并在关口 3 上汇报。"],
  ["敏捷与 Stage-Gate 混合模式", "一种工作方式：敏捷团队在阶段内部运行冲刺，而关口仍作为投资决策点。", "团队在开发阶段内运行三个两周的冲刺，然后进入下一个关口。"]];

function applyStageGate(T, CMP, lang) {
  if (T["stage-gate"] || !T["v-model"]) return;
  const R = o => phPick(o, lang), links = (h, items) => ({ t: "links", h: lang ? h[1] : h[0], i: R(items) });
  const list = (s, kind) => ({ t: kind || "list", h: R(s.h), i: R(s.i) });
  T["stage-gate"] = { group: "frameworks", title: R(PSG.title), tagline: R(PSG.tagline), sections: [
    { t: "p", x: R(PSG.intro) }, list(PSG.stages, "steps"), list(PSG.gates), list(PSG.evolution), list(PSG.fits), list(PSG.anti),
    { t: "note", h: lang ? "来源质量" : "Source quality", x: R(PSG.note) }, links(["Sources", "来源"], PSG.sources), links(["Scholarly references", "学术参考文献"], PSG.refs)],
    related: ["waterfall", "v-model", "pmbok", "prince2", "agile", "scrum", "pmo-governance"].filter(r => T[r]) };
  ["waterfall", "v-model", "pmbok", "prince2", "agile", "pmo-governance"].forEach(id => { if (T[id] && T[id].related && !T[id].related.includes("stage-gate")) T[id].related.push("stage-gate"); });
  if (CMP) { const i = CMP.findIndex(r => r[1] === "v-model"); CMP.splice(i + 1, 0, PSG_COMPARE.map(R)); }
}
applyStageGate(TOPICS, COMPARE, 0);
