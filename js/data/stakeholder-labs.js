"use strict";
/* ---------- Interactive labs for the Influence–impact matrix and Stakeholder register pages ----------
   Section markers inserted into the pages (English now, Chinese from i18n-apply.js), the texts the labs use and their example
   data. Every text is an [English, 简体中文] pair. The labs read definitions (dimensions, quadrants, register fields, engagement
   levels, key terms) from the page itself, so they always agree with it. All examples are fictional (Fjordbank). */
const SLAB = {
  "ii.h": ["Try it: place stakeholders on the matrix", "试一试：在矩阵上为干系人定位"],
  "reg.h": ["Try it: keep a stakeholder register", "试一试：维护一份干系人登记册"],
  /* influence–impact */
  "ii.hint": ["Select a stakeholder, then move the sliders to change its influence and impact and watch it change quadrant. Select “Your stakeholder” to try your own.", "选择一位干系人，再拖动滑块改变其影响力和影响度，观察它如何换象限。选择“你的干系人”可试试自己的例子。"],
  "ii.infl": ["Influence", "影响力"], "ii.imp": ["Impact", "影响度"], "ii.you": ["Your stakeholder", "你的干系人"],
  "ii.axy": ["Influence: low to high", "影响力：由低到高"], "ii.axx": ["Impact: low to high", "影响度：由低到高"],
  "ii.q": ["Quadrant", "象限"], "ii.meaning": ["What it means", "含义"], "ii.resp": ["Typical response", "典型对策"],
  "ii.moved": ["Started in “{q}”; you moved it.", "起始位置是“{q}”；你已移动了它。"],
  "ii.scale": ["What this score means (our scale)", "这个分值的含义（我们的量表）"],
  "ii.reset": ["Reset positions", "重置位置"],
  "ii.i0": ["Barely involved: may be told about the project but takes no part in decisions.", "几乎不参与：可能会被告知项目情况，但不参与决策。"],
  "ii.i1": ["Occasionally involved: attends some meetings or reviews but does not steer.", "偶尔参与：出席部分会议或评审，但不主导方向。"],
  "ii.i2": ["Actively involved: regularly shapes plans, priorities or resources.", "积极参与：经常影响计划、优先级或资源。"],
  "ii.i3": ["Steers the project: holds a decision or resource the project cannot go on without.", "主导项目：掌握项目离不开的决策权或资源。"],
  "ii.m0": ["Could hardly change the plan: scope, schedule and cost stay as they are whatever they do.", "几乎无法改变计划：无论他们怎么做，范围、进度和成本都不会变。"],
  "ii.m1": ["Could cause small adjustments to the plan or how it is carried out.", "可能使计划或其执行方式出现小幅调整。"],
  "ii.m2": ["Could force significant changes to scope, schedule, cost or approach.", "可能迫使范围、进度、成本或方法发生重大变化。"],
  "ii.m3": ["Could change or stop the project, for example through a veto, a legal requirement or withdrawing support.", "可能改变或叫停项目，例如通过否决、法律要求或撤回支持。"],
  "ii.note": ["The 0–10 scales and their wording are our own teaching aids. Sources define influence and impact in different ways (see the comparison below), so agree your own scales with your team.", "0–10 的量表及其措辞是我们自制的教学辅助。各来源对影响力和影响度的定义并不相同（见下文的比较），请与团队商定你们自己的量表。"],
  /* register */
  "reg.hint": ["Click a level, rating or owner cell to change it. Select a stakeholder for the full record, or a field in the guide for its meaning. The checks update as you go.", "点击等级、评级或负责人单元格即可修改。选择一位干系人查看完整记录，或选择指南中的字段查看其含义。检查结果会实时更新。"],
  "reg.cols": [["Stakeholder", "Influence", "Current", "Desired", "Gap", "Owner"], ["干系人", "影响力", "当前", "期望", "差距", "负责人"]],
  "reg.guide": ["Field guide", "字段指南"], "reg.levels": ["Engagement levels", "参与程度"], "reg.record": ["Record", "记录"],
  "reg.exp": ["Expectations", "期望与需求"], "reg.cls": ["Classification", "分类"], "reg.act": ["Next action", "下一步行动"], "reg.rev": ["Review", "复核"],
  "reg.role": ["Role", "角色"], "reg.eg": ["In this example", "本例中"],
  "reg.gap0": ["on target", "已达目标"], "reg.gapN": ["{n} to close", "差 {n} 级"], "reg.gapA": ["above target", "高于目标"],
  "reg.noOwner": ["“{r}” has a gap to close but no owner: nobody will act on it.", "“{r}”有差距待弥合但没有负责人：没有人会去行动。"],
  "reg.risky": ["“{r}” has high influence but is {l}: plan this engagement first (our rule of thumb).", "“{r}”影响力高但处于“{l}”：应优先规划与其的沟通（我们的经验法则）。"],
  "reg.ok": ["All checks pass: every gap has an owner, and no high-influence stakeholder is unaware or resistant.", "所有检查通过：每个差距都有负责人，且没有处于“不知晓”或“抵制”的高影响力干系人。"],
  "reg.todo": ["{n} to fix", "{n} 项待处理"],
  "reg.sum": ["{g} of {n} stakeholders have a gap to close.", "{n} 位干系人中有 {g} 位存在差距待弥合。"],
  "reg.noteL": ["The example, owners and checks are our own teaching aids; the levels follow the engagement assessment matrix described on this page. A real register holds personal data: restrict access to it.", "示例、负责人和检查规则是我们自制的教学辅助；各等级遵循本页所述的参与程度评估矩阵。真实的登记册包含个人数据：请限制访问。"],
  "reg.noOwnerLabel": ["– none –", "– 无 –"],
};
/* Influence–impact example: [name, influence, impact] on 0–10 scales (high means above 5). */
const II_DOTS = [
  [["Chief operating officer (sponsor)", "首席运营官（发起人）"], 9, 8], [["Vendor lead", "供应商负责人"], 8, 7],
  [["Branch managers", "分行经理"], 8, 3], [["Finance partner", "财务伙伴"], 7, 2],
  [["Regulator", "监管机构"], 2, 9], [["Union representative", "工会代表"], 3, 7],
  [["Facilities team", "后勤设施团队"], 2, 2], [["Intranet editors", "内网编辑"], 3, 1]
];
/* Register example: name, role, expectations, classification, influence (0 low, 1 medium, 2 high), current, desired (0–4), owner (0 none, 1–4), next action, review. */
const REG_LEVELS_ORDER = 5;
const REG_INFL = [["Low", "低"], ["Medium", "中"], ["High", "高"]];
const REG_OWNERS = [["Project manager", "项目经理"], ["Sponsor", "发起人"], ["Change lead", "变革负责人"], ["Communications lead", "沟通负责人"]];
const REG_ROWS = [
  [["Chief operating officer (sponsor)", "首席运营官（发起人）"], ["Executive sponsor", "执行发起人"], ["Desk migrated by the third quarter within budget.", "在第三季度前、预算内完成服务台迁移。"], ["Internal · supporter", "内部 · 支持者"], 2, 3, 4, 1, ["Monthly steering update; ask for visible backing at the staff town hall.", "每月向指导委员会更新；请其在全员大会上公开表态支持。"], ["Monthly", "每月"]],
  [["Service desk agents", "服务台坐席"], ["Workforce", "一线员工"], ["No extra workload and clarity about their future roles.", "不增加额外工作量，并明确自己未来的角色。"], ["Internal · resistor", "内部 · 反对者"], 1, 1, 3, 3, ["Co-design workshops and early training on the new tool.", "组织共创工作坊，并提前开展新工具培训。"], ["Every sprint", "每个迭代"]],
  [["Union representative", "工会代表"], ["Employee representative", "员工代表"], ["Consultation before any change to job roles.", "任何岗位变动之前先行协商。"], ["External · neutral", "外部 · 中立者"], 1, 2, 3, 3, ["Share the role-impact analysis four weeks before announcing changes.", "在宣布变动前四周分享岗位影响分析。"], ["Monthly", "每月"]],
  [["Regulator", "监管机构"], ["Supervisory authority", "监管机关"], ["Evidence that operational resilience is not reduced.", "提供运营韧性未降低的证据。"], ["External · neutral", "外部 · 中立者"], 2, 2, 2, 1, ["Quarterly compliance briefing with test evidence.", "每季度提交合规简报并附测试证据。"], ["Quarterly", "每季度"]],
  [["Vendor lead", "供应商负责人"], ["Supplier", "供应商"], ["Clear scope and prompt payment.", "范围清晰、付款及时。"], ["External · supporter", "外部 · 支持者"], 2, 3, 3, 1, ["Weekly delivery call; confirm change requests in writing.", "每周举行交付电话会议；变更请求以书面确认。"], ["Weekly", "每周"]],
  [["Branch managers", "分行经理"], ["Regional operations", "区域运营"], ["Minimal disruption for customers during cut-over.", "切换期间尽量减少对客户的干扰。"], ["Internal · not yet engaged", "内部 · 尚未接触"], 1, 0, 3, 4, ["Brief them at the next regional meeting and name a branch contact.", "在下次区域会议上向其通报，并指定一位分行联络人。"], ["Next regional meeting", "下次区域会议"]]
];
const SLABS = {
  "influence-impact": { t: "ii-lab", key: "ii.h", at: 2, merge: [["table", 0]] },
  "stakeholder-register": { t: "reg-lab", key: "reg.h", at: 1, merge: [["list", 0], ["list", 1]] }
};
/** Insert each lab after its page's concept section(s) and hide the sections the lab presents itself. */
function applyStakeholderLabs(T, lang) {
  Object.entries(SLABS).forEach(([id, lab]) => {
    const t = T[id];
    if (!t) return;
    lab.merge.forEach(([ty, n]) => { const s = t.sections.filter(x => x.t === ty)[n]; if (s) s.merged = true; });
    if (t.sections.some(s => s.t === lab.t)) return;
    t.sections.splice(lab.at, 0, { t: lab.t, h: SLAB[lab.key][lang] });
  });
}
applyStakeholderLabs(TOPICS, 0);
