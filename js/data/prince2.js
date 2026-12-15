"use strict";
/* ---------- PRINCE2 page: processes and roles move into the interactive diagram ----------
   The "Seven processes" and "Roles" lists and the separate "Tolerances" note are absorbed by the diagram (js/labs-prince2.js) and by the
   "Manage by exception" principle, so the same facts are not repeated. A Sources section is added. Texts are pairs [English, Chinese]. */
const PP2 = {
  exc: ph("Set tolerances for time, cost, scope, quality, benefits, risk and sustainability, and escalate only when a tolerance is forecast to be exceeded; the Project Board then decides, usually on an exception report.",
    "为时间、成本、范围、质量、收益、风险和可持续性设定容差，只有在预计容差将被突破时才上报；随后由项目委员会做出决定，通常基于例外报告。"),
  roles: ph("Everyone knows who decides, who does and who is consulted. The diagram above shows each role’s part in every process.", "每个人都清楚谁来决策、谁来执行、谁被征询。上方的图展示了每个角色在各个流程中的作用。"),
  org: ph("The project management team structure and roles (see the diagram above).", "项目管理团队的结构和角色（见上方的图）。"),
  note: ph("The seven principles, practices and processes are the commonly taught PRINCE2 structure. The activity names in the diagram follow prince2.wiki, which does not state its edition and appears to follow PRINCE2 7, and several differ from the 2017 edition’s process diagram published by pr2.dk. The drawing and all descriptions are this toolbox’s own words, and which role leads, takes part in or is informed about each activity is this toolbox’s summary of the role descriptions, not an official table. Check names, roles and activities against the PRINCE2 manual from PeopleCert before relying on them.",
    "七项原则、七项实践和七个流程是 PRINCE2 常见的教学结构。图中的活动名称依据 prince2.wiki，该页面没有注明版本，似乎对应 PRINCE2 7，其中若干名称与 pr2.dk 发布的 2017 版流程图不同。图形和所有说明均为本工具箱自行撰写，各角色对每项活动是主导、参与还是知情，是本工具箱对角色说明的归纳，并非官方表格。在依赖这些内容之前，请对照 PeopleCert 的 PRINCE2 手册核实名称、角色和活动。"),
  sources: [
    [ph("PRINCE2 process diagram (pr2.dk, August 2019)", "PRINCE2 流程图（pr2.dk，2019 年 8 月）"), ph("A one-page diagram of the seven processes and their activities, based on AXELOS PRINCE2 material and reproduced under licence by pr2.dk. Used as a reference for the order of the processes; the diagram here is a different drawing.", "一页纸的流程图，展示七个流程及其活动，基于 AXELOS 的 PRINCE2 资料，由 pr2.dk 经授权复制。用作流程顺序的参考；本页的图是另行绘制的。"), "https://www.pr2.dk/uploads/2/1/1/8/21180120/pr2_prince2_procesdiagram_uk_august_2019_a3_l.pdf"],
    [ph("PRINCE2 processes (prince2.wiki)", "PRINCE2 流程（prince2.wiki）"), ph("A community reference with a page per process: purpose, objectives, activities, inputs and outputs, and roles. A secondary source that does not state its edition.", "社区参考站点，每个流程一页：目的、目标、活动、输入输出和角色。属于二手来源，未注明版本。"), "https://prince2.wiki/processes/"]]
};
function applyPrince2(T, lang) {
  const t = T.prince2; if (!t || t.sections.some(s => s.t === "prince2-lab") || t.sections.length < 7) return;
  const R = o => phPick(o, lang), S = t.sections;
  const [intro, principles, practices, , , , fits] = S;
  principles.i[2][1] = R(PP2.roles); principles.i[4][1] = R(PP2.exc); practices.i[1][1] = R(PP2.org);
  t.sections = [intro, { t: "prince2-lab", h: lang ? "PRINCE2 流程与角色" : "PRINCE2 processes and roles" }, principles, practices, fits,
    { t: "note", h: lang ? "来源质量" : "Source quality", x: R(PP2.note) }, { t: "links", h: lang ? "来源" : "Sources", i: PP2.sources.map(R) }];
}
applyPrince2(TOPICS, 0);
