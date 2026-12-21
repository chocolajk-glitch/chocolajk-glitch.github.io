# 第二版设计记录 · Warm Minimalism（第一阶段）

日期：2026-12-21

## 现状分析

- 项目是 Next.js 16 App Router 静态站：`/`、三个项目详情页、`/privacy/`、`/resume.pdf`；部署方式是 GitHub Actions 静态导出到 GitHub Pages。
- 内容集中在 `src/lib/portfolio.ts`，组件集中在 `src/components/sites/ericbarlaan/`，结构清晰，适合继续迭代。
- 第一版是白底细线文档风格，偏“技术简历”；项目以纯文字行展示，缺少视觉层次、Notes 和 Journey。
- 现有真实内容充足：三个项目、指标、两段实习、教育、头像、邮箱、简历；无需编造新经历。

## 约束

- 不推翻现有项目结构和路由；原有真实项目、指标、经历全部保留。
- 不虚构个人经历、指标、用户量、部署情况或兴趣爱好。
- Notes 暂无完整文章时使用真实可解释的空状态，并链接到已有的项目笔记。
- 移动端优先，保证 320px–1440px 可读、无横向溢出。
- 不增加不必要依赖：继续使用系统字体、CSS 与已有 React/Next。

## 第一阶段计划

1. 建立 Warm Minimalism 设计变量与组件样式。
2. 把导航调整为 Home / Projects / Notes / Journey / About / Contact，并做移动端。
3. 重做 Home：新首屏、项目视觉卡、Notes、Journey、About、Contact。
4. 为项目增加自绘结构示意封面；不伪装成产品截图。
5. 项目详情改成「背景 → 我的贡献 → 结果 → 技术实现细节」分层阅读。
6. 进行截图、布局、链接和交互检查，再部署到 GitHub Pages。

## 已实施

### 视觉系统

- 背景 `#f4f0e6`，表面 `#fbf8f1`，正文 `#1f2621`，弱化文字 `#696e65`
- 强调色 `#406553`，辅助陶土色 `#ae6b4c`
- 正文系统无衬线；大标题用 Georgia / 宋体类衬线回退
- 内容宽度 1120px；大圆角、1px 细线、低对比纸感卡片
- 动效：首屏渐入、卡片悬停上浮、封面轻微缩放；`prefers-reduced-motion` 下关闭

### 导航与首页

- 顶部导航：`Home / Projects / Notes / Journey / About / Contact`
- Home：`2027 届` 状态、用户提供的自述、头像、NOW 卡片、正在探索方向
- Projects：01 大卡 + 02/03 双列卡；含结构示意封面、简介、我的参与、结果、技术栈
- Notes：三个分类（Agent & LLM、Backend、Engineering Practice），标注“整理中”；列出三篇真实项目笔记
- Journey：4 条时间线（教育、两段实习、现在），新增「现在」条只复述用户提供的方向
- About：自然版自我介绍 + 教育 / 英语 / 方向事实 + 关注方向
- Contact：邮箱、GitHub、简历下载；深绿色 CTA 面板

### 项目详情

- 新视觉头部：标题、技术标签、结构示意封面、事实条
- 分层：`01 / 背景` → `02 / 我的贡献`（卡片）→ `03 / 结果`（结果面板）→ `04 / 技术细节`（实现方式）
- 保留林业智能体页面中的「混合检索链路」交互
- 保留原有所有指标与“下一步”说明

### 新增数据（均源自已有简历或用户自述）

- `homeProjects[].contribution`：从简历中的职责与项目内容压缩而来
- `caseStudies[].contributions`：从原本的 `approach` 条目摘要，不新增事实
- `now`、`focusAreas`、`noteTopics`：围绕已有技术方向与“在探索 AI 应用开发”的表述
- `timeline` 新增「至今 / 现在」条：仅复述 Python → LLM / Agent / 上下文工程的学习方向

## 截图与验证

- 截图：`docs/design-references/v2-local-*`（桌面 1440×1000、移动 390×844，含各个首页区块与项目页）
- 观察数据：`docs/research/ericbarlaan/v2-observation.json`
- QA：`docs/research/ericbarlaan/qa-report.json`（本地）、`docs/research/ericbarlaan/qa-live-report.json`（线上）
- `npm run check` 通过
- 自动检查覆盖 13 个宽度、5 个页面、标题 / canonical / 导航 / 图片加载 / 内部链接 / 锚点滚动 / 项目切换 / 检索交互 / 404
- 线上验证：Actions 部署成功，181 项线上检查全部通过（0 error / 0 warning）

## 明确未做

- 没有虚构 Notes 文章；等有完整内容再补正文页
- 没有添加未经确认的爱好、生活照或项目截图
- 项目封面是结构示意 SVG，不是实际界面截图；等有真实截图可替换
- 没有改路由、部署方式或依赖，保持原有项目结构

## 简历更新同步（2026-12-21）

- `public/resume.pdf` 已替换为用户提供的新版简历；重新应用了此前确认的邮箱替换与院校名称移除
- 项目标题同步为「颜佳ai科研版」，简介改为新版简历中的皮肤面谱数据 + 多源科研资料描述
- 杭州小肤科技实习周期更新为 `2026.09 — 2026.12`
- 两段实习的职责描述加入「公司内部人员 AI 提效工具」与「颜佳ai生美/科研版」
- 按新版简历移除了「模型训练 / 语义分割选型」条目
- 项目封面文字与首页、详情页、README 同步更新；路由 `/projects/deerflow-agent/` 保持不变
