# Anthony Fu（antfu）时间线补充一手史料摘录（早年简历版本与 2025–2026 动态）

> 核实截止日期：2026-12-07  
> 说明：本文件汇总主站博文存档之外，通过 GitHub API、Gist 修订史、Vercel/VoidZero 官方公告核实的一手时间线证据。

---

## 一、个人简历 Gist 修订对比（早年求学与实习）

- 来源 URL：`https://gist.github.com/antfu/ceb04ede6daf195eaf51e32b6aef5d4e`（原始 JSON：`https://gist.githubusercontent.com/antfu/ceb04ede6daf195eaf51e32b6aef5d4e/raw/resume.json`）
- 可信度：**一手**（本人维护的 GitHub Gist，建于 `2020-04-29`，最后更新 `2024-09-14`）

### 1. 教育经历演变
- **2020-04-29 初版（commit `e9ab8847aecb9af45c5f1f56d3e1bed3b6f1e43b`）与 2020-12-04 版（commit `6f484080b925ae4320ca9e35ad14e65319bc4bdb`）**：
  - `Tamkang University, New Taipei`：Bachelor of Science, Computer Science（`2015-09` – `2019-06`）
  - `National Chengchi University, Taipei`：Master of Science, Computer Science（`2019-09` – `2021-06` expected，备注 `"Research in the Human-Computer Interaction field."` / `"Researching in Human-Computer Interaction(HCI) field"`）
- **2022-08-02 版（commit `9549f0455a328b10930dd52cfb93be05df239ad1`）及现行版**：
  - `education` 数组中移除了 `National Chengchi University` 硕士条目，仅保留 `Tamkang University` 学士学位（但 `basics.summary` 仍遗留旧表述 `"a master of computer science student"`）。
- **获奖记录**（同 Gist）：
  - `2016-11`：First Class Scholarship for Academics (top one), Tamkang University
  - `2018-06`：Graduation Project Competition Masterpiece Award, Tamkang University
  - `2018-10`：Idea Maker Competition Masterpiece Award, Oriental Institute of Technology

### 2. 早期工作与实习履历（同 Gist 不同修订版合并核对）
- `2016-07` – `2016-09`：**Fastfish Ltd.**（杭州），Software Engineer Intern（基于 C#.NET 与 ASP.NET 开发 POS 系统，优化 SQL 算法提升后端性能）
- `2017-07` – `2019-03`：**Lemonapt Ltd.**（温州），Developer（使用 Node.js 与 Vue.js 设计并开发公寓综合管理系统及 Word/Excel 动态模板模块，见 2020-04-29 初版 Gist）
- `2019-10` – `2020-06`：**Foremost Groups, Inc.**（台北，远程），Technical Consultant（提供市场数据采集与分析技术支持，见现行 Gist）
- `2020-06` – `2020-09`：**ByteDance Ltd.**（上海），Front-end Development Intern（Product R&D and Engineering Architecture Department，负责低代码/无代码平台市场及文档站与 Coding Playground）
- `2021-09-01` 起：**NuxtLabs**，Software Engineer（远程，推动 Vite 集成入 Nuxt 3、主导 `unplugin` 与 Vitest 等）

---

## 二、2025–2026 关键外部组织与公司动态

1. **VoidZero × NuxtLabs 合作共建 Vite DevTools（2025-04-02）**
   - 来源：`https://voidzero.dev/posts/announcing-vite-devtools`（通过检索核实发布日期为 `2025-04-02`）[一手]
   - 内容：VoidZero（尤雨溪创立）与 NuxtLabs 宣布联合构建面向全 Vite 生态的通用 **Vite DevTools**，Anthony Fu 以兼职（part-time）身份参与牵头开发。核心仓库 `https://github.com/vitejs/devtools` 创建于 `2025-04-10`。
2. **NuxtLabs 并入 Vercel（2025-07-08）**
   - 来源：`https://vercel.com/blog/nuxtlabs-joins-vercel`（已直接抓取页面元信息验证 `datePublished: "2025-07-08"` 及正文提及 Anthony Fu）[一手]
   - 内容：Vercel 宣布收购 NuxtLabs，Sébastien Chopin、Daniel Roe、Pooya Parsa、Anthony Fu 等核心团队成员加入 Vercel，继续在开源（MIT）与框架中立原则下推进 Nuxt、Nitro 与生态工具。目前 `https://antfu.me/` 标注为 `Working at Vercel / Nuxt`，GitHub 主页（`https://github.com/antfu`）company 字段为 `@vercel | @nuxt`。

---

## 三、2025–2026 核心仓库创建与活跃时间线（GitHub API 实测，截止 2026-12-07）

| 创建日期 | 仓库 | Stars（截至 2026-12-07） | 一句话说明 |
|---|---|---:|---|
| 2025-02-17 | `antfu/shiki-stream` | 637 | 基于 Shiki 的流式代码高亮（面向 LLM 流式输出） |
| 2025-03-03 | `antfu/vite-plugin-vue-tracer` | 91 | 追踪 Vue SFC 元素与虚拟 DOM 源码来源 |
| 2025-03-11 | `antfu/nuxt-mcp-dev` | 915 | 面向 Vite/Nuxt 应用的 MCP 服务器（帮助模型理解项目） |
| 2025-03-13 | `antfu/nanovis` | 89 | 轻量树状结构可视化库（Treemap/Sunburst/Flame，支撑 Vite DevTools/模块分析） |
| 2025-04-10 | `vitejs/devtools` | 1,223 | Vite 生态通用 DevTools 框架 |
| 2025-09-23 | `antfu/open-packages-on-npm` | 88 | 批量配置 npm Trusted Publishing（OIDC）的 CLI |
| 2026-01-28 | `antfu/skills` | 6,120 | Anthony Fu 维护的 AI Agent Skills 集合 |
| 2026-01-29 | `antfu/skills-cli` | 34 | 开放 Agent Skills CLI 工具（`npx skills`） |
| 2026-01-31 | `antfu/skills-npm` | 583 | 通过 npm 安装同步 Agent Skills（后并入 `vercel-labs/skills` 的 `skills sync`） |
| 2026-03-04 | `antfu/ghfs` | 279 | 将 GitHub Issues/PR 映射为本地文件系统，供人类与 Agent 离线批处理 |
| 2026-04-16 | `antfu/intentracker` | 26 | 跨 AI Agent 会话追踪项目意图 |
| 2026-05-07 | `devframes/devframe` | 729 | 框架中立、可插拔的通用 DevTools 基础架构 |
| 2026-06-25 | `antfu/design` | 89 | 个人设计系统（含 `@antfu/design` 与 `antfu-design` skill） |
| 2026-09-02 | `antfu/eslint-plugin-slop` | 135 | 防御代码/文档中 AI 垃圾模式（AI slops）的 ESLint 插件 |
| 2026-09-16 | `antfu/pulls.review` | 639 | 按意图分组、支持 AI 辅助总结的 GitHub PR 评审工具 |
| 2026-09-25 | `antfu/skills-pack` | 349 | 打包发布 `@antfu/skills` 的生态 Skill 合集 |
| 2026-10-12 | `antfu/furifont` | 446 | 自动显示日语振假名（furigana）的实验字体 |
| 2026-10-15 | `x18n-dev/x18n` | 766 | `i18n-ally` 的跨框架通用继任工具链（CLI/LSP/VS Code/Zed/DevTools/Agent） |
| 2026-10-28 | `antfu/dev-container` | 12 | 网络隔离、不注入 Token 的 AI Agent 安全运行容器 |
| 2026-11-16 | `antfu/nuxt-explicit-imports` | 38 | 将 Nuxt 4 自动导入迁移至显式导入的 Codemod 与实验评估工具 |
| 2026-11-20 | `antfu/gpu-icons-search` | 135 | 基于 WebGPU 小模型预测关联图标词的本地搜索实验 |
| 2026-11-30 | `antfu/img-auto-parallax` | 932 | 端侧自动深度估计与视差交互的 `<img>` WebComponent |
