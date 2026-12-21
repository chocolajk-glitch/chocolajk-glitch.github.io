# 杜逸剑 · 个人主页

一个 Warm Minimalism 风格的个人主页，用来展示项目、学习和成长，也服务于 2027 届校招与实习求职。

**在线访问：** https://chocolajk-glitch.github.io/

## 首页结构

顶部导航按以下顺序排列，全部指向首页对应区块：

`Home` / `Projects` / `Notes` / `Journey` / `About` / `Contact`

- **Home**：个人介绍、头像、近况卡片、正在探索的方向
- **Projects**：三个真实项目，包含结构示意封面、简介、我的参与和结果
- **Notes**：Agent & LLM、Backend、Engineering Practice 三个主题；完整文章尚未发布，先列出已整理的项目笔记
- **Journey**：教育、两段实习与当前探索方向的成长时间线
- **About**：自然版个人介绍、教育 / 英语 / 方向信息
- **Contact**：邮箱、GitHub、简历下载

项目详情页采用分层阅读：背景 → 我的贡献 → 结果 → 技术实现细节。

## 路由

| 路径 | 内容 |
| --- | --- |
| `/` | 首页（上列六个区块） |
| `/projects/deerflow-agent/` | 皮肤影像科研智能体（DeerFlow 二次开发） |
| `/projects/memory-plugin/` | 可插拔通用记忆插件 |
| `/projects/forestry-rag/` | 林业智能体 RAG 与运维助手（含检索链路交互） |
| `/privacy/` | 隐私说明 |
| `/resume.pdf` | 简历 PDF |
| `/covers/*.svg` | 三张自绘项目结构示意图 |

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

- `site`：姓名、邮箱、GitHub、简历路径、站点标题与描述
- `intro`：首屏的标题、两段介绍和求职方向
- `now` / `focusAreas`：首屏「最近在做」和关注方向
- `homeProjects`：首页项目卡片（简介、我的参与、结果、工具、状态）
- `noteTopics`：Notes 的三个分类与说明
- `aboutParagraphs` / `timeline` / `aboutNote`：About 与 Journey
- `caseStudies`：三个项目详情页的全部内容，含 `contributions`（贡献摘要）和 `approach`（技术细节）

页面与样式：

- [`src/components/sites/ericbarlaan/`](src/components/sites/ericbarlaan/)：首页、项目笔记、页头页脚、检索链路组件
- [`src/app/globals.css`](src/app/globals.css)：Warm Minimalism 设计变量、组件样式、响应式与动效
- [`public/avatar.jpg`](public/avatar.jpg)：首页头像（桌面 286px，移动端 100px）
- [`public/covers/`](public/covers/)：项目结构示意 SVG（1200×800）
- [`public/resume.pdf`](public/resume.pdf)：简历文件
- [`public/favicon.svg`](public/favicon.svg) / [`public/favicon.ico`](public/favicon.ico)：站点图标

修改后本地运行 `npm run check`，确认构建通过即可。

## 视觉系统

- 背景 `#f4f0e6`，纸感卡片 `#fbf8f1`，深灰正文 `#1f2621`
- 强调色：低饱和鼠尾草绿 `#406553`；辅助陶土色 `#ae6b4c`
- 正文：系统无衬线体；大标题：Georgia / 宋体类衬线回退
- 最大内容宽度 1120px；断点：1100 / 960 / 900 / 820 / 700 / 620 / 560px
- 动效：首屏渐入、项目卡悬停上浮与封面轻微放大；`prefers-reduced-motion` 下关闭
- 首页和项目详情都已在 320px–1440px 多个宽度检查，无横向溢出

## 内容边界

- 所有经历、指标与项目信息来自杜逸剑的简历或本人提供的自述。
- Notes 不编造文章；没有完整文章时显示「整理中」和真实存在的项目笔记。
- Journey 的「现在」只复述用户提供的学习方向，没有虚构时间或成果。
- 未确认的个人爱好、照片、项目截图没有加入。

## 部署

推送到 `main` 分支后，[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) 会自动：

1. 安装依赖并运行 `npm run check`
2. 将静态导出的 `out/` 目录上传为 Pages artifact
3. 部署到 GitHub Pages

也可以在仓库的 Actions 页面手动触发。GitHub Pages 的来源是 **GitHub Actions**。

## 来源与说明

- 第一版版式参考 [Eric Barlaan 的公开作品集](https://ericbarlaan.com/)；文案、身份与经历来自杜逸剑的简历。
- 第二版（2026-12-21）为独立的 **Warm Minimalism** 设计重构，保留原项目结构与真实内容。设计记录见 [`docs/research/ericbarlaan/v2-design.md`](docs/research/ericbarlaan/v2-design.md)。
- 原站 Baymax 项目笔记的“状态按钮”交互，在林业智能体笔记页对应为“混合检索链路”分层说明组件。
- `scripts/flatten-static-segment-cache.mjs` 用于修复 Next.js 16 在 Windows 上静态导出 RSC segment 文件路径的已知兼容问题；Linux 构建时是空操作。
- 模板：基于 `JCodesMore/ai-website-cloner-template`（MIT）。

第一版对原站的观察与路由映射见 [`docs/research/ericbarlaan/brief.md`](docs/research/ericbarlaan/brief.md)。
