# JKkkkkk Blog

杜逸剑的个人主页与技术笔记本，采用 Editorial Design 风格。以纸张、墨水与少量砖红构建阅读层次，服务于 2027 届校招与实习求职。

**在线访问：** https://chocolajk-glitch.github.io/

网页标题采用 `页面名 · 站点名` 的格式：首页为「首页 · JKkkkkk Blog」，项目页为「颜佳ai科研版 · JKkkkkk Blog」，依此类推。

## 设计方向

第三版把网页从“产品官网”式的卡片排版，改成了编辑式个人刊物：

- 暖纸底色、墨色正文、单一砖红强调色。
- 大字号姓名作为首屏主体；小头像、近况与链接自然嵌入版面。
- 章节编号、细分隔线、留白和字号差异取代大面积卡片。
- 项目与 Notes 都以文字列表为主；不依赖装饰图片或动画制造层次。
- 保留单栏或轻量双栏；页面最大内容宽度 900px，正文行宽约 680–760px。

## 首页结构

顶部导航按以下顺序排列，全部指向首页对应区块：

`Home` / `Projects` / `Notes` / `Journey` / `About` / `Contact`

- **Home**：大字号姓名、简洁自述、小头像、NOW 近况、毕业时间与求职方向、GitHub / Email / 简历入口
- **Projects**：三个真实项目的编辑式列表（编号、类型、标题、摘要、我的参与、技术、结果、详情入口）
- **Notes**：左侧分类索引 + 右侧搜索与三篇项目笔记；支持分类筛选与关键词搜索
- **Journey**：四条日期行（教育、两段实习、现在），无彩色节点或进度条
- **About**：教育 / 英语 / 方向事实条、四段自述与正在探索的方向
- **Contact**：单行大字号邮箱链接 + GitHub / 简历纯文字链接

项目详情页保持同样语言：`01 / 背景` → `02 / 我的贡献` → `03 / 结果` → `04 / 技术细节`，旁边是 About this note 与相关链接。

## 路由

| 路径 | 内容 |
| --- | --- |
| `/` | 首页（上列六个区块） |
| `/projects/deerflow-agent/` | 颜佳ai科研版（DeerFlow 二次开发） |
| `/projects/memory-plugin/` | 可插拔通用记忆插件 |
| `/projects/forestry-rag/` | 林业智能体 RAG 与运维助手（含检索链路交互） |
| `/research-demo/` | 颜佳 AI 科研版 · 科研 Agent 对话回放（模拟数据，独立深色工作台） |
| `/privacy/` | 隐私说明 |
| `/resume.pdf` | 简历 PDF（2026.12 版） |

## 本地运行

需要 Node.js 24+。

```bash
npm install
npm run dev      # 本地开发，默认 http://localhost:3000
npm run check    # lint + typecheck + 静态导出构建
```

`npm run build` 会把静态站点导出到 `out/`。

## 怎么改内容

大部分文案集中在 [`src/lib/portfolio.ts`](src/lib/portfolio.ts)：

- `site`：姓名、站点名 `blogName`、邮箱、GitHub、简历路径、标题与描述
- `intro`：首屏自述、毕业时间与求职方向
- `now` / `focusAreas`：首屏 NOW 行与 About 的正在探索
- `homeProjects`：项目列表的摘要、我的参与、结果、工具、状态
- `notes` / `noteCategories`：Notes 条目（日期、标题、摘要、分类、链接）与四个分类
- `aboutParagraphs` / `timeline` / `aboutNote`：About 与 Journey
- `caseStudies`：三个项目详情页的全部内容，含 `contributions` 与 `approach`
- `flow` / `figureNote`：详情页里的流程示意（纯文字排版）

页面与样式：

- [`src/components/sites/ericbarlaan/HomePage.tsx`](src/components/sites/ericbarlaan/HomePage.tsx)：首页六个区块
- [`src/components/sites/ericbarlaan/NotesNotebook.tsx`](src/components/sites/ericbarlaan/NotesNotebook.tsx)：客户端的分类筛选与搜索
- [`src/components/sites/ericbarlaan/CaseStudyPage.tsx`](src/components/sites/ericbarlaan/CaseStudyPage.tsx)：项目详情的编辑式长文
- [`src/components/sites/ericbarlaan/SiteChrome.tsx`](src/components/sites/ericbarlaan/SiteChrome.tsx)：页头、页脚、跳到正文
- [`src/app/globals.css`](src/app/globals.css)：第三版设计变量、排版、响应式与动效
- [`public/avatar.jpg`](public/avatar.jpg)：首页头像（桌面 146px，移动端 104px）
- [`public/resume.pdf`](public/resume.pdf)：简历文件
- [`public/favicon.svg`](public/favicon.svg) / [`public/favicon.ico`](public/favicon.ico)：墨底、纸白字与砖红底线的站点图标

修改后本地运行 `npm run check`，确认构建通过即可。

## 视觉系统

- 纸底 `#F7F6F2`，墨色 `#252522`，浅灰字 `#88847D`，砖红 `#B45F48`，细线 `#E7E3DA`，surface `#F1EFE9`
- 为小字号文字额外使用更深的 `--muted-strong` 与 `--accent-ink`，保证对比度
- 中文正文：系统无衬线体；英文装饰字：Georgia / Iowan Old Style 衬线；编号与日期：等宽字体
- 中文正文 15–18px、1.75–1.9 行高；首屏姓名最大 142px，章节标题 30–44px
- 版心：内容最大 900px；`wrap` 最大 980px，含左右留白
- 响应式断点：860 / 800 / 720 / 640 / 560 / 420 / 360px
- 动效：0.43s 页面淡入、链接下划线/颜色、项目与笔记悬停时的轻微位移；`prefers-reduced-motion` 下关闭
- 编辑式界面无渐变、无阴影、无圆角卡片、无胶囊技能标签；科研 Demo 入口与深色工作台保留独立界面样式

## 内容边界

- 所有经历、指标与项目信息来自杜逸剑的简历或本人提供的自述。
- Notes 只有三篇真实存在的项目笔记，链接到对应的项目详情页；没有编造完整文章。
- `Reading & Thoughts` 分类保留为空状态，等待真实内容。
- Notes 的日期统一写为 `2026.12`（项目笔记整理并上站的月份）。
- 没有添加未经确认的爱好、生活照或项目截图；项目详情中的流程说明仅由已有 `flow` 数据排版而成。
- v2 的自绘装饰封面已移除，避免用示意图片填充页面。

## 部署

推送到 `main` 分支后，[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) 会自动：

1. 安装依赖并运行 `npm run check`
2. 将静态导出的 `out/` 目录上传为 Pages artifact
3. 部署到 GitHub Pages

也可以在仓库的 Actions 页面手动触发。GitHub Pages 的来源是 **GitHub Actions**。

## 来源与说明

- 第一版版式参考 [Eric Barlaan 的公开作品集](https://ericbarlaan.com/)；文案、身份与经历来自杜逸剑的简历。
- 第二版（2026-12-21）为 Warm Minimalism 设计重构，记录见 [`docs/research/ericbarlaan/v2-design.md`](docs/research/ericbarlaan/v2-design.md)。
- 第三版（2026-12-21）为 Editorial Design 的视觉重构，分析、改动与验收记录见 [`docs/research/ericbarlaan/v3-design.md`](docs/research/ericbarlaan/v3-design.md)。
- 原站 Baymax 项目笔记的“状态按钮”交互，在林业智能体笔记页对应为“混合检索链路”分层说明组件。
- `scripts/flatten-static-segment-cache.mjs` 用于修复 Next.js 16 在 Windows 上静态导出 RSC segment 文件路径的已知兼容问题；Linux 构建时是空操作。
- 模板：基于 `JCodesMore/ai-website-cloner-template`（MIT）。

第一版对原站的观察与路由映射见 [`docs/research/ericbarlaan/brief.md`](docs/research/ericbarlaan/brief.md)。
