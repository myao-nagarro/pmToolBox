"use strict";
/* ---------- Guided content: learning paths, key takeaways and the About page ----------
   Every text is an [English, 简体中文] pair; pick() returns the current language. */
const pick = p => (LANG === "zh" ? p[1] : p[0]);

/* Learning paths: where to start for each role. Each step is [topic id or view, why it matters here]. */
const PATHS = [
  { id: "pm", name: ["Project manager", "项目经理"],
    blurb: ["Run a project with a clear method, controlled uncertainty and agreed ownership.", "用清晰的方法、受控的不确定性和明确的责任来管理项目。"],
    steps: [
      ["waterfall", ["Understand the sequential baseline most other methods react to.", "了解其他方法所针对的顺序式基线。"]],
      ["v-model", ["See how a sequential project pairs each design phase with a test level, so checking starts early.", "了解顺序式项目如何把每个设计阶段与测试层级配对，使检查尽早开始。"]],
      ["pmbok", ["Learn PMI’s principles and performance domains and how to tailor them.", "学习 PMI 的原则和绩效域，以及如何裁剪。"]],
      ["raid-log", ["Set up the one list that tracks risks, assumptions, issues and dependencies.", "建立一张跟踪风险、假设、问题项和依赖的清单。"]],
      ["raci", ["Make ownership of every activity and deliverable explicit.", "让每项活动和可交付成果的责任一目了然。"]],
      ["power-interest", ["Decide how much attention each stakeholder needs.", "判断每位干系人需要多少关注。"]],
      ["stakeholder-salience", ["Rank stakeholders by power, legitimacy and urgency, and spot the dangerous and definitive ones.", "按权力、合法性和紧迫性为干系人排序，找出危险型和确定型干系人。"]],
      ["influence-impact", ["Sort stakeholders by active involvement and ability to change the plan.", "按参与程度和改变计划的能力为干系人分类。"]],
      ["stakeholder-register", ["Record every stakeholder, current and desired engagement, and who acts.", "记录每位干系人、当前与期望的参与程度，以及由谁行动。"]],
      ["compare", ["Compare frameworks side by side before you choose or blend them.", "在选择或组合框架之前，先并排比较。"]]] },
  { id: "pmo", name: ["PMO and governance", "PMO 与治理"],
    blurb: ["Set up governance, reporting and benefits tracking across many projects.", "在众多项目之间建立治理、报告和效益跟踪。"],
    steps: [
      ["pmo-governance", ["See how stage gates, tolerances and escalation fit together.", "了解阶段关口、容差和升级上报如何配合。"]],
      ["business-justification", ["Keep every project tied to a business case and benefits.", "让每个项目都与商业论证和效益挂钩。"]],
      ["strategic-cascade", ["Cascade strategy into portfolios, programmes and projects.", "把战略逐层分解为项目组合、项目集和项目。"]],
      ["kpi", ["Choose the few measures that show delivery and benefits on track.", "选出少数能反映交付和效益进展的度量。"]],
      ["raid-log", ["Standardize one RAID log (risks, assumptions, issues, dependencies) across projects.", "在各项目中统一使用一张 RAID 日志（风险、假设、问题项、依赖）。"]],
      ["role-map", ["Translate roles between frameworks when teams mix methods.", "当团队混用方法时，在各框架之间对应角色。"]]] },
  { id: "agile", name: ["Scrum Master and Product Owner", "Scrum Master 与产品负责人"],
    blurb: ["Deliver value in short cycles and keep work flowing.", "以短周期交付价值，并保持工作流动。"],
    steps: [
      ["agile", ["Start with the philosophy: the values and principles that Scrum and Kanban put into practice.", "从理念入手：Scrum 和看板所落实的价值观与原则。"]],
      ["modern-agile", ["Four short principles to keep in mind in everyday decisions.", "四条简短的原则，可在日常决策中随时记起。"]],
      ["lean", ["Learn to see waste and flow, the thinking behind Kanban.", "学会发现浪费、看清流动，这是看板背后的思想。"]],
      ["scrum", ["The accountabilities, events and artifacts behind Scrum.", "Scrum 背后的责任、事件和工件。"]],
      ["kanban", ["Visualize work, limit work in progress and manage flow.", "可视化工作、限制在制品并管理流动。"]],
      ["okr", ["Link team goals to measurable results.", "把团队目标与可衡量的结果联系起来。"]],
      ["raid-log", ["Track risks, assumptions, issues and dependencies between teams in one shared log.", "用一张共享日志跟踪风险、假设、问题项和团队之间的依赖。"]],
      ["rapid", ["Clarify who recommends, agrees and decides.", "明确谁来建议、谁来同意、谁来决定。"]],
      ["practices", ["See how well-known organizations adopt and blend frameworks.", "了解知名组织如何采用和组合框架。"]]] },
  { id: "program", name: ["Programme manager", "项目集经理"],
    blurb: ["Coordinate many teams, dependencies and decisions towards one outcome.", "协调众多团队、依赖和决策，朝同一个成果推进。"],
    steps: [
      ["safe", ["Align many agile teams on one solution.", "让众多敏捷团队围绕一个解决方案对齐。"]],
      ["raid-log", ["Keep one shared log of risks, assumptions, issues and dependencies.", "维护一张共享的风险、假设、问题项和依赖日志。"]],
      ["rapid", ["Assign decision rights so decisions do not stall.", "分配决策权，避免决策停滞。"]],
      ["pmo-governance", ["Know the governance the programme reports into.", "了解项目集所汇报的治理机制。"]],
      ["strategic-cascade", ["Keep the programme aligned with strategy.", "让项目集与战略保持一致。"]]] },
  { id: "exec", name: ["Executive and sponsor", "管理层与发起人"],
    blurb: ["Know what to ask for, what to decide and what good looks like.", "了解该提什么要求、做哪些决定、什么才算好。"],
    steps: [
      ["business-justification", ["What a sound business case and benefits chain look like.", "合理的商业论证和效益链是什么样子。"]],
      ["strategic-cascade", ["How strategy turns into funded work.", "战略如何转化为获得资金支持的工作。"]],
      ["okr", ["Set direction with a few ambitious, measurable goals.", "用少数有雄心且可衡量的目标来指引方向。"]],
      ["kpi", ["The measures that show whether delivery is healthy.", "反映交付是否健康的度量。"]],
      ["pmo-governance", ["Where you decide at gates and on exceptions.", "你在阶段关口和例外情况下的决策点。"]],
      ["practices", ["How leading organizations run projects, and where evidence is thin.", "领先组织如何管理项目，以及哪些证据较薄弱。"]]] }
];

/* Key takeaways for the core pages (three each). */
const TAKEAWAYS = {
  waterfall: [
    ["Work flows through gated phases (requirements, design, build, test, deploy) with sign-off at each gate.", "工作按带关口的阶段推进（需求、设计、构建、测试、部署），每个关口都要签字确认。"],
    ["It fits stable, well-understood requirements and work where change is costly, such as regulated, hardware or fixed-scope contract work.", "适合需求稳定明确、变更代价高的工作，例如受监管行业、硬件和固定范围合同。"],
    ["Royce’s 1970 paper did not use the word “waterfall” and recommended iteration; the name and the strict reading came later.", "Royce 1970 年的论文并未使用“瀑布”一词，还建议迭代；这个名称和严格的理解是后来才有的。"]],
  pmbok: [
    ["The PMBOK Guide, Eighth Edition, is built on six principles and seven performance domains, and brings back process guidance in a non-prescriptive form.", "《PMBOK 指南》第八版以六项原则和七个绩效域为基础，并以非规定性的形式重新引入过程指导。"],
    ["It is a body of knowledge you tailor to predictive, agile or hybrid delivery, not a step-by-step method.", "它是一套可按预测型、敏捷或混合式交付来裁剪的知识体系，而不是分步骤的方法。"],
    ["Tailor deliberately, or you get documentation without control.", "要有意识地裁剪，否则只会得到文档而没有控制。"]],
  prince2: [
    ["Business justification is checked at every stage, and the project stops if the case no longer holds.", "每个阶段都会复核商业论证；论证不再成立，项目就应停止。"],
    ["Management stages with tolerances let the Project Board delegate and be involved only by exception.", "带容差的管理阶段让项目委员会可以授权，只在出现例外时介入。"],
    ["The Project Board combines the Executive, Senior User and Senior Supplier; roles are defined, not left to custom.", "项目委员会由执行人、高级用户和高级供应商组成；角色有明确定义，而不是依靠惯例。"]],
  "v-model": [
    ["The V-model pairs each development phase on the left of a V with a matching test level on the right.", "V 模型把 V 字左侧的每个开发阶段与右侧相应的测试层级配对。"],
    ["Tests are planned when the matching requirement or design is written, so gaps appear early.", "测试在编写对应的需求或设计时就开始规划，因此缺口会尽早显现。"],
    ["It separates verification (built right?) from validation (the right thing?) and relies on traceability.", "它区分验证（做对了吗？）与确认（做的是对的吗？），并依赖可追溯性。"]],
  agile: [
    ["Agile is a set of values and principles, written down in the Agile Manifesto in 2001, for creating products when needs are uncertain.", "敏捷是一套价值观和原则，2001 年写入《敏捷宣言》，适用于需求不确定时的产品创造。"],
    ["It favors short cycles, working results, close work with customers and a team that decides how to do the work.", "它主张短周期、可工作的成果、与客户紧密合作，以及由团队决定如何做事。"],
    ["It is not a method: Scrum, Kanban and SAFe are frameworks that put it into practice.", "它不是一种方法：Scrum、看板和 SAFe 是落实它的框架。"]],
  lean: [
    ["Lean is a way of thinking that creates more value with less waste, taken from the Toyota Production System.", "精益是一种思维方式，以更少的浪费创造更多价值，源自丰田生产方式。"],
    ["Five principles (value, value stream, flow, pull, perfection) and eight wastes guide where to look.", "五项原则（价值、价值流、流动、拉动、尽善尽美）和八种浪费指引你去哪里找问题。"],
    ["It looks at the whole flow of work from the customer’s side, and relies on respect for people and continuous improvement.", "它从客户一侧审视整个工作流程，依靠尊重员工和持续改善。"]],
  scrum: [
    ["Scrum delivers value in Sprints of one month or less, each inspected and adapted.", "Scrum 以不超过一个月的冲刺交付价值，每个冲刺都要检视和调整。"],
    ["Three accountabilities (Product Owner, Scrum Master, Developers), five events and three artifacts, each with a commitment.", "三项责任（产品负责人、Scrum Master、开发者）、五个事件、三个工件，每个工件都有一项承诺。"],
    ["It rests on empiricism: transparency, inspection and adaptation.", "它建立在经验主义之上：透明、检视、适应。"]],
  safe: [
    ["SAFe aligns many agile teams on one solution through the Agile Release Train.", "SAFe 通过敏捷发布火车让众多敏捷团队围绕同一个解决方案对齐。"],
    ["Planning Intervals of 8–12 weeks, with PI Planning as the shared cadence.", "8–12 周的规划增量，以 PI 规划作为共同节奏。"],
    ["Roles such as the Release Train Engineer, Product Management and Business Owners coordinate across teams.", "发布火车工程师、产品管理和业务负责人等角色负责跨团队协调。"]],
  kanban: [
    ["Visualize the work, limit work in progress and manage flow; start with what you do now.", "让工作可视化、限制在制品并管理流动；从你现在的做法开始。"],
    ["Make policies explicit and improve through regular feedback loops.", "让政策显性化，并通过定期反馈回路来改进。"],
    ["Use flow metrics: lead time, cycle time, throughput and Little’s Law.", "使用流动度量：前置时间、周期时间、吞吐量和利特尔法则。"]],
  itil: [
    ["ITIL describes how to co-create value through IT and digital services.", "ITIL 说明如何通过 IT 和数字化服务共创价值。"],
    ["Guidance is organized as practices within a service value system, not as fixed processes.", "指导以服务价值系统中的实践来组织，而不是固定的流程。"],
    ["Roles follow the service, not the project: plan the hand-over from project roles to service roles.", "角色跟随服务而不是项目：要规划从项目角色到服务角色的移交。"]],
  raci: [
    ["A RACI matrix says who is Responsible, Accountable, Consulted and Informed for every activity.", "RACI 矩阵说明每项活动由谁执行、谁负责、谁被咨询、谁被知会。"],
    ["Exactly one Accountable per row, and use roles rather than names.", "每一行有且只有一个负责人，并使用角色而不是姓名。"],
    ["Check for rows with no A or several, and for columns that are full of As.", "检查没有 A 或有多个 A 的行，以及满是 A 的列。"]],
  rapid: [
    ["RAPID clarifies decisions: who Recommends, Agrees, Performs, gives Input and Decides.", "RAPID 厘清决策：谁建议、谁同意、谁执行、谁提供输入、谁决定。"],
    ["Name exactly one Decider, and keep Agree for real vetoes.", "只指定一个决定者，“同意”只留给真正的否决权。"],
    ["Use RACI for who does the work and RAPID for decisions such as scope changes and go-live.", "用 RACI 管谁来做事，用 RAPID 管范围变更、上线等决策。"]],
  "power-interest": [
    ["Place each stakeholder by power and interest to decide how much effort their relationship needs.", "按权力和关注度为每位干系人定位，以决定投入多少精力。"],
    ["Add attitude: a powerful resistor needs a plan.", "再加上态度：有权力的反对者需要专门的对策。"],
    ["Review the positions regularly; they move at stage boundaries and during change.", "定期复核位置；在阶段边界和变更期间它们会变化。"]],
  "stakeholder-salience": [
    ["The model rates each stakeholder on three attributes: power, legitimacy and urgency (Mitchell, Agle and Wood, 1997).", "该模型从三个属性评估每位干系人：权力、合法性和紧迫性（Mitchell、Agle 和 Wood，1997）。"],
    ["The attributes combine into seven classes: dormant, discretionary and demanding (one attribute), dominant, dangerous and dependent (two), and definitive (all three).", "这些属性组合成七种类型：休眠型、自主型、苛求型（一个属性），支配型、危险型、依赖型（两个属性），以及确定型（三个属性）。"],
    ["Salience changes over time, so re-rate stakeholders when something changes, not just once.", "显著性会随时间变化，因此在情况变化时要重新评估干系人，而不是只评一次。"]],
  "influence-impact": [
    ["The matrix plots each stakeholder by influence (active involvement) and impact (ability to change the plan) to choose an engagement approach.", "矩阵按影响力（积极参与程度）和影响度（改变计划的能力）为每位干系人定位，以选择沟通方式。"],
    ["Sources define the two words differently: agree your scales with the team before rating.", "各来源对这两个词的定义不同：评级前先与团队商定量表。"],
    ["Re-plot at stage gates; the quadrant is a snapshot, and evidence that it improves outcomes is thin.", "在阶段关口重新定位；象限只是一个快照，且其能改善结果的证据较少。"]],
  "stakeholder-register": [
    ["The register is the working record of who the stakeholders are, what they expect, and how engaged they are now and need to be.", "登记册是关于干系人是谁、期望什么、当前及所需参与程度的工作记录。"],
    ["Every gap between current and desired engagement needs a next action and an owner.", "当前与期望参与程度之间的每个差距，都需要下一步行动和负责人。"],
    ["It holds personal data and candid assessments: restrict access and keep the wording factual.", "它包含个人数据和坦率的评估：限制访问，措辞应基于事实。"]],
  "raid-log": [
    ["A RAID log is one shared, owned and regularly reviewed list of risks, assumptions, issues and dependencies.", "RAID 日志是一张共享、有人负责并定期复核的风险、假设、问题项和依赖清单。"],
    ["Every entry needs an owner, a rating and a next action; connect the log to the plan and the status report.", "每一条都需要责任人、评级和下一步行动；并把日志与计划和状态报告联系起来。"],
    ["Guidance on registers is well supported; evidence that a RAID log improves outcomes is thin.", "关于登记册的指导有充分依据；但 RAID 日志能改善结果的证据较少。"]]
};

/* The About page. */
const ABOUT = {
  title: ["About PM Toolbox", "关于 PM 工具箱"],
  lead: ["PM Toolbox is a free, independent reference to project management frameworks, tools and practice, for project managers, PMO staff, Scrum Masters, Product Owners, programme managers and sponsors.",
         "PM 工具箱是一个免费、独立的项目管理框架、工具和实践参考，面向项目经理、PMO 人员、Scrum Master、产品负责人、项目集经理和发起人。"],
  sections: [
    { h: ["How to use it", "如何使用"],
      p: [["Start from a learning path for your role, browse a category in the sidebar, or search for a term. Use Compare to see frameworks side by side, the Mind map to explore how topics connect, and Best practices to see how well-known organizations adopt frameworks.", "从适合你角色的学习路径开始，也可以在侧边栏浏览分类或搜索术语。用“对比”并排查看框架，用“思维导图”探索主题之间的联系，用“最佳实践”了解知名组织如何采用框架。"]] },
    { h: ["How the content is built", "内容如何形成"],
      p: [["Summaries are paraphrased from the official publications and cite their sources; they are not the official wording. Pages that describe organizations use only public material and say where the evidence is thin. Where a claim could not be verified, the page says so instead of guessing.", "摘要是对官方出版物的意译并注明来源，并非官方原文。介绍各组织的页面只使用公开资料，并说明哪些证据较薄弱。无法核实的说法，页面会如实说明，而不是猜测。"],
         ["Chinese pages are translations of the English pages and keep the same structure and sources.", "中文页面翻译自英文页面，结构和来源保持一致。"]] },
    { h: ["Evidence labels", "证据标签"],
      p: [["Source links carry a label assigned automatically from the web address. The labels are a guide to the kind of source, not a quality score: check the source itself.", "来源链接带有根据网址自动分配的标签。标签只是提示来源的类型，并非质量评分：请自行核对来源本身。"]] },
    { h: ["Limits", "局限"],
      p: [["PM Toolbox is not endorsed by PMI, PeopleCert, Scaled Agile, the Scrum or Kanban guides, the organizations described, or any standards body. PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners. Logos belong to their owners and are used only to identify the organization. Always check the official publication before relying on a detail, and note the date each page was last updated.", "PM 工具箱未获得 PMI、PeopleCert、Scaled Agile、Scrum 或看板指南、所介绍的组织或任何标准机构的认可。PMBOK、PRINCE2、SAFe、ITIL 和 TOGAF 均为其各自所有者的商标。标志归其所有者所有，仅用于标识相应组织。在依赖某个细节之前，请务必核对官方出版物，并留意每个页面的最后更新日期。"]] },
    { h: ["Feedback and corrections", "反馈与更正"],
      p: [["Found an error, a broken link or a missing source? Open an issue on GitHub and say which page it is on.", "发现错误、失效链接或缺失的来源？请在 GitHub 上提交 issue，并说明是哪个页面。"]] }
  ]
};
const CONTACT = { name: "Monan Yao", linkedin: "https://www.linkedin.com/in/monanyao/", email: "monan.yao01@nagarro.com" };
const ISSUES_URL = "https://github.com/myao-nagarro/pmToolBox/issues";
const REPO_URL = "https://github.com/myao-nagarro/pmToolBox";
