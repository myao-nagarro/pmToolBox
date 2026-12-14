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
  pv: ["Pillars and values", "支柱与价值观"], pillars: ["Three pillars of empirical process control", "经验过程控制的三大支柱"], values: ["Five Scrum Values", "Scrum 五大价值观"],
  cycle: ["Each Sprint ends with the Retrospective and the next one starts straight away.", "每个冲刺以回顾会议结束，下一个冲刺紧接着开始。"],
  aria: ["Scrum framework diagram. Each element is a button.", "Scrum 框架图。每个元素都是一个按钮。"],
  loopPB: ["Updates the Product Backlog", "更新产品待办列表"], loopSP: ["Improvements go into the next Sprint", "改进带入下一个冲刺"],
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
const SC_ALL = [...SC_EL, ...SC_PV];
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
  return scEl(id, `<rect class="sc-hit" x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${tot + lblGap + 36}" rx="14"/>${Array.from({ length: n }, (_, k) => `<rect class="sc-bar" x="${x}" y="${y + k * (h + gap)}" width="${w}" height="${h}" rx="7"/>`).join("")}${scText(x + w / 2, y + tot + lblGap, scLbl(id), 16)}`);
};
const scPerson = (id, cx, cy, many) => {
  const fig = (x, y, s) => `<circle cx="${x}" cy="${y - 17 * s}" r="${12 * s}"/><path d="M${x - 17 * s} ${y + 14 * s}a${17 * s} ${16 * s} 0 0 1 ${34 * s} 0z"/>`;
  return scEl(id, `<rect class="sc-hit" x="${cx - 80}" y="${cy - 44}" width="160" height="124" rx="14"/>${many ? fig(cx - 24, cy + 2, .85) + fig(cx + 24, cy + 2, .85) + fig(cx, cy - 4, 1) : fig(cx, cy, 1.15)}${scText(cx, cy + 50, scLbl(id), 16, "sc-lbl")}`);
};
const scArrow = d => `<path class="sc-ar" d="${d}" marker-end="url(#scAh)"/>`;
function scRing(cx, cy, r0, r1) {
  const seg = k => `<path class="sc-seg" d="${arcPath(cx, cy, r0, r1, -90 + k * 90 + 5, -90 + k * 90 + 85)}"/>`;
  const [ax, ay] = polar(cx, cy, r1 + 10, -90 + 3 * 90 + 82), [bx, by] = polar(cx, cy, r0 - 10, -90 + 3 * 90 + 82), [tx, ty] = polar(cx, cy, (r0 + r1) / 2, -90 + 3 * 90 + 104);
  return [0, 1, 2, 3].map(seg).join("") + `<path class="sc-seg sc-head" d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}z"/>`;
}
function scHTML(s) {
  const [dx, dy] = [770, 290], arc = (a0, a1) => { const [x0, y0] = polar(dx, dy, 44, a0), [x1, y1] = polar(dx, dy, 44, a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A44 44 0 1 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const svg = `<svg class="sc-svg" viewBox="0 0 1260 760" role="group" aria-label="${esc(SCS("aria"))}">
    <defs><marker id="scAh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sc-ah"/></marker>
      <pattern id="scChev" width="70" height="76" patternUnits="userSpaceOnUse"><path d="M14 0L44 38L14 76" class="sc-chev"/></pattern></defs>
    <path class="sc-flow" d="M40 402H1190L1252 440L1190 478H40a38 38 0 0 1 0 -76z"/><path class="sc-flow-ch" d="M40 402H1190L1252 440L1190 478H40a38 38 0 0 1 0 -76z"/>
    ${scArrow("M1180 384C1180 150 115 150 115 308")}<text class="sc-note" x="500" y="176" text-anchor="middle">${esc(SCS("loopPB"))}</text>
    ${scArrow("M1180 496C1180 660 1060 690 900 690")}${scArrow("M640 690C400 690 310 640 310 504")}<text class="sc-note" x="470" y="736" text-anchor="middle">${esc(SCS("loopSP"))}</text>
    <rect class="sc-team" x="330" y="30" width="560" height="124" rx="30"/><text class="sc-teamlbl" x="610" y="30" text-anchor="middle">${esc(SCP(["Scrum Team", "Scrum 团队"]))}</text>
    ${scPerson("product-owner", 440, 74)}${scPerson("developers", 610, 74, 1)}${scPerson("scrum-master", 780, 74)}
    ${scPill("product-goal", 115, 76, 170)}
    ${scStack("product-backlog", 45, 440, 140, 7, 36)}${scPill("refinement", 115, 660, 190, 16)}
    ${scCard("sprint-planning", 310, 440, "list")}
    ${scPill("sprint-goal", 490, 334, 140)}${scStack("sprint-backlog", 430, 440, 120, 4, 40)}
    ${scEl("sprint", `<circle class="sc-hole" cx="770" cy="440" r="97"/><g class="sc-ring">${scRing(770, 440, 98, 140)}</g><text class="sc-big" x="770" y="432" text-anchor="middle">${esc(SCP(["Sprint", "冲刺"]))}</text><text class="sc-sub" x="770" y="464" text-anchor="middle">${esc(SCP(["one month or less", "不超过一个月"]))}</text>`)}
    ${scEl("daily-scrum", `<circle cx="${dx}" cy="${dy}" r="60"/><path class="sc-loop" d="${arc(-55, 235)}" marker-end="url(#scAh)"/>${scText(dx, dy, scLbl("daily-scrum"), 8, "sc-lbl")}`)}
    ${scPill("dod", 1030, 352, 150, 12)}${scCard("increment", 1030, 440, "check", 12)}
    ${scCard("sprint-review", 1180, 440, "eye")}
    ${scPill("retrospective", 770, 690, 250, 30)}
  </svg>`;
  const chips = SC_PV.map(e => `<button type="button" class="chip sc-pv sc-${e.kind}" data-sc="${e.id}" aria-pressed="false">${esc(SCP(e.n))}</button>`).join("");
  const html = `<div class="sc-bar" role="group" aria-label="${esc(SCS("f_event"))}">
      <button type="button" class="chip filter" data-scf="all" aria-pressed="true">${esc(SCS("all"))}</button><button type="button" class="chip filter sc-role" data-scf="role" aria-pressed="false">${esc(SCS("f_role"))}</button><button type="button" class="chip filter sc-event" data-scf="event" aria-pressed="false">${esc(SCS("f_event"))}</button><button type="button" class="chip filter sc-artifact" data-scf="art" aria-pressed="false">${esc(SCS("f_art"))}</button>
      <button type="button" class="btn small tonal sc-go" data-sc-go>${esc(SCS("start"))}</button></div>
    <div class="sc-wrap">${svg}</div>
    <div class="sc-panel" aria-live="polite"></div>
    <div class="sc-pvbox"><h3>${esc(SCS("pv"))}</h3><p class="sc-pvh">${esc(SCS("pillars"))}</p><p>${chips.split("</button>").slice(0, 3).join("</button>")}</button></p><p class="sc-pvh">${esc(SCS("values"))}</p><p>${chips.split("</button>").slice(3, 8).join("</button>")}</button></p></div>`;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="scrum" class="sc"><p class="sec-sub">${esc(SCS("hint"))}</p>${html}</div></section>`;
}
function scDraw(box) {
  const S = box.__s, e = S.id && scById(S.id);
  box.querySelectorAll("[data-sc]").forEach(n => n.setAttribute("aria-pressed", String(n.dataset.sc === S.id)));
  box.querySelectorAll(".sc-el").forEach(n => { const k = scById(n.dataset.sc).kind; n.classList.toggle("dim", S.f !== "all" && scGroup(k) !== S.f); });
  box.querySelectorAll("[data-scf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.scf === S.f)));
  const panel = box.querySelector(".sc-panel");
  if (!e) { panel.innerHTML = `<p class="venn-hint">${esc(SCS("pick"))}</p>`; return; }
  const i = SC_EL.indexOf(e), inWalk = i >= 0;
  const rel = (e.rel || []).map(r => `<button type="button" class="chip tonal sc-rel" data-sc="${r}">${esc(SCP(scById(r).n))}</button>`).join(" ");
  panel.innerHTML = `<p class="pl-no"><span class="sc-badge sc-${e.kind}">${esc(SCS("kind_" + e.kind))}</span>${inWalk ? " " + esc(SCS("step", { n: i + 1, t: SC_EL.length })) : ""}</p><h3>${esc(SCP(e.n))}</h3><p>${esc(SCP(e.what))}</p>
    ${e.d ? `<dl class="pl-d">${e.d.map(([k, v]) => `<div><dt>${esc(SCS(k))}</dt><dd>${esc(SCP(v))}</dd></div>`).join("")}</dl>` : ""}
    ${rel ? `<p class="sc-relrow"><span>${esc(SCS("related"))}:</span> ${rel}</p>` : ""}
    <div class="pl-nav">${inWalk ? `<button type="button" class="btn small outlined" data-sc-move="-1">${esc(SCS("prev"))}</button><button type="button" class="btn small tonal" data-sc-move="1">${esc(SCS("next"))}</button>` : ""}<a class="btn small text" href="https://scrumguides.org/scrum-guide.html" target="_blank" rel="noopener">${esc(SCS("guide"))}${typeof NEWTAB !== "undefined" ? NEWTAB : ""}</a><button type="button" class="btn small text" data-sc-clear>${esc(SCS("clear"))}</button></div>`;
}
function scoInit(root) {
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
