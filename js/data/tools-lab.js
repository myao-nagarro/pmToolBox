"use strict";
/* ---------- Interactive labs on the PM Tools pages ----------
   Section markers inserted into the pages (English now, Chinese from i18n-apply.js) and the texts the labs use.
   Every text is an [English, 简体中文] pair. The labs read the rest of their content (definitions, example rows)
   from the page itself, so they always agree with it. */
const LAB = {
  /* section headings */
  "pi.h": ["Place stakeholders", "为干系人定位"],
  "rapid.h": ["Build and check a RAPID matrix", "搭建并检查一张 RAPID 矩阵"],
  "raid.h": ["Start an entry and rate a risk", "起草一条记录并为风险评级"],
  /* power–interest */
  "pil.hint": ["Select a stakeholder dot or a quadrant, or move the sliders to place your own stakeholder.", "选择一个干系人圆点或象限，或拖动滑块来为你自己的干系人定位。"],
  "pil.power": ["Power", "权力"], "pil.interest": ["Interest", "关注度"], "pil.you": ["Your stakeholder", "你的干系人"],
  "pil.low": ["low", "低"], "pil.high": ["high", "高"], "pil.eng": ["Typical engagement (our reading)", "典型的沟通方式（我们的理解）"],
  "pil.HH": ["Involve them in decisions and plans; meet or update them often (for example weekly); give them one named owner.", "让其参与决策和计划；经常与其沟通或更新（例如每周）；指定一位明确的负责人。"],
  "pil.HL": ["Consult them before key decisions and brief them at stage boundaries; avoid flooding them with detail.", "在关键决策前征求其意见，并在阶段边界向其通报；避免用大量细节打扰他们。"],
  "pil.LH": ["Send regular, concise updates and listen to their feedback; they are useful allies and early warning.", "定期发送简明的更新并倾听反馈；他们是有用的盟友，也是早期预警。"],
  "pil.LL": ["Check occasionally for changes in power or interest and spend little effort.", "偶尔检查其权力或关注度是否变化，投入很少的精力。"],
  "pil.attitude": ["Attitude", "态度"],
  /* RACI */
  "raci.hint": ["Pick a variant, then click a cell to cycle through its letters. The checks follow that variant’s rule.", "先选择一个变体，再点击单元格循环切换其字母。检查结果遵循该变体的规则。"],
  
  "raci.variant": ["Variant", "变体"], "raci.more": ["What it changes, when to use it, sources", "区别、适用场景与来源"], "raci.rule": ["Main rule", "主要规则"], "raci.changes": ["What it changes", "与 RACI 的区别"], "raci.useWhen": ["Useful when", "适用场景"], "raci.caveat": ["Caution", "注意"], "raci.sources": ["Sources:", "来源："],
  "raci.noOne": ["“{r}” has no {l} ({k}); every row needs exactly one.", "“{r}”没有{l}（{k}）；每行都应有且仅有一个。"],
  "raci.manyOne": ["“{r}” has {n} × {l} ({k}); keep exactly one.", "“{r}”有 {n} 个{l}（{k}）；应只保留一个。"],
  "raci.noMin": ["“{r}” has no {l} ({k}): nobody will do the work.", "“{r}”没有{l}（{k}）：没有人会做这项工作。"],
  "raci.manyC": ["“{r}” has {n} Consulted (C): decisions may slow down.", "“{r}”有 {n} 个被咨询者（C）：决策可能变慢。"],
  "raci.bottle": ["Column “{c}” holds the {k} in {n} of {m} rows: a possible bottleneck.", "“{c}”一列在 {m} 行中有 {n} 行是 {k}：可能成为瓶颈。"],
  "raci.empty": ["Column “{c}” has no letters: is this role needed?", "“{c}”一列没有任何字母：这个角色有必要吗？"],
  "raci.ok": ["All checks pass for this variant ({rule}): one of each rule per row and no empty column.", "该变体的所有检查均通过（{rule}）：每行都满足规则，且没有空列。"],
  "raci.todo": ["{n} to fix", "{n} 项待处理"], "raci.cell": ["{r}, {c}", "{r}，{c}"],
  /* RAPID */
  /* RAPID matrix */
  "rx.hint": ["Click a cell to cycle R, A, P, I, D and empty. Select a decision to see its flow. The checks update as you go.", "点击单元格可循环切换 R、A、P、I、D 和空。选择一项决策可查看其流程。检查结果会实时更新。"],
  "rx.decision": ["Decision", "决策"], "rx.flow": ["Flow of the selected decision", "所选决策的流程"],
  "rx.in": ["Input", "输入"], "rx.rec": ["Recommend", "建议"], "rx.agree": ["Agree", "同意"], "rx.decide": ["Decide", "决定"], "rx.perform": ["Perform", "执行"],
  "rx.noD": ["“{r}” has no Decide (D): nobody can make the call.", "“{r}”没有决定者（D）：没有人能拍板。"],
  "rx.manyD": ["“{r}” has {n} Decide (D); keep exactly one decider.", "“{r}”有 {n} 个决定者（D）；应只保留一位。"],
  "rx.noR": ["“{r}” has no Recommend (R): nobody prepares the proposal.", "“{r}”没有建议者（R）：没有人准备方案。"],
  "rx.manyR": ["“{r}” has {n} Recommend (R); keep one recommender and let others give Input (I).", "“{r}”有 {n} 个建议者（R）；应只保留一位，其他人提供输入（I）。"],
  "rx.noP": ["“{r}” has no Perform (P): nobody carries the decision out.", "“{r}”没有执行者（P）：没有人落实这项决策。"],
  "rx.manyA": ["“{r}” has {n} Agree (A): each one can veto and slow the decision, so keep it to one or two (our advice).", "“{r}”有 {n} 个同意者（A）：每位都能否决并拖慢决策，建议保持一到两位（我们的建议）。"],
  "rx.bottle": ["“{c}” decides {n} of {m} decisions: a possible bottleneck.", "“{c}”决定了 {m} 项决策中的 {n} 项：可能成为瓶颈。"],
  "rx.idle": ["“{c}” has no role in any decision: is this person needed?", "“{c}”在任何决策中都没有角色：这个人有必要吗？"],
  "rx.ok": ["All checks pass: one Decide and one Recommend in every decision, someone to Perform, and nobody left out.", "所有检查通过：每项决策都有一位决定者和一位建议者，有人执行，也没有被遗漏的人。"],
  "rx.todo": ["{n} to fix", "{n} 项待处理"], "rx.cell": ["{r}, {c}", "{r}，{c}"], "rx.none": ["nobody", "无人"],
  /* RAID log */
  "raid.hint": ["Choose an entry type to see what it records, a template and a worked example, then use its rating tool.", "选择记录类型，查看其记录内容、模板和示例，然后使用对应的评级工具。"],
  "raid.template": ["Template", "模板"], "raid.copy": ["Copy template", "复制模板"], "raid.copied": ["Template copied", "模板已复制"],
  "raid.fields": ["Typical fields", "常见字段"], "raid.trigger": ["Review trigger", "复核触发条件"], "raid.records": ["What it records", "记录内容"],
  "raid.T0": ["Because [cause], [event] may occur, which would [effect].", "因为［原因］，可能发生［事件］，从而导致［影响］。"],
  "raid.T1": ["We assume [statement]. If it is false, [impact]. We will validate it by [date].", "我们假设［陈述］。如果它不成立，［影响］。我们将在［日期］前验证。"],
  "raid.T2": ["[What has happened] is affecting [what]. We need [decision or action] by [date].", "［已发生的情况］正在影响［对象］。我们需要在［日期］前［做出决定或采取行动］。"],
  "raid.T3": ["[Giver] must provide [what] to [receiver] by [date].", "［提供方］必须在［日期］前向［接收方］提供［内容］。"],
  "raid.score": ["Score {s} ({p} × {i}): {b}", "得分 {s}（{p} × {i}）：{b}"],
  "raid.pick": ["Select a cell to see its score, band and suggested action.", "选择一个格子，查看其得分、分档和建议措施。"], "raid.how": ["How the score works", "得分如何计算"], "raid.high": ["High score", "得分高"], "raid.low": ["Low score", "得分低"], "raid.bands": ["Bands", "分档"],
  "raid.note": ["These scales and bands are common conventions and our own teaching aids, not a standard: agree your own with your sponsor.", "这些等级和分档是常见惯例和我们自制的教学辅助，并非标准：请与发起人商定你自己的标准。"]
};
const LABS = {
  "power-interest": { t: "pi-lab", key: "pi.h" },
  rapid: { t: "rapid-lab", key: "rapid.h" },
  "raid-log": { t: "raid-lab", key: "raid.h" }
};
/** Insert each lab right after its page's introduction (the power–interest lab goes after the grid). */
function applyToolsLab(T, lang) {
  Object.entries(LABS).forEach(([id, lab]) => {
    const t = T[id];
    if (!t || t.sections.some(s => s.t === lab.t)) return;
    let at = 1;
    if (id === "power-interest") { const g = t.sections.findIndex(s => s.t === "pi"); at = g < 0 ? 1 : g + 1; }
    t.sections.splice(at, 0, { t: lab.t, h: LAB[lab.key][lang] });
  });
}
applyToolsLab(TOPICS, 0);

/* ---------- RAID lab: one worked entry and one rating tool for each entry type ----------
   Index: 0 risk, 1 assumption, 2 issue, 3 dependency. Every value is an [English, Chinese] pair.
   The rating tools are our own teaching aids built on the common probability × impact idea; they are not from a standard. */
const RAID_T = [
  { /* risk */
    rate: ["Rate a risk", "为风险评级"], row: ["Probability", "概率"], col: ["Impact", "影响"],
    rowLv: [["Very low", "Low", "Medium", "High", "Very high"], ["很低", "低", "中", "高", "很高"]],
    colLv: [["Very low", "Low", "Medium", "High", "Very high"], ["很低", "低", "中", "高", "很高"]],
    inv: false,
    band: [["Low", "Medium", "High", "Critical"], ["低", "中", "高", "极高"]],
    g: [["Monitor and review at the regular cadence.", "Name an owner and plan a response; review at each status meeting.", "Fund the response now, report it to the project board and review weekly.", "Escalate immediately and decide on the response before the next review."],
      ["按常规节奏监控和复核。", "指定责任人并规划应对措施；在每次状态会议上复核。", "立即为应对措施提供资源，向项目委员会汇报，并每周复核。", "立即上报，并在下次复核前确定应对措施。"]],
    how: [["Score = probability × impact, each rated 1 to 5, so the score runs from 1 to 25.", "A high score means the event is both likely and would hurt: it needs an owner, a funded response and senior attention.", "A low score means the event is unlikely, minor, or both: note it and keep watching, but do not spend much effort."], ["得分 = 概率 × 影响，各按 1 到 5 打分，因此得分范围是 1 到 25。", "得分高表示事件既很可能发生、后果又严重：需要责任人、有资源保障的应对措施和管理层关注。", "得分低表示事件不太可能发生、后果轻微，或两者兼有：记录并持续关注即可，不必投入太多精力。"]],
    exTitle: ["Worked example", "示例"],
    ex: [[["ID", "R-07"], ["Description", "Because the supplier’s API is still changing, integration tests may fail late, which would delay go-live by three weeks."], ["Owner", "Integration lead"], ["Probability / impact", "High / High (score 16)"], ["Response", "Mitigate: agree an API freeze date and run contract tests every week."], ["Status", "Open, reviewed weekly"]],
      [["编号", "R-07"], ["描述", "由于供应商的 API 仍在变动，集成测试可能到后期才失败，导致上线推迟三周。"], ["责任人", "集成负责人"], ["概率 / 影响", "高 / 高（得分 16）"], ["应对措施", "缓解：约定 API 冻结日期，并每周运行契约测试。"], ["状态", "开放，每周复核"]]]
  },
  { /* assumption */
    rate: ["Prioritize an assumption", "为假设排序"], row: ["Confidence it is true", "确信其成立的程度"], col: ["Impact if false", "若不成立的影响"],
    rowLv: [["Very unsure", "Unsure", "Maybe", "Fairly sure", "Very sure"], ["很不确定", "不确定", "说不准", "较确定", "非常确定"]],
    colLv: [["Very low", "Low", "Medium", "High", "Very high"], ["很低", "低", "中", "高", "很高"]],
    inv: true,
    band: [["Note", "Check at review", "Validate before the gate", "Validate now"], ["记录", "复核时检查", "在关口前验证", "立即验证"]],
    g: [["Record it and keep it in view; low risk if it turns out wrong.", "Add a validation step to the next plan update.", "Name an owner and a validation date before the next decision gate.", "Validate first: the plan depends on it and nobody is sure. If it fails, treat it as a risk or issue."],
      ["记录在案并保持关注；即使不成立，风险也较低。", "在下次更新计划时加入验证步骤。", "在下一个决策关口前，指定责任人和验证日期。", "优先验证：计划依赖它，而且没人有把握。如果验证失败，应作为风险或问题处理。"]],
    how: [["Score = (6 − confidence) × impact if false. Confidence is rated 1 (very unsure) to 5 (very sure), so a less certain assumption scores higher. The score runs from 1 to 25.", "A high score means the assumption matters a lot and nobody is sure it is true: validate it first, because the plan may be built on sand.", "A low score means you are fairly sure it holds, or it would not matter much if it did not: record it and check it at the next review."], ["得分 = (6 − 确信程度) × 若不成立的影响。确信程度按 1（很不确定）到 5（非常确定）打分，因此越不确定的假设得分越高。得分范围是 1 到 25。", "得分高表示该假设很重要，而且没人确定它成立：应优先验证，因为计划可能建立在不牢靠的基础上。", "得分低表示你比较确信它成立，或者即使不成立影响也不大：记录在案，在下次复核时检查即可。"]],
    exTitle: ["Worked example", "示例"],
    ex: [[["ID", "A-03"], ["Statement", "The legacy export holds customer IDs in a single format."], ["Basis", "A data analyst checked a sample of 200 records."], ["Impact if false", "Migration scripts need rework, about two weeks."], ["Validation", "Profile the full export; owner: data lead; before the design gate."], ["Status", "Not yet validated"]],
      [["编号", "A-03"], ["假设", "旧系统导出的客户编号只有一种格式。"], ["依据", "数据分析师检查了 200 条记录的样本。"], ["若不成立的影响", "迁移脚本需要返工，约两周。"], ["验证方式", "对完整导出数据做数据剖析；责任人：数据负责人；在设计关口前完成。"], ["状态", "尚未验证"]]]
  },
  { /* issue */
    rate: ["Triage an issue", "为问题分级"], row: ["Urgency", "紧迫度"], col: ["Severity", "严重程度"],
    rowLv: [["Can wait", "Weeks", "This week", "Days", "Today"], ["可以等待", "数周内", "本周内", "几天内", "今天"]],
    colLv: [["Very low", "Low", "Medium", "High", "Very high"], ["很低", "低", "中", "高", "很高"]],
    inv: false,
    band: [["Log and watch", "Plan the fix", "Fix this week", "Escalate now"], ["记录并观察", "安排修复", "本周修复", "立即上报"]],
    g: [["Log it with an owner and review it at the next status meeting.", "Give it an owner and a due date; review at each status meeting.", "Assign an owner today, agree actions and a due date, and report progress.", "Escalate to the person who can decide or unblock it, and agree the next step today."],
      ["记录并指定责任人，在下次状态会议上复核。", "指定责任人和截止日期；在每次状态会议上复核。", "今天指定责任人，商定行动和截止日期，并汇报进展。", "上报给能够决策或解除阻塞的人，并在今天商定下一步。"]],
    how: [["Score = severity × urgency, each rated 1 to 5, so the score runs from 1 to 25. Severity is how much the issue hurts the project now; urgency is how soon it must be dealt with.", "A high score means a serious problem that needs action very soon: assign an owner today and escalate if you cannot clear it.", "A low score means a minor problem or one that can wait: log it with an owner and handle it in the normal routine."], ["得分 = 严重程度 × 紧迫度，各按 1 到 5 打分，因此得分范围是 1 到 25。严重程度指问题当前对项目的损害，紧迫度指需要多快处理。", "得分高表示问题严重而且需要很快行动：今天就指定责任人，无法解决时及时上报。", "得分低表示问题轻微或可以等待：记录并指定责任人，在常规工作中处理即可。"]],
    exTitle: ["Worked example", "示例"],
    ex: [[["ID", "I-12"], ["Description", "The test environment is down; two test cycles have been blocked since Monday."], ["Raised by / owner", "QA lead / infrastructure manager"], ["Severity / urgency", "High / Days"], ["Action", "Restore from backup and escalate to the hosting provider."], ["Due / escalation", "Friday / project manager"], ["Status", "In progress"]],
      [["编号", "I-12"], ["描述", "测试环境宕机；自周一起已有两轮测试被阻塞。"], ["提出人 / 责任人", "测试负责人 / 基础设施经理"], ["严重程度 / 紧迫度", "高 / 几天内"], ["行动", "从备份恢复，并上报给托管服务商。"], ["截止 / 上报对象", "周五 / 项目经理"], ["状态", "进行中"]]]
  },
  { /* dependency */
    rate: ["Check a dependency", "检查依赖项"], row: ["Uncertainty of delivery", "交付的不确定性"], col: ["Importance to the plan", "对计划的重要性"],
    rowLv: [["Confirmed", "Likely", "Uncertain", "Doubtful", "No commitment"], ["已确认", "很可能", "不确定", "存疑", "无承诺"]],
    colLv: [["Very low", "Low", "Medium", "High", "Very high"], ["很低", "低", "中", "高", "很高"]],
    inv: false,
    band: [["Monitor", "Confirm the date", "Agree a plan", "Escalate, plan B"], ["监控", "确认日期", "商定计划", "上报并准备备选方案"]],
    g: [["Keep it on the log and check it at the regular review.", "Confirm the date with the giver and note it in the plan.", "Agree a dated commitment with the giver, check it weekly and name a contingency.", "Escalate to a sponsor or the giver’s manager and prepare a plan B now."],
      ["保留在记录中，在常规复核时检查。", "与提供方确认日期，并写入计划。", "与提供方商定带日期的承诺，每周检查，并明确应急措施。", "上报给发起人或提供方的上级，并立即准备备选方案。"]],
    how: [["Score = uncertainty of delivery × importance to the plan, each rated 1 to 5, so the score runs from 1 to 25. A confirmed dependency scores 1 on uncertainty; one with no commitment scores 5.", "A high score means the plan relies on something important that nobody has firmly promised: agree a dated commitment, escalate if needed and prepare a plan B.", "A low score means the dependency is confirmed, or it matters little to the plan: keep it on the log and check it at the regular review."], ["得分 = 交付的不确定性 × 对计划的重要性，各按 1 到 5 打分，因此得分范围是 1 到 25。已确认的依赖项不确定性为 1，没有任何承诺的为 5。", "得分高表示计划依赖某个重要事项，而对方并未作出明确承诺：应商定带日期的承诺，必要时上报，并准备备选方案。", "得分低表示依赖项已确认，或对计划影响不大：保留在记录中，在常规复核时检查即可。"]],
    exTitle: ["Worked example", "示例"],
    ex: [[["ID", "D-05"], ["Dependency", "The network team must open firewall rules for the new service."], ["Giver → receiver", "Network team → platform team"], ["Needed by", "Week 6, before integration testing"], ["Status", "Promised verbally, date not confirmed"], ["Owner / check", "Platform lead / weekly"], ["Contingency", "Use a temporary VPN tunnel."]],
      [["编号", "D-05"], ["依赖项", "网络团队必须为新服务开通防火墙规则。"], ["提供方 → 接收方", "网络团队 → 平台团队"], ["需要日期", "第 6 周，集成测试之前"], ["状态", "口头承诺，日期未确认"], ["责任人 / 检查频率", "平台负责人 / 每周"], ["应急措施", "使用临时 VPN 隧道。"]]]
  }
];
const LR = (i, k) => RAID_T[i][k][LANG === "zh" ? 1 : 0];

/* ---------- RAPID lab: a worked decision matrix in the style of a RAPID responsibility chart ----------
   Work areas group the decisions; teams group the people. Cells hold R (Recommend), A (Agree), P (Perform), I (Input) or D (Decide). */
const RAPID_X = {
  teams: [
    [["Leadership", "领导层"], [["Sponsor", "发起人"], ["Steering chair", "指导委员会主席"]]],
    [["Project team", "项目团队"], [["Project manager", "项目经理"], ["Architect", "架构师"], ["Team lead", "团队负责人"]]],
    [["External", "外部"], [["Vendor", "供应商"], ["Operations", "运维"]]]
  ],
  groups: [
    [["Planning decisions", "规划类决策"], [
      [["Set the cut-over date", "确定切换日期"], ["D", "A", "R", "I", "P", "I", "A"]],
      [["Choose the pilot group", "选择试点小组"], ["I", "", "D", "A", "R", "", "P"]],
      [["Approve a budget change", "批准预算变更"], ["D", "A", "R", "I", "P", "", ""]]]],
    [["Execution decisions", "执行类决策"], [
      [["Pick the migration tool", "选定迁移工具"], ["", "", "I", "D", "R", "I", "P"]],
      [["Change a release scope", "调整版本范围"], ["A", "", "D", "I", "R", "", "P"]]]],
    [["Evaluation decisions", "评估类决策"], [
      [["Accept the pilot results", "接受试点结果"], ["I", "D", "R", "I", "P", "", "A"]],
      [["Go-live decision", "上线决策"], ["D", "A", "R", "I", "I", "I", "P"]]]]
  ]
};
