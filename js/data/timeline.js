"use strict";
/* ---------- Origin years ----------
   When each concept was created or first published, for the origin line on a page and the Timeline view.
   y = year used for ordering, lab = label shown when it is not a single year, why = what the year marks (English, Chinese).
   A topic left out has no well-documented origin year; the Timeline lists those separately and says so. */
const ORIGIN = {
  waterfall: { y: 1970, c: ["(Royce, 1970)", "（Royce，1970）"], why: ["Winston Royce’s paper on managing large software systems (the sequential model it describes; the name “waterfall” came later)", "Winston Royce 关于大型软件系统管理的论文（其中描述了这种顺序模型；“瀑布”这一名称是后来才有的）"] },
  lean: { y: 1988, c: ["(Krafcik, 1988)", "（Krafcik，1988）"], why: ["John Krafcik first uses the term “lean” in print; the ideas come from Toyota’s production system after the Second World War", "John Krafcik 首次在出版物中使用“精益”一词；其思想源自第二次世界大战后丰田的生产方式"] },
  agile: { y: 2001, c: ["(Beck et al., 2001)", "（Beck 等，2001）"], why: ["The Manifesto for Agile Software Development is written", "《敏捷软件开发宣言》发表"] },
  "modern-agile": { y: 2016, c: ["(Kerievsky, 2016)", "（Kerievsky，2016）"], why: ["Joshua Kerievsky presents Modern Agile at the Agile 2016 conference (he dates its beginnings to about 2015)", "Joshua Kerievsky 在 Agile 2016 大会上介绍现代敏捷（他称其起源约在 2015 年）"] },
  kanban: { y: 1950, c: ["(Toyota, 1940s–50s)", "（丰田，20 世纪 40–50 年代）"], lab: ["1940s–50s", "20 世纪 40–50 年代"], why: ["Kanban cards are developed in Toyota’s production system (the Kanban Method for knowledge work came much later)", "看板卡片在丰田生产方式中发展出来（用于知识工作的看板方法则晚得多）"] },
  devops: { y: 2009, c: ["(Debois, 2009)", "（Debois，2009）"], why: ["Patrick Debois starts the first DevOpsDays conference in Ghent (sources agree on 2009 but do not document who coined the word)", "Patrick Debois 在根特发起首届 DevOpsDays 大会（来源一致认为是 2009 年，但没有记载是谁创造了这个词）"] },
  "stage-gate": { y: 1990, c: ["(Cooper, 1990)", "（Cooper，1990）"], why: ["Robert Cooper’s article “Stage-gate systems: a new tool for managing new products” (Cooper says the term first appeared in print in 1988; his book Winning at New Products dates from 1986)", "Robert Cooper 发表《Stage-gate systems: a new tool for managing new products》（Cooper 称该术语 1988 年首次见诸印刷品；其著作《Winning at New Products》出版于 1986 年）"] },
  "v-model": { y: 1991, c: ["(Forsberg & Mooz, 1991)", "（Forsberg 和 Mooz，1991）"], why: ["Forsberg and Mooz publish the “Vee” model of the system development cycle (earlier V-shaped diagrams exist)", "Forsberg 与 Mooz 发表系统开发周期的“V 形”模型（更早已有 V 形图）"] },
  scrum: { y: 1995, c: ["(Sutherland & Schwaber, 1995)", "（Sutherland 和 Schwaber，1995）"], why: ["Scrum is presented publicly, at the OOPSLA ’95 conference", "Scrum 在 OOPSLA ’95 大会上公开发表"] },
  pmbok: { y: 1996, c: ["(PMI, 1996)", "（PMI，1996）"], why: ["First edition of the PMBOK Guide (PMI’s earlier body-of-knowledge report dates from 1987)", "《PMBOK 指南》第一版（PMI 更早的知识体系报告发表于 1987 年）"] },
  prince2: { y: 1996, c: ["(CCTA, 1996)", "（CCTA，1996）"], why: ["PRINCE2 is published (its predecessor PRINCE dates from 1989)", "PRINCE2 发布（其前身 PRINCE 始于 1989 年）"] },
  safe: { y: 2011, c: ["(Leffingwell, 2011)", "（Leffingwell，2011）"], why: ["First release of the Scaled Agile Framework", "规模化敏捷框架首次发布"] },
  "power-interest": { y: 1981, c: ["(Mendelow, c. 1981)", "（Mendelow，约 1981）"], lab: ["c. 1981", "约 1981"], why: ["Mendelow’s stakeholder paper at the ICIS conference (some sources date the grid itself to 1991, so the year is approximate)", "Mendelow 在 ICIS 会议上的干系人论文（有资料把该网格的出处定为 1991 年，故年份仅为近似）"] },
  "stakeholder-salience": { y: 1997, c: ["(Mitchell, Agle & Wood, 1997)", "（Mitchell、Agle 和 Wood，1997）"], why: ["Mitchell, Agle and Wood publish the salience model in the Academy of Management Review", "Mitchell、Agle 和 Wood 在《Academy of Management Review》发表显著性模型"] },
  raci: { y: 1950, c: ["(unattributed, 1950s–70s)", "（无明确出处，20 世纪 50–70 年代）"], lab: ["1950s–70s", "20 世纪 50–70 年代"], why: ["No officially recognized inventor: it evolved gradually from management and project management practices (responsibility charts) during the 1950s–1970s", "没有公认的发明者：它在 20 世纪 50 至 70 年代由管理和项目管理实践（职责图表）逐步演变而来"] },
  "influence-impact": { y: 2008, c: ["(PMI, 2008)", "（PMI，2008）"], why: ["First found in PMI’s PMBOK Guide, Fourth Edition, which lists influence–impact grids among its stakeholder classification techniques", "最早见于 PMI《PMBOK 指南》第四版，该版把影响–影响度网格列为干系人分类技术之一"] },
  "raid-log": { y: 1990, c: ["(unattributed, 1990s–2000s)", "（无明确出处，20 世纪 90 年代至 21 世纪初）"], lab: ["1990s–2000s", "20 世纪 90 年代至 21 世纪初"], why: ["RAID logs reportedly became increasingly common in project and programme management", "据称 RAID 日志在项目和项目群管理中日益普遍"] },
  "stakeholder-register": { y: 2008, c: ["(PMI, 2008)", "（PMI，2008）"], why: ["PMI publishes the fourth edition of the PMBOK Guide, formally documenting the stakeholder register as an output of stakeholder identification", "PMI 发布《PMBOK 指南》第四版，正式把干系人登记册记录为识别干系人的输出"] },
  rapid: { y: 2006, c: ["(Rogers & Blenko, 2006)", "（Rogers 和 Blenko，2006）"], why: ["Published in Harvard Business Review (“Who has the D?”); Bain & Company developed the method earlier", "发表于《哈佛商业评论》（“Who has the D?”）；贝恩公司更早就已开发该方法"] }
};
const ORIGIN_NONE = {
  llmops: ["No agreed origin: the term is used mainly by vendors and practitioners since about 2023 and is also called GenAIOps, GenOps or FMOps; no source read gives who coined it", "没有公认的起源：该术语主要由厂商和从业者使用，约自 2023 年起流行，也被称为 GenAIOps、GenOps 或 FMOps；所读来源没有说明是谁创造了它"],
  "ai-native": ["No agreed origin: the term has no standard definition, and the sources read for this page (2024–2026) use it in different senses", "没有公认的起源：该术语没有统一定义，本页所读来源（2024–2026 年）对它的用法各不相同"]
};
const NO_DATE = ["(n.d.)", "（无年份）"];
const ORIGIN_GROUPS = ["philosophy", "frameworks", "tools"];
const originLabel = id => ORIGIN[id] ? (ORIGIN[id].lab ? ORIGIN[id].lab[LANG === "zh" ? 1 : 0] : String(ORIGIN[id].y)) : "";
const originWhy = id => ORIGIN[id] ? ORIGIN[id].why[LANG === "zh" ? 1 : 0] : (ORIGIN_NONE[id] ? ORIGIN_NONE[id][LANG === "zh" ? 1 : 0] : "");

/* Sources that support the origin years above, appended to each page's Sources list (English and Chinese). */
const ORIGIN_SOURCES = {
  "stakeholder-register": [["Stakeholder Management: Keeping Stakeholders Happy (PMI Learning Library)", "PMI paper; per search results it says the PMBOK Guide Fourth Edition defines stakeholders and covers stakeholder management under Project Communications Management. Not opened (not read in full); it supports the 2008 edition context, not the register wording.", "https://www.pmi.org/learning/library/stakeholder-management-keeping-stakeholders-happy-6697"]],
  raci: [["RACI Matrix: History of a Managerial Invention (Perfony)", "Consultancy article (secondary, opened). Says the matrix has no known inventor, is generally dated to around the 1950s and became known as the responsibility assignment matrix in the 1970s; it cites no primary document, so treat the decades as approximate.", "https://www.perfony.com/en/raci-matrix-history-of-a-managerial-invention/"]]
};
const ORIGIN_SOURCES_ZH = {
  "stakeholder-register": [["干系人管理：让干系人满意（PMI 学习资料库）", "PMI 论文；据搜索结果，它说明《PMBOK 指南》第四版界定了干系人，并把干系人管理放在项目沟通管理之下。未完整阅读；它只支持 2008 年版本的背景，不支持干系人登记册的具体表述。", "https://www.pmi.org/learning/library/stakeholder-management-keeping-stakeholders-happy-6697"]],
  raci: [["RACI 矩阵：一项管理发明的历史（Perfony）", "咨询公司文章（二手资料，已打开阅读）。称该矩阵没有已知的发明者，通常认为大约出现在 20 世纪 50 年代，70 年代起被称为职责分配矩阵；文章没有引用原始文献，因此年代仅供参考。", "https://www.perfony.com/en/raci-matrix-history-of-a-managerial-invention/"]]
};
function applyOriginSources(T, lang) {
  const src = lang ? ORIGIN_SOURCES_ZH : ORIGIN_SOURCES;
  Object.entries(src).forEach(([id, add]) => {
    const s = T[id] && T[id].sections.find(x => x.t === "links" && x.i.some(r => r[2]));
    if (s) s.i.push(...add);
  });
}
applyOriginSources(TOPICS, 0);

/* The origin as an academic-style citation, shown next to the page title: (Author, year). */
const originCite = id => ORIGIN[id] ? ORIGIN[id].c[LANG === "zh" ? 1 : 0] : NO_DATE[LANG === "zh" ? 1 : 0];
