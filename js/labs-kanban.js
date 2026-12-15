"use strict";
/* ---------- Kanban page: a software team's board as a live, clickable simulation ----------
   The practices follow the Kanban Guide (Kanban University) and Anderson (2010), as listed in the page's sources. The board layout, the example work items and
   the simulation are this toolbox's own teaching illustration, not a model of any real team. One simulated tick is one day. */
const KBP = p => p[LANG === "zh" ? 1 : 0];
const KBT = {
  hint: ["Watch work flow across a software team’s board, then select any element (a column, a card, a limit, a measure or a meeting) to read what it is and see an example. Filter by Kanban practice to focus on one idea. The board and the animation are this toolbox’s own illustration; one tick is one day.", "观察工作如何流过软件团队的看板，然后选择任意元素（列、卡片、限制、指标或会议），查看它的含义和示例。可按看板实践筛选，聚焦某一个概念。看板和动画是本工具箱自制的示意；一个时间步长代表一天。"],
  all: ["All", "全部"], f_viz: ["Visualize", "可视化"], f_wip: ["Limit WIP", "限制在制品"], f_flow: ["Manage flow", "管理流动"], f_pol: ["Policies", "明确策略"], f_fb: ["Feedback and improvement", "反馈与改进"],
  pause: ["Pause", "暂停"], play: ["Play", "播放"], pick: ["Select an element of the board to read about it. Every card, column, limit and measure is clickable.", "选择看板上的任一元素来了解它。每张卡片、每一列、每个限制和指标都可以点击。"],
  what: ["What it is", "它是什么"], ex: ["Example", "示例"], related: ["Connected to", "相关元素"], clear: ["Clear selection", "取消选择"],
  guide: ["Kanban Guide", "《看板指南》"], aria: ["Kanban board for a software team. Each element is a button.", "软件团队的看板。每个元素都是一个按钮。"],
  d: ["d", "天"], per10: ["per 10 d", "每 10 天"], lead: ["Lead time", "前置时间"], cyc: ["Cycle time", "周期时间"], thr: ["Throughput", "吞吐量"], wipN: ["In progress", "进行中"], lit: ["WIP ÷ throughput", "WIP ÷ 吞吐量"],
  cfd: ["Cumulative flow", "累积流图"], pull: ["pull", "拉动"], exp: ["Expedite", "加急"], std: ["Standard", "标准"], done: ["delivered", "已交付"], wip: ["WIP", "WIP"],
  c_rep: ["Replenishment", "补充会议"], c_day: ["Daily kanban meeting", "每日看板会议"], c_rev: ["Service delivery review", "服务交付回顾"], c_imp: ["Improve by experiment", "用实验改进"], blocked: ["blocked", "受阻"]
};
const KBS = k => KBP(KBT[k]);
/* Practice each element illustrates: viz, wip, flow, pol, fb. */
const KB_EL = [
  { id: "board", k: "viz", n: ["Kanban board", "看板"],
    what: ["A visual model of how work flows from request to delivery. Each column is a step in the workflow and each card is one work item, so everyone sees the same picture.", "对工作如何从提出需求流转到交付的可视化模型。每一列是工作流中的一个步骤，每张卡片是一个工作项，所有人看到的是同一幅图景。"],
    ex: ["A team draws its real life cycle as columns: Backlog, Analyse, Develop, Test, Release, Done.", "团队把自己真实的开发生命周期画成几列：待办、分析、开发、测试、发布、完成。"], rel: ["card", "backlog", "done", "policy"] },
  { id: "backlog", k: "viz", n: ["Backlog (ready)", "待办（就绪）"],
    what: ["Where requested work waits to be pulled. It is not a commitment: a few ordered, ready items are kept so the team always has something to pull.", "已提出的工作等待被拉取的地方。它不是承诺：团队只保留少量排好序、已就绪的事项，保证总有东西可拉。"],
    ex: ["Requests that are sized and have clear acceptance criteria, refilled at the replenishment meeting.", "已估算规模、验收标准清晰的需求，在补充会议上补足。"], rel: ["c_rep", "pull", "expedite"] },
  { id: "analyse", k: "viz", n: ["Analyse", "分析"],
    what: ["Turn a request into something that can be built: clarify the requirement, agree acceptance criteria and sketch the design. In a classic life cycle this is requirements and design.", "把需求变成可以开发的内容：澄清需求、商定验收标准、勾勒设计。在传统生命周期中对应需求与设计阶段。"],
    ex: ["Talk to the user about “Export to CSV”, write its acceptance criteria and agree the approach.", "就“导出为 CSV”与用户沟通，写好验收标准并商定做法。"], rel: ["wip", "policy", "develop"] },
  { id: "develop", k: "viz", n: ["Develop", "开发"],
    what: ["Build the item: code, unit tests and a peer review. It usually has the most people in it, which is why it is the column most tempted to start too much.", "构建该工作项：编码、单元测试和同行评审。这一列通常人最多，所以也最容易开工过多。"],
    ex: ["Implement the export, write unit tests and get the pull request approved.", "实现导出功能、编写单元测试，并让拉取请求通过评审。"], rel: ["wip", "blocked", "test"] },
  { id: "test", k: "viz", n: ["Test", "测试"],
    what: ["Check the item against its acceptance criteria: integration, regression and user acceptance testing. A slow test step is the classic bottleneck.", "对照验收标准检查工作项：集成测试、回归测试和用户验收测试。测试环节过慢是典型的瓶颈。"],
    ex: ["Run the automated suite, then let the product owner try the feature in a test environment.", "运行自动化测试套件，再让产品负责人在测试环境中试用该功能。"], rel: ["wip", "cfd", "release"] },
  { id: "release", k: "viz", n: ["Release", "发布"],
    what: ["Put the item into production, ideally in small, frequent releases so that a problem is easy to find and undo.", "把工作项投入生产环境，最好小步、频繁发布，这样问题容易发现、也容易撤回。"],
    ex: ["Deploy behind a feature flag and watch the monitoring dashboards.", "通过功能开关部署，并观察监控面板。"], rel: ["done", "policy", "wip"] },
  { id: "done", k: "viz", n: ["Done (delivered)", "完成（已交付）"],
    what: ["Work that meets the exit policy of the last column and has reached the customer. Delivery, not “finished coding”, is where lead time ends.", "满足最后一列退出策略、已到达客户手中的工作。前置时间在“交付”时结束，而不是“编码完成”时。"],
    ex: ["The export feature is live and users can use it.", "导出功能已上线，用户可以使用。"], rel: ["leadtime", "throughput", "release"] },
  { id: "card", k: "viz", n: ["Work item (card)", "工作项（卡片）"],
    what: ["One piece of work that flows across the board. It shows what the team needs to see at a glance: a short title and how long it has been in the system.", "在看板上流动的一项工作。它一眼就展示团队需要知道的信息：简短的标题，以及它在系统中已经待了多久。"],
    ex: ["“Search”, number 14, three days old, now in Develop.", "“搜索”，编号 14，已有三天，目前在开发列。"], rel: ["cycletime", "blocked", "expedite"] },
  { id: "wip", k: "wip", n: ["WIP limit", "在制品（WIP）限制"],
    what: ["A cap on how many items can be in a column at once. When a column is full, nothing new enters until something leaves, so the team finishes work before starting more.", "一列中同时可容纳工作项数量的上限。一列满了，就没有新事项进入，直到有事项离开，于是团队先完成手头的工作，再开始新的。"],
    ex: ["Test has a limit of 2. When two items are being tested, Develop items must wait, which shows that testing is the bottleneck.", "测试列的限制是 2。当两个事项正在测试时，开发列的事项必须等待，这就暴露出测试是瓶颈。"], rel: ["pull", "littles", "cfd"] },
  { id: "pull", k: "wip", n: ["Pull system", "拉动系统"],
    what: ["Work is pulled by the next step when it has capacity, not pushed onto it. A dashed “pull” slot is open capacity: the card on its left can move in only when such a slot exists.", "下一个环节有余力时才去拉取工作，而不是被上游推过来。虚线的“拉动”空位表示空闲产能：只有出现这样的空位，左侧的卡片才能移进来。"],
    ex: ["A tester finishes an item, then pulls the next finished item from Develop.", "测试人员测完一项，再从开发列拉取下一个已完成的事项。"], rel: ["wip", "backlog", "littles"] },
  { id: "blocked", k: "flow", n: ["Blocked item", "受阻事项"],
    what: ["An item that cannot move, for example while it waits for an answer or an environment. Mark it visibly and swarm on it, because blocked work ages without anyone noticing.", "无法推进的事项，例如在等待答复或环境。要把它明显标出来并集中力量解决，因为受阻的工作会在无人察觉中变“老”。"],
    ex: ["A card waits for API credentials from another team; the red flag puts it on the agenda of the daily meeting.", "一张卡片在等另一个团队提供 API 凭据；红色标记让它进入每日会议的议程。"], rel: ["c_day", "cycletime", "card"] },
  { id: "expedite", k: "pol", n: ["Expedite lane", "加急通道"],
    what: ["A class of service for urgent work that may break the WIP limit. Keep it rare and agree in advance what qualifies, or everything becomes urgent.", "为紧急工作设立的服务类别，可以突破 WIP 限制。要保持稀少，并事先约定什么才算加急，否则一切都会变成紧急。"],
    ex: ["A fix for a production outage goes straight into Develop and moves through the top lane with priority.", "生产故障的修复直接进入开发列，并在最上面的通道中优先流转。"], rel: ["standard", "wip", "policy"] },
  { id: "standard", k: "pol", n: ["Standard lane (classes of service)", "标准通道（服务类别）"],
    what: ["Most work flows here, first in, first out. The other classes of service are fixed date, with a real deadline, and intangible, important but not urgent, such as technical debt.", "大多数工作在这里流转，先进先出。其他服务类别包括：固定日期（有真实的截止日期），以及无形（重要但不紧急，例如技术债）。"],
    ex: ["New features and ordinary bugs are standard; a regulatory change due on 1 July is fixed date.", "新功能和普通缺陷属于标准类；7 月 1 日到期的合规变更属于固定日期类。"], rel: ["expedite", "policy", "card"] },
  { id: "policy", k: "pol", n: ["Explicit policies", "明确的策略"],
    what: ["Written rules that everyone can see: when an item may enter or leave a column, how WIP limits are used and which classes of service exist. They make decisions consistent and can themselves be improved.", "人人看得到的书面规则：事项何时可以进入或离开一列、如何使用 WIP 限制、有哪些服务类别。它们让决策保持一致，本身也可以被改进。"],
    ex: ["“Test exit: all acceptance tests pass and no open critical bugs.”", "“测试列退出条件：所有验收测试通过，且没有未关闭的严重缺陷。”"], rel: ["wip", "expedite", "board"] },
  { id: "leadtime", k: "flow", n: ["Lead time", "前置时间"],
    what: ["The time from request to delivery, as the customer experiences it. It includes the time an item spends waiting in the backlog.", "从提出需求到交付的时间，按客户的感受来衡量。它包括事项在待办列表中等待的时间。"],
    ex: ["A request made on Monday and delivered on Friday of the next week has a lead time of 11 days.", "周一提出、下周五交付的需求，前置时间为 11 天。"], rel: ["cycletime", "throughput", "littles"] },
  { id: "cycletime", k: "flow", n: ["Cycle time", "周期时间"],
    what: ["The time from starting work on an item to finishing it. Short, predictable cycle times are a sign of healthy flow.", "从开始处理一个工作项到完成它的时间。周期时间短且可预测，是流动健康的标志。"],
    ex: ["Work started on Tuesday and done on Friday took 3 days.", "周二开工、周五完成的工作，周期时间为 3 天。"], rel: ["leadtime", "littles", "blocked"] },
  { id: "throughput", k: "flow", n: ["Throughput", "吞吐量"],
    what: ["The number of items finished per period. It measures output, not effort or busyness.", "每个周期内完成的工作项数量。它衡量的是产出，而不是投入或忙碌程度。"],
    ex: ["The team finishes about six items every two weeks.", "团队大约每两周完成六个工作项。"], rel: ["littles", "leadtime", "done"] },
  { id: "littles", k: "flow", n: ["Little’s Law", "利特尔法则"],
    what: ["Average cycle time = average WIP ÷ average throughput. With the same throughput, lowering WIP shortens cycle time, which is why WIP limits speed delivery up.", "平均周期时间 = 平均 WIP ÷ 平均吞吐量。在吞吐量不变时，降低 WIP 会缩短周期时间，这就是 WIP 限制能加快交付的原因。"],
    ex: ["12 items in progress and 3 finished a week give about 4 weeks; limiting WIP to 6 gives about 2 weeks.", "12 个在制品、每周完成 3 个，约需 4 周；把 WIP 限制为 6，则约需 2 周。"], rel: ["wip", "cycletime", "throughput"] },
  { id: "cfd", k: "flow", n: ["Cumulative flow diagram", "累积流图"],
    what: ["Shows how many items are in each column over time. A band that keeps widening reveals a bottleneck; steady, parallel bands mean stable flow.", "展示各列中的工作项数量随时间的变化。持续变宽的色带暴露出瓶颈；稳定、平行的色带意味着流动稳定。"],
    ex: ["If the Test band keeps widening, items are queuing for testing.", "如果测试色带不断变宽，说明工作项在排队等待测试。"], rel: ["wip", "test", "throughput"] },
  { id: "c_rep", k: "fb", n: ["Replenishment meeting", "补充会议"],
    what: ["A regular session where the team and the product owner decide which items to make ready next, based on capacity and priority.", "团队与产品负责人定期开会，根据产能和优先级决定接下来让哪些事项就绪。"],
    ex: ["Every Monday: refill the backlog to four ready items.", "每周一：把待办补足到四个已就绪的事项。"], rel: ["backlog", "pull", "c_day"] },
  { id: "c_day", k: "fb", n: ["Daily kanban meeting", "每日看板会议"],
    what: ["A short stand-up in front of the board. Walk it from right to left: look at blocked and ageing items first, then decide what to pull.", "在看板前开的简短站会。从右往左走一遍：先看受阻和停留过久的事项，再决定拉取什么。"],
    ex: ["Start at Release and ask what stops each item from moving on.", "从发布列开始，问问是什么阻止每个事项继续前进。"], rel: ["blocked", "c_rep", "c_rev"] },
  { id: "c_rev", k: "fb", n: ["Service delivery review", "服务交付回顾"],
    what: ["A regular look at delivery data, such as lead time, throughput and blocked work, with customers or stakeholders, to check that the service meets expectations.", "与客户或相关方定期回顾交付数据，如前置时间、吞吐量和受阻工作，检查服务是否满足期望。"],
    ex: ["Monthly: “85% of items were delivered within 10 days, up from 12.”", "每月一次：“85% 的事项在 10 天内交付，上月是 12 天。”"], rel: ["leadtime", "throughput", "c_imp"] },
  { id: "c_imp", k: "fb", n: ["Improve with experiments", "用实验改进"],
    what: ["Change the system in small steps and use the measures to see whether each change helped; keep the ones that did and drop the rest.", "以小步改变系统，并用度量判断每个改变是否有帮助；有效的保留，无效的放弃。"],
    ex: ["Lower Develop’s WIP limit from 3 to 2 for a month and compare cycle time.", "把开发列的 WIP 限制从 3 降到 2，试行一个月，并比较周期时间。"], rel: ["c_rev", "cycletime", "wip"] }
];
const kbById = id => KB_EL.find(e => e.id === id);
const KB_COLS = [
  { id: "backlog", n: ["Backlog", "待办"], pol: ["Ready: sized", "就绪：已估算"], lim: 0 },
  { id: "analyse", n: ["Analyse", "分析"], pol: ["Exit: criteria agreed", "退出：标准已商定"], lim: 2 },
  { id: "develop", n: ["Develop", "开发"], pol: ["Exit: peer reviewed", "退出：已评审"], lim: 3 },
  { id: "test", n: ["Test", "测试"], pol: ["Exit: tests pass", "退出：测试通过"], lim: 2 },
  { id: "release", n: ["Release", "发布"], pol: ["Exit: in production", "退出：已上线"], lim: 1 },
  { id: "done", n: ["Done", "完成"], pol: ["Delivered", "已交付"], lim: 0 }
];
const KB_WORK = [0, 2, 3, 3, 1];
const KB_TITLES = [["Login", "登录"], ["Search", "搜索"], ["Cart", "购物车"], ["Payment", "支付"], ["Profile", "个人资料"], ["Export", "导出"], ["Email", "邮件"], ["Audit log", "审计日志"], ["Tags", "标签"], ["API v2", "API v2"], ["Dark mode", "深色模式"], ["Invoices", "发票"], ["Reports", "报表"], ["Alerts", "提醒"]];
const KB_X = i => 120 + i * 172, KB_W = 168, KB_ROW = r => 176 + r * 56;
const KB_PRAC = ["viz", "wip", "flow", "pol", "fb"];
function kbEl(id, inner, cls) {
  const e = kbById(id);
  return `<g class="kb-el ${cls || ""}" data-kb="${id}" data-k="${e.k}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(KBP(e.n))}"><title>${esc(KBP(e.n))}</title>${inner}</g>`;
}
function kbHTML(s) {
  const T = (x, y, t, cls, anchor) => `<text class="${cls}" x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ""}>${esc(t)}</text>`;
  const chip = (id, x, y, w, label, cls) => kbEl(id, `<rect class="kb-chip-r" x="${x}" y="${y}" width="${w}" height="30" rx="15"/><text class="kb-chip-t" x="${x + w / 2}" y="${y + 20}" text-anchor="middle" data-lbl="${id}">${esc(label)}</text>`, "kb-chip " + (cls || ""));
  const cols = KB_COLS.map((c, i) => {
    const x = KB_X(i), tag = ["backlog", "analyse", "develop", "test", "release", "done"][i];
    return kbEl(tag, `<rect class="kb-col" x="${x}" y="20" width="${KB_W}" height="390" rx="16"/><rect class="kb-xband" x="${x + 6}" y="102" width="${KB_W - 12}" height="62" rx="10"/>${T(x + 16, 50, KBP(c.n), "kb-cn")}${i === 5 ? `<text class="kb-cnt" x="${x + KB_W - 16}" y="50" text-anchor="end" data-kbdone>0</text>` : ""}<path class="kb-div" d="M${x + 10} 96H${x + KB_W - 10}"/>`, `kb-colg kb-c${i}`);
  }).join("");
  const pols = KB_COLS.map((c, i) => i === 5 ? "" : kbEl("policy", `<rect class="kb-hit" x="${KB_X(i) + 8}" y="58" width="${KB_W - 16}" height="28" rx="8"/>${T(KB_X(i) + 16, 77, KBP(c.pol), "kb-pol")}`, "kb-polg")).join("");
  const wips = KB_COLS.map((c, i) => c.lim ? kbEl("wip", `<rect class="kb-badge" x="${KB_X(i) + KB_W - 76}" y="32" width="66" height="26" rx="13" data-wb="${i}"/><text class="kb-bt" x="${KB_X(i) + KB_W - 43}" y="50" text-anchor="middle" data-wt="${i}">${KBS("wip")} 0/${c.lim}</text>`, "kb-wipg") : "").join("");
  const lanes = kbEl("expedite", `<rect class="kb-hit" x="18" y="104" width="88" height="58" rx="10"/>${T(62, 138, KBS("exp"), "kb-lane", "middle")}`, "kb-laneg") + kbEl("standard", `<rect class="kb-hit" x="18" y="190" width="88" height="190" rx="10"/>${T(62, 288, KBS("std"), "kb-lane", "middle")}`, "kb-laneg");
  /* open WIP capacity is drawn as a dashed "pull" slot: the item to its left moves in only when such a slot exists */
  const pull = [1, 2, 3, 4].map(i => Array.from({ length: KB_COLS[i].lim }, (_, r) => kbEl("pull", `<rect class="kb-ghr" x="${KB_X(i) + 12}" y="${KB_ROW(r)}" width="144" height="46" rx="10"/><text class="kb-ght" x="${KB_X(i) + 84}" y="${KB_ROW(r) + 28}" text-anchor="middle">&#8592; ${esc(KBS("pull"))}</text>`, "kb-ghost").replace('class="kb-el', `data-gc="${i}" data-gr="${r}" class="kb-el`)).join("")).join("");
  const br = (x0, x1, y, id, lbl, cx) => `<path class="kb-br" d="M${x0} ${y - 8}V${y}H${x1}V${y - 8}"/>` + chip(id, cx - 78, y - 15, 156, lbl, "kb-chip-m");
  const brs = br(120, 1152, 468, "leadtime", `${KBS("lead")} 0`, 636) + br(292, 1152, 508, "cycletime", `${KBS("cyc")} 0`, 722);
  const tile = (id, x, label, val, key) => kbEl(id, `<rect class="kb-tile" x="${x}" y="540" width="196" height="64" rx="14"/>${T(x + 14, 562, label, "kb-tl")}<text class="kb-tv" x="${x + 14}" y="590" data-val="${key || id}">${esc(val)}</text>`, "kb-tileg");
  const tiles = tile("throughput", 120, KBS("thr"), "0") + tile("wip", 326, KBS("wipN"), "0", "wipN") + tile("littles", 532, KBS("lit"), "0");
  const cads = [["c_rep", 120, 148], ["c_day", 276, 196], ["c_rev", 480, 196], ["c_imp", 684, 184]].map(([id, x, w]) => chip(id, x, 618, w, KBS(id), "kb-chip-c")).join("");
  const cfd = kbEl("cfd", `<rect class="kb-cfdf" x="880" y="520" width="272" height="124" rx="14"/><g class="kb-bands">${[0, 1, 2, 3, 4, 5].map(i => `<path class="kb-band kb-c${i}" data-band="${i}"/>`).join("")}</g>${T(894, 540, KBS("cfd"), "kb-tl")}`, "kb-cfdg");
  const boardBg = kbEl("board", `<rect class="kb-bg" x="8" y="8" width="1156" height="410" rx="22"/>`, "kb-boardg");
  const svg = `<svg class="kb-svg" viewBox="0 0 1180 660" role="group" aria-label="${esc(KBS("aria"))}">
    <defs><marker id="kbAh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="kb-ah"/></marker></defs>
    ${boardBg}${cols}${pols}${wips}${lanes}${pull}${brs}${tiles}${cads}${cfd}<g class="kb-cards"></g></svg>`;
  const tab = (k, lbl) => `<button type="button" class="kb-tab" data-kbf="${k}" aria-pressed="${k === "all"}">${esc(lbl)}</button>`;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="kanban" class="kb"><p class="sec-sub">${esc(KBS("hint"))}</p>
    <div class="kb-tools"><div class="kb-tabs" role="group" aria-label="${esc(KBS("f_viz"))}">${tab("all", KBS("all"))}${KB_PRAC.map(k => tab(k, KBS("f_" + k))).join("")}</div>
      <button type="button" class="btn small tonal kb-pp" data-kb-pause aria-pressed="false">&#10074;&#10074; ${esc(KBS("pause"))}</button></div>
    <div class="kb-wrap">${svg}</div><div class="kb-panel" aria-live="polite"></div></div></section>`;
}
/* ----- simulation ----- */
function kbInit(root) {
  root.querySelectorAll(".kb").forEach(box => { if (box.__i) return; box.__i = 1; kbStart(box); });
}
function kbStart(box) {
  const svg = box.querySelector(".kb-svg"), layer = svg.querySelector(".kb-cards"), NS = "http://www.w3.org/2000/svg";
  let seed = 11; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const S = box.__k = { tick: 0, cards: [], nid: 1, doneTotal: 0, doneTicks: [], lead: [], cyc: [], hist: [], sel: null, f: "all", paused: false };
  const work = c => KB_WORK[c] + (rnd() < .35 ? 1 : 0);
  const stdIn = c => S.cards.filter(x => x.col === c && !x.exp);
  function add(exp) {
    const t = KB_TITLES[(S.nid - 1) % KB_TITLES.length];
    S.cards.push({ id: S.nid++, t, exp, col: 0, rem: 0, blk: 0, born: S.tick, start: null, since: S.tick, el: null });
  }
  function move(c, to) {
    c.col = to; c.since = S.tick; c.rem = c.exp ? 1 : work(to);
    if (to === 1) c.start = S.tick;
    if (to === 5) { S.doneTotal++; S.doneTicks.push(S.tick); S.lead.push(S.tick - c.born); S.cyc.push(S.tick - (c.start == null ? c.born : c.start)); c.rem = 0; c.since = S.tick + S.cards.length / 1000; }
  }
  function step() {
    const T = ++S.tick;
    for (let col = 4; col >= 0; col--) {
      S.cards.filter(c => c.col === col).sort((a, b) => (b.exp - a.exp) || a.since - b.since).forEach(c => {
        if (c.blk > 0) { c.blk--; return; }
        if (col > 0) c.rem--;
        if (col === 0 || c.rem <= 0) { if (c.exp || col === 4 || stdIn(col + 1).length < KB_COLS[col + 1].lim) move(c, col + 1); }
      });
    }
    while (stdIn(0).length < 4) add(false);
    if (T % 17 === 8 && !S.cards.some(c => c.exp)) add(true);
    if (T % 11 === 5) { const k = stdIn(2).filter(c => !c.blk); if (k.length) k[0].blk = 3; }
    const done = S.cards.filter(c => c.col === 5).sort((a, b) => b.since - a.since);
    done.slice(4).forEach(c => { if (c.el) c.el.remove(); S.cards.splice(S.cards.indexOf(c), 1); });
    const cum = [0, 1, 2, 3, 4, 5].map(s => s === 5 ? S.doneTotal : S.cards.filter(c => c.col >= s && c.col < 5).length + S.doneTotal);
    S.hist.push(cum); if (S.hist.length > 40) S.hist.shift();
  }
  const avg = a => { const z = a.slice(-8); return z.length ? z.reduce((p, q) => p + q, 0) / z.length : 0; };
  function render() {
    const T = S.tick, d = KBS("d");
    const rows = {};
    S.cards.forEach(c => {
      const key = c.exp ? "x" + c.col : "s" + c.col; (rows[key] = rows[key] || []).push(c);
    });
    Object.keys(rows).forEach(k => rows[k].sort((a, b) => k[1] === "5" && k[0] === "s" ? b.since - a.since : a.since - b.since).forEach((c, i) => { c.row = i; }));
    S.cards.forEach(c => {
      if (!c.el) {
        c.el = document.createElementNS(NS, "g"); c.el.setAttribute("role", "button"); c.el.setAttribute("tabindex", "0"); c.el.setAttribute("aria-pressed", "false");
        c.el.innerHTML = `<rect class="kb-cr" width="144" height="46" rx="10"/><text class="kb-ct" x="12" y="20"></text><text class="kb-cs" x="12" y="37"></text><g class="kb-flag"><rect x="116" y="6" width="22" height="22" rx="6"/><text x="127" y="22" text-anchor="middle">!</text></g><path class="kb-bolt" d="M126 8l-8 13h6l-3 12 10-15h-6z"/>`;
        c.el.style.transform = `translate(${KB_X(c.col) + 12}px,${c.exp ? 110 : KB_ROW(c.row)}px)`; c.el.style.opacity = "0";
        layer.appendChild(c.el); if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => { c.el.style.opacity = "1"; }); else c.el.style.opacity = "1";
      }
      const id = c.exp ? "expedite" : c.blk > 0 ? "blocked" : "card";
      c.el.setAttribute("class", `kb-el kb-card kb-c${c.col}${c.exp ? " exp" : ""}${c.blk > 0 ? " blk" : ""}`);
      c.el.dataset.kb = id; c.el.dataset.k = kbById(id).k; c.el.setAttribute("aria-label", `${KBP(c.t)} (${KBP(kbById(id).n)})`);
      c.el.setAttribute("aria-pressed", String(S.sel === id));
      c.el.style.transform = `translate(${KB_X(c.col) + 12}px,${c.exp ? 110 : KB_ROW(c.row)}px)`;
      c.el.querySelector(".kb-ct").textContent = KBP(c.t);
      c.el.querySelector(".kb-cs").textContent = `#${c.id} · ${T - c.born}${d}${c.blk > 0 ? " · " + KBS("blocked") : ""}`;
    });
    svg.querySelectorAll(".kb-ghost").forEach(g => g.classList.toggle("show", +g.dataset.gr >= stdIn(+g.dataset.gc).length));
    KB_COLS.forEach((c, i) => {
      if (!c.lim) return; const n = stdIn(i).length + S.cards.filter(x => x.col === i && x.exp).length;
      const t = svg.querySelector(`[data-wt="${i}"]`), b = svg.querySelector(`[data-wb="${i}"]`);
      t.textContent = `${KBS("wip")} ${n}/${c.lim}`; b.classList.toggle("full", n >= c.lim);
    });
    svg.querySelector("[data-kbdone]").textContent = `${S.doneTotal} ${KBS("done")}`;
    const thr = S.doneTicks.filter(t => t > T - 10).length, wip = S.cards.filter(c => c.col >= 1 && c.col <= 4).length;
    const set = (id, v) => { const el = svg.querySelector(`[data-val="${id}"]`); if (el) el.textContent = v; };
    set("throughput", `${thr} ${KBS("per10")}`); set("wipN", String(wip)); set("littles", thr ? `${(wip / (thr / 10)).toFixed(1)} ${d}` : "–");
    const l = svg.querySelector('[data-lbl="leadtime"]'), cy = svg.querySelector('[data-lbl="cycletime"]');
    l.textContent = `${KBS("lead")} ${avg(S.lead).toFixed(0)} ${d}`; cy.textContent = `${KBS("cyc")} ${avg(S.cyc).toFixed(0)} ${d}`;
    /* cumulative flow diagram */
    const H = S.hist, n = H.length;
    if (n > 1) {
      const base = H[0][5], top = Math.max(...H.map(h => h[0])) - base || 1, x = i => 894 + i * (244 / (n - 1)), y = v => 632 - (v - base) / top * 78;
      for (let s = 0; s < 6; s++) {
        const up = H.map((h, i) => `${x(i).toFixed(1)} ${y(h[s]).toFixed(1)}`), lo = H.map((h, i) => `${x(i).toFixed(1)} ${y(s === 5 ? base : h[s + 1]).toFixed(1)}`).reverse();
        svg.querySelector(`[data-band="${s}"]`).setAttribute("d", `M${up.join("L")}L${lo.join("L")}z`);
      }
    }
    kbMark(box);
  }
  S.render = render; S.step = step;
  for (let i = 0; i < 18; i++) step();
  svg.classList.add("kb-still"); render(); kbPanel(box);
  setTimeout(() => svg.classList.remove("kb-still"), 60);
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pp = box.querySelector("[data-kb-pause]");
  const label = () => { pp.setAttribute("aria-pressed", String(S.paused)); pp.innerHTML = S.paused ? `&#9654; ${esc(KBS("play"))}` : `&#10074;&#10074; ${esc(KBS("pause"))}`; };
  S.paused = reduced; label(); S.label = label;
  S.timer = setInterval(() => { if (!svg.isConnected) { clearInterval(S.timer); return; } if (S.paused || (typeof document !== "undefined" && document.hidden)) return; step(); render(); }, 1500);
}
/* selection, filter and dimming */
function kbMark(box) {
  const S = box.__k;
  box.querySelectorAll("[data-kb]").forEach(n => { n.setAttribute("aria-pressed", String(n.dataset.kb === S.sel)); n.classList.toggle("dim", S.f !== "all" && n.dataset.k !== S.f); });
  box.querySelectorAll("[data-kbf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.kbf === S.f)));
}
function kbPanel(box) {
  const S = box.__k, panel = box.querySelector(".kb-panel"), e = S.sel && kbById(S.sel);
  if (!e) { panel.style.setProperty("--pk", "var(--primary)"); panel.innerHTML = `<div class="kb-empty"><span aria-hidden="true">&#128073;</span><p>${esc(KBS("pick"))}</p></div>`; return; }
  panel.style.setProperty("--pk", `var(--kp-${e.k})`);
  const chips = e.rel.map(r => `<button type="button" class="kb-rel" data-kb="${r}">${esc(KBP(kbById(r).n))}</button>`).join("");
  panel.innerHTML = `<div class="kb-ph"><h3>${esc(KBP(e.n))}</h3><span class="kb-badge-k">${esc(KBS("f_" + e.k))}</span><button type="button" class="btn small text" data-kb-clear>${esc(KBS("clear"))}</button></div>
    <div class="kb-cols"><div><b>${esc(KBS("what"))}</b><p>${esc(KBP(e.what))}</p></div><div><b>${esc(KBS("ex"))}</b><p>${esc(KBP(e.ex))}</p></div></div>
    <div class="kb-relrow"><span>${esc(KBS("related"))}</span>${chips}</div>`;
}
document.addEventListener("click", e => {
  const box = e.target.closest && e.target.closest(".kb"); if (!box || !box.__k) return;
  const S = box.__k, t = e.target.closest("[data-kb],[data-kbf],[data-kb-pause],[data-kb-clear]"); if (!t) return;
  if (t.dataset.kbf) S.f = t.dataset.kbf;
  else if (t.dataset.kbPause != null) { S.paused = !S.paused; S.label(); return; }
  else if (t.dataset.kbClear != null) S.sel = null;
  else if (t.dataset.kb) S.sel = S.sel === t.dataset.kb && t.classList.contains("kb-el") ? null : t.dataset.kb;
  kbMark(box); kbPanel(box);
  const p = box.querySelector(".kb-panel"), r = p.getBoundingClientRect ? p.getBoundingClientRect() : null;
  if (t.dataset.kb && r && (r.bottom > innerHeight || r.top < 0) && p.scrollIntoView) p.scrollIntoView({ block: "nearest", behavior: "smooth" });
});
document.addEventListener("keydown", e => {
  const box = e.target.closest && e.target.closest(".kb"); if (!box || !box.__k) return;
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("kb-el")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  else if (e.key === "Escape" && box.__k.sel) { box.__k.sel = null; kbMark(box); kbPanel(box); }
});
