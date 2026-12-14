"use strict";
/* ---------- Interactive tools for the Philosophy pages ----------
   1. Agile page: the agile cycle as a ring of six steps (Plan, Design, Develop, Test, Deploy, Review) with what happens in each,
      who takes part, what comes out, and which Manifesto value or principle it serves.
   2. Modern Agile page: the four principles as a wheel, with the site's explanation, a question to ask, and an example.
   The cycle and the examples are this toolbox's own teaching aids; the Manifesto and Modern Agile wording is paraphrased. */
const PLP = p => p[LANG === "zh" ? 1 : 0];
const PLT = {
  "cyc.hint": ["This is a common way to draw the agile cycle, not part of the Manifesto. Real teams work in small slices and the steps overlap. Select a step, or use Next, to see what happens and which Manifesto principle it serves.", "这是画敏捷循环的一种常见方式，并不属于《宣言》。实际的团队以小块工作，各步骤会相互交叠。选择一个步骤或点击“下一步”，查看其中发生什么，以及它体现《宣言》的哪条原则。"],
  "cyc.center": ["Agile cycle", "敏捷循环"], "cyc.iter": ["Turn {n}", "第 {n} 轮"],
  "cyc.step": ["Step {n} of 6", "第 {n} 步，共 6 步"], "cyc.prev": ["Previous", "上一步"], "cyc.next": ["Next step", "下一步"],
  "cyc.who": ["Who", "谁参与"], "cyc.out": ["What comes out", "产出"], "cyc.man": ["Agile Manifesto", "《敏捷宣言》"], "cyc.see": ["Where you see it", "在框架中的体现"],
  "cyc.loop": ["Then the cycle starts again with what you learned. Each turn is short, from days to a few weeks.", "然后带着所学再次开始循环。每一轮都很短，从几天到几周不等。"],
  "cyc.open": ["Read the Manifesto", "阅读《宣言》"], "cyc.openp": ["Read the principles", "阅读原则"],
  "cyc.pick": ["Select a step in the ring to see what happens in it.", "选择圆环中的一个步骤，查看其中发生什么。"],
  "ma.hint": ["Select a principle on the wheel, or spin for a focus of the day. The explanations paraphrase modernagile.org; the questions and examples are suggestions written for this toolbox, except “How could valuable work be delivered faster?”, which the site itself asks.", "在轮盘上选择一条原则，或转一下得到今日重点。说明转述自 modernagile.org；其中的提问和示例是为本工具箱编写的建议，只有“如何能更快地交付有价值的工作？”一句来自该网站本身。"],
  "ma.center": ["Modern Agile", "现代敏捷"], "ma.spin": ["Spin for today’s focus", "转一下，选今日重点"],
  "ma.ask": ["Ask yourself", "问问自己"], "ma.ex": ["An example", "示例"], "ma.pick": ["Select a principle on the wheel to read what it means.", "在轮盘上选择一条原则，阅读它的含义。"],
  "ma.today": ["Focus for today", "今日重点"],
  "ln.hint": ["The five steps follow the Lean Enterprise Institute’s page on Lean thinking (Womack and Jones, 1996); the same page says the two authors later simplified them to Purpose, Process and People. The questions, the wastes to look for and the examples are teaching aids written for this toolbox. Select a step, or use Next, to see what it means and how to apply it.", "这五个步骤依据精益企业研究院关于精益思想的页面（Womack 和 Jones，1996）；该页面还提到两位作者后来把它们简化为“目的、流程、人员”。其中的提问、需要留意的浪费和示例是为本工具箱编写的教学辅助。选择一个步骤或点击“下一步”，查看它的含义和落实方法。"],
  "ln.center": ["Lean thinking", "精益思想"], "ln.step": ["Principle {n} of 5", "第 {n} 项原则，共 5 项"], "ln.turn": ["Round {n}", "第 {n} 轮"],
  "ln.ask": ["Ask yourself", "问问自己"], "ln.how": ["How to apply it", "如何落实"], "ln.waste": ["Wastes to look for", "需要留意的浪费"], "ln.see": ["Where you see it", "在框架中的体现"], "ln.ex": ["An example", "示例"],
  "ln.loop": ["Then go round again. The Lean Enterprise Institute describes repeating the cycle until perfect value is created with no waste, which is an ideal to move toward, not a state a team reaches.", "然后再来一轮。精益企业研究院把它描述为不断重复这一循环，直到以零浪费创造出完美的价值；这是一个努力靠近的理想，而不是团队能够达到的状态。"],
  "ln.pick": ["Select a principle in the ring to see what it means.", "选择圆环中的一项原则，查看它的含义。"]
};
const PLS = (k, v) => { const s = PLP(PLT[k]); return v ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s; };

const CYC_STEPS = [
  { n: ["Plan", "计划"], what: ["Agree what to try next and why: take the most valuable items from an ordered list, state a goal for this turn and who it helps.", "商定下一步要尝试什么以及为什么：从有序清单中取出最有价值的事项，写明这一轮的目标和受益对象。"],
    who: ["The team with the customer or product owner.", "团队，以及客户或产品负责人。"], out: ["A short, ordered plan and a goal for this turn.", "一份简短、有序的计划和本轮目标。"],
    man: [["Responding to change over following a plan", "响应变化高于遵循计划", 0], ["Welcome change", "欢迎变化", 1]],
    see: ["Scrum: Sprint Planning. Kanban: a replenishment meeting.", "Scrum：冲刺规划会议。看板：补充会议。"] },
  { n: ["Design", "设计"], what: ["Decide how to build the first slice in the simplest way that could work: sketch the flow, the data and the examples that will show it works.", "决定如何用最简单可行的方式构建第一小块：勾画流程、数据，以及能证明它可行的示例。"],
    who: ["The team, with a designer or architect if there is one.", "团队，如有设计师或架构师则一同参与。"], out: ["A sketch or a small design decision: just enough to start.", "一份草图或一个小的设计决定：够用即可。"],
    man: [["Simplicity", "简洁", 1], ["Self-organizing teams", "自组织团队", 1]],
    see: ["Scrum: part of the Sprint work, prepared in Product Backlog refinement. Kanban: part of the work as items flow.", "Scrum：属于冲刺内的工作，在产品待办列表梳理中准备。看板：随工作项流动而进行。"] },
  { n: ["Develop", "开发"], what: ["Build the slice in small steps and integrate often, so that something always works.", "分小步构建这一小块并经常集成，让系统始终有可工作的部分。"],
    who: ["The people who create the result: developers, writers, engineers.", "创造成果的人：开发人员、撰写者、工程师。"], out: ["Work in progress that is integrated and reviewed.", "已集成并经过评审的在制成果。"],
    man: [["Motivated people", "有动力的人", 1], ["Sustainable pace", "可持续的节奏", 1]],
    see: ["Scrum: work on the Sprint Backlog, with the Daily Scrum. Kanban: items in the in-progress columns, held by WIP limits.", "Scrum：处理冲刺待办列表上的工作，并开每日站会。看板：处于“进行中”各列的工作项，受在制品限制约束。"] },
  { n: ["Test", "测试"], what: ["Check that the slice works and meets the agreed criteria, with automated tests where possible and checks by people who know the need.", "检查这一小块是否可用并满足约定的标准：尽量采用自动化测试，并由了解需求的人检验。"],
    who: ["Team members, testers and, where possible, users.", "团队成员、测试人员，可能的话还有用户。"], out: ["Evidence that it works; defects fixed or listed.", "它可用的证据；已修复或已记录的缺陷。"],
    man: [["Technical excellence", "技术卓越", 1], ["Working results measure progress", "以可工作的成果衡量进展", 1]],
    see: ["Scrum: the Definition of Done. Kanban: the policy for leaving each column.", "Scrum：完成定义。看板：离开每一列的政策。"] },
  { n: ["Deploy", "部署"], what: ["Put the result into use, or into a state where it could be used, even if only for a few users at first.", "把成果投入使用，或者使其处于随时可用的状态，哪怕起初只面向少数用户。"],
    who: ["The team and whoever runs the service.", "团队以及负责运行服务的人。"], out: ["A working result in users’ hands.", "交到用户手中的可工作的成果。"],
    man: [["Deliver early and often", "尽早且频繁交付", 1], ["Short cycles", "短周期", 1]],
    see: ["Scrum: the Increment, released when the Product Owner decides. Kanban: the delivery point.", "Scrum：增量，由产品负责人决定何时发布。看板：交付点。"] },
  { n: ["Review", "回顾"], what: ["Look at what happened with the customer and the team: what worked, what users said, what to change in the product and in the way of working.", "与客户和团队一起回顾发生了什么：哪些有效，用户怎么说，产品和工作方式要改什么。"],
    who: ["The team, customers and stakeholders.", "团队、客户和相关方。"], out: ["Feedback, changes to the list and one improvement to the way of working.", "反馈、对清单的调整，以及一项对工作方式的改进。"],
    man: [["Reflect and adjust", "反思并调整", 1], ["Customer collaboration over contract negotiation", "客户合作高于合同谈判", 0]],
    see: ["Scrum: Sprint Review and Sprint Retrospective. Kanban: service delivery review.", "Scrum：冲刺评审会议和冲刺回顾会议。看板：服务交付评审。"] }
];
const MA_PRINCIPLES = [
  { n: ["Make People Awesome", "让人们变得出色"], key: "heart", cls: 0,
    what: ["Ask how you can make the people around the work awesome: those who use, make, buy, sell or fund the product or service. Learn their context and pain points, what holds them back and what they hope to achieve.", "思考如何让工作周围的人变得出色：使用、制作、购买、销售或资助产品或服务的人。了解他们的处境和痛点、是什么在阻碍他们，以及他们希望实现什么。"],
    ask: ["Who are the people in our ecosystem, and what would make them awesome?", "我们生态中有哪些人？怎样才能让他们变得出色？"], ex: ["Before choosing the next feature, talk to a support agent and a customer and ask what slows them down.", "在选择下一个功能之前，先与一位客服人员和一位客户交谈，问问是什么在拖慢他们。"] },
  { n: ["Deliver Value Continuously", "持续交付价值"], key: "box", cls: 1,
    what: ["Anything that is not delivered helps nobody become more awesome or safe. Divide larger amounts of value into smaller pieces that can be delivered safely now rather than later.", "没有交付的东西，无助于任何人变得更出色或更安全。把较大的价值拆成较小的部分，在安全的前提下现在就交付，而不是以后。"],
    ask: ["How could valuable work be delivered faster?", "如何能更快地交付有价值的工作？"], ex: ["Split a large report into three parts that can each be released, and ship the first one this week.", "把一份大报告拆成三个可以各自发布的部分，本周先发布第一部分。"] },
  { n: ["Make Safety a Prerequisite", "把安全作为前提"], key: "shield", cls: 2,
    what: ["Safety is a basic human need and a key to high performance. Establish it before hazardous work, and protect people’s time, information, reputation, money, health and relationships. Make collaborations, products and services resilient and safe.", "安全是人的基本需求，也是高绩效的关键。在从事有风险的工作之前先建立安全，保护人们的时间、信息、声誉、金钱、健康和人际关系，并让协作、产品和服务具备韧性且安全。"],
    ask: ["What could go wrong for people, and what do we put in place first?", "人们可能遇到什么问题？我们要先做好什么准备？"], ex: ["Agree a rollback plan before a release, and make it safe for anyone to say “I do not know”.", "发布之前先商定回滚方案，并让任何人都能放心地说“我不知道”。"] },
  { n: ["Experiment & Learn Rapidly", "快速实验与学习"], key: "flask", cls: 3,
    what: ["You cannot make people awesome or make safety a prerequisite if you are not learning. Experiment often and make experiments safe to fail. When you are stuck or not learning enough, run more experiments.", "如果不学习，就无法让人变得出色，也无法把安全作为前提。频繁实验，并让实验“失败也安全”。当你卡住或学得不够时，就多做实验。"],
    ask: ["What is the smallest safe experiment that would teach us something this week?", "本周能让我们学到东西的最小而安全的实验是什么？"], ex: ["Show a new feature to 5% of users, or try a different meeting format for two weeks.", "向 5% 的用户展示一个新功能，或把另一种会议形式试行两周。"] }
];

const LEAN_STEPS = [
  { n: ["Identify value", "确定价值"],
    what: ["Define value from the end customer’s point of view, for each product or service family. What the customer would pay for or notice is value; the rest is a candidate for removal.", "从最终客户的角度，为每个产品或服务系列界定价值。客户愿意为之付费或会留意到的才是价值，其余的都是可以考虑取消的对象。"],
    ask: ["What does the customer need and would pay for, and what do we produce that they would not notice?", "客户需要什么、愿意为什么付费？我们产出的哪些东西是客户根本不会留意的？"],
    how: ["Ask the customer what they need instead of describing what your process produces.", "直接问客户需要什么，而不是描述你的流程产出了什么。"],
    waste: [["Extra processing", "过度加工"]],
    see: ["Scrum: the Product Owner orders the Product Backlog by value. SAFe: value is defined per value stream.", "Scrum：产品负责人按价值排列产品待办列表。SAFe：按价值流界定价值。"],
    ex: ["A support team learns that customers want the first answer within an hour, not a long report, and drops the report.", "某支持团队了解到客户想要的是一小时内的首次答复，而不是一份冗长的报告，于是取消了这份报告。"] },
  { n: ["Map the value stream", "绘制价值流"],
    what: ["Identify every step from request to delivery for each product family and remove the steps that create no value wherever possible.", "为每个产品系列找出从提出请求到交付的每一步，并尽可能消除不创造价值的步骤。"],
    ask: ["Where does work wait, and which steps would the customer not miss?", "工作在哪里等待？哪些步骤即使取消，客户也不会在意？"],
    how: ["Draw every step with the time it takes and the time work waits between steps, use the eight wastes as a checklist and start with the longest waits or the most rework.", "画出每个步骤及其耗时，以及步骤之间的等待时间；用八种浪费作为检查清单，从等待最久或返工最多的地方入手。"],
    waste: [["Waiting", "等待"], ["Transportation", "运输"], ["Motion", "动作"]],
    see: ["SAFe: operational and development value streams. Kanban: the board columns are a map of the stream.", "SAFe：运营价值流和开发价值流。看板：看板上的各列就是价值流的地图。"],
    ex: ["A change request takes 20 days but only 2 days are spent working on it; the other 18 are queues for approval.", "一项变更请求耗时 20 天，真正处理的只有 2 天，其余 18 天都在排队等审批。"] },
  { n: ["Create flow", "创造流动"],
    what: ["Make the value-creating steps follow one another in tight sequence so the work moves smoothly toward the customer.", "让创造价值的步骤紧密衔接，使工作顺畅地流向客户。"],
    ask: ["What stops work from moving, and what can we stop starting so that more gets finished?", "是什么阻碍工作流动？我们可以少开始什么，好让更多的工作完成？"],
    how: ["Make the work visible and limit work in progress: less work started means more work finished, sooner.", "让工作可视化并限制在制品：开始的工作越少，完成得越多，也越快。"],
    waste: [["Waiting", "等待"], ["Inventory", "库存"], ["Transportation", "运输"]],
    see: ["Kanban: the board and WIP limits. Scrum: small Sprint Backlog items that are finished, not just started.", "看板：看板和在制品限制。Scrum：小而能够完成（而不仅是开始）的冲刺待办事项。"],
    ex: ["A team limits itself to three items in progress and finds that a review step was the bottleneck.", "某团队把进行中的工作限制为三项，结果发现评审环节才是瓶颈。"] },
  { n: ["Establish pull", "建立拉动"],
    what: ["As flow is introduced, let the customer pull value from the next upstream activity instead of pushing work onward.", "随着流动的建立，让客户从上游的下一个活动中“拉动”价值，而不是把工作向前推。"],
    ask: ["Are we starting this because someone needs it, or because it is on the schedule?", "我们开始这件事，是因为有人需要，还是因为排在计划里？"],
    how: ["Start new work when there is capacity or a request, not because it is scheduled.", "在有产能或有请求时才开始新工作，而不是因为排在计划里。"],
    waste: [["Overproduction", "过度生产"], ["Inventory", "库存"]],
    see: ["Kanban: a pull system, where new items enter only when a slot is free. Scrum: the team pulls items into the Sprint.", "看板：拉动系统，只有出现空位才放入新工作项。Scrum：团队把事项拉入冲刺。"],
    ex: ["Instead of assigning the next ten tickets, the support team takes the next one when a person is free.", "支持团队不再预先分派接下来的十张工单，而是在有人空闲时才领取下一张。"] },
  { n: ["Seek perfection", "追求尽善尽美"],
    what: ["Repeat the cycle again and again until perfect value is created with no waste. In practice it is a direction: there is always more waste to remove.", "不断重复这一循环，直到以零浪费创造出完美的价值。在实践中，它是一个方向：总还有更多浪费可以消除。"],
    ask: ["What is the cause of this problem, and what is the next small improvement?", "这个问题的根源是什么？下一个小改进是什么？"],
    how: ["Stop and fix problems at the source, find the cause rather than patching the symptom, and improve in small steps with the people who do the work: plan, do, check, act.", "在源头停下来解决问题，找出原因而不是修补表面现象，并与做事的人一起小步改进：计划、执行、检查、处理。"],
    waste: [["Defects", "缺陷"], ["Non-utilized talent", "未被利用的人才"]],
    see: ["Scrum: the Sprint Retrospective. Kanban: improve collaboratively, evolve experimentally. Toyota: kaizen.", "Scrum：冲刺回顾会议。看板：协作改进、实验演进。丰田：改善（kaizen）。"],
    ex: ["After a defect escapes, the team asks why five times and changes the check that missed it.", "出现缺陷漏出后，团队连问五次“为什么”，并改进了当初漏掉它的检查环节。"] }
];
const MA_ICON = {
  heart: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
  box: "M21 7.5l-9-5-9 5v9l9 5 9-5v-9zM12 4.8l5.6 3.1L12 11 6.4 7.900zM5 9.600l6 3.300v6.400l-6-3.300zm8 9.700v-6.400l6-3.300v6.400z",
  shield: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.2l7 3.100V11c0 4.400-2.900 8.500-7 9.800V3.200z",
  flask: "M7 2v2h1v5.500L3.200 18.400C2.500 19.700 3.400 21.300 4.900 21.300h14.200c1.500 0 2.400-1.600 1.700-2.900L16 9.500V4h1V2H7zm3 2h4v6.100l.3.500L17.600 17H6.400l3.300-6.400.3-.5V4z"
};

/* Colour for each step of a ring: the site's category colours, so the sections read apart at a glance. */
const PL_COL = ["frameworks", "people", "tools", "raid", "bestpractices", "concepts"].map(c => `var(--c-${c})`);
const plSeg = (i, n, r0, r1, rt) => { const a0 = -90 + i * (360 / n), a1 = a0 + 360 / n, [x, y] = polar(50, 50, rt, (a0 + a1) / 2);
  return `<path class="pl-seg" data-pl-seg="${i}" style="--sg:${PL_COL[i]}" d="${arcPath(50, 50, r0, r1, a0 + 1.6, a1 - 1.6)}"/><text class="pl-num" data-pl-num="${i}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle" dominant-baseline="central">${i + 1}</text>`; };
const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
const arcPath = (cx, cy, r0, r1, a0, a1) => {
  const [x0, y0] = polar(cx, cy, r1, a0), [x1, y1] = polar(cx, cy, r1, a1), [x2, y2] = polar(cx, cy, r0, a1), [x3, y3] = polar(cx, cy, r0, a0), big = a1 - a0 > 180 ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r1} ${r1} 0 ${big} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}A${r0} ${r0} 0 ${big} 0 ${x3.toFixed(2)} ${y3.toFixed(2)}z`;
};
const plWrap = (s, id, cls, hint, html) => `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="${id}" class="${cls}"><p class="sec-sub">${esc(hint)}</p>${html}</div></section>`;

/* ===== Agile cycle ===== */
function cycHTML(s) {
  const segs = CYC_STEPS.map((_, i) => plSeg(i, 6, 17, 27, 22)).join("");
  const labs = CYC_STEPS.map((c, i) => {
    const a = -60 + i * 60, [x, y] = polar(50, 50, 38.5, a), side = Math.abs(x - 50) < 8 ? "top" : x > 50 ? "r" : "l";
    return `<button type="button" class="pl-lab pl-${side}" data-pl-step="${i}" aria-pressed="false" style="--sg:${PL_COL[i]};left:${x.toFixed(1)}%;top:${y.toFixed(1)}%">${esc(PLP(c.n))}</button>`;
  }).join("");
  return plWrap(s, "agile-cycle", "pl pl-cyc", PLS("cyc.hint"), `<div class="pl-row">
    <div class="pl-ring"><svg viewBox="0 0 100 100" aria-hidden="true">${segs}</svg><div class="pl-mid"><b>${esc(PLS("cyc.center"))}</b><small class="pl-iter"></small></div>${labs}</div>
    <div class="pl-panel" aria-live="polite"></div></div>`);
}
function cycDraw(box) {
  const S = box.__s, c = CYC_STEPS[S.i];
  box.querySelectorAll("[data-pl-step]").forEach(b => b.setAttribute("aria-pressed", String(S.i >= 0 && +b.dataset.plStep === S.i)));
  box.querySelectorAll("[data-pl-seg]").forEach(p => p.classList.toggle("on", +p.dataset.plSeg === S.i));
  box.querySelectorAll("[data-pl-num]").forEach(p => p.classList.toggle("on", +p.dataset.plNum === S.i));
  box.querySelector(".pl-iter").textContent = PLS("cyc.iter", { n: S.turn });
  const panel = box.querySelector(".pl-panel");
  if (S.i < 0) { panel.innerHTML = `<p class="venn-hint">${esc(PLS("cyc.pick"))}</p>`; return; }
  const man = c.man.map(([en, zh, kind]) => `<li><a href="https://agilemanifesto.org/${kind ? "principles.html" : ""}" target="_blank" rel="noopener">${esc(LANG === "zh" ? zh : en)}${typeof NEWTAB !== "undefined" ? NEWTAB : ""}</a> <small>${esc(PLS(kind ? "cyc.openp" : "cyc.open"))}</small></li>`).join("");
  panel.innerHTML = `<p class="pl-no">${esc(PLS("cyc.step", { n: S.i + 1 }))}</p><h3>${esc(PLP(c.n))}</h3><p>${esc(PLP(c.what))}</p>
    <dl class="pl-d"><div><dt>${esc(PLS("cyc.who"))}</dt><dd>${esc(PLP(c.who))}</dd></div><div><dt>${esc(PLS("cyc.out"))}</dt><dd>${esc(PLP(c.out))}</dd></div><div><dt>${esc(PLS("cyc.see"))}</dt><dd>${esc(PLP(c.see))}</dd></div>
    <div><dt>${esc(PLS("cyc.man"))}</dt><dd><ul class="pl-man">${man}</ul></dd></div></dl>
    ${S.i === 5 ? `<p class="pl-loop">${esc(PLS("cyc.loop"))}</p>` : ""}
    <div class="pl-nav"><button type="button" class="btn small outlined" data-pl-move="-1">${esc(PLS("cyc.prev"))}</button><button type="button" class="btn small tonal" data-pl-move="1">${esc(PLS("cyc.next"))}</button></div>`;
}

/* ===== Modern Agile wheel ===== */
function maHTML(s) {
  const segs = MA_PRINCIPLES.map((p, i) => `<path class="pl-q pl-q${p.cls}" data-pl-q="${i}" d="${arcPath(50, 50, 17, 46, -135 + i * 90 + .8, -45 + i * 90 - .8)}"/>`).join("");
  const pos = [[50, 21], [79, 50], [50, 79], [21, 50]];
  const labs = MA_PRINCIPLES.map((p, i) => `<button type="button" class="pl-qb" data-pl-qb="${i}" aria-pressed="false" style="left:${pos[i][0]}%;top:${pos[i][1]}%"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MA_ICON[p.key]}"/></svg><span>${esc(PLP(p.n))}</span></button>`).join("");
  return plWrap(s, "modern-agile", "pl pl-ma", PLS("ma.hint"), `<div class="pl-row">
    <div class="pl-ring pl-wheel"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="pl-rim" cx="50" cy="50" r="49"/>${segs}<circle class="pl-hub" cx="50" cy="50" r="16.2"/></svg><div class="pl-mid pl-hubt"><b>${esc(PLS("ma.center"))}</b></div>${labs}</div>
    <div class="pl-panel" aria-live="polite"></div></div><p class="pl-spinwrap"><button type="button" class="btn small tonal" data-pl-spin>${esc(PLS("ma.spin"))}</button></p>`);
}
function maDraw(box) {
  const S = box.__s, p = MA_PRINCIPLES[S.i];
  box.querySelectorAll("[data-pl-qb]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.plQb === S.i)));
  box.querySelectorAll("[data-pl-q]").forEach(q => q.classList.toggle("on", +q.dataset.plQ === S.i));
  const panel = box.querySelector(".pl-panel");
  if (S.i < 0) { panel.innerHTML = `<p class="venn-hint">${esc(PLS("ma.pick"))}</p>`; return; }
  panel.innerHTML = `${S.spun ? `<p class="pl-no">${esc(PLS("ma.today"))}</p>` : ""}<h3><svg class="pl-pi pl-c${p.cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${MA_ICON[p.key]}"/></svg>${esc(PLP(p.n))}</h3><p>${esc(PLP(p.what))}</p>
    <dl class="pl-d"><div><dt>${esc(PLS("ma.ask"))}</dt><dd>${esc(PLP(p.ask))}</dd></div><div><dt>${esc(PLS("ma.ex"))}</dt><dd>${esc(PLP(p.ex))}</dd></div></dl>`;
}
/* ===== Lean thinking: five principles in a ring ===== */
function leanHTML(s) {
  const segs = LEAN_STEPS.map((_, i) => plSeg(i, 5, 14, 24, 19)).join("");
  const labs = LEAN_STEPS.map((c, i) => {
    const a = -90 + i * 72 + 36, [x, y] = polar(50, 50, 28, a), side = Math.abs(x - 50) < 6 ? "top" : x > 50 ? "r" : "l";
    return `<button type="button" class="pl-lab pl-${side}" data-pl-step="${i}" aria-pressed="false" style="--sg:${PL_COL[i]};left:${x.toFixed(1)}%;top:${y.toFixed(1)}%">${esc(PLP(c.n))}</button>`;
  }).join("");
  return plWrap(s, "lean-principles", "pl pl-lean", PLS("ln.hint"), `<div class="pl-row">
    <div class="pl-ring"><svg viewBox="0 0 100 100" aria-hidden="true">${segs}</svg><div class="pl-mid"><b>${esc(PLS("ln.center"))}</b><small class="pl-iter"></small></div>${labs}</div>
    <div class="pl-panel" aria-live="polite"></div></div>`);
}
function leanDraw(box) {
  const S = box.__s, c = LEAN_STEPS[S.i];
  box.querySelectorAll("[data-pl-step]").forEach(b => b.setAttribute("aria-pressed", String(S.i >= 0 && +b.dataset.plStep === S.i)));
  box.querySelectorAll("[data-pl-seg]").forEach(p => p.classList.toggle("on", +p.dataset.plSeg === S.i));
  box.querySelectorAll("[data-pl-num]").forEach(p => p.classList.toggle("on", +p.dataset.plNum === S.i));
  box.querySelector(".pl-iter").textContent = PLS("ln.turn", { n: S.turn });
  const panel = box.querySelector(".pl-panel");
  if (S.i < 0) { panel.innerHTML = `<p class="venn-hint">${esc(PLS("ln.pick"))}</p>`; return; }
  panel.innerHTML = `<p class="pl-no">${esc(PLS("ln.step", { n: S.i + 1 }))}</p><h3>${esc(PLP(c.n))}</h3><p>${esc(PLP(c.what))}</p>
    <dl class="pl-d"><div><dt>${esc(PLS("ln.ask"))}</dt><dd>${esc(PLP(c.ask))}</dd></div><div><dt>${esc(PLS("ln.how"))}</dt><dd>${esc(PLP(c.how))}</dd></div>
    <div><dt>${esc(PLS("ln.waste"))}</dt><dd>${c.waste.map(w => `<span class="chip tonal">${esc(PLP(w))}</span>`).join(" ")}</dd></div>
    <div><dt>${esc(PLS("ln.see"))}</dt><dd>${esc(PLP(c.see))}</dd></div><div><dt>${esc(PLS("ln.ex"))}</dt><dd>${esc(PLP(c.ex))}</dd></div></dl>
    ${S.i === 4 ? `<p class="pl-loop">${esc(PLS("ln.loop"))}</p>` : ""}
    <div class="pl-nav"><button type="button" class="btn small outlined" data-pl-move="-1">${esc(PLS("cyc.prev"))}</button><button type="button" class="btn small tonal" data-pl-move="1">${esc(PLS("cyc.next"))}</button></div>`;
}
function philoInit(root) {
  root.querySelectorAll(".pl-cyc").forEach(b => { if (!b.__i) { b.__i = 1; b.__s = { i: -1, turn: 1 }; cycDraw(b); } });
  root.querySelectorAll(".pl-lean").forEach(b => { if (!b.__i) { b.__i = 1; b.__s = { i: -1, turn: 1 }; leanDraw(b); } });
  root.querySelectorAll(".pl-ma").forEach(b => { if (!b.__i) { b.__i = 1; b.__s = { i: -1, spun: false }; maDraw(b); } });
}
document.addEventListener("click", e => {
  const box = e.target.closest && e.target.closest(".pl"); if (!box) return;
  const t = e.target.closest("[data-pl-step],[data-pl-seg],[data-pl-move],[data-pl-q],[data-pl-qb],[data-pl-spin]"); if (!t) return;
  const S = box.__s;
  if (box.classList.contains("pl-lean")) {
    if (t.dataset.plMove != null) { const d = +t.dataset.plMove; if (S.i < 0) S.i = d > 0 ? 0 : 4; else { const n = S.i + d; if (n > 4) { S.i = 0; S.turn++; } else if (n < 0) { S.i = 4; S.turn = Math.max(1, S.turn - 1); } else S.i = n; } }
    else S.i = +(t.dataset.plStep != null ? t.dataset.plStep : t.dataset.plSeg);
    leanDraw(box);
    if (t.dataset.plMove != null) { const nb = box.querySelector(`[data-pl-move="${t.dataset.plMove}"]`); if (nb && nb.focus) nb.focus(); }
  } else if (box.classList.contains("pl-cyc")) {
    if (t.dataset.plMove != null) { const d = +t.dataset.plMove; if (S.i < 0) S.i = d > 0 ? 0 : 5; else { const n = S.i + d; if (n > 5) { S.i = 0; S.turn++; } else if (n < 0) { S.i = 5; S.turn = Math.max(1, S.turn - 1); } else S.i = n; } }
    else S.i = +(t.dataset.plStep != null ? t.dataset.plStep : t.dataset.plSeg);
    cycDraw(box);
    if (t.dataset.plMove != null) { const nb = box.querySelector(`[data-pl-move="${t.dataset.plMove}"]`); if (nb && nb.focus) nb.focus(); }
  } else {
    if (t.dataset.plSpin != null) { let n; do { n = Math.floor(Math.random() * 4); } while (n === S.i && MA_PRINCIPLES.length > 1); S.i = n; S.spun = true; }
    else { S.i = +(t.dataset.plQb != null ? t.dataset.plQb : t.dataset.plQ); S.spun = false; }
    maDraw(box);
  }
});
