"use strict";
/* ---------- V-Model page: the V as a clickable diagram ----------
   The drawing is this toolbox's own. The pairing of each left-arm document with a right-arm test level is the commonly taught description of the V-model
   (ISTQB glossary, NASA's systems engineering handbook, Forsberg and Mooz 1991); the number and names of the levels vary between sources.
   The roles, artifacts, principles and the step-by-step route that used to be separate lists on the page live in this tool. */
const VMP = p => p[LANG === "zh" ? 1 : 0];
const VMT = {
  hint: ["Select a box or a concept to read its definition, who is involved and what it is checked against; use Next to follow a project down and up the V. The drawing is this toolbox’s own; the pairing of documents and tests is the commonly taught one.", "选择方框或概念，查看定义、参与者和检查依据；点击“下一步”可顺着 V 形走完一个项目。图为本工具箱自绘；文档与测试的配对是常见的教学说法。"],
  all: ["All", "全部"], f_left: ["Define and build", "定义与构建"], f_right: ["Check", "检查"], f_concept: ["Concepts", "概念"],
  arm_left: ["Left arm: define", "左臂：定义"], arm_right: ["Right arm: check", "右臂：检查"], arm_bottom: ["Bottom: build", "底部：构建"], arm_concept: ["Concept", "概念"],
  left: ["Define", "定义"], right: ["Check", "检查"],
  step: ["Step {n} of {t}", "第 {n} 步，共 {t} 步"], next: ["Next", "下一步"], prev: ["Previous", "上一步"], start: ["Follow a project through the V", "跟着项目走一遍 V"], clear: ["Clear selection", "取消选择"],
  related: ["Connected to", "相关元素"], pick: ["Select a box in the diagram to read about it.", "选择图中的一个方框，阅读它的说明。"], concepts: ["Concepts", "概念"],
  aria: ["V-model diagram. Each box is a button.", "V 模型图。每个方框都是一个按钮。"],
  l_who: ["Who", "参与者"], l_art: ["Key artifacts", "主要工件"], l_pair: ["Paired with", "配对关系"], l_chk: ["Checked against", "检查依据"], l_plan: ["Planned", "何时规划"], l_rule: ["Good to know", "要点"], l_gates: ["At the gate", "在关口处"]
};
const VMS = (k, v) => { const s = VMP(VMT[k]); return v ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s; };
/* arm: left | bottom | right | concept. Order of the first nine entries is the route of a project through the V. */
const VM_EL = [
  { id: "requirements", arm: "left", n: ["Requirements", "需求"], pair: "acceptance-test",
    what: ["The user or business needs, written so that they can be tested: what the system must do for the people who use it and pay for it.", "用户或业务的需要，写成可以被测试的形式：系统要为使用它和为它付费的人做什么。"],
    d: [["l_who", ["The sponsor and customer approve them; the business analyst elicits, documents and maintains them.", "发起人和客户批准；业务分析师负责收集、记录和维护。"]], ["l_art", ["Requirements specification: the approved statement of what the system must do, the main input to design and test.", "需求规格说明：经批准的、关于系统必须做什么的陈述，是设计和测试的主要输入。"]], ["l_plan", ["The acceptance tests are written together with the requirements.", "验收测试与需求同步编写。"]]],
    rel: ["acceptance-test", "validation", "traceability"] },
  { id: "system-spec", arm: "left", n: ["System specification", "系统规格说明"], pair: "system-test",
    what: ["The requirements turned into what the system as a whole must do, in technical terms: functions, performance, interfaces and constraints.", "把需求转化为系统整体必须做到什么，用技术语言描述：功能、性能、接口和约束。"],
    d: [["l_who", ["Business analysts and architects, reviewed by the project team.", "业务分析师和架构师，由项目团队评审。"]], ["l_art", ["System specification, which the system test plan is written from.", "系统规格说明，系统测试计划据此编写。"]], ["l_plan", ["The system test plan is written from the specification.", "系统测试计划依据规格说明编写。"]]],
    rel: ["requirements", "system-test", "verification"] },
  { id: "architecture", arm: "left", n: ["Architecture", "架构"], pair: "integration-test",
    what: ["High-level design: how the system is divided into components and how they connect through interfaces.", "概要设计：系统如何划分为各个组件，以及组件之间如何通过接口连接。"],
    d: [["l_who", ["Architects and designers; they keep the design consistent with the requirements.", "架构师和设计师；他们让设计与需求保持一致。"]], ["l_art", ["Design documents: the architecture and its interfaces, which the build must follow.", "设计文档：架构及其接口，构建工作必须遵循。"]], ["l_plan", ["The integration test plan is written for the interfaces.", "集成测试计划针对各接口编写。"]]],
    rel: ["system-spec", "integration-test", "detailed-design"] },
  { id: "detailed-design", arm: "left", n: ["Detailed design", "详细设计"], pair: "unit-test",
    what: ["Module design: how each component works inside, down to the level a developer can build from.", "模块设计：每个组件内部如何工作，细化到开发人员可据以构建的程度。"],
    d: [["l_who", ["Designers and developers.", "设计师和开发人员。"]], ["l_art", ["Detailed design documents for each module.", "每个模块的详细设计文档。"]], ["l_plan", ["The unit tests are written for each module.", "为每个模块编写单元测试。"]]],
    rel: ["architecture", "unit-test", "implementation"] },
  { id: "implementation", arm: "bottom", n: ["Implementation", "实现"],
    what: ["The bottom of the V, where the left arm turns into the right: the modules are built to the approved design.", "V 的底部，左臂在此转向右臂：各模块按照已批准的设计构建出来。"],
    d: [["l_who", ["Developers.", "开发人员。"]], ["l_chk", ["Reviews of the code or construction against standards and the detailed design.", "对照标准和详细设计，对代码或构建成果进行评审。"]], ["l_rule", ["Nothing here is tested by running it yet; testing starts on the right arm.", "这里还没有通过运行来测试；测试从右臂开始。"]]],
    rel: ["detailed-design", "unit-test"] },
  { id: "unit-test", arm: "right", n: ["Unit testing", "单元测试"], pair: "detailed-design",
    what: ["Each module or component is tested on its own, to check that it does what its detailed design says.", "单独测试每个模块或组件，检查它是否实现了详细设计所说的内容。"],
    d: [["l_who", ["Developers and testers.", "开发人员和测试人员。"]], ["l_chk", ["The detailed design of the module. This is verification.", "模块的详细设计。这属于验证。"]], ["l_art", ["Unit test cases and results, from the test plan.", "单元测试用例和结果，来自测试计划。"]]],
    rel: ["detailed-design", "integration-test", "verification"] },
  { id: "integration-test", arm: "right", n: ["Integration testing", "集成测试"], pair: "architecture",
    what: ["Tested components are combined step by step, and the interfaces and interactions between them are checked.", "把已测试的组件逐步组合起来，检查它们之间的接口和交互。"],
    d: [["l_who", ["Testers, with developers and architects when defects point at an interface.", "测试人员；当缺陷指向接口时，开发人员和架构师一同参与。"]], ["l_chk", ["The architecture and its interfaces. This is verification.", "架构及其接口。这属于验证。"]], ["l_art", ["Integration test plan, cases and results.", "集成测试计划、用例和结果。"]]],
    rel: ["architecture", "unit-test", "system-test", "verification"] },
  { id: "system-test", arm: "right", n: ["System testing", "系统测试"], pair: "system-spec",
    what: ["The complete, integrated system is tested as a whole to see whether it meets its specification.", "把完整、已集成的系统作为整体进行测试，检查它是否满足规格说明。"],
    d: [["l_who", ["Testers; independent verification and validation on large or safety-related programmes.", "测试人员；大型或与安全相关的项目群还会有独立验证与确认。"]], ["l_chk", ["The system specification. This is verification.", "系统规格说明。这属于验证。"]], ["l_art", ["System test plan, cases and results.", "系统测试计划、用例和结果。"]]],
    rel: ["system-spec", "integration-test", "acceptance-test", "verification"] },
  { id: "acceptance-test", arm: "right", n: ["Acceptance testing", "验收测试"], pair: "requirements",
    what: ["The customer or users check the delivered system against what they asked for. It ends with acceptance, or with a list of what must be put right.", "客户或用户对照自己提出的要求检查交付的系统。它以验收结束，或以一份需要整改的清单结束。"],
    d: [["l_who", ["The sponsor and customer perform it; testers support them.", "发起人和客户执行；测试人员提供支持。"]], ["l_chk", ["The user or business requirements. This is validation.", "用户或业务需求。这属于确认。"]], ["l_art", ["Acceptance certificate: the signed confirmation that the customer accepts the delivered result.", "验收证书：客户接受交付成果的签字确认。"]]],
    rel: ["requirements", "system-test", "validation"] },
  { id: "verification", arm: "concept", n: ["Verification", "验证"],
    what: ["“Are we building the product right?” Checking work against its specification, level by level, from unit tests up to system tests.", "“我们是否把产品做对了？”依据规格说明逐级检查工作成果，从单元测试到系统测试。"],
    d: [["l_who", ["Testers, quality assurance and, on large programmes, independent verification and validation, often independent of the project team.", "测试人员、质量保证，大型项目群中还有独立验证与确认，通常独立于项目团队。"]], ["l_rule", ["It covers the lower three levels of the V. Boehm (1984) gave the usual short definitions.", "它涵盖 V 的下面三个层级。Boehm（1984）给出了通行的简短定义。"]]],
    rel: ["validation", "system-test", "integration-test", "unit-test"] },
  { id: "validation", arm: "concept", n: ["Validation", "确认"],
    what: ["“Are we building the right product?” Checking the result against what users actually need, mainly in acceptance testing.", "“我们做的是不是对的产品？”对照用户的实际需要检查结果，主要在验收测试中进行。"],
    d: [["l_who", ["The customer and users, with the sponsor.", "客户和用户，以及发起人。"]], ["l_rule", ["A product can pass every verification step and still fail validation if the requirements were wrong.", "产品可以通过每一步验证，但如果需求本身有误，仍然无法通过确认。"]]],
    rel: ["verification", "requirements", "acceptance-test"] },
  { id: "traceability", arm: "concept", n: ["Traceability", "可追溯性"],
    what: ["Every requirement links to a design element and a test, and every test links back to a requirement, in both directions. A failure on the right arm can then be traced to the left-arm document that may need correcting.", "每项需求都关联到一个设计要素和一项测试，每项测试也能追溯回某项需求，双向皆可。这样，右臂上的失败就能追溯到可能需要纠正的左臂文档。"],
    d: [["l_art", ["Requirements traceability matrix; change log and change requests, the record of proposed, approved and rejected changes to the baseline.", "需求追溯矩阵；变更日志和变更申请，即对基线的拟议、已批准和已拒绝变更的记录。"]], ["l_who", ["The configuration manager controls versions and records which baseline is current; the change control board approves or rejects changes.", "配置管理员控制版本并记录当前基线；变更控制委员会批准或拒绝变更。"]]],
    rel: ["requirements", "acceptance-test", "gates"] },
  { id: "plan-tests", arm: "concept", n: ["Plan tests early", "尽早规划测试"],
    what: ["Each right-arm test level is designed when its left-arm document is written, which exposes unclear or untestable requirements while they are cheap to fix.", "右臂的每个测试层级，在其对应的左臂文档编写时就开始设计，这样在修正成本还低时，就能暴露不清晰或无法测试的需求。"],
    d: [["l_who", ["Testers write the tests together with the people who write the document.", "测试人员与编写文档的人一起编写测试。"]], ["l_art", ["Test plan: strategy, cases and exit criteria for verification and acceptance.", "测试计划：验证和验收的策略、用例和准出标准。"]], ["l_rule", ["Designing tests only when coding ends throws away the point of the V.", "等编码结束才设计测试，就丢掉了 V 模型的要义。"]]],
    rel: ["requirements", "system-spec", "architecture", "detailed-design"] },
  { id: "gates", arm: "concept", n: ["Gates and baselines", "关口与基线"],
    what: ["Each level is reviewed and approved before the next one starts, and the approved documents become the baseline that later changes are measured against.", "每个层级在下一层级开始之前都要经过评审和批准，批准的文档成为基线，后续变更都以它为参照。"],
    d: [["l_who", ["The project manager plans and runs the gates; quality assurance checks that the process and products meet standards.", "项目经理规划并主持关口评审；质量保证检查流程和成果是否符合标准。"]], ["l_art", ["Work breakdown structure, Gantt chart and schedule baseline, and the risk register, reviewed at each gate.", "工作分解结构、甘特图和进度基线，以及在每个关口评审的风险登记册。"]], ["l_gates", ["Name the approver and the exit criteria, and be willing to say no.", "指明批准人和准出标准，并敢于说“不”。"]]],
    rel: ["traceability", "requirements", "acceptance-test"] },
  { id: "tailoring", arm: "concept", n: ["Tailor the V", "裁剪 V 模型"],
    what: ["The number of levels, the documents and the depth of testing depend on the size and risk of the project. A small project may merge levels; a safety-related one may add more.", "层级的数量、文档和测试的深度取决于项目的规模和风险。小项目可以合并层级；与安全相关的项目可能增加更多层级。"],
    d: [["l_rule", ["Sources differ on how many levels there are and what they are called, so treat the five-box V as a teaching picture.", "不同资料对层级数量和名称的说法不一，请把这幅五层的 V 图当作教学示意。"]]],
    rel: ["gates", "plan-tests"] }
];
const vmById = id => VM_EL.find(e => e.id === id);
const VM_LEVELS = VM_EL.filter(e => e.arm !== "concept");
const vmGroup = a => a === "concept" ? "concept" : a === "right" ? "right" : "left";
const vmLbl = id => VMP(vmById(id).n);
const vmEl = (id, inner) => { const e = vmById(id); return `<g class="vm-el vm-${e.arm}" data-vm="${id}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(VMP(e.n))}"><title>${esc(VMP(e.n))}</title>${inner}</g>`; };
/* Compact V: nine boxes of the same size on straight lines. A line runs from the edge of one box to the edge of the next. */
const VM_W = 120, VM_H = 48;
const vmBox = (id, cx, cy) => { const s = VMP(vmById(id).n); return vmEl(id, `<rect x="${cx - VM_W / 2}" y="${cy - VM_H / 2}" width="${VM_W}" height="${VM_H}" rx="14"/>${vmTxt(cx, cy, s, 13)}`); };
const vmTxt = (x, y, s, max) => { const lines = scWrap(s, max), y0 = y - (lines.length - 1) * 10; return `<text x="${x}" y="${y0}" text-anchor="middle" dominant-baseline="central">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? 20 : 0}">${esc(l)}</tspan>`).join("")}</text>`; };
/* A straight segment between two box centres, shortened to the box edges (plus a small gap). */
const vmLine = (p, q, cls) => {
  const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.min(VM_W / 2 / Math.abs(dx || 1e-9), VM_H / 2 / Math.abs(dy || 1e-9)) , g = 5 / Math.hypot(dx, dy);
  const a = [p[0] + dx * (t + g), p[1] + dy * (t + g)], z = [q[0] - dx * (t + g), q[1] - dy * (t + g)];
  return `<path class="${cls}" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${z[0].toFixed(1)} ${z[1].toFixed(1)}" marker-end="url(#vmAh)"/>`;
};
function vmHTML(s) {
  const X = i => 70 + 95 * i, Y = r => 44 + 84 * r;
  const L = { requirements: [X(0), Y(0)], "system-spec": [X(1), Y(1)], architecture: [X(2), Y(2)], "detailed-design": [X(3), Y(3)], implementation: [X(4), Y(4)], "unit-test": [X(5), Y(3)], "integration-test": [X(6), Y(2)], "system-test": [X(7), Y(1)], "acceptance-test": [X(8), Y(0)] };
  /* Horizontal two-headed link between a left-arm box and its test, with the concept it stands for written on it. */
  const bridge = (a, b, concept, label) => {
    const [x0, y] = L[a], [x1] = L[b], xa = x0 + VM_W / 2 + 6, xb = x1 - VM_W / 2 - 6, mid = (xa + xb) / 2, lw = label ? label.length * 9.5 + 22 : 0, wide = xb - xa > lw + 60;
    return vmEl(concept, `<path class="vm-bridge" d="M${xa} ${y}H${xb}" marker-start="url(#vmAh)" marker-end="url(#vmAh)"/>${wide ? `<rect class="vm-bpill" x="${mid - lw / 2}" y="${y - 13}" width="${lw}" height="26" rx="13"/><text class="vm-bl" x="${mid}" y="${y}" text-anchor="middle" dominant-baseline="central">${esc(label)}</text>` : ""}`);
  };
  const lab = { verification: VMP(VMT_BR.verification), validation: VMP(VMT_BR.validation) };
  const order = ["requirements", "system-spec", "architecture", "detailed-design", "implementation", "unit-test", "integration-test", "system-test", "acceptance-test"];
  const path = order.slice(1).map((id, i) => vmLine(L[order[i]], L[id], "vm-ar")).join("");
  const svg = `<svg class="vm-svg" viewBox="0 0 902 414" role="group" aria-label="${esc(VMS("aria"))}">
    <defs><marker id="vmAh" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="7" markerHeight="7" markerUnits="strokeWidth" orient="auto-start-reverse"><path d="M1 1.2L11 6L1 10.8L3.6 6z" class="vm-ah"/></marker></defs>
    <text class="vm-arm" x="8" y="14">${esc(VMS("arm_left"))}</text><text class="vm-arm" x="894" y="14" text-anchor="end">${esc(VMS("arm_right"))}</text>
    ${bridge("requirements", "acceptance-test", "validation", lab.validation)}${bridge("system-spec", "system-test", "verification", lab.verification)}${bridge("architecture", "integration-test", "verification", lab.verification)}${bridge("detailed-design", "unit-test", "verification", "")}
    ${path}
    ${VM_LEVELS.map(e => vmBox(e.id, L[e.id][0], L[e.id][1])).join("")}
  </svg>`;
  const chips = VM_EL.filter(e => e.arm === "concept").map(e => `<button type="button" class="chip filter vm-pv" data-vm="${e.id}" aria-pressed="false">${esc(VMP(e.n))}</button>`).join("");
  const bar = `<div class="vm-bar"><div class="seg vm-tabs" role="group" aria-label="${esc(VMS("f_left"))}"><button type="button" class="vm-tab" data-vmf="all" aria-pressed="true">${esc(VMS("all"))}</button><button type="button" class="vm-tab" data-vmf="left" aria-pressed="false">${esc(VMS("f_left"))}</button><button type="button" class="vm-tab" data-vmf="right" aria-pressed="false">${esc(VMS("f_right"))}</button><button type="button" class="vm-tab" data-vmf="concept" aria-pressed="false">${esc(VMS("f_concept"))}</button></div></div>`;
  const html = `${bar}<div class="vm-grid"><div class="vm-left"><div class="vm-wrap">${svg}</div><div class="vm-pvbox"><span class="p2-rl">${esc(VMS("concepts"))}</span><div class="vm-chips">${chips}</div></div></div><div class="vm-panel" aria-live="polite"></div></div>`;
  return `<section class="block"><h2>${esc(s.h)}</h2><div data-lab-page="vmodel" class="vm"><p class="sec-sub">${esc(VMS("hint"))}</p>${html}</div></section>`;
}
const VMT_BR = { verification: ["Verification", "验证"], validation: ["Validation", "确认"] };
function vmDraw(box) {
  const S = box.__s, e = S.id && vmById(S.id);
  box.querySelectorAll("[data-vm]").forEach(n => n.setAttribute("aria-pressed", String(n.dataset.vm === S.id)));
  box.querySelectorAll(".vm-el").forEach(n => { const g = vmGroup(vmById(n.dataset.vm).arm); n.classList.toggle("dim", S.f !== "all" && g !== S.f); });
  box.querySelectorAll("[data-vmf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.vmf === S.f)));
  const panel = box.querySelector(".vm-panel");
  if (!e) { panel.innerHTML = `<p class="venn-hint">${esc(VMS("pick"))}</p>`; return; }
  const i = VM_LEVELS.indexOf(e), inWalk = i >= 0;
  const rel = (e.rel || []).map(r => `<button type="button" class="chip tonal vm-rel" data-vm="${r}">${esc(vmLbl(r))}</button>`).join(" ");
  const pair = e.pair ? `<div><dt>${esc(VMS("l_pair"))}</dt><dd><button type="button" class="chip tonal vm-rel" data-vm="${e.pair}">${esc(vmLbl(e.pair))}</button></dd></div>` : "";
  panel.innerHTML = `<p class="pl-no"><span class="vm-badge vm-${e.arm}">${esc(VMS("arm_" + e.arm))}</span>${inWalk ? " " + esc(VMS("step", { n: i + 1, t: VM_LEVELS.length })) : ""}</p><h3>${esc(VMP(e.n))}</h3><p>${esc(VMP(e.what))}</p>
    <dl class="pl-d">${pair}${e.d.map(([k, v]) => `<div><dt>${esc(VMS(k))}</dt><dd>${esc(VMP(v))}</dd></div>`).join("")}</dl>
    ${rel ? `<p class="vm-relrow"><span>${esc(VMS("related"))}:</span> ${rel}</p>` : ""}
    <div class="pl-nav">${inWalk ? `<button type="button" class="btn small outlined" data-vm-move="-1">${esc(VMS("prev"))}</button><button type="button" class="btn small tonal" data-vm-move="1">${esc(VMS("next"))}</button>` : ""}<button type="button" class="btn small text" data-vm-clear>${esc(VMS("clear"))}</button></div>`;
}
function vmInit(root) { root.querySelectorAll(".vm").forEach(b => { if (!b.__i) { b.__i = 1; b.__s = { id: null, f: "all" }; vmDraw(b); } }); }
function vmSelect(box, id) { box.__s.id = id; vmDraw(box); const p = box.querySelector(".vm-panel"), r = p.getBoundingClientRect ? p.getBoundingClientRect() : null; if (r && (r.bottom > innerHeight || r.top < 0) && p.scrollIntoView) p.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
document.addEventListener("click", e => {
  const box = e.target.closest && e.target.closest(".vm"); if (!box) return;
  const t = e.target.closest("[data-vm],[data-vmf],[data-vm-move],[data-vm-go],[data-vm-clear]"); if (!t) return;
  const S = box.__s;
  if (t.dataset.vmf) { S.f = t.dataset.vmf; vmDraw(box); }
  else if (t.dataset.vmGo != null) vmSelect(box, VM_LEVELS[0].id);
  else if (t.dataset.vmClear != null) { S.id = null; vmDraw(box); }
  else if (t.dataset.vmMove != null) { const i = VM_LEVELS.findIndex(x => x.id === S.id), n = (i + +t.dataset.vmMove + VM_LEVELS.length) % VM_LEVELS.length; vmSelect(box, VM_LEVELS[n].id); const nb = box.querySelector(`[data-vm-move="${t.dataset.vmMove}"]`); if (nb && nb.focus) nb.focus({ preventScroll: true }); }
  else if (t.dataset.vm) vmSelect(box, S.id === t.dataset.vm && t.classList.contains("vm-el") ? null : t.dataset.vm);
});
document.addEventListener("keydown", e => {
  const box = e.target.closest && e.target.closest(".vm"); if (!box) return;
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("vm-el")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  else if (e.key === "Escape" && box.__s.id) { box.__s.id = null; vmDraw(box); }
});
