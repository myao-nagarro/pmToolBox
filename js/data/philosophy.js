"use strict";
/* ---------- Philosophy: Agile and Lean ----------
   Two pages in the new "Philosophy" category. They take over the philosophy parts of the old "Agile / Scrum" and "Lean / Kanban"
   pages (the Manifesto values; the five Lean principles and eight wastes), which are moved here in the same language. The
   Scrum and Kanban pages keep only their framework. Applied to the English data at load and to the Chinese data in i18n-apply.js.
   Texts are pairs [English, Chinese]; sources were chosen for being primary or well known, and links are checked to load. */
class PhPair { constructor(a, b) { this.a = a; this.b = b; } }
const ph = (a, b) => new PhPair(a, b);
const phPick = (o, lang) => o instanceof PhPair ? (lang ? o.b : o.a) : Array.isArray(o) ? o.map(x => phPick(x, lang)) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, phPick(v, lang)])) : o;

const PH_AGILE = {
  title: ph("Agile", "敏捷"),
  tagline: ph("A philosophy of delivering value in small steps, working closely with customers and learning as you go, set out in the Agile Manifesto.", "一种理念：以小步交付价值，与客户紧密合作，并在过程中不断学习；它写在《敏捷宣言》之中。"),
  intro: ph("Agile is a set of values and principles for creating products when the need is uncertain and changes along the way. Seventeen software practitioners wrote it down in 2001 as the Manifesto for Agile Software Development. Agile is not a method: it does not say which meetings to hold or which roles to fill. Frameworks such as Scrum, Kanban and SAFe, and practices such as Extreme Programming, are ways of putting the philosophy to work.",
    "敏捷是一套价值观和原则，适用于需求不确定、且会在过程中变化的产品创造工作。2001 年，十七位软件从业者把它写成了《敏捷软件开发宣言》。敏捷不是一种方法：它不规定要开哪些会议、设哪些角色。Scrum、看板和 SAFe 等框架，以及极限编程等实践，都是把这种理念付诸实施的方式。"),
  principles: { h: ph("The twelve principles, in short", "十二条原则（概要）"), i: [
    [ph("Deliver early and often", "尽早且频繁交付"), ph("Satisfy the customer with valuable results delivered early and continuously.", "尽早、持续地交付有价值的成果，让客户满意。")],
    [ph("Welcome change", "欢迎变化"), ph("Changing requirements are welcome, even late, because they can give the customer an advantage.", "即使在后期也欢迎需求变化，因为变化可以为客户带来优势。")],
    [ph("Short cycles", "短周期"), ph("Deliver working results frequently, from a couple of weeks to a couple of months, preferring the shorter.", "频繁交付可工作的成果，周期从几周到几个月，越短越好。")],
    [ph("Work together daily", "每天协作"), ph("Business people and developers work together every day.", "业务人员和开发人员每天一起工作。")],
    [ph("Motivated people", "有动力的人"), ph("Build projects around motivated individuals; give them the environment and support they need and trust them.", "围绕有动力的个人组建项目，给予他们所需的环境和支持，并信任他们。")],
    [ph("Face-to-face conversation", "面对面交流"), ph("The most efficient and effective way to pass information within a team is talking face to face.", "在团队内部传递信息，最有效率、最有效果的方式是面对面交谈。")],
    [ph("Working results measure progress", "以可工作的成果衡量进展"), ph("Working software is the primary measure of progress.", "可工作的软件是衡量进展的首要标准。")],
    [ph("Sustainable pace", "可持续的节奏"), ph("Sponsors, developers and users should be able to keep a constant pace indefinitely.", "发起人、开发人员和用户应能够长期保持稳定的节奏。")],
    [ph("Technical excellence", "技术卓越"), ph("Continuous attention to technical excellence and good design improves agility.", "持续关注技术卓越和良好的设计，能够增强敏捷性。")],
    [ph("Simplicity", "简洁"), ph("Maximizing the amount of work not done is essential.", "尽量减少不必要的工作量至关重要。")],
    [ph("Self-organizing teams", "自组织团队"), ph("The best architectures, requirements and designs come from self-organizing teams.", "最好的架构、需求和设计出自自组织团队。")],
    [ph("Reflect and adjust", "反思并调整"), ph("At regular intervals the team reflects on how to become more effective, then tunes its behavior.", "团队定期反思如何提高效能，并据此调整自己的行为。")]] },
  why: { h: ph("Why it exists", "为何需要它"), i: [
    [ph("Needs change", "需求会变"), ph("When requirements are unclear or likely to change, a plan made up front is soon out of date. Short cycles let you change course cheaply.", "当需求不清晰或可能变化时，事先做好的计划很快就会过时。短周期让你以较低的代价调整方向。")],
    [ph("Late learning is costly", "太晚才学到代价高"), ph("Showing working results early finds out whether you are building the right thing before most of the money is spent.", "尽早展示可工作的成果，能在大部分资金花掉之前发现做的东西是否正确。")],
    [ph("The people doing the work know most", "做事的人最了解情况"), ph("Teams close to the work usually see problems and options first, so they are given the authority to decide how to do it.", "贴近工作的团队通常最先发现问题和选项，因此应授权他们决定如何去做。")],
    [ph("Roots", "渊源"), ph("Takeuchi and Nonaka described fast, overlapping, team-based product development in 1986; Scrum later drew on that idea. The Manifesto gathered what several lightweight methods already had in common.", "竹内和野中在 1986 年描述了快速、交叠、以团队为基础的产品开发；Scrum 后来借鉴了这一思想。《宣言》汇集了几种轻量级方法已有的共同点。")]] },
  how: { h: ph("How to apply it", "如何落实"), i: [
    [ph("Start from the outcome", "从成果出发"), ph("State who the work is for and what good looks like before choosing tasks.", "在选择具体任务之前，先说明工作为谁而做、怎样才算好。")],
    [ph("Work in small slices", "把工作切成小块"), ph("Cut the work into slices that each end in something usable or testable.", "把工作切成小块，每一块都以可使用或可测试的成果结束。")],
    [ph("Get feedback early", "尽早获得反馈"), ph("Show the result to real users or customers often, and change the plan on what you learn.", "经常把成果展示给真实的用户或客户，并根据所学调整计划。")],
    [ph("Keep one ordered list", "维护一张有序清单"), ph("Keep a visible, ordered list of what is next and reorder it as you learn.", "维护一张可见的、有序的后续工作清单，并随着学习重新排序。")],
    [ph("Let the team decide how", "让团队决定怎么做"), ph("Leaders set direction and remove obstacles; the team chooses how to do the work.", "管理者指明方向并扫除障碍；团队选择如何完成工作。")],
    [ph("Inspect and adapt on a rhythm", "按节奏检视和调整"), ph("Hold regular reviews of the product and of the way of working, and act on them.", "定期回顾产品和工作方式，并据此采取行动。")],
    [ph("Build quality in", "把质量内建"), ph("Use automated tests, small batches and a clear definition of done so that finished work really is finished.", "借助自动化测试、小批量和清晰的完成定义，让“完成”的工作真正完成。")]] },
  frameworks: { h: ph("Frameworks and practices that apply it", "落实它的框架和实践"), i: [
    [ph("Scrum", "Scrum"), ph("Timeboxed Sprints, three accountabilities and a small set of events; the most widely used agile framework.", "有时间盒的冲刺、三种责任和少量事件；使用最广泛的敏捷框架。")],
    [ph("Kanban", "看板（Kanban）"), ph("Makes work visible and limits work in progress; agile in spirit, and it also draws on Lean.", "让工作可视化并限制在制品；精神上是敏捷的，同时也源自精益。")],
    [ph("SAFe", "SAFe"), ph("Applies agile and Lean ideas to many teams building one solution.", "把敏捷和精益的思想用于众多团队共同构建同一个解决方案。")],
    [ph("Lean", "精益"), ph("A sister philosophy: Agile asks how to respond to change; Lean asks how to remove waste from the flow of work.", "姊妹理念：敏捷关注如何应对变化，精益关注如何消除工作流程中的浪费。")],
    [ph("Waterfall and PMBOK", "瀑布模型与 PMBOK"), ph("The plan-driven side. Many projects mix the two in a hybrid approach.", "以计划驱动的一侧。许多项目采用二者结合的混合方式。")]] },
  dos: [
    [ph("Start small and learn", "从小处开始，边做边学"), ph("Try the approach on one team or one product before changing the whole organization.", "先在一个团队或一个产品上试行，再考虑改变整个组织。")],
    [ph("Involve the customer regularly", "定期让客户参与"), ph("Agile depends on frequent feedback from the people who will use the result.", "敏捷依赖结果的使用者经常给出反馈。")],
    [ph("Give the team real authority", "给团队真正的权限"), ph("Self-organization only works if the team can make the decisions that affect its work.", "只有当团队能够对影响自己工作的事项做决定时，自组织才行得通。")],
    [ph("Make progress visible", "让进展可见"), ph("A shared board or product list lets everyone see what is happening without a status meeting.", "共享的看板或产品清单让大家无需状态会议就能看到进展。")],
    [ph("Improve the way you work, not only the product", "改进工作方式，而不只是产品"), ph("Use retrospectives and act on what they find.", "利用回顾会议，并对其发现采取行动。")]],
  donts: [
    [ph("Do not read agile as “no planning” or “no documents”", "不要把敏捷理解为“不做计划”或“不写文档”"), ph("The Manifesto values working software over comprehensive documentation and says the items on the right still have value.", "《宣言》更看重可工作的软件而不是详尽的文档，同时指出右侧的各项仍有价值。")],
    [ph("Do not copy the meetings without the values", "不要只照搬会议而忽略价值观"), ph("Stand-ups and retrospectives held as rituals, with no change of behavior, give the cost without the benefit.", "把站会和回顾会议当作仪式而行为毫无改变，只会付出成本而得不到收益。")],
    [ph("Do not put agile names on command-and-control", "不要给命令控制式管理套上敏捷的名称"), ph("Renaming managers and task lists does not change who decides.", "给管理者和任务清单改个名称并不会改变谁来决策。")],
    [ph("Do not turn measures into targets", "不要把度量变成指标"), ph("Using a team’s velocity as a performance target encourages gaming it.", "把团队速率当作绩效指标，会促使人们去“刷”这个数字。")],
    [ph("Do not assume it fits everything", "不要以为它适合一切"), ph("Fixed-scope contracts, regulated work and hardware often need predictive elements; many teams blend approaches.", "固定范围合同、受监管的工作和硬件往往需要预测式的成分；许多团队会混合使用多种方法。")]],
  note: ph("The four values and twelve principles are paraphrased from the Agile Manifesto and its principles page. The explanations of why and how, and the dos and don’ts, are this toolbox’s own summary of common practice rather than quotations. Compare them with the sources below before you rely on them.", "四项价值观和十二条原则转述自《敏捷宣言》及其原则页面。关于“为何”“如何”以及应做和不应做的说明，是本工具箱对常见做法的自行归纳，并非引用原文。在依据这些内容行事之前，请对照下面的来源核实。"),
  sources: [
    [ph("Manifesto for Agile Software Development", "敏捷软件开发宣言"), ph("The four values, as written in 2001 and signed by seventeen practitioners.", "2001 年写成、由十七位从业者签署的四项价值观。"), "https://agilemanifesto.org/"],
    [ph("Principles behind the Agile Manifesto", "敏捷宣言背后的原则"), ph("The twelve principles.", "十二条原则。"), "https://agilemanifesto.org/principles.html"],
    [ph("History: The Agile Manifesto", "历史：敏捷宣言"), ph("The signatories’ own account of how and why the Manifesto was written.", "签署者自述宣言是如何、为何写成的。"), "https://agilemanifesto.org/history.html"],
    [ph("Agile 101 (Agile Alliance)", "敏捷入门（Agile Alliance）"), ph("A plain introduction to agile values, principles and common practices.", "对敏捷价值观、原则和常见实践的通俗介绍。"), "https://agilealliance.org/agile101/"],
    [ph("The Scrum Guide", "《Scrum 指南》"), ph("The definition of Scrum, the best-known agile framework.", "对最知名的敏捷框架 Scrum 的定义。"), "https://scrumguides.org/scrum-guide.html"]],
  refs: [
    [ph("Takeuchi, H. and Nonaka, I. (1986). The New New Product Development Game. Harvard Business Review, January–February.", "Takeuchi, H. 和 Nonaka, I.（1986）。The New New Product Development Game。《哈佛商业评论》，1–2 月刊。"), ph("Describes team-based, overlapping product development, an idea that Scrum later drew on.", "描述以团队为基础、阶段交叠的产品开发，Scrum 后来借鉴了这一思想。"), "https://hbr.org/1986/01/the-new-new-product-development-game"]],
  related: ["scrum", "kanban", "safe", "lean", "modern-agile", "waterfall", "pmbok"]
};

const PH_LEAN = {
  title: ph("Lean", "精益"),
  tagline: ph("A philosophy of creating more value with less waste by looking at the whole flow of work from the customer’s point of view; it grew out of the Toyota Production System.", "一种理念：从客户的角度审视整个工作流程，以更少的浪费创造更多价值；它源自丰田生产方式。"),
  intro: ph("Lean is a way of thinking about work, not a toolset. It grew out of the Toyota Production System, developed at Toyota after the Second World War. John Krafcik used the word “lean” for it in 1988, and the book The Machine That Changed the World (1990) spread it. Womack and Jones set out five principles in Lean Thinking (1996), which the tool below walks through. Software, service and knowledge teams later adapted the ideas, for example in the Poppendiecks’ Lean Software Development (2003).",
    "精益是一种看待工作的思维方式，而不是一套工具。它源自丰田在第二次世界大战之后发展出的丰田生产方式。1988 年，John Krafcik 用“精益”（lean）一词来称呼它，1990 年出版的《改变世界的机器》使其广为人知。Womack 和 Jones 在《精益思想》（1996）中提出了五项原则。软件、服务和知识型团队后来也借鉴了这些思想，例如 Poppendieck 夫妇的《精益软件开发》（2003）。"),
  pillars: { h: ph("The two pillars and the foundation", "两大支柱与根基"), i: [
    [ph("Just-in-time", "准时化"), ph("Make only what is needed, when it is needed, in the amount needed, so that work flows without piles of stock or queues.", "只在需要的时候，按需要的数量，生产需要的东西，让工作顺畅流动，不堆积库存、不排长队。")],
    [ph("Jidoka (build quality in)", "自働化（把质量内建）"), ph("Stop and fix a problem at its source instead of passing a defect on. Automation with a human touch.", "在问题出现的地方停下来解决，而不是把缺陷传递下去。带有人的判断的自动化。")],
    [ph("Respect for people and continuous improvement", "尊重员工与持续改善"), ph("The Toyota Way names these as its foundation: people closest to the work improve it, step by step (kaizen).", "《丰田之道》把它们作为根基：最贴近工作的人一步一步地改进工作（改善，kaizen）。")]] },
  why: { h: ph("Why it exists", "为何需要它"), i: [
    [ph("Most elapsed time is waiting", "大部分时间在等待"), ph("In many processes work spends far more time waiting than being worked on. Looking at the whole flow finds the waits that effort on single steps does not.", "在许多流程中，工作等待的时间远多于被处理的时间。着眼于整个流程，才能发现只改进单个环节发现不了的等待。")],
    [ph("Waste hides in plain sight", "浪费就藏在眼前"), ph("Rework, hand-offs, half-finished work and unused ideas are normal enough that people stop seeing them. Naming the wastes makes them visible.", "返工、交接、做了一半的工作和被闲置的想法已司空见惯，人们便视而不见。给浪费命名，才能让它们显现出来。")],
    [ph("Value is defined by the customer", "价值由客户定义"), ph("Work that the customer would not pay for or notice is a candidate for removal.", "客户不愿为之付费、也不会注意到的工作，都是可以考虑取消的对象。")]] },
  frameworks: { h: ph("Frameworks and practices that apply it", "落实它的框架和实践"), i: [
    [ph("Kanban", "看板（Kanban）"), ph("Brings flow, pull and limits on work in progress to knowledge work.", "把流动、拉动和在制品限制带入知识型工作。")],
    [ph("Scrum", "Scrum"), ph("The Scrum Guide says Scrum is founded on empiricism and lean thinking.", "《Scrum 指南》指出，Scrum 以经验主义和精益思想为基础。")],
    [ph("SAFe", "SAFe"), ph("Built on Lean-Agile principles; it uses value streams, Lean budgets and Portfolio Kanban.", "建立在精益敏捷原则之上，使用价值流、精益预算和组合看板。")],
    [ph("Agile", "敏捷"), ph("A sister philosophy that focuses on responding to change and on teamwork.", "姊妹理念，侧重应对变化和团队协作。")],
    [ph("Strategy cascade", "战略分解"), ph("Hoshin Kanri, a way of aligning goals through the organization, comes from the same Japanese management tradition.", "方针管理（Hoshin Kanri）是在组织内对齐目标的方法，源自同一日本管理传统。")]] },
  dos: [
    [ph("Go and see the real work", "去现场看真实的工作"), ph("Watch the work happen before you draw conclusions; the Toyota term is genchi genbutsu.", "在下结论之前先观察工作的实际过程；丰田称之为“现地现物”（genchi genbutsu）。")],
    [ph("Fix causes, not symptoms", "解决原因，而不是症状"), ph("Ask why repeatedly until you reach a cause you can change.", "反复追问“为什么”，直到找到可以改变的原因。")],
    [ph("Involve the people who do the work", "让做事的人参与"), ph("Their ideas are the main source of improvement.", "他们的想法是改进的主要来源。")]],
  donts: [
    [ph("Do not treat Lean as cost-cutting", "不要把精益当作削减成本"), ph("Its aim is more value for the customer; using it only to reduce headcount destroys the trust it depends on.", "其目的是为客户创造更多价值；只用它来裁员，会毁掉它所依赖的信任。")],
    [ph("Do not copy the tools without the thinking", "不要只照搬工具而不理解思想"), ph("Boards and maps without respect for people and continuous improvement soon become decoration.", "只有看板和价值流图，而没有尊重员工和持续改善，很快就会流于摆设。")],
    [ph("Do not optimize one step at the expense of the flow", "不要以牺牲整体流动为代价去优化单个环节"), ph("A faster step in front of a bottleneck only makes the queue longer.", "在瓶颈之前加快某一步，只会让队伍更长。")],
    [ph("Do not chase full utilization", "不要追求满负荷"), ph("When everyone is fully busy, queues grow and any surprise delays everything.", "当每个人都满负荷时，队列会越来越长，任何意外都会拖慢一切。")],
    [ph("Do not use the wastes to blame people", "不要用浪费清单来责备个人"), ph("Most waste comes from the system, not from individuals.", "大多数浪费来自体系，而不是个人。")]],
  note: ph("The five principles and the eight wastes are the commonly taught Lean lists, so the exact wording varies between sources. The sources below are the Lean Enterprise Institute, Toyota’s own description of its system and published books and articles. The explanations of why and how, and the dos and don’ts, are this toolbox’s own summary of common practice, not quotations.", "五项原则和八种浪费是常见的精益教学清单，不同来源的措辞会有出入。下面的来源包括精益企业研究院、丰田对自身体系的描述，以及已出版的书籍和文章。关于“为何”“如何”以及应做和不应做的说明，是本工具箱对常见做法的自行归纳，并非引用原文。"),
  sources: [
    [ph("Lean Thinking and Practice (Lean Enterprise Institute)", "精益思想与实践（精益企业研究院）"), ph("Lexicon page, read in full: the five-step thought process of Womack and Jones (1996), adapted from their book, and the later simplification to Purpose, Process and People. It does not name the steps, so the step names are the toolbox’s reading.", "术语页面，已完整阅读：Womack 和 Jones（1996）的五步思考过程（改编自其著作），以及后来简化为“目的、流程、人员”。该页面没有给各步骤命名，步骤名称是本工具箱的理解。"), "https://www.lean.org/lexicon-terms/lean-thinking-and-practice/"],
    [ph("What is Lean? (Lean Enterprise Institute)", "什么是精益？（精益企业研究院）"), ph("An introduction to Lean thinking and its five principles from the organization founded by Womack.", "由 Womack 创立的机构对精益思想及其五项原则的介绍。"), "https://www.lean.org/explore-lean/what-is-lean/"],
    [ph("Toyota Production System (Toyota Motor Corporation)", "丰田生产方式（丰田汽车公司）"), ph("Toyota’s own description of just-in-time and jidoka.", "丰田对准时化和自働化的自述。"), "https://global.toyota/en/company/vision-and-philosophy/production-system/"],
    [ph("The Scrum Guide", "《Scrum 指南》"), ph("States that Scrum is founded on empiricism and lean thinking.", "指出 Scrum 以经验主义和精益思想为基础。"), "https://scrumguides.org/scrum-guide.html"]],
  refs: [
    [ph("Krafcik, J. F. (1988). Triumph of the Lean Production System. MIT Sloan Management Review, 30(1).", "Krafcik, J. F.（1988）。Triumph of the Lean Production System。《MIT 斯隆管理评论》，30(1)。"), ph("The article that first used the term lean production.", "最早使用“精益生产”这一术语的文章。"), ""],
    [ph("Womack, J. P., Jones, D. T. and Roos, D. (1990). The Machine That Changed the World. Rawson Associates.", "Womack, J. P.、Jones, D. T. 和 Roos, D.（1990）。《改变世界的机器》。Rawson Associates 出版社。"), ph("The study of car makers that made lean production widely known.", "对汽车制造商的研究，使精益生产广为人知。"), ""],
    [ph("Womack, J. P. and Jones, D. T. (1996). Lean Thinking. Simon & Schuster.", "Womack, J. P. 和 Jones, D. T.（1996）。《精益思想》。Simon & Schuster 出版社。"), ph("Sets out the five principles of Lean.", "提出精益的五项原则。"), ""],
    [ph("Ohno, T. (1988). Toyota Production System: Beyond Large-Scale Production. Productivity Press.", "Ohno, T.（1988）。《丰田生产方式》。Productivity Press 出版社。"), ph("The account by the system’s main developer.", "体系主要创建者的亲述。"), ""],
    [ph("Poppendieck, M. and Poppendieck, T. (2003). Lean Software Development: An Agile Toolkit. Addison-Wesley.", "Poppendieck, M. 和 Poppendieck, T.（2003）。《精益软件开发：敏捷工具箱》。Addison-Wesley 出版社。"), ph("Adapts Lean ideas to software work.", "把精益思想应用于软件工作。"), ""]],
  related: ["kanban", "scrum", "safe", "agile", "modern-agile", "strategic-cascade", "pmo-governance"]
};

const PH_SCRUM = {
  title: ph("Scrum", "Scrum"),
  intro: ph("Scrum is a lightweight framework in which a small team works in timeboxed Sprints to deliver a usable increment, inspecting its work and adapting as it goes. The Scrum Guide (2020) defines three accountabilities, five events and three artifacts, each with a commitment that helps the team stay focused; the diagram below lets you explore each of them. Scrum is one way of putting the Agile philosophy into practice.",
    "Scrum 是一个轻量级框架：小团队以有时间盒的冲刺工作，交付可使用的增量，并在过程中检视工作、及时调整。《Scrum 指南》（2020）定义了三种责任、五个事件和三个工件，每个工件各有一项承诺，帮助团队保持专注；下方的图可以逐一查看。Scrum 是落实敏捷理念的一种方式。"),
  sources: [
    [ph("The Scrum Guide (Schwaber and Sutherland, 2020)", "《Scrum 指南》（Schwaber 和 Sutherland，2020）"), ph("The definition of Scrum: theory, values, team, events, artifacts.", "Scrum 的定义：理论、价值观、团队、事件、工件。"), "https://scrumguides.org/scrum-guide.html"],
    [ph("What is Scrum? (Scrum.org)", "什么是 Scrum？（Scrum.org）"), ph("Scrum.org’s introduction: an empirical process with three pillars, a Scrum Team of Product Owner, Scrum Master and Developers, five events and three artifacts. It shows its own Scrum Framework diagram, which this page does not reproduce.", "Scrum.org 的介绍：以三大支柱为基础的经验过程，由产品负责人、Scrum Master 和开发人员组成 Scrum 团队，包含五个事件和三个工件。该页面展示了它自己的 Scrum 框架图，本页并未复制。"), "https://www.scrum.org/resources/what-is-scrum"],
    [ph("Scrum Guides: the home of the Scrum Guide", "Scrum Guides：《Scrum 指南》的官方站点"), ph("Current and past versions in several languages.", "多个语言的现行版和历史版本。"), "https://scrumguides.org/"]],
  related: ["agile", "safe", "kanban", "okr", "lean"]
};
const PH_KANBAN = {
  title: ph("Kanban", "看板（Kanban）"),
  intro: ph("The word kanban (看板; kan means “to see” and ban means “board”) is Japanese for a signboard or billboard. At Toyota it named the cards that signal when more parts are needed. Kanban is a method for managing the flow of work. You make the work and its workflow visible on a board, limit how much is in progress and improve the system through small, measured changes. The Kanban Guide (2020) describes it as a strategy for optimizing the flow of value through a process, using a visual, pull system. It fits continuous work such as support, operations and maintenance especially well, and you start with what you do now.",
    "“看板”（日语读作 kanban，汉字为 看板，“看”指看见，“板”指板子）在日语中的意思是招牌或告示牌。在丰田，它指的是提示何时需要补充零件的卡片。看板（Kanban）是一种管理工作流动的方法。你在看板上让工作及其工作流程可见，限制在制品的数量，并通过小步、可度量的变化来改进体系。《看板指南》（2020）把它描述为一种通过可视化的拉动系统来优化价值流经流程的策略。它尤其适合支持、运维和维护等持续性工作，并且从你现在的做法开始。"),
  sources: [
    [ph("kanban (Merriam-Webster)", "kanban（韦氏词典）"), ph("Dictionary entry for the word: from the Japanese for a sign or placard (seen in search results; the page blocked automated access, so it was not opened).", "该词的词典词条：来自日语中的招牌、告示牌（见于搜索结果；该页面拒绝自动访问，因此未打开阅读）。"), "https://www.merriam-webster.com/dictionary/kanban"],
    [ph("The Kanban Guide (Kanban University, 2020)", "《看板指南》（Kanban University，2020）"), ph("The definition of the Kanban practices and the principles behind them.", "看板实践及其背后原则的定义。"), "https://kanban.university/kanban-guide/"]],
  refs: [
    [ph("Ohno, T. (1988). Toyota Production System: Beyond Large-Scale Production. Productivity Press. (Japanese original 1978.)", "Ohno, T.（1988）。《丰田生产方式：超越大规模生产》。Productivity Press 出版社。（日文原版 1978 年。）"), ph("The first-hand account of the system in which kanban cards were developed. Not re-read for this page.", "对看板卡片所在体系的第一手论述。本页未重新阅读原书。"), ""],
    [ph("Anderson, D. J. (2010). Kanban: Successful Evolutionary Change for Your Technology Business. Blue Hole Press.", "Anderson, D. J.（2010）。《看板方法：技术型企业渐进变革成功之道》。Blue Hole Press 出版社。"), ph("The book that set out the Kanban Method for knowledge work.", "阐述面向知识型工作的看板方法的著作。"), ""]],
  related: ["lean", "itil", "scrum", "agile"]
};


const PH_MA = {
  title: ph("Modern Agile", "现代敏捷"),
  tagline: ph("Four guiding principles for getting awesome results: make people awesome, make safety a prerequisite, experiment and learn rapidly, and deliver value continuously.", "四条获得出色成果的指导原则：让人们变得出色、把安全作为前提、快速实验与学习、持续交付价值。"),
  intro: ph("Modern Agile is a community built around four guiding principles. Its website calls it principle driven and framework free, and quotes Joshua Kerievsky, CEO of Industrial Logic, describing it as a community of people interested in uncovering better ways of getting awesome results. It builds on agile and lean ideas and does not replace a method: you apply the principles inside whatever way of working you use.",
    "现代敏捷是围绕四条指导原则形成的社群。它的网站称自己“以原则驱动、不依赖框架”，并引用 Industrial Logic 公司首席执行官 Joshua Kerievsky 的话，称其为一个由希望探索更好方法、以获得出色成果的人组成的社群。它建立在敏捷和精益思想之上，并不取代任何方法：你可以在自己所用的工作方式中运用这些原则。"),
  principles: { h: ph("The four principles", "四条原则"), i: [
    [ph("Make People Awesome", "让人们变得出色"), ph("Ask how to make everyone in your ecosystem awesome: those who use, make, buy, sell or fund what you create.", "思考如何让生态中的每个人都变得出色：使用、制作、购买、销售或资助你所创造事物的人。")],
    [ph("Make Safety a Prerequisite", "把安全作为前提"), ph("Establish safety before hazardous work, and protect people’s time, information, reputation, money, health and relationships.", "在从事有风险的工作之前先建立安全，并保护人们的时间、信息、声誉、金钱、健康和人际关系。")],
    [ph("Experiment & Learn Rapidly", "快速实验与学习"), ph("Experiment often, and make experiments safe to fail so that people are not afraid to run more of them.", "频繁实验，并让实验“失败也安全”，这样人们才不怕做更多实验。")],
    [ph("Deliver Value Continuously", "持续交付价值"), ph("Divide larger amounts of value into smaller pieces that can be delivered safely now rather than later.", "把较大的价值拆成较小的部分，在安全的前提下现在就交付，而不是以后。")]] },
  why: { h: ph("Why it exists", "为何需要它"), i: [
    [ph("Simpler, sturdier ways to be agile", "更简单、更稳健的敏捷方式"), ph("The site says that over the past decade innovative companies, thought leaders and lean and agile pioneers found simpler, more streamlined ways to be agile, and that these share a focus on exceptional outcomes and an outstanding culture.", "网站称，过去十年里，创新型公司、思想领袖以及精益和敏捷的先行者找到了更简单、更精简的敏捷方式，这些方式都注重出色的成果和优秀的文化。")],
    [ph("A short list that is easy to remember", "一份易记的简短清单"), ph("Four principles are easier to keep in mind during daily work than a long list of practices, and they can be used with any framework.", "与一长串实践相比，四条原则更容易在日常工作中记住，并且可以与任何框架搭配使用。")],
    [ph("Safety and learning come first", "安全与学习优先"), ph("The site argues that you cannot make people awesome or make safety a prerequisite if you are not learning, so learning ties the other principles together.", "网站认为，如果不学习，就无法让人变得出色，也无法把安全作为前提，因此学习把其他原则联系在了一起。")],
    [ph("A claim to treat with care", "需要谨慎看待的说法"), ph("The site says the principles are backed by well-known organizations such as Google, Amazon, Airbnb and Etsy. It gives no study or data for this, so treat it as the community’s own claim.", "网站称这些原则得到谷歌、亚马逊、Airbnb 和 Etsy 等知名组织的支持，但未提供相关研究或数据，因此应视为该社群自己的说法。")]] },
  how: { h: ph("How to apply it", "如何落实"), i: [
    [ph("Pick one principle as this week’s focus", "选一条原则作为本周重点"), ph("The site offers a spinner that picks a principle at random for training classes or a daily focus; the wheel above does the same.", "网站提供一个转盘，可为培训课程或每日重点随机选出一条原则；上面的轮盘也能做到这一点。")],
    [ph("Turn it into a question", "把它变成一个问题"), ph("For example: “How could valuable work be delivered faster?” Ask it in planning and again in the review.", "例如：“如何能更快地交付有价值的工作？”在计划时问一次，在回顾时再问一次。")],
    [ph("Run one small experiment that is safe to fail", "做一个小而“失败也安全”的实验"), ph("Choose a change you can undo, try it for a short time and look at what happened.", "选择一项可以撤销的改变，试行一小段时间，并观察结果。")],
    [ph("Check safety before the risky step", "在冒险的一步之前先确认安全"), ph("Ask what could go wrong for people, and put the protection in place first.", "先问问人们可能遇到什么问题，再提前做好保护措施。")],
    [ph("Use it with the framework you already have", "与现有框架搭配使用"), ph("Use the principles to judge your Scrum, Kanban or SAFe practices: do they make people awesome, keep them safe, teach you quickly and deliver value?", "用这些原则来检验你的 Scrum、看板或 SAFe 实践：它们是否让人变得出色、保障安全、让你快速学习并交付价值？")]] },
  vs: { h: ph("Modern Agile and the Agile Manifesto", "现代敏捷与《敏捷宣言》"), i: [
    [ph("Size", "规模"), ph("The Manifesto has four values and twelve principles; Modern Agile has four principles.", "《宣言》有四项价值观和十二条原则；现代敏捷有四条原则。")],
    [ph("Emphasis", "侧重点"), ph("The Manifesto stresses individuals and interactions, working software, customer collaboration and responding to change; Modern Agile stresses people, safety, experiments and continuous delivery.", "《宣言》强调个体和互动、可工作的软件、客户合作和响应变化；现代敏捷强调人、安全、实验和持续交付。")],
    [ph("What they are", "它们是什么"), ph("Both are philosophies rather than methods. Neither names meetings or roles.", "二者都是理念而不是方法，都不规定会议或角色。")],
    [ph("Note", "说明"), ph("This comparison is the toolbox’s own reading; the Modern Agile site does not compare itself with the Manifesto.", "此比较是本工具箱自己的解读；现代敏捷网站并未拿自己与《宣言》作比较。")]] },
  dos: [
    [ph("Ask the question for each principle", "对每条原则都提出相应问题"), ph("A principle only changes behavior when it becomes a question you ask in real decisions.", "只有把原则变成在实际决策中提出的问题，它才会改变行为。")],
    [ph("Make experiments safe to fail", "让实验“失败也安全”"), ph("Keep them small, time-boxed and reversible.", "让实验保持小规模、有时间限制且可撤销。")],
    [ph("Look beyond your team", "眼光超出自己的团队"), ph("The people to make awesome include those who use, make, buy, sell and fund the work.", "要让其变得出色的人，包括使用、制作、购买、销售和资助这项工作的人。")],
    [ph("Slice work so some of it can ship now", "把工作切开，让一部分现在就能交付"), ph("Value delivered later helps nobody today.", "晚些交付的价值，今天对谁都没有帮助。")]],
  donts: [
    [ph("Do not treat it as a framework or a certification", "不要把它当作框架或认证"), ph("The site describes it as framework free; it does not tell you which roles or events to have.", "网站称其“不依赖框架”；它不会告诉你该设哪些角色或事件。")],
    [ph("Do not put safety off until later", "不要把安全推迟到以后"), ph("The principle says to establish safety before hazardous work, not after something goes wrong.", "这条原则要求在从事有风险的工作之前先建立安全，而不是在出问题之后。")],
    [ph("Do not run experiments you cannot undo", "不要做无法撤销的实验"), ph("An experiment that is not safe to fail is a gamble.", "失败后无法承受的实验就是赌博。")],
    [ph("Do not read the slogans as proof", "不要把口号当作证据"), ph("The site’s statements about famous organizations are not evidence that the approach works for you; test it in your own setting.", "网站关于知名组织的说法并不能证明这种方法对你有效；请在自己的环境中检验。")]],
  note: ph("The principles are paraphrased from the Modern Agile home page (modernagile.org), the only page of the site read for this entry. The page does not say who started the community or when, and gives no studies or data for its claims. No scholarly study of Modern Agile was found or read for this page, so none is cited. The how, the questions, the examples and the comparison with the Manifesto are written for this toolbox.", "这些原则转述自现代敏捷网站的首页（modernagile.org），这也是为本条目阅读过的该网站唯一页面。该页面没有说明社群由谁在何时发起，也没有为其说法提供研究或数据。本页面未找到或阅读任何关于现代敏捷的学术研究，因此不作引用。关于“如何落实”、提问、示例以及与《宣言》的比较，均为本工具箱自行编写。"),
  sources: [
    [ph("Modern Agile", "现代敏捷（Modern Agile）"), ph("The community’s home page: the four principles and the spinner wheel.", "该社群的首页：四条原则和转盘。"), "https://modernagile.org/"],
    [ph("Manifesto for Agile Software Development", "敏捷软件开发宣言"), ph("The values that Modern Agile builds on, for comparison.", "现代敏捷所建立的基础，供对照参考。"), "https://agilemanifesto.org/"],
    [ph("Principles behind the Agile Manifesto", "敏捷宣言背后的原则"), ph("The twelve principles, for comparison.", "十二条原则，供对照参考。"), "https://agilemanifesto.org/principles.html"]],
  related: ["agile", "lean", "scrum", "kanban", "safe"]
};

/** Apply the philosophy split to a TOPICS-shaped object (English lang 0, Chinese lang 1). */
function applyPhilosophy(T, lang) {
  if (!T.scrum || !T.kanban || T.agile) return;
  const R = o => phPick(o, lang), list = (s, kind) => ({ t: kind || "list", h: R(s.h), i: R(s.i) });
  const links = (h, items) => ({ t: "links", h: lang ? h[1] : h[0], i: R(items) });
  const sc = T.scrum, kb = T.kanban;
  const values = sc.sections.splice(1, 1)[0];                         /* Agile Manifesto values */
  const principles = kb.sections.splice(1, 2);                          /* five Lean principles, eight wastes */
  const mkDD = (dos, donts) => ({ t: "dd", h: lang ? "应做与不应做" : "Dos and don’ts", dos: R(dos), donts: R(donts) });
  const body = P => [
    { t: "p", x: R(P.intro) }];
  T.agile = { group: "philosophy", title: R(PH_AGILE.title), tagline: R(PH_AGILE.tagline), sections: [
    ...body(PH_AGILE), values, { t: "agile-lab", h: lang ? "试一试：敏捷循环" : "Try it: the agile cycle" }, list(PH_AGILE.principles), list(PH_AGILE.why), list(PH_AGILE.how, "steps"), list(PH_AGILE.frameworks), mkDD(PH_AGILE.dos, PH_AGILE.donts),
    { t: "note", h: lang ? "来源质量" : "Source quality", x: R(PH_AGILE.note) }, links(["Sources", "来源"], PH_AGILE.sources), links(["Scholarly references", "学术参考文献"], PH_AGILE.refs)], related: PH_AGILE.related.slice() };
  T.lean = { group: "philosophy", title: R(PH_LEAN.title), tagline: R(PH_LEAN.tagline), sections: [
    ...body(PH_LEAN), { t: "lean-lab", h: lang ? "试一试：精益五项原则" : "Try it: the five Lean principles" }, list(PH_LEAN.pillars), principles[1], list(PH_LEAN.why), list(PH_LEAN.frameworks), mkDD(PH_LEAN.dos, PH_LEAN.donts),
    { t: "note", h: lang ? "来源质量" : "Source quality", x: R(PH_LEAN.note) }, links(["Sources", "来源"], PH_LEAN.sources), links(["Scholarly references", "学术参考文献"], PH_LEAN.refs)], related: PH_LEAN.related.slice() };
  T["modern-agile"] = { group: "philosophy", title: R(PH_MA.title), tagline: R(PH_MA.tagline), sections: [
    ...body(PH_MA), list(PH_MA.principles), { t: "ma-lab", h: lang ? "试一试：现代敏捷轮盘" : "Try it: the Modern Agile wheel" }, list(PH_MA.why), list(PH_MA.how, "steps"), list(PH_MA.vs), mkDD(PH_MA.dos, PH_MA.donts),
    { t: "note", h: lang ? "来源质量" : "Source quality", x: R(PH_MA.note) }, links(["Sources", "来源"], PH_MA.sources)], related: PH_MA.related.slice() };
  /* Scrum and Kanban keep only their own framework */
  sc.title = R(PH_SCRUM.title); sc.sections[0].x = R(PH_SCRUM.intro); sc.sections.push(links(["Sources", "来源"], PH_SCRUM.sources)); sc.related = [...new Set([...PH_SCRUM.related, ...(sc.related || [])])].filter(r => r !== "dependencies");
  sc.sections.splice(1, 4, { t: "scrum-lab", h: lang ? "试一试：Scrum 框架" : "Try it: the Scrum framework" }); /* accountabilities, events, artifacts, pillars and values now live in the tool */
  kb.title = R(PH_KANBAN.title); kb.sections[0].x = R(PH_KANBAN.intro); kb.sections.push(links(["Sources", "来源"], PH_KANBAN.sources), links(["Scholarly references", "学术参考文献"], PH_KANBAN.refs)); kb.related = [...new Set([...PH_KANBAN.related, ...(kb.related || [])])].filter(r => r !== "dependencies");
  ["safe", "waterfall", "pmbok"].forEach(id => { if (T[id] && T[id].related) ["agile", "lean"].forEach(r => { if (!T[id].related.includes(r) && (id !== "pmbok" || r === "agile")) T[id].related.push(r); }); });
}
applyPhilosophy(TOPICS, 0);
