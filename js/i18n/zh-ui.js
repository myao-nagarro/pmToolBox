"use strict";
/* Simplified Chinese interface text. Keys are the English strings used with tr(). */
const ZH_TOPICS = {}, ZH_GL = {};
const ZH_GROUPS = {frameworks:"项目管理框架", people:"人员与角色", tools:"项目管理工具", concepts:"相关概念", bestpractices:"最佳实践"};
Object.assign(ZH_UI, {
  /* header and page chrome */
  "PM Toolbox":"PM 工具箱", "Menu":"菜单", "PM Toolbox home":"PM 工具箱首页",
  "Search all topics":"搜索全部主题", "Search topics (press / to focus)":"搜索主题（按 / 键聚焦）",
  "Main":"主导航", "Topics":"主题", "Library":"资料库", "Mind map":"思维导图", "Best practices":"最佳实践", "Compare":"对比", "Glossary":"术语表",
  "Collapse or expand the topic list":"展开或收起主题列表", "Toggle topic list":"切换主题列表", "Toggle theme":"切换主题", "Toggle dark theme":"切换深色主题",
  "Switch to light theme":"切换为浅色主题", "Switch to dark theme":"切换为深色主题",
  "PM Toolbox needs JavaScript to show its content.":"PM 工具箱需要启用 JavaScript 才能显示内容。",
  "Language":"语言", "Salience: {l}":"显著性：{l}", "none":"无", "low":"低", "moderate":"中", "high":"高", "Attributes":"属性", "Stakeholder salience diagram":"干系人显著性图示", "What it means":"含义", "Typical response":"典型应对",
  "Hover over or select a region of the diagram, a circle or a class to see its definition.":"把鼠标移到图中的区域、圆圈或类型上，或选择它，即可查看其定义。", "Contact":"联系方式", "Email":"电子邮件",
  /* audit improvements */
  "Skip to content":"跳到正文", "Learn":"学习", "Learning paths":"学习路径", "About":"关于", "Where to start for your role":"按你的角色选择起点", "Method, sources and limits":"方法、来源与局限",
  "Back to top":"回到顶部", "Page":"页面", "Overview":"总览",
  "A research-backed reference to project management frameworks, tools and practice.":"有研究依据的项目管理框架、工具和实践参考。", "How it is built":"内容如何形成", "Start here":"从这里开始", "Start here by role":"按角色开始",
  "{n} min read":"阅读约 {n} 分钟", "Updated {d}":"更新于 {d}", "{n} sources":"{n} 个来源", "{n} scholarly":"其中 {n} 个学术来源", "Key takeaways":"要点", "Copy link":"复制链接", "Cite this page":"引用本页", "Link copied":"链接已复制", "Citation copied":"引用已复制", "Copy this text":"请复制此文本",
  "Where to start for your role: a short, ordered route through the topics that matter most.":"按角色选择起点：沿着最重要的主题，按顺序走一条简短的路线。",
  "Report an issue":"报告问题", "Source on GitHub":"GitHub 源码", "(opens in a new tab)":"（在新标签页打开）", "Label":"标签", "Typically":"通常包括", "About and method":"关于与方法", "Site information":"网站信息",
  "Summaries are paraphrased and are not endorsed by the organizations or standards bodies mentioned. PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners.":"摘要为意译，并未获得文中提及的组织或标准机构的认可。PMBOK、PRINCE2、SAFe、ITIL 和 TOGAF 均为其各自所有者的商标。",
  "Source type: {t}":"来源类型：{t}", "Research":"研究", "Government":"政府", "Company source":"企业来源", "Standard or professional body":"标准或专业机构", "Press, blog or wiki":"媒体、博客或维基", "Web":"网页",
  "Peer-reviewed papers, journals, case studies and academic repositories":"同行评议论文、期刊、案例研究和学术资料库", "Government and public-body guidance and audits":"政府和公共机构的指南与审计", "Standards, professional bodies and framework owners":"标准、专业机构和框架所有者", "The organization’s own pages, documentation and engineering blogs":"组织自己的网页、文档和工程博客", "News, blogs, community posts and wikis (secondary)":"新闻、博客、社区帖子和维基（二手资料）", "Anything else":"其他",
  "No matching topic or term. Press Enter to search all text.":"没有匹配的主题或术语。按 Enter 键搜索全部文本。", "Search all text for “{q}”":"在全部文本中搜索“{q}”",
 "Updated {d}":"更新于 {d}", "Last updated":"最近更新", "Switch to Chinese":"切换为中文", "Switch to English":"切换为英文",
  /* sidebar */
  "Compare frameworks":"框架对比", "Side by side":"并排比较", "Best practices overview":"最佳实践总览", "How leading organizations run projects":"领先组织如何管理项目",
  "Navigate every concept and its links":"浏览每个概念及其关联", "Key terms per framework, with sources":"各框架关键术语及出处",
  /* home */
  "Principles, roles and artefacts":"原则、角色与工件", "Who does what and who decides":"谁做什么、谁来决定",
  "Logs, registers and matrices for running a project":"用于管理项目的日志、登记册和矩阵", "Logs, registers and matrices that help run a project.":"帮助管理项目的日志、登记册和矩阵。", "Strategy, value and architecture":"战略、价值与架构", "How leading organizations work":"领先组织的做法",
  "PMBOK, PRINCE2, SAFe, ITIL and TOGAF are trademarks of their respective owners. Summaries are paraphrased; check the official publications for full detail.":"PMBOK、PRINCE2、SAFe、ITIL 和 TOGAF 均为其各自所有者的商标。内容为意译摘要，完整细节请查阅官方出版物。",
  /* compare */
  "Frameworks side by side":"框架并排对比", "A quick way to choose, or to combine them in a hybrid approach.":"帮助你快速选择，或在混合式方法中组合使用。",
  "Framework":"框架", "Best for":"最适合", "Planning style":"计划方式", "Key roles":"关键角色", "Change handled through":"变更处理方式",
  /* topic pages */
  "Show in mind map":"在思维导图中查看", "All best practices":"全部最佳实践", "On this page":"本页内容", "Related topics":"相关主题",
  "More in {g}":"{g}中的更多内容", "Previous":"上一篇", "Next":"下一篇", "Expand all":"全部展开", "Collapse all":"全部收起",
  "Do":"应该做", "Don’t":"不应该做", "Do: ":"应做：", "Don’t: ":"不应做：",
  "Lessons drawn from the practices above; they are our reading of public material, not official guidance.":"以上经验教训是我们对公开资料的解读，并非官方指引。",
  "The grid":"矩阵", "Sources":"来源", "Frameworks to show":"要显示的框架", "Select frameworks to show or hide them.":"选择框架以显示或隐藏。",
  "partial match":"部分对应", "no direct equivalent":"无直接对应", "Partial match":"部分对应", "Role archetype":"角色类型",
  "Key terms with their source. Definitions are paraphrased; follow the source for the official wording.":"关键术语及其出处。定义为意译；如需官方原文，请查阅出处。",
  /* power-interest grid */
  "Keep satisfied":"令其满意", "Manage closely":"重点管理", "Monitor":"监控", "Keep informed":"保持知情",
  "High power, low interest. Consult on key decisions; don’t overload with detail.":"高权力、低关注。在关键决策上征求意见，不要用过多细节打扰他们。",
  "High power, high interest. Engage fully and often; involve in decisions.":"高权力、高关注。充分且频繁地沟通，让其参与决策。",
  "Low power, low interest. Minimal effort; watch for changes.":"低权力、低关注。投入最少精力，留意变化。",
  "Low power, high interest. Regular updates; useful allies and early warnings.":"低权力、高关注。定期通报；他们是有用的盟友，也是早期预警。",
  "Power–interest matrix":"权力—关注度矩阵", "Power: low to high":"权力：由低到高", "Interest: low to high":"关注度：由低到高", "None yet":"暂无",
  /* glossary */
  "Reference":"参考", "Key terms of each framework, with the publication that defines them.":"各框架的关键术语及其出处刊物。",
  "About these definitions":"关于这些定义", "Filter terms":"筛选术语", "Filter terms, e.g. backlog, tolerance":"筛选术语，例如：待办列表、容差",
  "All":"全部", "Term":"术语", "Definition (paraphrased)":"定义（意译）", "Source":"来源", "Definition":"定义", "Example:":"示例：",
  "{n} term":"{n} 条术语", "{n} terms":"{n} 条术语",
  "No term matches “{q}”. Try a shorter word or choose All.":"没有匹配“{q}”的术语。请尝试更短的词，或选择“全部”。",
  "Definitions are short paraphrases written for this toolbox, not the official wording. PMI, PeopleCert (PRINCE2, ITIL), Scaled Agile and The Open Group publish their glossaries under copyright, so follow the source links for the exact text; books are cited without links. The Scrum Guide and the Kanban Guide are free to read in full under a Creative Commons licence. Examples use fictional organizations such as Fjordbank, a regional bank.":"这里的定义是为本工具箱撰写的简短意译，并非官方原文。PMI、PeopleCert（PRINCE2、ITIL）、Scaled Agile 和 The Open Group 的术语表受版权保护，请通过来源链接查阅准确原文；书籍仅列出出处，不提供链接。《Scrum 指南》和《看板指南》以知识共享许可免费公开全文。示例使用虚构的组织，例如区域性银行 Fjordbank。",
  /* best practices */
  "Best Practices":"最佳实践", "How leading organizations manage projects":"领先组织如何管理项目",
  "Which project management frameworks well-known organizations adopt, how they use them, and what you can copy. Every page lists its sources and says where evidence is thin.":"知名组织采用哪些项目管理框架、如何使用，以及你可以借鉴什么。每个页面都列出来源，并说明哪些证据较为薄弱。",
  "Framework adoption at a glance":"框架采用情况一览", "Based on public material only. Select a framework below to filter the organizations.":"仅基于公开资料。选择下方的框架以筛选组织。",
  "Organization":"组织", "Filter by framework":"按框架筛选", "All organizations ({n})":"全部组织（{n}）", "Source needed":"需要来源",
  "Showing {n} using “{f}”":"显示采用“{f}”的 {n} 个组织", "{t} logo":"{t}标志",
  "Documented as used":"有文献表明已采用", "Supported, optional or partly documented":"支持、可选或仅部分有文献", "Supported or partly documented":"支持或部分有文献", "No public evidence":"无公开证据",
  "documented as used":"有文献表明已采用", "supported, optional, tailored or partly documented":"支持、可选、经裁剪或仅部分有文献", "no public evidence found":"未找到公开证据",
  "Waterfall":"瀑布式", "Scrum / Agile":"Scrum / 敏捷", "SAFe / scaling":"SAFe / 规模化", "Kanban / flow":"看板 / 流动", "Stage-gate / predictive":"阶段关口 / 预测型", "Hybrid":"混合式", "OKRs":"OKR", "DevOps / SRE":"DevOps / SRE",
  "Summaries paraphrase public material and are not endorsed by the organizations. Figures that organizations report about themselves are self-reported. Always check the linked sources. Logos belong to their owners and are shown only to identify each organization (wordmarks and emblems marked public domain on Wikimedia Commons).":"摘要为对公开资料的意译，并未获得相关组织的认可。组织自行报告的数据均为自述。请务必核对所附来源。标志归其所有者所有，仅用于标识各组织（标志取自维基共享资源中标注为公有领域的文字标志和徽标）。",
  /* search */
  "Results for “{q}”":"“{q}”的搜索结果", "{n} topic found.":"找到 {n} 个主题。", "{n} topics found.":"找到 {n} 个主题。",
  "No topic mentions “{q}”. Try a shorter word, such as “risk”, “sprint” or “board”.":"没有主题提到“{q}”。请尝试更短的词，例如“风险”“冲刺”或“看板”。",
  /* mind map */
  "Project management toolbox":"项目管理工具箱",
  "Every framework and concept in this toolbox. Select a branch to open it; the dashed nodes lead to related ideas in other frameworks.":"本工具箱中的所有框架和概念。选择一个分支即可展开；虚线节点指向其他框架中的相关概念。",
  "End-to-end ways of running projects, programmes and services.":"管理项目、项目集和服务的端到端方法。",
  "Who does what, who decides, and who needs to be engaged.":"谁做什么、谁来决定、哪些人需要参与。",
  "Ideas that connect projects to strategy, value and architecture.":"把项目与战略、价值和架构联系起来的理念。",
  "How leading companies and organizations run projects, with sources.":"领先企业和组织如何管理项目，并附来源。",
  "Example":"示例", "Mind map path":"思维导图路径",
  "Mind map. Hover over a node to expand it; select it for details.":"思维导图。把鼠标移到节点上即可展开；选择节点可查看详情。",
  "Hover over a node to expand its branch; moving to another node collapses the first.":"把鼠标移到节点上即可展开其分支；移到另一个节点时，前一个分支会收起。",
  "Click or press Enter for details. Drag to pan, scroll or use the buttons to zoom. Keys: Esc goes up a level, Home collapses everything, + and − zoom, 0 fits.":"点击或按 Enter 键查看详情。拖动可平移，滚动或使用按钮可缩放。快捷键：Esc 返回上一级，Home 全部收起，+ 和 − 缩放，0 适应窗口。", "Mind map. Select a node to open it.":"思维导图。选择节点即可打开。",
  "Zoom in":"放大", "Zoom out":"缩小", "Fit":"适应窗口",
  "Solid lines lead deeper into a topic.":"实线通向主题的更深层内容。",
  "Dashed nodes link to terms that share a name, refer to each other, or relate to other topics.":"虚线节点指向同名术语、相互引用的术语，或与其他主题相关的内容。",
  "Drag to pan, scroll or use the buttons to zoom. Keys: Esc goes up a level, Home returns to the overview, + and − zoom, 0 fits.":"拖动可平移，滚动或使用按钮可缩放。快捷键：Esc 返回上一级，Home 回到总览，+ 和 − 缩放，0 适应窗口。",
  "Back to":"返回至", "Current: ":"当前：", "Related: ":"相关：", "Back to: ":"返回至：", ", {n} branches":"，{n} 个分支",
  "Overview":"总览", "Group":"分组", "Topic":"主题", "Section":"章节", "Glossary term":"术语", "Concept":"概念",
  " in {g}":"，所属：{g}", "Open {t} page":"打开“{t}”页面", "Up one level":"返回上一级", "Branches":"分支", "Source:":"来源：",
  "Same term in other glossaries":"其他术语表中的同名术语", "Refers to":"引用了", "Referred to by":"被引用于", "Related elsewhere":"其他相关内容", "in {t}":"（{t}）"
});
