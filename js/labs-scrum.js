"use strict";
/* ---------- Scrum page: the Scrum framework as a clickable diagram ----------
   The layout is this toolbox's own drawing of the Scrum framework (it does not reproduce the Scrum.org poster). The definitions paraphrase the
   Scrum Guide (2020, Schwaber and Sutherland); the walk-through order, the filters and the layout are teaching aids written for this toolbox.
   The page text for the accountabilities, events, artifacts, pillars and values lives here, so it is not repeated elsewhere on the page. */
const SCP = p => p[LANG === "zh" ? 1 : 0];
const SCT = {
  hint: ["Select any element of the Scrum framework to read what it is, who is involved, the timebox and what it commits to. Use Next to walk through one Sprint in order, or filter by kind. The drawing is this toolbox’s own; the definitions paraphrase the Scrum Guide (2020).", "选择 Scrum 框架中的任意元素，查看它是什么、谁参与、时间盒是多少以及它的承诺是什么。可以点击“下一步”按顺序走一遍冲刺，也可以按类别筛选。图为本工具箱自绘；定义转述自《Scrum 指南》（2020）。"],
  all: ["All", "全部"], f_role: ["Accountabilities", "职责"], f_event: ["Events", "事件"], f_art: ["Artifacts and commitments", "工件与承诺"],
  kind_role: ["Accountability", "职责"], kind_event: ["Event", "事件"], kind_artifact: ["Artifact", "工件"], kind_commit: ["Commitment", "承诺"], kind_activity: ["Ongoing activity", "持续性活动"], kind_value: ["Scrum Value", "Scrum 价值观"], kind_pillar: ["Pillar", "支柱"],
  step: ["Step {n} of {t}", "第 {n} 步，共 {t} 步"], next: ["Next", "下一步"], prev: ["Previous", "上一步"], start: ["Walk through a Sprint", "走一遍冲刺"], clear: ["Clear selection", "取消选择"],
  related: ["Connected to", "相关元素"], guide: ["Read it in the Scrum Guide", "在《Scrum 指南》中阅读"], pick: ["Select an element of the diagram above to read about it.", "选择上图中的一个元素，阅读它的说明。"],
  pv: ["Pillars and values", "支柱与价值观"], mmPlay: ["Pause the animation", "暂停动画"], mmResume: ["Play the animation", "播放动画"],
  mmHint: ["The three pillars feed each other in a loop, and each Scrum Value makes one of them work. Select a concept to read its definition and see what it connects to. The links between values and pillars are this toolbox’s reading of the Scrum Guide, not a diagram from it.", "三大支柱相互推动，形成循环，而每项 Scrum 价值观都让其中一个支柱真正发挥作用。选择一个概念，即可查看它的定义和关联。价值观与支柱之间的连线是本工具箱对《Scrum 指南》的解读，并非指南中的图。"],
  mmPick: ["Select a pillar or a value to read its definition and see how it connects to the others.", "选择一个支柱或价值观，查看它的定义以及它与其他概念的关系。"],
  mmLeads: ["Leads to", "引向"], mmFed: ["Fed by", "受其推动"], mmBy: ["Supported by values", "由这些价值观支持"], mmSupports: ["Supports", "支持"],
  mmP1: ["makes inspection possible", "让检视成为可能"], mmP2: ["shows what to adapt", "指出要调整什么"], mmP3: ["changes what is visible", "改变可见的内容"], mmSup: ["a value sits under the pillar it supports", "价值观位于它所支持的支柱之下"],
  mmPillars: ["Three pillars", "三大支柱"], mmValues: ["Five values", "五项价值观"], pillars: ["Three pillars of empirical process control", "经验过程控制的三大支柱"], values: ["Five Scrum Values", "Scrum 五大价值观"],
  cycle: ["Each Sprint ends with the Retrospective and the next one starts straight away.", "每个冲刺以回顾会议结束，下一个冲刺紧接着开始。"],
  aria: ["Scrum framework diagram. Each element is a button.", "Scrum 框架图。每个元素都是一个按钮。"],
  loopPB: ["Updates the Product Backlog", "更新产品待办列表"], loopSP: ["Improvements go into the next Sprint", "改进带入下一个冲刺"],
  respMain: ["Responsible for", "主要负责"], respPart: ["Also involved in", "同时参与"], respNone: ["Highlighted in the diagram: solid glow for the main responsibilities, dashed outline for where the role takes part. This reading is the toolbox’s own, drawn from the accountabilities in the Scrum Guide.", "已在图中高亮：实线光晕表示主要负责，虚线轮廓表示参与。这一解读是本工具箱依据《Scrum 指南》中的职责所作的。"],
  lgMain: ["Main responsibility", "主要负责"], lgPart: ["Takes part", "参与"], tipRole: ["Tip: select a role to highlight what it is responsible for.", "提示：选择一个角色，即可高亮它所负责的内容。"],
  l_time: ["Timebox", "时间盒"], l_who: ["Who", "参与者"], l_commit: ["Commitment", "承诺"], l_acc: ["Accountable for", "负责"], l_out: ["Comes out of it", "产出"], l_rule: ["Good to know", "要点"], l_when: ["When", "何时"]
};
const SCS = (k, v) => { const s = SCP(SCT[k]); return v ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s; };
/* Elements, in walk-through order. kind: role | event | artifact | commit | activity. */
const SC_EL = [
  { id: "product-goal", kind: "commit", n: ["Product Goal", "产品目标"],
    what: ["A future state of the product that serves as a long-term target for the Scrum Team. It is the commitment of the Product Backlog.", "产品的一种未来状态，是 Scrum 团队的长期目标。它是产品待办列表的承诺。"],
    d: [["l_who", ["The Product Owner develops it and communicates it explicitly.", "由产品负责人制定并明确传达。"]], ["l_rule", ["The team fulfils or abandons one Product Goal before taking on the next.", "团队要先实现或放弃一个产品目标，才能转向下一个。"]]],
    rel: ["product-backlog", "sprint-goal", "product-owner"] },
  { id: "product-backlog", kind: "artifact", n: ["Product Backlog", "产品待办列表"],
    what: ["An emergent, ordered list of what is needed to improve the product. It is the single source of work undertaken by the Scrum Team.", "一份不断演进、有序排列的清单，列出改进产品所需的一切，是 Scrum 团队所有工作的唯一来源。"],
    d: [["l_commit", ["Product Goal.", "产品目标。"]], ["l_who", ["The Product Owner owns it, orders it and keeps it transparent. One person, not a committee; the work may be delegated but the accountability stays.", "产品负责人负责并排序，保持透明。是一个人，而不是委员会；工作可以委派，但责任不变。"]]],
    rel: ["product-goal", "refinement", "sprint-planning", "product-owner"] },
  { id: "refinement", kind: "activity", n: ["Product Backlog refinement", "产品待办列表梳理"],
    what: ["The ongoing act of breaking Product Backlog items into smaller, more precise ones and adding detail such as a description, an order and a size.", "持续进行的活动：把产品待办列表项拆分得更小、更精确，并补充描述、顺序和规模等细节。"],
    d: [["l_who", ["Developers do the sizing; the Product Owner may influence the trade-offs.", "规模由开发人员估算；产品负责人可以影响取舍。"]], ["l_when", ["Ongoing, as the Scrum Team decides; there is no fixed event for it.", "持续进行，由 Scrum 团队决定；没有固定的事件。"]], ["l_out", ["Items small enough to be Done within one Sprint are ready to be selected in Sprint Planning.", "小到能在一个冲刺内完成的事项，就可以在冲刺规划会议上被选入。"]]],
    rel: ["product-backlog", "sprint-planning", "developers"] },
  { id: "sprint", kind: "event", n: ["Sprint", "冲刺"],
    what: ["The container for all other events: a fixed length of one month or less in which a usable Increment is created. A new Sprint starts immediately after the previous one ends.", "容纳所有其他事件的容器：固定时长、不超过一个月，期间创建可用的增量。上一个冲刺结束后，新的冲刺立即开始。"],
    d: [["l_time", ["One month or less.", "一个月或更短。"]], ["l_rule", ["Inspection and adaptation happen at least every calendar month. Only the Product Owner can cancel a Sprint.", "至少每个日历月进行一次检视与调整。只有产品负责人可以取消冲刺。"]]],
    rel: ["sprint-planning", "daily-scrum", "sprint-review", "retrospective"] },
  { id: "sprint-planning", kind: "event", n: ["Sprint Planning", "冲刺规划会议"],
    what: ["Lays out the work for the Sprint by answering three questions: why is this Sprint valuable (the Sprint Goal), what can be done, and how will the chosen work get done.", "通过回答三个问题来规划冲刺工作：这个冲刺为何有价值（冲刺目标）、能完成什么、所选工作如何完成。"],
    d: [["l_time", ["Up to 8 hours for a one-month Sprint; shorter for shorter Sprints.", "一个月的冲刺最多 8 小时；冲刺越短，时间越短。"]], ["l_who", ["The whole Scrum Team. The Developers select the items and plan the work; the Product Owner brings the objective.", "整个 Scrum 团队。开发人员选取事项并规划工作；产品负责人提出目标。"]], ["l_out", ["A Sprint Goal and a Sprint Backlog.", "冲刺目标和冲刺待办列表。"]]],
    rel: ["product-backlog", "sprint-goal", "sprint-backlog", "retrospective"] },
  { id: "sprint-goal", kind: "commit", n: ["Sprint Goal", "冲刺目标"],
    what: ["The single objective for the Sprint, and the commitment of the Sprint Backlog. It gives the team flexibility in the exact work needed to reach it.", "本冲刺唯一的目标，也是冲刺待办列表的承诺。它让团队在具体做什么工作上保持灵活。"],
    d: [["l_when", ["Finalized in Sprint Planning, before the event ends.", "在冲刺规划会议结束前确定。"]], ["l_rule", ["If the work turns out different from expected, the Developers renegotiate the scope with the Product Owner without changing the goal.", "如果实际工作与预期不同，开发人员与产品负责人重新协商范围，而不改变目标。"]]],
    rel: ["sprint-planning", "sprint-backlog", "daily-scrum", "product-goal"] },
  { id: "sprint-backlog", kind: "artifact", n: ["Sprint Backlog", "冲刺待办列表"],
    what: ["The Sprint Goal (why), the Product Backlog items selected for the Sprint (what) and an actionable plan for delivering them (how). It is a plan by and for the Developers.", "冲刺目标（为什么）、为本冲刺选取的产品待办列表项（做什么），以及可执行的交付计划（怎么做）。它是开发人员为自己制定的计划。"],
    d: [["l_commit", ["Sprint Goal.", "冲刺目标。"]], ["l_rule", ["Updated throughout the Sprint as more is learned, and visible in real time.", "随着了解的增多在整个冲刺中更新，并实时可见。"]]],
    rel: ["sprint-goal", "developers", "daily-scrum", "increment"] },
  { id: "developers", kind: "role", n: ["Developers", "开发人员"],
    what: ["The people in the Scrum Team who are committed to creating any aspect of a usable Increment each Sprint. The team is cross-functional and self-managing.", "Scrum 团队中承诺在每个冲刺创造可用增量的各方面工作的人。团队是跨职能、自我管理的。"],
    d: [["l_acc", ["Creating the plan for the Sprint, instilling quality by meeting the Definition of Done, adapting the plan each day toward the Sprint Goal and holding each other accountable as professionals.", "制定冲刺计划，通过遵守完成定义来保证质量，每天朝着冲刺目标调整计划，并作为专业人士相互负责。"]], ["l_rule", ["They decide how the work gets done. A Scrum Team is typically 10 or fewer people, with no sub-teams or hierarchies.", "他们决定工作如何完成。Scrum 团队通常不超过 10 人，没有子团队或层级。"]]],
    rel: ["sprint-backlog", "daily-scrum", "dod", "scrum-master"] },
  { id: "product-owner", kind: "role", n: ["Product Owner", "产品负责人"],
    what: ["Accountable for maximizing the value of the product that results from the work of the Scrum Team.", "对 Scrum 团队工作所产生产品的价值最大化负责。"],
    d: [["l_acc", ["Product Backlog management: developing and communicating the Product Goal, creating and communicating items, ordering them and making the backlog transparent.", "产品待办列表的管理：制定并传达产品目标，创建并传达事项，为事项排序，并使待办列表保持透明。"]], ["l_rule", ["One person, not a committee. Others may be involved, but the Product Owner stays accountable.", "是一个人，而不是委员会。可以有人协助，但责任仍在产品负责人。"]]],
    rel: ["product-goal", "product-backlog", "sprint-review"] },
  { id: "scrum-master", kind: "role", n: ["Scrum Master", "Scrum Master"],
    what: ["Accountable for establishing Scrum as defined in the Scrum Guide and for the Scrum Team’s effectiveness. A true leader who serves the team and the wider organization.", "负责按《Scrum 指南》的定义建立 Scrum，并对 Scrum 团队的效能负责。是为团队和整个组织服务的真正领导者。"],
    d: [["l_acc", ["Serving the team (coaching self-management, removing impediments, keeping events within the timebox), the Product Owner (Product Goal and backlog techniques) and the organization (adopting Scrum, removing barriers).", "为团队服务（辅导自我管理、移除障碍、让事件控制在时间盒内），为产品负责人服务（产品目标和待办列表技巧），并为组织服务（推行 Scrum、消除壁垒）。"]]],
    rel: ["developers", "product-owner", "retrospective"] },
  { id: "daily-scrum", kind: "event", n: ["Daily Scrum", "每日站会"],
    what: ["A short event for the Developers to inspect progress toward the Sprint Goal and adapt the Sprint Backlog accordingly.", "开发人员的简短事件：检视朝向冲刺目标的进展，并据此调整冲刺待办列表。"],
    d: [["l_time", ["15 minutes, at the same time and place every working day.", "15 分钟，每个工作日在同一时间、同一地点。"]], ["l_who", ["The Developers. It is not a status meeting for a manager.", "开发人员。它不是向经理汇报状态的会议。"]], ["l_out", ["An actionable plan for the next day of work.", "第二天工作的可执行计划。"]]],
    rel: ["sprint-goal", "sprint-backlog", "developers"] },
  { id: "increment", kind: "artifact", n: ["Increment", "增量"],
    what: ["A concrete stepping stone toward the Product Goal. Each Increment is additive to all prior ones, verified, and usable.", "朝向产品目标的具体一步。每个增量都叠加在之前所有增量之上，经过验证，并且可用。"],
    d: [["l_commit", ["Definition of Done.", "完成定义。"]], ["l_rule", ["Several Increments may be created within a Sprint. Work does not count as part of an Increment unless it meets the Definition of Done.", "一个冲刺内可以产生多个增量。不满足完成定义的工作，不算作增量的一部分。"]]],
    rel: ["dod", "sprint-review", "product-goal"] },
  { id: "dod", kind: "commit", n: ["Definition of Done", "完成定义"],
    what: ["A formal description of the state of the Increment when it meets the quality measures required for the product. It is the commitment of the Increment.", "对增量达到产品所需质量标准时的状态所作的正式描述。它是增量的承诺。"],
    d: [["l_rule", ["The moment a Product Backlog item meets the Definition of Done, an Increment is born.", "一旦某个产品待办列表项满足完成定义，增量就产生了。"]], ["l_who", ["Set by the organization if it has a standard; otherwise the Scrum Team creates one for the product.", "如果组织有统一标准，由组织设定；否则由 Scrum 团队为该产品制定。"]]],
    rel: ["increment", "developers", "sprint-review"] },
  { id: "sprint-review", kind: "event", n: ["Sprint Review", "冲刺评审会"],
    what: ["A working session, not just a presentation, where the Scrum Team and stakeholders inspect the outcome of the Sprint and decide what to adapt next.", "一次工作会议，而不只是演示：Scrum 团队与相关方检视冲刺成果，并决定接下来要调整什么。"],
    d: [["l_time", ["Up to 4 hours for a one-month Sprint.", "一个月的冲刺最多 4 小时。"]], ["l_who", ["The Scrum Team and key stakeholders.", "Scrum 团队和关键相关方。"]], ["l_out", ["The Product Backlog may be adjusted to meet new opportunities.", "可以调整产品待办列表以抓住新的机会。"]]],
    rel: ["increment", "product-backlog", "retrospective"] },
  { id: "retrospective", kind: "event", n: ["Sprint Retrospective", "冲刺回顾会"],
    what: ["Plans ways to increase quality and effectiveness. The Scrum Team inspects how the Sprint went regarding individuals, interactions, processes, tools and its Definition of Done.", "规划提升质量与效能的办法。Scrum 团队检视本冲刺在个人、互动、流程、工具和完成定义方面的情况。"],
    d: [["l_time", ["Up to 3 hours for a one-month Sprint.", "一个月的冲刺最多 3 小时。"]], ["l_out", ["The most helpful changes are addressed as soon as possible, even in the next Sprint Backlog.", "最有帮助的改进尽快落实，甚至可以直接加入下一个冲刺待办列表。"]], ["l_rule", ["It concludes the Sprint.", "它标志着冲刺的结束。"]]],
    rel: ["sprint-planning", "scrum-master", "sprint-review"] }
];
/* Who is responsible for what, as the toolbox reads the Scrum Guide's accountabilities: main = accountable or carries out, part = takes part or supports. */
const SC_RESP = {
  "product-owner": { main: ["product-goal", "product-backlog"], part: ["refinement", "sprint-planning", "sprint-review", "sprint"] },
  "developers": { main: ["sprint-backlog", "daily-scrum", "increment", "dod", "refinement"], part: ["sprint-planning", "sprint-goal", "sprint-review", "retrospective"] },
  "scrum-master": { main: ["retrospective"], part: ["sprint", "sprint-planning", "daily-scrum", "sprint-review", "product-goal", "product-backlog"] }
};
const SC_PV = [
  { id: "transparency", kind: "pillar", n: ["Transparency", "透明"], what: ["The emergent process and the work must be visible to those who do the work and those who receive it. Decisions are based on what is seen.", "涌现的流程和工作，必须对做事的人和接收成果的人可见。决策依据所见的事实。"] },
  { id: "inspection", kind: "pillar", n: ["Inspection", "检视"], what: ["Scrum Team members frequently inspect the artifacts and progress toward the goals to detect unwanted variances or problems.", "Scrum 团队成员经常检视工件和朝向目标的进展，以发现不希望出现的偏差或问题。"] },
  { id: "adaptation", kind: "pillar", n: ["Adaptation", "调整"], what: ["If the process or the product drifts outside acceptable limits, it is adjusted as soon as possible to minimize further deviation.", "如果流程或产品偏离了可接受的范围，就尽快调整，以减少进一步的偏差。"] },
  { id: "commitment", kind: "value", n: ["Commitment", "承诺"], what: ["The team commits to achieving its goals and to supporting each other.", "团队承诺实现目标并相互支持。"] },
  { id: "focus", kind: "value", n: ["Focus", "专注"], what: ["The team’s primary focus is on the work of the Sprint, to make the best possible progress toward its goals.", "团队的首要关注点是冲刺内的工作，以便朝着目标取得尽可能好的进展。"] },
  { id: "openness", kind: "value", n: ["Openness", "开放"], what: ["The team and its stakeholders are open about the work and the challenges.", "团队及其相关方对工作和面临的挑战保持开放。"] },
  { id: "respect", kind: "value", n: ["Respect", "尊重"], what: ["Team members respect each other as capable, independent people, and are respected as such by the people they work with.", "团队成员相互尊重对方是有能力、独立的人，也受到合作者同样的尊重。"] },
  { id: "courage", kind: "value", n: ["Courage", "勇气"], what: ["Team members have the courage to do the right thing and to work on tough problems.", "团队成员有勇气做正确的事，并去解决棘手的问题。"] }
];
const SC_ALL = SC_EL;
const scById = id => SC_ALL.find(e => e.id === id);
const scGroup = k => k === "role" ? "role" : k === "event" ? "event" : "art";
const scWrap = (s, max) => { if (LANG === "zh" || s.length <= max) return [s]; const out = []; let cur = ""; s.split(" ").forEach(w => { if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }); out.push(cur); return out; };
const scText = (x, y, s, max, cls) => { const lines = scWrap(s, max), y0 = y - (lines.length - 1) * 10.5; return `<text class="${cls || ""}" x="${x}" y="${y0}" text-anchor="middle" dominant-baseline="central">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? 21 : 0}">${esc(l)}</tspan>`).join("")}</text>`; };
const scEl = (id, inner) => { const e = scById(id); return `<g class="sc-el sc-${e.kind}" data-sc="${id}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(SCP(e.n) + " (" + SCS("kind_" + e.kind) + ")")}"><title>${esc(SCP(e.n))}</title>${inner}</g>`; };
const scLbl = id => SCP(scById(id).n);
/* Estimated width of a label at the diagram's 18px type, so every shape can be sized to hold its text. */
const scW = s => [...s].reduce((a, c) => a + (/[\u2e80-\uffff]/.test(c) ? 18 : c === " " ? 5 : 10.8), 0);
const scLines = (id, max) => scWrap(scLbl(id), max);
const scMaxW = lines => Math.max(...lines.map(scW));
/* A pill, centred on (cx, cy), wide enough for its label (one or two lines). */
const scPill = (id, cx, cy, minW, max) => {
  const lines = scLines(id, max || 16), w = Math.max(minW || 0, scMaxW(lines) + 40), h = lines.length > 1 ? 62 : 46;
  return scEl(id, `<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - h / 2}" width="${w.toFixed(1)}" height="${h}" rx="${h / 2}"/>${scText(cx, cy, scLbl(id), max || 16)}`);
};
const SC_ICON = {
  list: "M-13 -12h26v4h-26zM-13 -2h26v4h-26zM-13 8h16v4h-16z",
  eye: "M0 -10C-14 -10 -22 0 -24 0C-22 0 -14 10 0 10C14 10 22 0 24 0C22 0 14 -10 0 -10zM0 -5a5 5 0 1 1 0 10a5 5 0 0 1 0 -10z",
  check: "M-12 0l8 9l16 -18l-5 -4l-11 13l-4 -5z"
};
/* An event or the increment as a rounded card: an icon above the name, all inside the shape. */
const scCard = (id, cx, cy, icon, max) => {
  const lines = scLines(id, max || 9), w = Math.max(132, scMaxW(lines) + 40), h = 108;
  return scEl(id, `<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - h / 2}" width="${w.toFixed(1)}" height="${h}" rx="20"/><path class="sc-ico" transform="translate(${cx} ${cy - 26})" d="${SC_ICON[icon]}"/>${scText(cx, cy + 26, scLbl(id), max || 9)}`);
};
/* A backlog as a stack of bars, with its name under it. */
const scStack = (id, x, cy, w, n, lblGap) => {
  const h = 26, gap = 10, tot = n * h + (n - 1) * gap, y = cy - tot / 2;
  return scEl(id, `<rect class="sc-hit" x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${tot + lblGap + 36}" rx="14"/>${Array.from({ length: n }, (_, k) => `<rect class="sc-bar" data-slot="${k}" x="${x}" y="${y + k * (h + gap)}" width="${w}" height="${h}" rx="7"/>`).join("")}${scText(x + w / 2, y + tot + lblGap, scLbl(id), 16)}`);
};
const scPerson = (id, cx, cy, many) => {
  const k = .72, fig = (x, y, q) => `<circle cx="${x}" cy="${y - 17 * q}" r="${12 * q}"/><path d="M${x - 17 * q} ${y + 14 * q}a${17 * q} ${16 * q} 0 0 1 ${34 * q} 0z"/>`;
  return scEl(id, `<rect class="sc-hit" x="${cx - 50}" y="${cy - 34}" width="100" height="84" rx="12"/>${many ? fig(cx - 20, cy + 2, k * .85) + fig(cx + 20, cy + 2, k * .85) + fig(cx, cy - 3, k) : fig(cx, cy, k * 1.15)}${scText(cx, cy + 36, scLbl(id), 16, "sc-lbl sc-rlbl")}`);
};
const scArrow = d => `<path class="sc-ar" d="${d}" marker-end="url(#scAh)"/>`;
function scRing(cx, cy, r0, r1) {
  const SEGC = ["frameworks", "tools", "raid", "bestpractices"];
  const seg = k => `<path class="sc-seg" style="--sg:var(--c-${SEGC[k]})" d="${arcPath(cx, cy, r0, r1, -90 + k * 90 + 5, -90 + k * 90 + 85)}"/>`;
  const [ax, ay] = polar(cx, cy, r1 + 10, -90 + 3 * 90 + 82), [bx, by] = polar(cx, cy, r0 - 10, -90 + 3 * 90 + 82), [tx, ty] = polar(cx, cy, (r0 + r1) / 2, -90 + 3 * 90 + 104);
  return [0, 1, 2, 3].map(seg).join("") + `<path class="sc-seg sc-head" style="--sg:var(--c-bestpractices)" d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}z"/>`;
}
function scHTML(s) {
  const [dx, dy] = [880, 330], arc = (a0, a1) => { const [x0, y0] = polar(dx, dy, 50, a0), [x1, y1] = polar(dx, dy, 50, a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A50 50 0 1 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  /* A label centred on a line: a small chip so the text sits on a clean background and the line passes behind it. */
  const chip = (cx, cy, txt) => { const w = Math.round(scW(txt) * .86 + 30); return `<g class="sc-chip"><rect x="${cx - w / 2}" y="${cy - 17}" width="${w}" height="34" rx="17"/><text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central">${esc(txt)}</text></g>`; };
  /* A label that follows its line: the text is set along a copy of the curve drawn left to right so it never reads upside down. */
  const ptext = (id, txt) => `<text class="sc-ptxt" dy="-10"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(txt)}</textPath></text>`;
  const chev = Array.from({ length: 10 }, (_, k) => [0, 1, 2].map(j => `<path class="sc-chev c${j}" d="M0 0H18L46 28L18 56H0L28 28z" transform="translate(${-156 + k * 156 + j * 30} 412)"/>`).join("")).join("");
  const svg = `<svg class="sc-svg" viewBox="0 0 1260 704" role="group" aria-label="${esc(SCS("aria"))}">
    <defs><path id="scLblPB" d="M115 308C115 190 1180 190 1180 384" fill="none"/><path id="scLblSP" d="M343 609C394 670 500 690 640 690" fill="none"/>
      <marker id="scAh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sc-ah"/></marker>
      <pattern id="scChev" width="70" height="76" patternUnits="userSpaceOnUse"><path d="M14 0L44 38L14 76" class="sc-chev"/></pattern></defs>
    <rect class="sc-team" x="930" y="14" width="320" height="136" rx="26"/><text class="sc-teamlbl" x="1090" y="40" text-anchor="middle">${esc(SCP(["Scrum Team", "Scrum 团队"]))}</text>
    ${scPerson("product-owner", 985, 82)}${scPerson("developers", 1090, 82, 1)}${scPerson("scrum-master", 1195, 82)}
    ${scPill("product-goal", 115, 76, 170)}
    <g class="sc-body" transform="translate(0 -56)">
    <clipPath id="scBand"><path d="M196 402H1074L1114 440L1074 478H196z"/></clipPath><path class="sc-flow" d="M196 402H1074L1114 440L1074 478H196z"/><clipPath id="scMove"><rect x="196" y="390" width="918" height="100"/></clipPath><g clip-path="url(#scBand)"><g clip-path="url(#scMove)"><g class="sc-chevs">${chev}</g></g></g><g class="sc-items sc-items-back" aria-hidden="true"></g>
    ${scArrow("M1180 384C1180 190 115 190 115 308")}
    ${scArrow("M1180 496C1180 660 1060 690 900 690")}${scArrow("M640 690C440 690 310 650 310 504")}
    ${scStack("product-backlog", 45, 440, 140, 7, 36)}${scPill("refinement", 115, 660, 190, 16)}
    ${scCard("sprint-planning", 310, 440, "list")}
    ${scPill("sprint-goal", 490, 334, 140)}${scStack("sprint-backlog", 430, 440, 120, 4, 40)}
    ${scEl("sprint", `<circle class="sc-hole" cx="770" cy="440" r="97"/><g class="sc-ring"><g class="sc-spin">${scRing(770, 440, 98, 140)}</g></g><text class="sc-big" x="770" y="432" text-anchor="middle">${esc(SCP(["Sprint", "冲刺"]))}</text><text class="sc-sub" x="770" y="464" text-anchor="middle">${esc(SCP(["one month or less", "不超过一个月"]))}</text>`)}
    ${scEl("daily-scrum", `<circle class="sc-dsdisc" cx="${dx}" cy="${dy}" r="62"/><g class="sc-dspin" style="transform-origin:${dx}px ${dy}px"><circle class="sc-dsring" cx="${dx}" cy="${dy}" r="56"/><path class="sc-loop" d="${arc(-55, 235)}" marker-end="url(#scAh)"/></g>${scText(dx, dy, scLbl("daily-scrum"), 8, "sc-lbl")}`)}
    ${scPill("dod", 1030, 352, 150, 12)}${scCard("increment", 1030, 440, "check", 12)}
    ${scCard("sprint-review", 1180, 440, "eye")}
    ${scPill("retrospective", 770, 690, 250, 30)}
    <text class="sc-ltxt" x="647" y="208" text-anchor="middle">${esc(SCS("loopPB"))}</text><text class="sc-ltxt" x="625" y="720" text-anchor="end">${esc(SCS("loopSP"))}</text>
    <g class="sc-items sc-items-front" aria-hidden="true"></g>
    </g>
  </svg>`;
  const tab = (k, lbl, cls) => `<button type="button" class="sc-tab ${cls || ""}" data-scf="${k}" aria-pressed="${k === "all"}">${esc(lbl)}</button>`;
  const html = `<div class="sc-tools"><div class="sc-tabs" role="group" aria-label="${esc(SCS("f_event"))}">${tab("all", SCS("all"))}${tab("role", SCS("f_role"), "sc-role")}${tab("event", SCS("f_event"), "sc-event")}${tab("art", SCS("f_art"), "sc-artifact")}</div>
      <button type="button" class="btn primary small sc-go" data-sc-go>&#9654; ${esc(SCS("start"))}</button></div>
    <p class="sc-legend"><span class="lg sc-role"></span>${esc(SCS("kind_role"))}<span class="lg sc-event"></span>${esc(SCS("kind_event"))}<span class="lg sc-artifact"></span>${esc(SCS("f_art"))}<span class="sc-tip">${esc(SCS("tipRole"))}</span></p>
    <div class="sc-wrap">${svg}</div>
    <div class="sc-panel" aria-live="polite"></div>
    ${scMindmap()}`;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="scrum" class="sc"><p class="sec-sub">${esc(SCS("hint"))}</p>${html}</div></section>`;
}
/* ===== Pillars and values as an interactive mind map ===== */
/* Relations between the concepts: the pillars feed each other in a loop, and each value supports one pillar (the toolbox's own reading of the Guide). */
const PV_LOOP = [["transparency", "inspection", "mmP1"], ["inspection", "adaptation", "mmP2"], ["adaptation", "transparency", "mmP3"]];
const PV_SUP = { openness: "transparency", focus: "inspection", respect: "inspection", courage: "adaptation", commitment: "adaptation" };
const PV_WHY = {
  openness: ["Being open about the work and its problems is what makes the work visible.", "对工作及其问题保持开放，工作才会真正可见。"],
  focus: ["Sustained focus on the Sprint’s work gives inspection something definite to look at.", "持续专注于冲刺内的工作，让检视有明确的对象。"],
  respect: ["Respect makes it safe to inspect each other’s work and to give honest feedback.", "尊重让人们敢于检视彼此的工作，并给出坦诚的反馈。"],
  courage: ["It takes courage to change course when inspection shows a problem.", "检视发现问题后，需要有勇气调整方向。"],
  commitment: ["Commitment to the goals is what turns an adjustment into follow-through.", "对目标的承诺，让调整真正落地，而不是停留在口头。"]
};
function scMindmap() {
  const pil = SC_PV.filter(e => e.kind === "pillar"), val = SC_PV.filter(e => e.kind === "value");
  const node = (e, cls) => `<button type="button" class="pvm-n ${cls}" data-pv="${e.id}" aria-pressed="false" aria-label="${esc(SCP(e.n))}">${esc(SCP(e.n))}</button>`;
  const arr = (a, b, k) => `<span class="pvm-e pvm-loop pvm-arr" data-e="${a}>${b}" title="${esc(SCS(k))}"><i aria-hidden="true"></i><small>${esc(SCS(k))}</small></span>`;
  const cols = pil.map((p, i) => {
    const vs = val.filter(v => PV_SUP[v.id] === p.id);
    return `<div class="pvm-col">${node(p, "pvm-p")}<div class="pvm-vals">${vs.map(v => `<div class="pvm-vw"><span class="pvm-e pvm-sup" data-e="${v.id}>${p.id}" aria-hidden="true"></span>${node(v, "pvm-v")}</div>`).join("")}</div></div>${i < 2 ? arr(p.id, pil[i + 1].id, PV_LOOP[i][2]) : ""}`;
  }).join("");
  return `<div class="pvm"><h3>${esc(SCS("pv"))}</h3><p class="sec-sub">${esc(SCS("mmHint"))}</p>
    <div class="pvm-board" role="group" aria-label="${esc(SCS("pv"))}">
      ${arr("adaptation", "transparency", "mmP3").replace("pvm-arr", "pvm-arr pvm-back")}
      <div class="pvm-grid">${cols}</div>
      <p class="pvm-key"><span class="pvm-k1"></span>${esc(SCS("mmPillars"))} <span class="pvm-k2"></span>${esc(SCS("mmValues"))} · ${esc(SCS("mmSup"))}</p>
    </div><div class="pvm-panel" aria-live="polite"></div></div>`;
}
function pvDraw(box) {
  const id = box.__pv, e = id && SC_PV.find(x => x.id === id), panel = box.querySelector(".pvm-panel");
  const rel = new Set();
  if (e) { rel.add(id); PV_LOOP.forEach(([a, b]) => { if (a === id || b === id) { rel.add(a); rel.add(b); } }); Object.entries(PV_SUP).forEach(([v, p]) => { if (v === id || p === id) { rel.add(v); rel.add(p); } }); }
  box.querySelectorAll(".pvm-n").forEach(n => { n.setAttribute("aria-pressed", String(n.dataset.pv === id)); n.classList.toggle("dim", !!e && !rel.has(n.dataset.pv)); n.classList.toggle("rel", !!e && rel.has(n.dataset.pv) && n.dataset.pv !== id); });
  box.querySelectorAll(".pvm-e").forEach(p => { const [a, b] = p.dataset.e.split(">"); const on = !!e && (a === id || b === id); p.classList.toggle("on", on); p.classList.toggle("dim", !!e && !on); });
  if (!e) { panel.innerHTML = `<p class="venn-hint">${esc(SCS("mmPick"))}</p>`; return; }
  const chip = x => `<button type="button" class="chip tonal pvm-rel" data-pv="${x}">${esc(SCP(SC_PV.find(y => y.id === x).n))}</button>`;
  const rows = [];
  if (e.kind === "pillar") {
    PV_LOOP.filter(([a]) => a === id).forEach(([, b, k]) => rows.push([SCS("mmLeads"), `${chip(b)} <span>${esc(SCS(k))}</span>`]));
    PV_LOOP.filter(([, b]) => b === id).forEach(([a, , k]) => rows.push([SCS("mmFed"), `${chip(a)} <span>${esc(SCS(k))}</span>`]));
    const vs = Object.keys(PV_SUP).filter(v => PV_SUP[v] === id); rows.push([SCS("mmBy"), vs.map(chip).join(" ")]);
  } else rows.push([SCS("mmSupports"), `${chip(PV_SUP[id])} <span>${esc(SCP(PV_WHY[id]))}</span>`]);
  panel.innerHTML = `<p class="pl-no"><span class="sc-badge sc-${e.kind}">${esc(SCS("kind_" + e.kind))}</span></p><h3>${esc(SCP(e.n))}</h3><p>${esc(SCP(e.what))}</p>
    <dl class="pl-d">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd class="pvm-dd">${v}</dd></div>`).join("")}</dl>
    <div class="pl-nav"><button type="button" class="btn small text" data-pv-clear>${esc(SCS("clear"))}</button></div>`;
}
function pvInit(root) { root.querySelectorAll(".pvm").forEach(b => { if (!b.__i) { b.__i = 1; b.__pv = null; pvDraw(b); } }); }
document.addEventListener("click", e => {
  const box = e.target.closest && e.target.closest(".pvm"); if (!box) return;
  const t = e.target.closest("[data-pv],[data-pv-clear]"); if (!t) return;
  box.__pv = t.dataset.pvClear != null ? null : (box.__pv === t.dataset.pv && t.classList.contains("pvm-n") ? null : t.dataset.pv); pvDraw(box);
});
document.addEventListener("keydown", e => {
  const box = e.target.closest && e.target.closest(".pvm"); if (!box) return;
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("pvm-n")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  else if (e.key === "Escape" && box.__pv) { box.__pv = null; pvDraw(box); }
});
function scDraw(box) {
  const S = box.__s, e = S.id && scById(S.id), role = e && e.kind === "role" ? SC_RESP[e.id] : null;
  box.querySelectorAll("[data-sc]").forEach(n => n.setAttribute("aria-pressed", String(n.dataset.sc === S.id)));
  box.querySelectorAll(".sc-el").forEach(n => {
    const id = n.dataset.sc, k = scById(id).kind, inRole = !role || id === e.id || role.main.includes(id) || role.part.includes(id);
    n.classList.toggle("dim", (S.f !== "all" && scGroup(k) !== S.f) || !inRole);
    n.classList.toggle("resp", !!role && role.main.includes(id)); n.classList.toggle("part", !!role && role.part.includes(id));
  });
  box.querySelectorAll("[data-scf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.scf === S.f)));
  const panel = box.querySelector(".sc-panel");
  if (!e) { panel.style.setProperty("--pk", "var(--primary)"); panel.innerHTML = `<div class="sc-empty"><span class="sc-empty-ic" aria-hidden="true">&#128073;</span><p>${esc(SCS("pick"))}</p></div>`; return; }
  const i = SC_EL.indexOf(e), inWalk = i >= 0, pk = e.kind === "role" ? "people" : e.kind === "event" ? "frameworks" : "tools";
  panel.style.setProperty("--pk", `var(--c-${pk})`);
  const chips = ids => ids.map(r => `<button type="button" class="chip tonal sc-rel" data-sc="${r}">${esc(SCP(scById(r).n))}</button>`).join(" ");
  const rows = (e.d || []).map(([k, v]) => [SCS(k), esc(SCP(v))]);
  if (role) { rows.push([SCS("respMain"), `<span class="sc-chips">${chips(role.main)}</span>`]); rows.push([SCS("respPart"), `<span class="sc-chips">${chips(role.part)}</span>`]); }
  const rel = (e.rel || []).length ? `<div class="sc-relrow"><span>${esc(SCS("related"))}</span><span class="sc-chips">${chips(e.rel)}</span></div>` : "";
  panel.innerHTML = `<div class="sc-card-h"><h3>${esc(SCP(e.n))}</h3><span class="sc-badge sc-${e.kind}">${esc(SCS("kind_" + e.kind))}</span>${inWalk ? `<span class="sc-step">${esc(SCS("step", { n: i + 1, t: SC_EL.length }))}</span><span class="sc-prog" aria-hidden="true"><i style="width:${Math.round((i + 1) / SC_EL.length * 100)}%"></i></span>` : ""}</div>
    <p class="sc-what">${esc(SCP(e.what))}</p>
    ${rows.length ? `<dl class="pl-d">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
    ${role ? `<p class="sc-note-r">${esc(SCS("respNone"))}</p>` : ""}${rel}
    <div class="pl-nav">${inWalk ? `<button type="button" class="btn small outlined" data-sc-move="-1">&#8592; ${esc(SCS("prev"))}</button><button type="button" class="btn small tonal" data-sc-move="1">${esc(SCS("next"))} &#8594;</button>` : ""}<a class="btn small text" href="https://scrumguides.org/scrum-guide.html" target="_blank" rel="noopener">${esc(SCS("guide"))}${typeof NEWTAB !== "undefined" ? NEWTAB : ""}</a><button type="button" class="btn small text" data-sc-clear>${esc(SCS("clear"))}</button></div>`;
}
/* ===== Backlog items travelling through the diagram ===== */
/* The Product Backlog grows on its own from the top down until it is full, stops, and starts growing again once it is down to a third of its height. Whenever the Sprint Backlog is empty, items leave the Product Backlog one by one for it,
   and then leave it one by one for the Sprint Review. Items move at the same speed as the flow chevrons (156px per 2.2s). Skipped when motion is reduced. */
function scAnim(svg) {
  const NS = "http://www.w3.org/2000/svg", probe = document.createElementNS(NS, "path");
  if (svg.__anim || typeof probe.getTotalLength !== "function" || typeof requestAnimationFrame !== "function") return;
  if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  svg.__anim = 1;
  const SPEED = 156 / 2.2, GAP = 2.4, back = svg.querySelector(".sc-items-back"), front = svg.querySelector(".sc-items-front");
  const bars = id => [...svg.querySelectorAll(`[data-sc="${id}"] .sc-bar`)], pbBars = bars("product-backlog"), sbBars = bars("sprint-backlog");
  const py = i => 319 + 13 + 36 * i, sy = j => 373 + 13 + 36 * j;
  const pbOcc = pbBars.map((_, i) => i < 1), show = (b, on) => b.classList.toggle("gone", !on);
  sbBars.forEach(b => show(b, false)); pbBars.forEach((b, i) => show(b, pbOcc[i]));
  const movers = [], timers = []; let T = 0, growing = true, nextGrow = .6, last = 0, phase = "free", arrived = 0, k = 0;
  const after = (sec, fn) => timers.push({ at: T + sec, fn });
  const route = d => { probe.setAttribute("d", d); svg.appendChild(probe); const L = probe.getTotalLength(), pts = []; for (let l = 0; l < L; l += 3) { const q = probe.getPointAtLength(l); pts.push([q.x, q.y]); } const q = probe.getPointAtLength(L); pts.push([q.x, q.y]); svg.removeChild(probe); return { pts, L }; };
  function fly(d, layer, w0, w1, pop, done) {
    const r = route(d), el = document.createElementNS(NS, "rect"); el.setAttribute("class", "sc-it"); el.setAttribute("height", "26"); el.setAttribute("rx", "7"); if (pop) el.style.opacity = "0";
    layer.appendChild(el); movers.push({ el, r, w0, w1, pop, done, t0: T });
  }
  function place(m) {
    const dist = (T - m.t0) * SPEED, L = m.r.L; if (dist >= L) { m.el.remove(); m.done(); return true; }
    const f = dist / 3, i = Math.floor(f), a = m.r.pts[i], b = m.r.pts[Math.min(i + 1, m.r.pts.length - 1)], x = a[0] + (b[0] - a[0]) * (f - i), y = a[1] + (b[1] - a[1]) * (f - i), w = m.w0 + (m.w1 - m.w0) * dist / L;
    m.el.setAttribute("x", (x - w / 2).toFixed(1)); m.el.setAttribute("y", (y - 13).toFixed(1)); m.el.setAttribute("width", w.toFixed(1)); if (m.pop) m.el.style.opacity = Math.min(1, dist / 36).toFixed(2); return false;
  }
  function launchOut(i, lastOne) {
    show(sbBars[i], false); if (lastOne) phase = "free";
    fly(`M490 ${sy(i)}H530C565 ${sy(i)} 545 440 590 440H1130`, back, 120, 120, false, () => {});
  }
  function drain() { phase = "draining"; for (let i = 0; i < k; i++) after(i * GAP, () => launchOut(i, i === k - 1)); }
  function launchIn(i) {
    const s = pbOcc.lastIndexOf(true); if (s < 0) { arrived++; return; }
    pbOcc[s] = false; show(pbBars[s], false);
    fly(`M115 ${py(s)}H190C225 ${py(s)} 205 440 250 440H410C430 440 430 ${sy(i)} 450 ${sy(i)}H490`, back, 140, 120, false, () => { show(sbBars[i], true); if (++arrived === k) after(1, drain); });
  }
  function batch() { const avail = pbOcc.filter(Boolean).length; if (phase !== "free" || !avail) return; phase = "filling"; arrived = 0; k = Math.min(sbBars.length, avail); for (let i = 0; i < k; i++) after(i * GAP, () => launchIn(i)); }
  function tick(now) {
    if (!svg.isConnected) return;
    T += Math.min(.1, Math.max(0, (now - last) / 1000)); last = now;
    for (let i = timers.length - 1; i >= 0; i--) if (timers[i].at <= T) { const f = timers[i].fn; timers.splice(i, 1); f(); }
    for (let i = movers.length - 1; i >= 0; i--) if (place(movers[i])) movers.splice(i, 1);
    const cnt = pbOcc.filter(Boolean).length;
    if (cnt === pbBars.length) growing = false; else if (cnt <= Math.round(pbBars.length / 3)) growing = true;
    if (growing && T >= nextGrow) { nextGrow = T + .6; const s = pbOcc.indexOf(false); if (s >= 0) { pbOcc[s] = true; show(pbBars[s], true); } }
    batch(); requestAnimationFrame(tick);
  }
  requestAnimationFrame(n => { last = n; tick(n); });
}
function scoInit(root) {
  pvInit(root);
  root.querySelectorAll(".sc-svg").forEach(scAnim);
  root.querySelectorAll(".sc").forEach(b => { if (!b.__i) { b.__i = 1; b.__s = { id: null, f: "all" }; scDraw(b); } });
}
function scSelect(box, id) { box.__s.id = id; scDraw(box); const p = box.querySelector(".sc-panel"), r = p.getBoundingClientRect ? p.getBoundingClientRect() : null; if (r && (r.bottom > innerHeight || r.top < 0) && p.scrollIntoView) p.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
document.addEventListener("click", e => {
  const box = e.target.closest && e.target.closest(".sc"); if (!box) return;
  const t = e.target.closest("[data-sc],[data-scf],[data-sc-move],[data-sc-go],[data-sc-clear]"); if (!t) return;
  const S = box.__s;
  if (t.dataset.scf) { S.f = t.dataset.scf; scDraw(box); }
  else if (t.dataset.scGo != null) scSelect(box, SC_EL[0].id);
  else if (t.dataset.scClear != null) { S.id = null; scDraw(box); }
  else if (t.dataset.scMove != null) { const i = SC_EL.findIndex(x => x.id === S.id), n = (i + +t.dataset.scMove + SC_EL.length) % SC_EL.length; scSelect(box, SC_EL[n].id); const nb = box.querySelector(`[data-sc-move="${t.dataset.scMove}"]`); if (nb && nb.focus) nb.focus({ preventScroll: true }); }
  else if (t.dataset.sc) scSelect(box, S.id === t.dataset.sc && t.classList.contains("sc-el") ? null : t.dataset.sc);
});
document.addEventListener("keydown", e => {
  const box = e.target.closest && e.target.closest(".sc"); if (!box) return;
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("sc-el")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  else if (e.key === "Escape" && box.__s.id) { box.__s.id = null; scDraw(box); }
});
