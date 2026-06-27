const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export const navItems = [
  { label: 'IDENTITY', href: '#identity' },
  { label: 'MODULES', href: '#modules' },
  { label: 'MISSIONS', href: '#missions' },
  { label: 'PROTOCOL', href: '#protocol' },
  { label: 'LOG', href: '#log' },
  { label: 'SIGNAL', href: '#signal' },
];

export const site = {
  brand: 'YVONNE.ID',
};

export const profile = {
  name: '张雅雯',
  heroName: '张雅雯',
  displayName: 'Yvonne Zhang',
  pageTitle: 'Yvonne Zhang | AI Product & Data Portfolio',
  targetRole: 'AI Product Manager Intern / Data Product Explorer',
  heroRole: 'AI Product Manager Intern',
  heroSubtitle: 'Data Product Explorer',
  major: '中国地质大学（武汉） 信息管理与信息系统 / 2027 届本科',
  education: 'GPA 3.27/5.0 · CET-4 · 计算机二级',
  phone: '15831976368',
  email: '577231998@qq.com',
  github: 'https://github.com/your-github-name',
  resume: resumeUrl,
  tagline: 'Product Thinking × Data Logic × AI Acceleration',
  taglineZh: '产品思维 × 数据逻辑 × AI 加速',
  intro:
    '中国地质大学（武汉）信息管理与信息系统专业 2027 届本科，关注 AI 产品、数据产品与业务系统设计。具备用户调研、需求分析、PRD、原型设计、数据分析和后端接口协作经验，能够将业务问题拆解为产品方案，并结合 SQL、Python、Spring Boot、Coze、Codex 等工具完成验证与落地。',
  englishLine: 'Designing AI product systems with data logic, workflow thinking and measurable outcomes.',
};

export const hero = {
  eyebrow: 'SYSTEM ONLINE',
  profileId: 'PROFILE ID: ZYW-2027-AIPM',
  primaryAction: {
    label: 'ENTER ARCHIVE',
    href: '#missions',
  },
  secondaryAction: {
    label: 'EXPORT RESUME',
    href: resumeUrl,
    download: true,
  },
};

export const identityCard = [
  { label: 'ROLE', value: 'AI Product Manager Intern' },
  { label: 'FIELD', value: 'AI Product / Data Product / Business System' },
  { label: 'EDUCATION', value: 'CUG 信息管理与信息系统 · 2027' },
  { label: 'TOOLS', value: 'Coze / Codex / ChatGPT / Figma / Axure / SmartBI' },
  { label: 'DATA STACK', value: 'SQL / Python / Pandas / Matplotlib / MySQL' },
  { label: 'STATUS', value: 'Open to AI Product Internship' },
];

export const sections = {
  identity: {
    eyebrow: 'Identity',
    title: 'Digital Identity',
    description: '来自信息管理背景的 AI 产品与数据产品候选人档案。',
  },
  modules: {
    eyebrow: 'Core Modules',
    title: 'Capability Matrix',
    description: '能力结构覆盖产品分析、数据分析、AI 应用和系统理解，适合 AI 产品与数据产品实习岗位。',
  },
  missions: {
    eyebrow: 'Mission Archive',
    title: 'Project Records',
    description: '按任务档案方式展示产品设计、业务流程、数据模型、AI 能力验证和系统落地经验。',
  },
  protocol: {
    eyebrow: 'Build Protocol',
    title: 'Working System',
    description: 'RESEARCH → DEFINE → PROTOTYPE → VALIDATE → ITERATE',
  },
  log: {
    eyebrow: 'Trajectory Log',
    title: 'Growth Timeline',
    description: '记录实习、项目和 AI 产品实践的关键节点。',
  },
  signal: {
    eyebrow: 'Signal Station',
    title: 'Contact Channels',
    description: 'Let’s build something intelligent and useful.',
  },
};

export const identityProfile = {
  title: 'Profile Snapshot',
  paragraphs: [
    '我是一名中国地质大学（武汉）信息管理与信息系统专业 2027 届本科生，正在寻找 AI 产品经理、数据产品或业务系统方向的实习机会。',
    '我的项目经历集中在 AI 面试训练、岗位匹配与 Offer 决策、宠物医院运营数据系统、政策数据平台和 LLM 应用验证。相比单纯做页面或模型，我更关注用户场景、业务流程、数据结构和产品闭环如何共同支撑决策。',
    '我习惯从用户痛点和业务流程出发，完成用户调研、竞品拆解、需求分析、PRD、流程图、原型设计、数据指标定义和接口协作；同时能够使用 SQL、Python、Pandas、Matplotlib、MySQL、Spring Boot 基础能力与 AI 工具完成方案验证。',
  ],
  tagsTitle: 'Identity Tags',
  tags: [
    'AI Product',
    'Data Product',
    'User Research',
    'PRD',
    'Prototype',
    'SQL',
    'Python',
    'Spring Boot',
    'Coze',
    'Codex',
  ],
};

export const coreModules = [
  {
    title: 'PRODUCT MODULE',
    items: ['用户调研', '需求分析', '竞品拆解', 'PRD', '业务流程图', '交互原型', 'MVP 规划', '产品迭代'],
  },
  {
    title: 'DATA MODULE',
    items: ['SQL', 'Excel', 'Python', 'Pandas', 'Matplotlib', '指标体系', '数据清洗', '可视化分析'],
  },
  {
    title: 'AI MODULE',
    items: ['LLM', 'Prompt Engineering', 'RAG', 'AI Agent', 'Coze 智能体', 'Codex 辅助开发', '模型评估'],
  },
  {
    title: 'SYSTEM MODULE',
    items: ['MySQL', 'Spring Boot', '接口联调', '数据库设计', 'SmartBI', 'Hadoop 基础', 'Spark 基础'],
  },
];

export const missions = [
  {
    code: 'MISSION 01',
    title: 'MindPM AI Interview Platform',
    subtitle: 'AI 面试模拟与复盘平台',
    description:
      '0 到 1 设计 AI 面试训练产品，围绕产品经理求职者“不会准备、不会复盘、无法发现短板”的痛点，搭建模拟面试、智能评估、成长复盘闭环。',
    responsibilitiesTitle: '我的职责',
    responsibilities: [
      '完成用户调研与竞品拆解，提炼“题目不贴合简历、追问不连续、复盘不具体”等核心痛点。',
      '设计 AI 面试官、简历解析、动态追问、能力评估、复盘报告等核心功能。',
      '输出 PRD、业务流程图、交互原型与 MVP 规划，明确简历上传、题目生成、面试对话、能力评分和改进建议路径。',
      '设计 Prompt 规则与评分维度，将岗位 JD、简历内容、回答质量转化为可评估输入。',
      '沉淀 AI 产品从痛点识别、场景拆解、模型能力边界判断到方案落地的完整实践。',
    ],
    stackTitle: '技术栈',
    stack: ['AI Product', 'Prompt Design', 'PRD', 'Prototype', 'MVP'],
    keywordsTitle: '关键词',
    keywords: ['AI Interview', 'User Pain Point', 'Evaluation', 'Product Loop'],
  },
  {
    code: 'MISSION 02',
    title: 'Job Match & Offer Decision System',
    subtitle: '求职岗位匹配与 Offer 智能决策系统',
    description:
      '面向大学生求职决策场景，拆解岗位匹配和 Offer 比较流程，设计从偏好配置到推荐评分输出的完整路径，形成岗位推荐、Offer 排名和结果解释的决策闭环。',
    responsibilitiesTitle: '我的职责',
    responsibilities: [
      '构建岗位匹配模型与 AHP 决策模型，将薪资、成长性、稳定性、兴趣匹配度、通勤等因素转化为综合评分。',
      '设计用户、岗位、权重、推荐结果等核心数据表。',
      '规划 /api/jobs、/api/offers、/api/users/{id}、/api/weights/{id} 等接口。',
      '使用 Codex 辅助完成后端代码生成、接口调试与问题定位。',
      '将岗位推荐、Offer 排名和结果解释串联为可理解的决策支持流程。',
    ],
    stackTitle: '技术栈',
    stack: ['AHP', 'Spring Boot', 'MySQL', 'React', 'Codex'],
    keywordsTitle: '关键词',
    keywords: ['Decision Support', 'Job Matching', 'Data Model', 'Scoring'],
  },
  {
    code: 'MISSION 03',
    title: 'Pet Hospital Operation System',
    subtitle: '宠物医院运营数据系统',
    description:
      '0 到 1 设计宠物医院数据管理系统，通过流程自动化与数据可视化提升运营效率，覆盖预约、接诊、库存、医生排班和经营监控等流程。',
    responsibilitiesTitle: '我的职责',
    responsibilities: [
      '调研预约、接诊、库存等业务流程，梳理运营痛点并完成需求分析。',
      '搭建业务数据模型及自动化流程，实现预约提醒、库存预警等业务自动化。',
      '定义接诊量、收入、库存周转率等核心指标，设计 BI 驾驶舱。',
      '基于运营数据输出排班优化与库存管理方案。',
      '通过流程自动化减少约 30% 人工处理工作量，并推动客户等待时间缩短约 15%。',
    ],
    stackTitle: '技术栈',
    stack: ['Business Process', 'SmartBI', 'Workflow', 'Dashboard'],
    keywordsTitle: '关键词',
    keywords: ['Operation', 'BI', 'Automation', 'Process'],
  },
  {
    code: 'MISSION 04',
    title: 'Policy Data Platform',
    subtitle: '政策数据平台后端开发实习',
    description:
      '在河北云晟开创科技有限公司参与政策数据平台开发，基于 Spring Boot 与 MySQL 支撑政策数据接口、业务分析和数据可视化。',
    responsibilitiesTitle: '我的职责',
    responsibilities: [
      '负责政策数据接口开发及 SQL 脚本编写，完成结构化清洗与数据质量优化。',
      '提升政策数据可用性约 30%。',
      '建立政策分析指标体系，统计区域政策分布、补贴方向等核心指标。',
      '输出可视化报表辅助业务决策。',
      '配合业务部门完成数据需求分析及接口联调，提高政策数据查询效率。',
    ],
    stackTitle: '技术栈',
    stack: ['Spring Boot', 'MySQL', 'SQL', 'Data Cleaning', 'Dashboard'],
    keywordsTitle: '关键词',
    keywords: ['Backend', 'Policy Data', 'BI', 'API'],
  },
  {
    code: 'MISSION 05',
    title: 'LLM Application Practice',
    subtitle: 'LLM 应用与 AI 能力多场景实践',
    description:
      '探索 LLM 在文本理解、内容生成和智能分类场景中的产品化应用，设计数据处理、模型评估和 Prompt 优化方案。',
    responsibilitiesTitle: '我的职责',
    responsibilities: [
      '设计数据处理与模型评估方案，对比 BERT 微调、零样本和少样本学习策略。',
      '建立模型效果评估流程，验证不同策略在具体任务中的表现。',
      '基于大模型完成文本主题分类、内容生成和分析报告输出。',
      '探索 Prompt 优化与模型能力验证。',
      '参与校内 Kaggle 竞赛，通过特征工程与模型调优提升预测准确率 8%，最终进入前 15%。',
    ],
    stackTitle: '技术栈',
    stack: ['LLM', 'BERT', 'Prompt', 'Model Evaluation', 'Kaggle'],
    keywordsTitle: '关键词',
    keywords: ['Classification', 'Generation', 'Evaluation', 'Optimization'],
  },
];

export const buildProtocol = [
  {
    title: 'RESEARCH',
    description: '通过用户调研、竞品拆解和业务访谈识别真实痛点。',
  },
  {
    title: 'DEFINE',
    description: '沉淀核心场景、用户路径、指标体系和产品边界。',
  },
  {
    title: 'PROTOTYPE',
    description: '输出 PRD、流程图、交互原型和 MVP 版本规划。',
  },
  {
    title: 'VALIDATE',
    description: '结合 SQL、Python、BI、Prompt 和接口联调验证方案。',
  },
  {
    title: 'ITERATE',
    description: '根据数据反馈和用户反馈持续优化功能闭环。',
  },
];

export const trajectoryLog = [
  {
    period: '2025.06 - 2025.09',
    title: 'Backend Development Internship',
    subtitle: '河北云晟开创科技有限公司 · 后端开发实习生',
    description: '参与政策数据平台开发，负责接口开发、SQL 脚本、数据清洗、指标体系和可视化报表输出。',
  },
  {
    period: '2026.01 - 2026.03',
    title: 'MindPM initialized',
    subtitle: 'AI 面试模拟与复盘平台 · 负责人',
    description: '完成从用户痛点识别、AI 面试流程设计、Prompt 规则到 PRD、原型和 MVP 规划的完整产品实践。',
  },
  {
    period: '2026.03 - 2026.05',
    title: 'Offer Decision System built',
    subtitle: '求职岗位匹配与 Offer 智能决策系统 · 负责人',
    description: '设计岗位匹配模型、AHP 决策模型、核心数据表和接口路径，形成推荐评分与结果解释闭环。',
  },
  {
    period: '2025.09 - 2025.11',
    title: 'Operation Data System deployed',
    subtitle: '宠物医院运营数据系统 · 负责人',
    description: '围绕预约、接诊、库存和排班流程设计业务数据模型、自动化流程和 BI 驾驶舱。',
  },
  {
    period: '2025.05 - 2025.07',
    title: 'LLM capability validated',
    subtitle: 'LLM 应用与 AI 能力多场景实践 · 负责人',
    description: '完成文本分类、内容生成、模型评估和 Prompt 优化实践，并在校内 Kaggle 竞赛进入前 15%。',
  },
];

export const signalStation = {
  status: 'SIGNAL READY',
  headline: 'Let’s build AI products with clear logic.',
  description: '如果你正在寻找 AI 产品、数据产品或业务系统方向的实习生，欢迎联系我。',
  actions: [
    { label: 'EMAIL ME', href: 'mailto:577231998@qq.com' },
    { label: 'GITHUB', href: 'https://github.com/your-github-name', external: true },
    { label: 'EXPORT RESUME', href: resumeUrl, download: true },
  ],
};

export const footer = {
  copyright: '© 2026 Yvonne Zhang. Built with Product Thinking, Data Logic and AI Acceleration.',
  status: 'SYSTEM STATUS: ONLINE',
};
