# 杜逸剑 · 个人作品集

面向求职展示的中文个人作品集。版式参考 [Eric Barlaan 的公开作品集](https://ericbarlaan.com/)，文案、经历与数据来自杜逸剑的简历。

**在线访问：** https://chocolajk-glitch.github.io/

## 页面

| 路径 | 内容 |
| --- | --- |
| `/` | 首页：个人简介、三个项目、教育与实习经历、联系方式 |
| `/projects/deerflow-agent/` | 皮肤影像科研智能体（DeerFlow 二次开发） |
| `/projects/memory-plugin/` | 可插拔通用记忆插件 |
| `/projects/forestry-rag/` | 林业智能体 RAG 与运维助手 |
| `/privacy/` | 隐私说明 |
| `/resume.pdf` | 简历 PDF |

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
- `intro`：首页开头的地点、标题、两段介绍和求职方向
- `homeProjects`：首页项目列表（编号、工具、简介、侧栏结果）
- `aboutParagraphs` / `timeline` / `aboutNote`：背景与经历时间线
- `caseStudies`：三个项目笔记页的全部内容、指标与链接

页面的结构和样式在：

- [`src/components/sites/ericbarlaan/`](src/components/sites/ericbarlaan/)：首页、项目笔记、页头和页脚组件
- [`src/app/globals.css`](src/app/globals.css)：全站样式与响应式规则
- [`public/avatar.jpg`](public/avatar.jpg)：首页自我介绍右侧的头像（桌面 200px，移动端顶部 100px）
- [`public/resume.pdf`](public/resume.pdf)：简历文件（替换文件名保持 `resume.pdf` 即可）
- [`public/favicon.svg`](public/favicon.svg) / [`public/favicon.ico`](public/favicon.ico)：站点图标

修改后本地运行 `npm run check`，确认构建通过即可。

## 部署

推送到 `main` 分支后，[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) 会自动：

1. 安装依赖并运行 `npm run check`
2. 将静态导出的 `out/` 目录上传为 Pages artifact
3. 部署到 GitHub Pages

也可以在仓库的 Actions 页面手动触发。GitHub Pages 需要在仓库 Settings → Pages 中选择 **GitHub Actions** 作为来源。

## 复刻说明

- 设计来源：https://ericbarlaan.com/ 。复刻了其版式、字级、间距、颜色、边框、响应式断点与文档式项目笔记结构。
- 文案来源：杜逸剑提供的简历；未使用原站作者的个人信息、邮箱或经历。
- 中文适配：正文使用系统中文字体回退，大标题保留 Georgia 衬线字体回退；移动端首页标题使用 `clamp()` 适配长度。
- 原站 Baymax 项目笔记的“状态按钮”交互，在林业智能体笔记页对应为“混合检索链路”分层说明组件。
- `scripts/flatten-static-segment-cache.mjs` 用于修复 Next.js 16 在 Windows 上静态导出 RSC segment 文件路径的已知兼容问题；Linux 构建时是空操作。
- 模板：基于 `JCodesMore/ai-website-cloner-template`（MIT）。

更详细的原站观察与路由映射见 [`docs/research/ericbarlaan/brief.md`](docs/research/ericbarlaan/brief.md)。
