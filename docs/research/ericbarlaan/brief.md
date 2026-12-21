# 原站观察摘要与路由映射

观察日期：2026-12-18

- 设计来源：https://ericbarlaan.com/（入口参考：https://ericbarlaan.com/#work）
- 复刻目标：中文个人求职作品集，内容使用杜逸剑的简历
- 联系邮箱：chocolajk@gmail.com（站点与改后的简历 PDF 一致）
- 本地站点：https://chocolajk-glitch.github.io/

后续调整：已按用户要求从网站文案与简历 PDF 中移除院校名称，教育信息保留为「软件工程 · 本科」。

第二版改版（2026-12-21）：已实施 Warm Minimalism 视觉与首页优化；本文档记录的是第一版对原站的观察，最新结构与设计记录见 `v2-design.md`。

第三版改版（2026-12-21）：已实施 Editorial / Personal Journal 风格的视觉重设计；最新结构与设计记录见 `v3-design.md`。

## 路由映射

| 原站路径 | 本地路径 | 内容 |
| --- | --- | --- |
| `/` | `/` | 首页：介绍、项目、背景、联系 |
| `/projects/baymax/` | `/projects/deerflow-agent/` | 项目笔记（内容对应科研智能体） |
| `/projects/sbot/` | `/projects/memory-plugin/` | 项目笔记（内容对应记忆插件） |
| `/projects/user-records-api/` | `/projects/forestry-rag/` | 项目笔记（内容对应林业 RAG） |
| `/privacy/` | `/privacy/` | 隐私说明 |
| `/eric-barlaan-resume.pdf` | `/resume.pdf` | 杜逸剑的简历 PDF |

原站内容没有复制到成品页面。版式、字号、间距、断点与结构按原站复刻；所有身份、经历、数字和链接都来自杜逸剑提供的简历。

## 设计令牌（取自原站 styles.css）

- 页面最大宽度：`920px`；桌面左右留白 `calc(100% - 64px)`，宽度 ≤ 760px 时左右 20px，≤ 520px 时左右 18px
- 背景 `#fff`；正文 `#202020`；弱化文字 `#646464`；分隔线 `#dedede`；链接 `#205c94`
- 正文字体：`-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`（追加中文字体回退）
- 大标题：Georgia 衬线，桌面 `52px`、行高 `1.2`、字距 `-1.5px`、字重 400；≤ 520px 时使用 `clamp(30px, 10.1vw, 43px)` 适配中文长度
- 正文 `16px` / 行高 `1.65`（≤ 520px 为 `15px`）
- 小节标题 `h2` 23px / 600；项目标题 `h3` 22px
- 导航最小高度 `92px`（≤ 760px 为 `75px`），底部 1px `#dedede`
- 项目行三列网格：`30px minmax(0,1fr) 230px`，间距 24px，内边距 32px 0；≤ 760px 为 `23px 1fr 160px`；≤ 520px 为 `20px 1fr`
- 项目笔记：外层两列 `minmax(0,1fr) 215px`，间距 45px；侧栏左边框 + 23px 内边距；≤ 760px 单列
- 字体只使用设备字体，没有加载网络字体；页面没有图片，图形均为 CSS / SVG

完整计算样式与测量值：`observation.json`（原站）、`local-observation.json`（本地）。

## 首页区块顺序

1. `.skip` 跳到正文
2. `header.wrap > nav.nav`：品牌 + 项目 / 背景 / 邮箱
3. `.intro`：地点、`h1`、导语、正文、三个链接、求职方向
4. `#work`：标题行 + 3 条项目行（编号、描述、侧栏 note）
5. `#about`：两栏（左标题、右正文）+ 时间线 `.career-notes`
6. `#contact`：两栏，联系文案与邮箱
7. `footer.wrap.footer`：版权与 GitHub / 邮箱 / 隐私链接

## 行为

- 锚点滚动使用 CSS `scroll-behavior: smooth`，`scroll-padding-top: 24px`；`prefers-reduced-motion` 时关闭平滑滚动。
- 原站 `/projects/baymax/` 有一组五个状态按钮，点击后更新右下面板的标题与说明（`site.js`）。
- 本地在 `/projects/forestry-rag/` 保留了同样的 `.explorer` / `.state-buttons` / `.state-panel` 视觉与 `aria-pressed` 交互，改为 4 层检索链路说明（React client component）。

## 资产映射

- 原站 `/styles.css` → `src/app/globals.css`（原样复刻规则，追加中文字体回退、移动端标题 clamp、侧栏标题禁断词、隐私页宽度等小改动）
- 原站 `/favicon.svg` → 自绘 `DY` 图标（不复制原作者 EB 图标）
- 原站 `/site.js` → 改写为 React 客户端组件 `RetrievalExplorer.tsx`
- 原站 `/eric-barlaan-resume.pdf` → 替换为 `public/resume.pdf`（杜逸剑简历）
- 首页头像 → 用户提供的 1058×1058 图片，保存为 `public/avatar.jpg`；桌面右置 200px，≤760px 为 144px，≤680px 堆叠到介绍上方 112px，≤520px 为 100px，1px 边框 + 圆角

## 已观察状态

- 桌面 `1440×1000` 与移动 `390×844` 的整页截图（`docs/design-references/source-*`、`local-*`）
- 原站首页高度 2397px（桌面）/ 3219px（移动）；本地首页高度 2235px（桌面）/ 3048px（移动），差异来自中文文案长度与中文字体行高
- 本地 `npm run check` 通过：ESLint、TypeScript、Next.js 静态导出
- 本地 Playwright 检查：所有页面 200，无 console error/warning，无横向溢出，内部链接可访问
- 线上检查（2026-12-18）：102 项通过、0 error、0 warning；覆盖线上标题与 canonical、院校名称已从页面与 `resume.pdf` 移除、新邮箱 `chocolajk@gmail.com`、首页头像加载与位置、全部内部链接、锚点滚动、项目切换、检索链路交互与 404 页面。结果见 `qa-live-report.json`。
