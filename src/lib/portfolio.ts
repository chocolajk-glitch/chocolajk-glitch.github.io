export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const site = {
  name: "杜逸剑",
  blogName: "JKkkkkk Blog",
  role: "AI 应用开发",
  email: "chocolajk@gmail.com",
  github: "https://github.com/chocolajk-glitch",
  resume: "/resume.pdf",
  url: "https://chocolajk-glitch.github.io",
  title: "首页 · JKkkkkk Blog",
  description:
    "JKkkkkk Blog 是杜逸剑的个人主页与学习笔记，记录 AI 应用开发的项目、实践与思考。软件工程本科，预计 2027 年 6 月毕业。",
} as const;

export const intro = {
  location: "中国 · 软件工程本科 · 2027 年 6 月毕业",
  heading: "你好，我是杜逸剑。",
  lead: "一个喜欢研究技术，也喜欢把想法做出来的人。",
  body: "目前专注于 AI 应用开发，正在探索 Agent、上下文工程和后端技术。",
  availability:
    "求职方向：AI 应用开发、Agent 开发与后端开发 · 2027 届毕业生。",
};

export const focusAreas = ["Agent & LLM", "RAG 与检索评测", "后端工程"];

export const now = {
  label: "Now",
  text: "正在整理项目笔记，继续探索 Agent 记忆、上下文工程与 RAG 检索评测。",
};

export const noteCategories = [
  "Agent & LLM",
  "Backend",
  "Engineering Practice",
  "Reading & Thoughts",
] as const;

export type NoteCategory = (typeof noteCategories)[number];

export type NoteEntry = {
  id: string;
  date: string;
  dateTime: string;
  title: string;
  summary: string;
  categories: NoteCategory[];
  href: string;
};

export const notes: NoteEntry[] = [
  {
    id: "yanjia-research-agent",
    date: "2026.12",
    dateTime: "2026-12",
    title: "颜佳ai科研版：把数据核查、统计分析与论文写作串起来",
    summary:
      "从皮肤面谱数据与多源科研资料出发，记录科研 Agent 的运行时、授权、工具与可回查的证据链。",
    categories: ["Agent & LLM"],
    href: "/projects/deerflow-agent/",
  },
  {
    id: "memory-plugin",
    date: "2026.12",
    dateTime: "2026-12",
    title: "可插拔通用记忆插件：让 Agent 接上此前的处理依据",
    summary:
      "跨会话记忆的写入与召回：历史事实、时间衰减、冲突检测，以及低价值记忆归档。",
    categories: ["Agent & LLM", "Backend"],
    href: "/projects/memory-plugin/",
  },
  {
    id: "forestry-rag",
    date: "2026.12",
    dateTime: "2026-12",
    title: "林业智能体 RAG 与运维助手：让检索结果可度量",
    summary:
      "BM25、Chroma 向量与 RRF 的混合检索链路，配上分层评测、Rerank 优化与运维场景落地。",
    categories: ["Agent & LLM", "Engineering Practice"],
    href: "/projects/forestry-rag/",
  },
];

export type HomeProject = {
  number: string;
  slug: string;
  title: string;
  tools: string;
  summary: string;
  contribution: string;
  status: string;
  sideTitle: string;
  sideText: string;
};

export const homeProjects: HomeProject[] = [
  {
    number: "01",
    slug: "deerflow-agent",
    title: "颜佳ai科研版",
    tools: "Python / DeerFlow / LangGraph / FastAPI / MCP",
    summary:
      "整合颜佳ai皮肤检测仪的皮肤面谱数据与多源科研资料，通过科研智能体帮助科研人员完成数据核查、统计分析和论文撰写，并保留可回查的证据链，提高科研数据整理与论文产出效率。",
    contribution:
      "Agent 运行时与中间件、多租户授权、上下文工程、MCP 工具沙箱、长任务恢复与数字溯源评测。",
    status: "项目经历 · Agent 后端开发",
    sideTitle: "评测结果",
    sideText:
      "60 条端到端用例通过 56 条；120 个抽检关键数字均可回查；24 个故障注入用例中 23 个通过恢复验证。",
  },
  {
    number: "02",
    slug: "memory-plugin",
    title: "可插拔通用记忆插件",
    tools: "Python / Agent 记忆 / 持久化 / 时间衰减",
    summary:
      "面向跨会话延续设备排障与业务咨询的通用记忆插件，独立设计记忆写入与召回模块，让 Agent 在会话切换后仍能接上此前的处理依据。",
    contribution:
      "独立设计记忆写入与召回模块；实现历史事实持久化、时间衰减、冲突检测与低价值记忆归档。",
    status: "实习项目 · 重庆富沛和科技",
    sideTitle: "实测结果",
    sideText: "在 26 组跨会话任务中，Recall@5 达到 88.4%。",
  },
  {
    number: "03",
    slug: "forestry-rag",
    title: "林业智能体 RAG 与运维助手",
    tools: "Python / BM25 / Chroma / RRF / Rerank / FunASR",
    summary:
      "为林业防火共治平台构建多租户混合检索与运维助手，支持向量库与业务库双查、来源追溯与分层评测，并通过 176 道评测题验证运维场景下的表现。",
    contribution:
      "主导构建向量库与业务库及混合检索链路；构建分层评测；参与运维 Agent、语音配置交互与巡航规划。",
    status: "实习项目 · 重庆富沛和科技",
    sideTitle: "关键指标",
    sideText:
      "SciFact 300 条查询 Recall@5 83.24%；业务集 143 条查询 Document Hit@5 93.71%；检索链路 P95 720ms。",
  },
];

export const aboutParagraphs = [
  "我是杜逸剑，一名软件工程专业的学生。我的起点是 Python 后端开发，后来慢慢接触到 LLM、Agent 和上下文工程。",
  "2026 年，我在重庆富沛和科技与杭州小肤科技做过 AI 全栈开发实习：在林业防火共治平台参与记忆插件、RAG 检索与运维 Agent 的开发，也参与公司内部人员 AI 提效工具；在颜佳ai生美/科研版和特惠耗材商城参与后端开发，以及多模态推理网关和日志排查自动化。",
  "我习惯把问题拆成可以验证的小步骤：先理解真实场景，再动手实现，最后用评测或状态回查确认结果。这个站点会慢慢记下我的项目、学习笔记，还有一些还没有想清楚的问题。",
  "目前关注的方向是 Agent 架构、上下文工程、RAG 检索与评测，以及后端工程实践。",
];

export type TimelineItem = {
  period: string;
  label: string;
  title: string;
  detail: string;
  current?: boolean;
};

export const timeline: TimelineItem[] = [
  {
    period: "2023.09 — 2027.06",
    label: "教育",
    title: "软件工程 · 本科",
    detail: "本科在读，预计 2027 年 6 月毕业；英语 CET-6。",
  },
  {
    period: "2026.04 — 2026.09",
    label: "实习",
    title: "重庆富沛和科技 · AI 全栈开发实习生",
    detail:
      "负责林业防火共治平台的功能模块与公司内部人员 AI 提效工具的开发与迭代，工作覆盖记忆插件、RAG 检索、运维 Agent、语音配置交互与摄像头巡航规划。",
  },
  {
    period: "2026.09 — 2026.12",
    label: "实习",
    title: "杭州小肤科技 · AI 全栈开发实习生",
    detail:
      "参与颜佳ai生美/科研版、特惠耗材商城买家端和运营后台的后端开发，承担业务需求迭代与线上问题排查；也参与多模态推理网关、日志排查自动化与第三方 IP 归属地接口治理。",
  },
  {
    period: "至今",
    label: "现在",
    title: "继续探索 AI 应用开发",
    detail:
      "从 Python 后端出发，继续接触 LLM、Agent 与上下文工程，也把学习过程中的问题和思考记下来。",
    current: true,
  },
];

export const aboutNote =
  "经历与数据来自我的简历；项目笔记里保留了问题背景、实现方式与评测结果。实习项目的代码未公开，可在面谈中进一步交流。";

export type CaseFact = {
  label: string;
  value: string;
};

export type FlowStep = {
  title: string;
  detail: string;
};

export type ApproachItem = {
  title: string;
  body: string;
};

export type ContributionItem = {
  title: string;
  detail: string;
};

export type CaseOutcome = {
  intro: string;
  bullets: string[];
  closing: string;
};

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  lede: string;
  metaDescription: string;
  facts: CaseFact[];
  figureCaption: string;
  flow: FlowStep[];
  figureNote: string;
  problem: string;
  approachIntro: string;
  contributions: ContributionItem[];
  approach: ApproachItem[];
  outcomeTitle: string;
  outcome: CaseOutcome;
  tags: string[];
  asideNote: string;
  links: SiteLink[];
  nextSlug: string;
  explorer?: "retrieval";
};

const sharedLinks: SiteLink[] = [
  { label: "GitHub 主页 ↗", href: site.github, external: true },
  { label: "简历 PDF ↗", href: site.resume, external: true },
];

export const caseStudies: Record<string, CaseStudy> = {
  "deerflow-agent": {
    slug: "deerflow-agent",
    eyebrow: "Python / Agent 后端 / 科研场景",
    title: "颜佳ai科研版",
    lede: "整合颜佳ai皮肤检测仪的皮肤面谱数据与多源科研资料，通过科研智能体帮助科研人员完成数据核查、统计分析和论文撰写，并保留可回查的证据链，提高科研数据整理与论文产出效率。",
    metaDescription:
      "基于 DeerFlow 二次开发的颜佳ai科研版 Agent 后端，整合皮肤面谱数据与多源科研资料，覆盖数据核查、统计分析、论文撰写、可回查证据链与长任务恢复。",
    facts: [
      { label: "项目", value: "颜佳ai科研版" },
      {
        label: "技术栈",
        value:
          "Python · DeerFlow · LangGraph · FastAPI · MCP · MySQL · Chroma · Docker · OpenTelemetry · Langfuse",
      },
      { label: "当前状态", value: "科研场景 · Agent 后端开发" },
    ],
    figureCaption: "科研工作流",
    flow: [
      { title: "数据核查", detail: "皮肤面谱数据 · 多源科研资料" },
      { title: "统计与分析", detail: "结构化 MCP 工具 · 沙箱分析" },
      { title: "论文撰写", detail: "数字溯源 · 引用校验 · 人工确认" },
    ],
    figureNote:
      "按任务阶段装配工具与 Skill；长任务通过 LangGraph 检查点恢复，关键数字可回查。",
    problem:
      "颜佳ai皮肤检测仪的皮肤面谱数据与多源科研资料，需要被用于数据核查、统计分析和论文撰写。科研人员还要保留一条可回查的证据链，确保论文里的数字和引用能追溯回来源。",
    approachIntro:
      "项目基于 DeerFlow 的 Lead Agent 与 ThreadState 二次开发，围绕运行时、授权、工具执行与证据链展开。",
    contributions: [
      {
        title: "Agent 运行时",
        detail:
          "基于 DeerFlow 二次开发单 Agent 运行时，按任务阶段装配工具，并通过 Langfuse 记录运行轨迹。",
      },
      {
        title: "多租户与授权",
        detail:
          "把服务端核验的授权范围贯穿 MCP 取数、私有知识检索、任务恢复和成果回查。",
      },
      {
        title: "上下文与工具沙箱",
        detail:
          "用渐进式 Skill 组织任务上下文，把分析执行放进隔离的 Docker 沙箱。",
      },
      {
        title: "长任务与数字溯源",
        detail:
          "用 LangGraph 检查点支持人工确认、失败重试与成果复用，建立论文数字到数据版本的引用链。",
      },
    ],
    approach: [
      {
        title: "Agent Harness 与中间件",
        body: "基于 DeerFlow Lead Agent 和 ThreadState 搭建单 Agent 运行时，扩展模型调用前、工具执行时和运行结束后的中间件；按任务阶段装配可用工具，统一处理参数校验、调用预算、超时与错误，并通过 OpenTelemetry 采集运行轨迹、接入 Langfuse。",
      },
      {
        title: "多租户隔离与项目授权",
        body: "以机构为租户、科研项目为授权单位，结合机构角色与项目成员权限，将服务端核验的授权范围贯穿 MCP 取数、私有知识检索、任务恢复和成果回查；通过双租户测试覆盖跨机构访问与成员撤权后恢复旧任务的场景。",
      },
      {
        title: "渐进式 Skill 与上下文工程",
        body: "按需加载数据核查、统计、绘图和写作 Skill，结合 Chroma 混合检索与重排获取指标及检测区域定义；按 Token 预算装配近期对话、历史摘要和工具结果，以数据集引用回查完整证据，并将研究条件与用户展示偏好分别存入项目状态和长期记忆。",
      },
      {
        title: "MCP 工具与沙箱执行",
        body: "将设备只读取数、确定性统计、制表和报告导出封装为结构化 MCP 工具，按会话隔离上传文件、工作目录和成果；自定义 Python 分析在 Docker 沙箱内执行，仅挂载获准的数据副本，并限制 CPU、内存和运行时长。",
      },
      {
        title: "长任务恢复与人工协同",
        body: "用 LangGraph 持久化检查点保存等待确认的执行状态，用步骤级记录保存已完成的取数、统计和成果；将人工确认绑定到分析计划版本，支持重启后继续待确认任务、失败步骤重试与已提交成果复用，并通过 SSE 展示进度。",
      },
      {
        title: "论文数字溯源与 Langfuse 评测",
        body: "建立「正文数字 → 图表 → 统计结果 → 纳排规则与数据版本」的引用链，导出前校验数值、单位和样本数；基于合成科研数据在 Langfuse 搭建离线评测集，通过代码校验统计值、证据引用、越权拒绝和故障恢复，并将评分关联到运行轨迹。",
      },
    ],
    outcomeTitle: "评测结果与下一步",
    outcome: {
      intro:
        "基于合成科研数据的离线评测集，通过代码校验统计值、证据引用、越权拒绝和故障恢复：",
      bullets: [
        "60 条端到端用例通过 56 条。",
        "120 个抽检关键数字均可回查。",
        "24 个故障注入用例中，23 个通过恢复验证。",
      ],
      closing:
        "下一步可以继续扩展皮肤面谱数据与多源科研资料覆盖，并补充更多长任务故障恢复用例。",
    },
    tags: [
      "Python",
      "DeerFlow",
      "LangGraph",
      "FastAPI",
      "MCP",
      "Chroma",
      "Docker",
      "Langfuse",
    ],
    asideNote:
      "基于 DeerFlow 二次开发，重点在 Agent 运行时、多租户授权、上下文工程与科研证据可追溯。",
    links: sharedLinks,
    nextSlug: "memory-plugin",
  },
  "memory-plugin": {
    slug: "memory-plugin",
    eyebrow: "Python / Agent 记忆 / 跨会话",
    title: "可插拔通用记忆插件",
    lede: "面向跨会话延续设备排障与业务咨询的通用记忆插件：独立设计记忆写入与召回模块，让 Agent 在会话切换后仍能接上此前的处理依据。",
    metaDescription:
      "面向跨会话设备排障与业务咨询的可插拔通用记忆插件，通过历史事实持久化、时间衰减、冲突检测与记忆归档支持记忆召回。",
    facts: [
      { label: "项目", value: "可插拔通用记忆插件" },
      {
        label: "技术栈",
        value: "Python · 持久化存储 · 时间衰减 · 冲突检测 · 记忆归档",
      },
      { label: "当前状态", value: "实习项目 · 重庆富沛和科技" },
    ],
    figureCaption: "跨会话记忆链路",
    flow: [
      { title: "会话内处理", detail: "设备排障 · 业务咨询" },
      { title: "写入与归档", detail: "历史事实 · 时间衰减 · 冲突检测" },
      { title: "新会话召回", detail: "为后续对话提供处理依据" },
    ],
    figureNote:
      "记忆模块可插拔接入，历史事实通过持久化保存，为后续对话提供连续依据。",
    problem:
      "在设备排障与业务咨询中，历史处理结果会随会话切换而丢失。用户不得不重复描述问题，Agent 也可能反复给出相同的排查步骤。",
    approachIntro:
      "项目设计了独立的记忆写入与召回模块，作为可插拔插件接入，为跨会话任务提供连续的处理依据。",
    contributions: [
      {
        title: "写入与召回",
        detail:
          "设计独立的记忆写入与召回模块，让历史处理结果可以跨会话使用。",
      },
      {
        title: "持久化历史事实",
        detail: "保存已经形成的处理结果，为后续对话提供可用的依据。",
      },
      {
        title: "时效与冲突",
        detail:
          "结合时间衰减和冲突检测，让召回考虑时效性，也避免矛盾信息直接进入对话。",
      },
      {
        title: "低价值记忆归档",
        detail: "对低价值记忆进行归档，控制记忆集合的规模与质量。",
      },
    ],
    approach: [
      {
        title: "记忆写入与召回",
        body: "设计独立的记忆写入与召回模块，在会话之间传递历史事实和处理结果，为后续对话提供可用的依据。",
      },
      {
        title: "持久化历史事实",
        body: "将历史事实持久化保存，使会话切换后仍可检索此前形成的处理结果。",
      },
      {
        title: "时间衰减",
        body: "结合时间衰减评估历史记忆的时效性，让后续召回考虑记忆的新旧程度。",
      },
      {
        title: "冲突检测",
        body: "对新的记忆与已有记录进行冲突检测，避免相互矛盾的信息直接进入后续对话。",
      },
      {
        title: "低价值记忆归档",
        body: "对低价值记忆进行归档，控制记忆集合的规模与质量。",
      },
    ],
    outcomeTitle: "实测结果与下一步",
    outcome: {
      intro: "在 26 组跨会话任务中，Recall@5 达到 88.4%。",
      bullets: [],
      closing:
        "下一步可以在更多跨会话业务场景中开展评测，并观察更长时间跨度下的记忆衰减与归档效果。",
    },
    tags: ["Python", "记忆系统", "时间衰减", "冲突检测", "记忆归档"],
    asideNote:
      "实习期间参与的通用记忆插件，面向跨会话延续设备排障与业务咨询。",
    links: sharedLinks,
    nextSlug: "forestry-rag",
  },
  "forestry-rag": {
    slug: "forestry-rag",
    eyebrow: "Python / RAG / 林业智能体",
    title: "林业智能体 RAG 与运维助手",
    lede: "为林业防火共治平台构建多租户混合检索与运维助手：支持租户隔离、向量库与业务库双查及来源追溯，并用分层评测定位召回与排序瓶颈。",
    metaDescription:
      "林业防火共治平台的 RAG 与运维助手：BM25、Chroma 向量与 RRF 混合检索，分层评测、Rerank 优化、运维 Agent 与语音配置交互。",
    facts: [
      { label: "项目", value: "林业智能体 RAG 与运维助手" },
      {
        label: "技术栈",
        value: "Python · BM25 · Chroma · RRF · Rerank · FunASR · ONVIF",
      },
      { label: "当前状态", value: "实习项目 · 重庆富沛和科技" },
    ],
    figureCaption: "检索与运维链路",
    flow: [
      { title: "多路召回", detail: "BM25 + Chroma 向量" },
      { title: "融合与重排", detail: "RRF · 结构上下文 · Rerank" },
      { title: "运维响应", detail: "来源追溯 · 排查步骤 · 语音配置" },
    ],
    figureNote:
      "向量库与业务库双查支持信息回溯；分层评测覆盖 Public Benchmark 与业务语料。",
    problem:
      "林区值守人员的日常工作依赖 Excel 和文档查阅故障处理流程，知识分散且查阅成本高；同时，不同场景的查询意图差异大，需要可度量的检索链路来判断召回与排序是否可靠。",
    approachIntro:
      "围绕底层 RAG、检索评测与运维 Agent，搭建了一条可度量、可回溯的处理链路。",
    contributions: [
      {
        title: "三层混合检索",
        detail:
          "主导构建向量库与业务库，实现租户知识库隔离查询与 BM25 + Chroma 向量 + RRF 检索链路。",
      },
      {
        title: "分层评测与优化",
        detail:
          "构建 Public Benchmark 与业务语料分层评测，做 Candidate / Ranking Miss Attribution 分析并优化 Rerank。",
      },
      {
        title: "运维 Agent",
        detail:
          "整合 156 条业务知识，支持自然语言检索、多轮补充和来源追溯。",
      },
      {
        title: "语音配置与巡航规划",
        detail:
          "把自然语言需求转换为配置查询与修改；结合 ONVIF PTZ 与天空分割生成摄像头巡航预置位。",
      },
    ],
    approach: [
      {
        title: "混合检索与多租户隔离",
        body: "根据不同场景需求主导构建向量库与业务库，实现租户知识库隔离查询；搭建 BM25 + Chroma 向量 + RRF 三层混合检索链路，支持向量库与业务库双查、信息回溯，以及模型和库的动态切换。",
      },
      {
        title: "分层评测与瓶颈定位",
        body: "构建 Public Benchmark 与业务语料分层评测体系，通过 Candidate / Ranking Miss Attribution 定位检索瓶颈；引入 BM25 + RRF 验证 Dense / Sparse 的互补性，并结合结构上下文优化 Rerank。",
      },
      {
        title: "运维 Agent",
        body: "整合 156 条业务知识，构建支持自然语言检索、多轮补充信息及来源追溯的运维助手，输出排查步骤与处理责任方；围绕设备离线、巡航控制、报警处置等场景构建 176 道评测题（含 20 道边界案例）。",
      },
      {
        title: "语音驱动的配置交互",
        body: "结合 FunASR、意图与参数提取及配置中心语义检索，将自然语言需求转换为配置查询与修改操作；通过歧义检测、类型校验和锁定项拦截控制误修改，并返回文字与语音反馈。",
      },
      {
        title: "摄像头自适应巡航规划",
        body: "结合 ONVIF PTZ 控制与天空分割反馈，通过俯仰角二分搜索和变焦兜底，生成 8 个水平方位 × 3 个垂直层级、共 24 个预置位，逐点校验天空占比 ≤ 30% 的约束，并在 5 台摄像头上完成实机验证。",
      },
    ],
    outcomeTitle: "评测结果与下一步",
    outcome: {
      intro: "简历中记录的主要评测结果如下：",
      bullets: [
        "SciFact 300 条全量 Query：Recall@5 83.24%，Hit@5 85.00%。",
        "业务集 143 条查询：Document Hit@5 93.71%，检索链路 P95 720 ms。",
        "运维 Agent：176 道评测题（含 20 道边界案例），全量通过率 90.9%。",
        "语音驱动的配置交互：74 条配置任务，经实际状态回查，正确完成率 93.2%。",
        "摄像头自适应巡航规划：在 5 台摄像头上完成实机验证。",
      ],
      closing:
        "下一步可以继续补充真实业务场景的评测样本，并迭代重排、Agent 与语音配置链路的稳定性。",
    },
    tags: ["RAG", "BM25", "Chroma", "RRF", "Rerank", "FunASR", "ONVIF"],
    asideNote:
      "实习期间负责的林业防火共治平台 AI 功能之一，覆盖混合检索、检索评测与运维 Agent。",
    links: sharedLinks,
    nextSlug: "deerflow-agent",
    explorer: "retrieval",
  },
};

export const caseStudyOrder = [
  "deerflow-agent",
  "memory-plugin",
  "forestry-rag",
] as const;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}

export function requireCaseStudy(slug: string): CaseStudy {
  const study = getCaseStudy(slug);
  if (!study) {
    throw new Error(`Unknown case study: ${slug}`);
  }
  return study;
}
