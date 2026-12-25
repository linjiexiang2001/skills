# `shadcnuikit` 演化时间线、作者脉络与向目标项目跨栈适配边界

> **调研范围**：第 6 路专项调研（演化时间线、作者与产品矩阵、社区真实反馈、以及向目标项目的跨栈迁移边界）。  
> **证据分层约定**：文中严格区分三类信息来源：  
> 1. **已查证外部时间线**：来自官网更新日志/文档/站内页面、DEV Community 署名文章、Reddit 实帖与 X 镜像抓取；每条均附原始 URL 与可信度标签（`[高·官网一手]` / `[高·仓库一手]` / `[中高·作者博客]` / `[中·第三方镜像/社区帖子]`）。  
> 2. **仓库实际提交与快照证据**：来自本地采样档案 `github-commits-and-issues.json`、`tokens-and-config.md`、`admin-dashboard-source.md` 与 `audit-summary.md`。  
> 3. **项目规范与源码映射**：直接核对自目标项目只读文件（项目规范、设计系统规则文档、工程规则文档、`DESIGN.md`、品牌色令牌文件、全局样式文件、共享 UnoCSS 配置、根组件、统计图表复用模块等），未修改业务仓库任何文件。

---

## 1. 作者脉络与商业产品矩阵

### 1.1 核心人物与品牌实体

- **创始人 / 主作者**：**Toby Belhome**（GitHub/X：`@TobyBelhome`，邮箱 `hello@tobybelhome.com`，个人资料标注所在地为 **Canada**）。  
  - X 账号加入时间：**2024 年 5 月**（`https://x.com/TobyBelhome`，经第三方镜像 `https://xitter.cf/TobyBelhome` 核对 `[中·第三方镜像]`）；DEV Community 账号加入时间：**2024-09-18**（`https://dev.to/tobybelhome` `[高·作者主页]`）。
  - 个人档案页面（`https://shadcnuikit.com/dashboard/pages/profile` `[高·官网一手]`）与 `affiliate` 示例数据（`go.tobyb.link`、`hello@tobybelhome.com`，`references/sources/dashboards/affiliate.md` `[高·实机采集]`）均直接使用作者本人身份线索。
- **母体组织与产品矩阵**：**Bundui**（GitHub 组织 `https://github.com/bundui` `[高·仓库一手]`）围绕 shadcn/ui 与 AI 动效演化出四条并行产品线：
  1. **`shadcnuikit.com`（Shadcn UI Kit，旗舰商业产品）**：主打 Next.js 16 + React 19 + Tailwind CSS v4 的全量 Dashboard、Web Apps、Blocks、Examples、Theme Generator、Page Builder、Figma 系统与 MCP Server。与 MIT 开源的自由版仓库 `bundui/shadcn-ui-kit` 形成 **Free（引流+开源验证）→ Pro/Plus/Max（一次性买断授权）** 的分层商业模式（`https://shadcnuikit.com/pricing`、`https://shadcnuikit.com/llms.txt` `[高·官网一手]`）。
  2. **`bundui.io`（Bundui Animated Components，开源动效分支）**：独立仓库 `https://github.com/bundui/components`（创建于 `2024-08-15T18:22:48Z` `[高·仓库一手]`），MIT 开源，聚焦 Tailwind CSS + Motion/Framer Motion 交互动画组件（`https://dev.to/tobybelhome/free-open-source-animated-ui-components-for-modern-web-projects-58l6` `[中高·作者博客]`；`https://bundui.io/` `[高·官网一手]`）。2026 年 6 月起其动画插画能力被进一步产品化反哺回 `shadcnuikit.com/illustrations`。
  3. **`shadcnadmin.com`（Shadcn Admin，跨框架独立模板分支）**：2026 年 8 月推出，定位为**多框架独立工程模板**（同时交付 Next.js、React Vite 7、**Vue 3 `shadcn-vue`**、SvelteKit 四个独立栈版本，共 9 套独立设计的 Dashboard，按单模板或全套买断）（`https://dev.to/tobybelhome/shadcn-admin-a-production-ready-admin-dashboard-template-for-nextjs-vite-and-vue-5cp0` `[中高·作者博客]`；`https://shadcnadmin.com/` `[高·官网一手]`；`https://tailkits.com/templates/shadcn-admin/` `[中·第三方评测]`）。**关键脉络洞察**：Toby 选择在 `shadcnadmin.com` 另开 Vue/Svelte 独立产品线，而让 `shadcnuikit.com` 保持纯 Next.js + React + Tailwind v4 技术栈，这从侧面印证了 `shadcnuikit` 自身并不承担跨框架维护职责。
  4. **`gramotion`（AI 动效视频工具）**：作者 X 简介中置顶的 AI motion graphics editor，也是 `shadcnuikit.com/changelog` 页面底部的赞助外链产品（`https://shadcnuikit.com/changelog` `[高·官网一手]`）。

### 1.2 定位声明与规模指标（截至 2026-12-08 采集）

- **独立产品免责**：官网文档、Changelog 与 `llms.txt` 反复声明 *"independent product by Bundui, not affiliated with the official shadcn/ui project"*（`https://shadcnuikit.com/docs` `[高·官网一手]`）。
- **商业规模自述**：Pricing 页标注 **120K+ Monthly Page Views**、**2,000+ Premium Customers**、**4K+ Social Media Followers**，采用 Paddle 支付，一次性买断（Pro `$79` / Team `$199` / Max `$499`，促销口径下曾见 `$79/$119` ~ `$399/$619` 展示）（`https://shadcnuikit.com/pricing`、`https://shadcnuikit.com/llms.txt` `[高·官网一手]`）。

---

## 2. 演化时间线：从单一 Dashboard 到双原语 + 18 行业看板 + AI 工具链

### 2.1 三阶段演进总览

| 阶段 | 时间窗口 | 核心特征 | 关键转折产物 |
|---|---|---|---|
| **阶段一：起步与开源引流期** | 2024-08 ~ 2024-12 | 单一品牌建立、7 套基础看板起盘、MIT 免费仓库建仓 | `bundui/shadcn-ui-kit`、`bundui/components`、`shadcnuikit.com` 首发 |
| **阶段二：横向扩量与底座升维期** | 2025-03 ~ 2025-12 | 疯狂补齐 Web Apps 与垂类看板、跟进 Tailwind v4 / OKLCH / React 19 / Next.js 16 | POS/Mail/Kanban/File Manager/Finance/Hotel、commit `af7bc08`（Next.js 16 升级） |
| **阶段三：工具链平台化与极简回摆期** | 2026-02 ~ 2026-12 | 用 CLI/MCP/Theme Generator/Page Builder/Figma/Skills 打通 AI 工程闭环；双原语对齐；看板扩至 18 套并在年底回归「克制极简」 | 527→1,159 组件变体（Radix + Base UI）、MCP Server、Theme Generator、Page Builder、Dashboard v2（Nova）、`ai-analytics`、`logistics`、`affiliate` |

### 2.2 精确编年史（区分外部官网/博客日期与 GitHub 实际提交）

| 日期 | 事实类型 | 事件内容 | 证据来源与可信度 |
|---|---|---|---|
| **2024-08-05** | 仓库元数据 | GitHub 仓库 `bundui/shadcn-ui-kit` 创建（MIT License，最初带 `nextjs14` Topic 标签） | `https://github.com/bundui/shadcn-ui-kit` `[高·仓库一手]` |
| **2024-08-15** | 仓库元数据 | 兄弟动效仓库 `bundui/components` 创建（`bundui.io` 主页，Tailwind CSS + Motion） | `https://github.com/bundui/components` `[高·仓库一手]` |
| **2024-09-18** | 作者文章 | 作者加入 DEV Community 并发表首发介绍，称当时已有 **7 套 Dashboard 模板**（ecommerce、crypto、project management、CRM、academy 等）并承诺提供免费版仓库 | `https://dev.to/tobybelhome/shadcn-ui-kit-admin-dashboard-and-website-templates-2hma` `[中高·作者博客]` |
| **2024-09-24** | 官网 Changelog | **Shadcn UI Kit First Launch**：正式记录为首版发布（50+ 组件、网站模板与 Dashboard 模板） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2024-10-01 ~ 10-02** | **GitHub 实际提交** | `0e81100`（`first commit`）→ `557d3a5`/`ab5b460`/`0f45c32`/`b495d90`（`Project tree reorganized`）→ `d2d47d9`（`updated sidebar`）→ `5f0c848`（`Updated README.md file and fixed some pages`） | `github-commits-and-issues.json` `[高·仓库一手]` |
| **2024-11-19 & 12-08** | **GitHub 实际提交** | `65dd57a` / `bc369cd`（更新购买链接 `buy urls updated`）与 `d794529`（`README updated`）；随后开源仓库进入长达 **12 个月的静默期** | `github-commits-and-issues.json` `[高·仓库一手]` |
| **2025-02（官方生态背景）** | 上游依赖基线 | `shadcn/ui` 官方发布 Tailwind v4 + React 19 支持预览：引入 `@theme inline`、`data-slot` 属性、HSL → OKLCH 色彩迁移、Sonner 替代 Toast、废弃 `default` 风格转向 `new-york` | `https://ui.shadcn.com/docs/changelog/2025-02-tailwind-v4` `[高·上游一手]` |
| **2025-03-16** | 作者文章 | 发布长期更新的主推长文《Shadcn UI Kit》（后续持续修订至 2026-10-09，从最初推荐 4–8 套看板扩写到 16 套） | `https://dev.to/tobybelhome/shadcn-ui-kit-a-modern-and-flexible-ui-solution-80j` `[中高·作者博客]` |
| **2025-05-18 ~ 07-02** | 官网 Changelog | 高频上线应用与页面：POS App（05-18）、Todo List（06-12）、Mail & AI Image Generator（06-13）、Tasks App（06-22）、**Finance Dashboard** & Onboarding（06-28）、Empty States（07-02） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2025-09-02 ~ 12-05** | 官网 Changelog | Kanban（09-02）、File Manager（09-04）、AI Chat V2（09-10）、Project List & Event Calendar（10-11）、Profile V2（11-07）、**Widgets**（11-08，初期仅上线 Fitness）、**Hotel Management Dashboard**（12-05） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2025-12-02** | 官网示例元数据 | 个人页示例卡片展示内部打包版本：`Application UI v2.0.0`、`Figma v1.3.0`、`Library v1.2.2` | `https://shadcnuikit.com/dashboard/pages/profile` `[高·官网一手]` |
| **2025-12-19** | **GitHub 实际提交** | `af7bc08`（`next.js 16 upgrade and more`）及 `2312c0d` / `3e1dbaf`（`proxy`）；开源仓同步跃迁至 Next.js 16 + Tailwind CSS v4 架构，Roadmap 亦将 `Upgrade to Tailwind CSS 4` 标为 Completed | `github-commits-and-issues.json` `[高·仓库一手]`；`https://shadcnuikit.com/roadmap` `[高·官网一手]` |
| **2026-02-17** | 社区真实反馈 | Reddit `r/shadcn` 买家 `u/CouchPartyGames` 差评：页面强耦合 Next.js 与 Zod/Toast、缺少一键拉取整页的 CLI、页面代码像“walls of html”且缺 Figma 文件 | `https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/` `[中·社区一手贴]` |
| **2026-02-27 ~ 02-28** | 官网 Changelog + 社区 | **关键工具链转折**：推出 500+ Component Patterns、80+ 新 Blocks（总计 130）、Examples 页面、Premium User Dashboard、新版 CLI 与 **MCP Support**（`@shadcnuikit` registry + 远程 HTTP MCP）；次日 Reddit 发帖宣传，付费用户 `u/o-Dasd-o` 赞赏更新但指出“暗色模式存在不少小 Bug” | `https://shadcnuikit.com/changelog` `[高·官网一手]`；`https://www.reddit.com/r/shadcn/comments/1rh1srj/500_free_component_patterns_for_shadcn_ui_are_now/` `[中·社区一手贴]` |
| **2026-03-25 & 03-29** | 官网 Changelog | 上线 **Real Estate Dashboard**（含 list/filter/detail 子页，03-25）；上线免费 **Shadcn Theme Generator**（类 Figma 无限画布、独立调节亮/暗色 CSS 变量并导出 Tailwind v4 `globals.css`，03-29） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2026-06-08 ~ 07-27** | 官网 Changelog | 65 个营销 Blocks + **Illustrations & Animated Components**（06-08）；18 个电商 Blocks + 12 个 Navbars（07-22）；25 个 Modal Dialogs，表单校验改用 **Formisch + Valibot**（07-27） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2026-08-09** | 作者文章 | 推出独立跨框架产品 **Shadcn Admin**（Next.js / Vite / Vue `shadcn-vue` / SvelteKit），分流非 React 技术栈诉求 | `https://dev.to/tobybelhome/shadcn-admin-a-production-ready-admin-dashboard-template-for-nextjs-vite-and-vue-5cp0` `[中高·作者博客]` |
| **2026-08-22 ~ 08-23** | X 公告 + Changelog | **Dashboard Template v2 Released**：全站应用 **shadcn Nova** 风格、升级全部依赖、新增 Project Reports / Project Detail / Courses / Text to Speech | `https://shadcnuikit.com/changelog` `[高·官网一手]`；`https://xitter.cf/TobyBelhome` `[中·第三方镜像]` |
| **2026-09-01** | 官网 Changelog | 上线 **AI Analytics Dashboard**（`/dashboard/ai-analytics`，追踪 Token 消耗、模型对比、成本拆解、缓存命中率与成员用量） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2026-09-14 & 09-24** | 官网 Changelog | 上线 Onboarding Screens（10 个步骤向导，引入 Questionnaire 组件）与 10 变体 File Upload（09-14）；上线 **Page Builder**（支持 300+ Blocks 可视化拼装多页面并导出干净 Next.js `.zip` 或 shadcn CLI 命令，09-24） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2026-10-06** | **GitHub 实际提交** | 开源仓 2026 年唯一一次集中更新：`e9340d1`（`added free components`）与 `2b9cac0`（`updated readme.md`）。源码锁定 **527 免费组件**（实际 `registry.json` 559 条：530 component + 29 block）、`next: 16.2.6`、`react: 19.2.4`、`tailwindcss: ^4.2.0`、`recharts: 3.8.0`、以及 `@base-ui/react: ^1.2.0` + `radix-ui: latest` **双原语依赖** | `github-commits-and-issues.json` & `tokens-and-config.md` & `component-and-block-inventory.md` `[高·仓库一手]` |
| **2026-10-08 ~ 10-12** | 官网 Changelog + X | Shopcn 与 Signalry 模板 + 177 Blocks（10-08）；DEV Community 发布 527 免费变体（Radix UI + Base UI）与 Page Builder 长文（10-09）；**Shadcn UI Kit for Figma** 正式上线（10-12，对齐 16 套看板 + 550+ Blocks + Tailwind v4 变量；限 Plus/Max 解锁） | `https://shadcnuikit.com/changelog` `[高·官网一手]`；`https://dev.to/tobybelhome/527-free-shadcnui-component-variants-for-react-radix-ui-and-base-ui-3afc` `[中高·作者博客]` |
| **2026-11-19 & 11-23** | 官网 Changelog | 发布 **8 套 Design Skills**（适配 Claude Code / Cursor / Codex，通过 shadcn CLI 安装，11-19）；发布 **100 个新 Dashboard Blocks**，并主动重构全部 33 个 Stat Cards 为**“更克制极简的样式：默认卡片、更小字号、分割行、细进度条与彩色圆点状态徽章”**（11-23） | `https://shadcnuikit.com/changelog` `[高·官网一手]` |
| **2026-11-24 ~ 11-28** | X 公告 + 官网实页 | `@TobyBelhome` 在 11-24 宣布新增 **2 套 Dashboard 与 8 个子页面，总数正式达 18 套**（其中明确点名 **Logistics Dashboard** 演示，另一套即 **Affiliate Dashboard**）；11-28 `/components` 页标注扩展至 **1,159 个组件变体（1,154 个免费）** | `https://xitter.cf/TobyBelhome` `[中·第三方镜像]`；`https://shadcnuikit.com/components` & `https://shadcnuikit.com/admin-dashboard` & `https://shadcnuikit.com/llms.txt` `[高·官网一手]` |

### 2.3 解开三个关键计数与架构演进之谜

1. **为什么各处写的是 `16`、`18` 还是 `19` 套 Dashboard？**
   - **16 套**：是 `2026-09-01`（AI Analytics 上线）至 `2026-10-12`（Figma 文件上线）期间的存量数字，被留在了 `bundui/shadcn-ui-kit` 仓库 `README.md`（10-06 提交）和 `DEV Community` 修订文（10-09）中。
   - **18 套**：`2026-11-24` 新增 **Logistics** 与 **Affiliate** 后（见作者 11-24 X 动态与 `shadcnuikit.com/llms.txt`、`admin-dashboard-overview.md`），侧边栏 `Dashboards` 分组确切包含 18 个条目：`default`、`ecommerce`、`sales`、`crm`、`project-management`、`file-manager`、`crypto`、`academy`、`hospital-management`、`website-analytics`、`finance`、`payment`、`hr`、`real-estate`、`hotel`、`ai-analytics`、`logistics`、`affiliate`。
   - **19 个 `/dashboard/` 顶层域**：`workflow-automation` 虽在侧边栏归属 `AI Apps` 分组，但路由挂载在 `/dashboard/workflow-automation`，因此按路由采集时常被并称 `18/19` 套（`references/sources/browser-audit/audit-summary.md` `[高·实机采集]`）。另注：`shadcnuikit.com/roadmap` 未随 11-24 上线同步刷新，截至抓取日仍错误地把 `Logistics` 标在 `Being Worked On`、把 `Affiliate` 标在 `Planned`（`https://shadcnuikit.com/roadmap` `[高·官网一手]`）。

2. **双原语（Radix UI + Base UI）与 Registry 架构是如何演进的？**
   - **2025 年底 ~ 2026 年初**：随 Tailwind v4（`@theme inline` + `[data-slot]` 钩子）和 Base UI 1.x 成熟，作者先在 Chat 模板 `Soho v2`（`admin-dashboard-source.md:4971, 5011`，`primitives: "Base UI"` `[高·仓库一手]`）落地 Base UI，随后将全站 49 类基础与表单组件改造为**对外暴露统一 JSX 结构与 Tailwind CSS v4 类名、底层兼容 Radix UI 与 Base UI 双原语**（`tokens-and-config.md` `package.json` 同时依赖 `@base-ui/react: ^1.2.0` 与 `radix-ui: latest` `[高·仓库一手]`；专用交互控件仍按功能选型绑定 `cmdk`、`vaul`、`embla`、`@tanstack/react-table`、`react-day-picker`、`sonner`）。
   - **分布模式进化**：从早期的“Git 仓库拷贝整个目录”，演进到 2026 年 2 月的 **shadcn CLI 命名空间 Registry（`@shadcnuikit`）+ 远程 HTTP MCP Server**，再到 2026 年 9–11 月的 **Page Builder + 8 套 Design Skills**，构建出“组件代码进用户仓库（无 npm 黑盒锁死）+ 商业内容走 `REGISTRY_TOKEN` 鉴权”的分发闭环。

3. **开源仓滞后、Demo 瑕疵与商业宣传落差（实证观察）**
   - **仓库更新节奏**：Pricing FAQ 宣称“expect significant updates every week”（`https://shadcnuikit.com/pricing` `[高·官网一手]`），但 `bundui/shadcn-ui-kit` 公开 GitHub 仓库在 2024-10~12、2025-12、2026-10 仅有 4 波共 15 次集中提交，Issues/PR 仅 2 条（`Issue #2` 询问如何在 Codex 中接入其 MCP，`PR #1` 为外部 UI review）（`github-commits-and-issues.json` `[高·仓库一手]`）。说明**周更主要发生在付费闭源仓与官网平台**，MIT 开源仓只是年度/大版本阶段性快照。
   - **未完成占位与 Demo 细节缺陷**：2026-12-08 实机审计发现，`widgets/analytics` 与 `widgets/ecommerce` 在上线 13 个月后仍显示 `"Coming soon..."`；`hotel/bookings` 排班轴出现 `"13:00 AM"` 与 `"07:00 PM"` 混写的时制 Bug（`audit-summary.md` §6 `[高·实机采集]`）。同时免费版 `/admin` `components.json` 使用 `"style": "radix-luma"`、部分 Card 仍使用 `bg-gradient-to-t` 与默认中性色，而 Pro 官网 Dashboard v2 已切换为 `Nova` 风格且 11-23 刚经历一次极简去噪重构（`tokens-and-config.md:366`、`admin-dashboard-source.md:3833` `[高·仓库一手]`；`https://shadcnuikit.com/changelog` `[高·官网一手]`）。

---

## 3. 向 Vue 3 工作台目标项目的跨栈适配边界

> **匿名化说明**：本节经验来自一个真实的 Vue 3 + Element Plus + UnoCSS 工作台项目（下称「目标项目」）。为保护项目隐私，源码路径、内部包名、内部规则文件与品牌词均已去标识化；迁移到其它项目时，请以目标项目实情替换本节中的技术栈与 Token 名称。

### 3.1 目标项目技术底座与规范基线（只读核对）

在定义迁移边界前，先对齐目标项目的真实运行底座：

1. **核心技术栈**：**Vue 3 + Vite + Pinia + Vue Router + Element Plus + UnoCSS**；工作台应用与管理端应用按需分包。
2. **图表实情（重要发现）**：调研前默认按“迁移到 ECharts”设计，但核对目标项目源码发现，工作台应用已在统计重构中**卸载约 1.1MB 的 ECharts，改用 `@unovis/vue` + 统计图表复用模块**；管理端应用当前没有图表依赖。迁移时不能机械照搬 ECharts 指南。
3. **shadcn-vue 路线已正式放弃**：目标项目已评估并明确不引入 `shadcn-vue`（及 `reka-ui` / `presetShadcn`），保留 **Element Plus + 宿主语义 Token + UnoCSS** 的渐进治理路线。
4. **不可覆盖的四条视觉硬边界**：
   - **布局自解释**（禁止用副标题/说明行/解释性段落弥补布局）
   - **宿主品牌主题色**（语义 Token 为唯一真相源）
   - **功能零破坏与零丢失**（改造现有页面时保持完整功能与行为）
   - **存量页范围锁**（未经影响清单确认，严禁改动未点名的存量业务页）

---

### 3.2 对照矩阵一：直接复用层（架构、排版与交互语义）

| 维度 | `shadcnuikit` 实测模式 | 向目标项目迁移的直接复用方案 | 规范/源码依据 |
|---|---|---|---|
| **1. 三段式页面信息层级** | **首屏（KPI 状态带 / 实时锚点）→ 次屏（主趋势图 + 辅助摘要侧卡）→ 底层（可筛选/排序明细表）**；流程编排等极端工作流可打破三段式，改为左步骤库 + 中画布 + 右配置面板（`audit-summary.md` §3–4、§6） | 与目标项目统计页已验证的三段式骨架同构：**全局工具条 → KPI 指标带 → 主图 + 侧卡列 + 明细表**。非指标类页面按核心工作流直出画布或排班矩阵，不强套 4 KPI 卡 | 目标项目统计页结构 |
| **2. 非对称栅格与响应式配方** | 摒弃均等 12 列：`default`（3 卡 + `4:8` + `8:4`）、`ecommerce`（4 KPI + `6:6` + `4:4:4` + `7:5`）、`crm`（全宽概览 + `4:4:4` + `8:4`）、`logistics`（5 指标条 + `8:4` 地图/告警 + `4:4:4` + 全宽表）、`ai-analytics`（4 KPI + 12 全宽主图 + `4:4:4` + 12 全宽成员表）；`1024px` 下中图自动升为全宽 | 转写为 UnoCSS 或 CSS Grid（如 `grid grid-cols-12 gap-4`、`col-span-12 xl:col-span-8`、`grid-template-columns: 2.2fr 1fr`）；保持 4px 物理间距节奏，避免右侧栏折叠后卡片错位 | `audit-summary.md` §3–4 |
| **3. KPI 数字对齐与层级梯度** | 全部 KPI 与表格数值列强制 `tabular-nums`，标题 `14px/400~600` vs KPI 主值 `24px~30px/600`（`tracking-tight`），避免数据跳动 | 沿用项目已有的等宽数字样式与字号梯度；大数字字距收紧；**涨跌指标必须带对比参照**（如 `+12% 较上月`，禁止孤立 `+12%`） | 目标项目全局样式与 `DESIGN.md` 约定 |
| **4. 图表类型映射决策树** | • 时间序列双/单指标对比 → Area/Line<br>• 多类别占比与渠道分布 → Horizontal Bar / Stacked Bar / Donut<br>• 单指标目标达成率 → RadialBar / 细 Progress Bar<br>• 地理分布 → 地图气泡 + 排名列表<br>• 个体/明细比较 → Table + 行内进度条/徽章 | 保留**问题→图表形态**决策树本身；落实项目去 AI 味规则：**单图控制在 1–2 个核心系列（或主次视觉分化）+ 低饱和网格 + 等宽标签**，禁止彩虹柱、发光条与卡片全塞装饰性 sparkline | 目标项目统计图表规范 |
| **5. 空间分组与快捷键体系** | 侧栏语义分组（`Dashboards / Apps / AI Apps / Pages`）；`Ctrl+K` / `Cmd+K` 全局 Command Palette；图表卡内局部维度/时间周期分段 Tabs | 复用**信息分组心智**（主导航按工作流频次与域分组、局部筛选紧贴受控图表/列表）；快捷键迁移须**与现有应用热键避让**，统一走现有全局快捷键注册表，不直接引入 `cmdk` React 库 | `audit-summary.md` §5 |

---

### 3.3 对照矩阵二：必须拦截与改写的框架/品牌边界（硬规则红线）

#### 边界 1：色彩、表面材质与主题体系（100% 拦截重构）

| 拦截项 | `shadcnuikit` 原始做法（证据） | 目标项目硬规则冲突 | 强制改写目标 |
|---|---|---|---|
| **Neutral / Zinc / OKLCH / Lab 裸色** | `globals.css:424-503` 使用 `--base-50..1000` 与 `oklch()` / `lab()` 无色相黑灰主题（`--primary: oklch(0.205 0 0)`） | 违背目标项目禁止硬编码颜色与「宿主品牌 Token 为唯一真相源」的规则 | 全面映射至宿主品牌的语义 Token：主操作/激活态、协同/AI 助手、页面/卡片/浮层背景阶差分别取对应语义变量 |
| **硬编码 Tailwind 色类** | 捕获页面大量使用 `bg-emerald-600`、`bg-emerald-500/10`、`text-green-600`、`bg-rose-500/10`、`bg-amber-500`、`bg-blue-500`、`bg-violet-500`（`ai-analytics.md:136-152`、`affiliate.md:109-124`、`workflow-automation.md:106-118`） | 暗色模式无法自动对齐对比度规范，且绕过品牌 Token 单一数据源；同时不满足 ≥ 4.5:1 的无障碍要求 | 消费项目 UnoCSS 主题色与宿主语义变量；状态语义用 `--success` / `--warning` / `--danger` / `--info`，并配合 **color + icon + text 三重规则**；统计系列严格消费图表色 Token |
| **渐变卡片、发光与毛玻璃** | `section-cards.tsx` 使用 `bg-gradient-to-t from-primary/5 to-card`；部分卡片圆角 `14px`（`audit-summary.md:47`）；`menuColor: default-translucent` | 违背项目**反玻璃拟态与去 AI 味**规范：禁渐变底卡片、禁彩色发光、禁日常 `backdrop-filter`；圆角应收敛到有限刻度 | 卡片表面使用纯实底背景 + `1px` 边框 + 有限圆角；层次由克制的阴影档位表达，仅选中态可按 Token 审批使用强调阴影 |
| **暗色模式硬编码与低对比度** | 社区买家实报 “a lot of small bug on the dark mode”（`Reddit 2026-02-28`）；`globals.css` `--chart-1..5` 在 `.dark` 下未反转（`audit-summary.md:34-38`） | 暗色模式下正文与 placeholder 必须 ≥ 4.5:1、输入框边框 ≥ 3:1 | 复用目标项目已校验的暗色语义 Token（文本、边框、选中态叠加）；严禁组件级写死 `dark:bg-*` 原色 |

---

#### 边界 2：「布局自解释」冲突拦截（`CardDescription` 副标题清洗机制）

实证统计表明，`shadcnuikit` 的展示型 Dashboard 高度依赖 `CardDescription` 填充卡片视觉高度与解释语义——**这是向目标项目落地时最隐蔽、也最必须严厉拦截的冲突点**：

- **全量页面高频出现**：`ai-analytics` **12/12 张卡片**全部挂有 `CardDescription`（如 `"Input and output token volume across your workspace"`、`"Share of total cost"`、`"Top contributors by token volume"`）；`default` **6/6**（如 `"See recent payments from your customers here."`、`"Your exercise minutes are ahead of where you normally are."`）；`affiliate` **7/7**；`logistics` **7/7**；`ecommerce` **7/11**；`finance` **6/10**。
- **目标项目真实先例**：某统计页在改造时移除了画布级页头（标题、范围与自动结论行），注释指出：这些信息与下方工具条 / KPI 维度带完全同源重复，且无独占信息，占用约 46px 纵向空间。

**落地判定矩阵（遵循目标项目「布局自解释」硬规则）**：

| `shadcnuikit` `CardDescription` 原型实例 | 分类性质 | 裁决与改写动作 |
|---|---|---|
| `"See recent payments from your customers here."`<br>`"Input and output token volume across your workspace"`<br>`"Track and manage your upcoming tasks"`<br>`"Top contributors by token volume"` | **纯解释性/填充性副标题**（重复标题语义或解释组件怎么用） | **彻底删除**。标题（如「最近收款」「每日 Token 消耗」「成员用量」）+ 内部列头/图例本身即可自解释 |
| `"Your exercise minutes are ahead of where you normally are."` / `"Trending up this month"` | **冗长口语化状态总结** | **删除句式**；若确有对比数据，降格为精确带参照指标值（如 `+24% 较均值`） |
| `"28 Oct - 24 Nov 2026"` / `"9,072 clicks, last 30 days"` / `"5 open · 1 critical"` / `"Total Tokens Generated"` | **伪装成副标题的必要字段标签或筛选作用域** | **拆出并结构化**：<br>• 时间/范围作用域 → 收敛到全局或卡片工具条日期控件，或右上角静默徽章<br>• 简短字段名 → 直接作 KPI 卡的唯一字段标签（只保留字段名 + 数字 + 趋势） |
| 错误/空态引导、合规提示、不可逆删除确认 | **必要信息例外** | **必须保留**（目标项目设计规范显式豁免范围） |

---

#### 边界 3：技术栈、组件原语与工程硬约束映射表

| 层级 | `shadcnuikit` 原始栈 | 目标适配 / 拦截规则 | 目标项目实证约束与落地规范 |
|---|---|---|---|
| **框架与构建** | Next.js 16 (App Router) + React 19 + RSC | **Vue 3（`<script setup lang="ts">`）+ Vite + Pinia** | 剥离 `'use client'`、RSC、`next/link`、`next/image`；路由与模块按需懒加载分包，禁止引入重型三方运行时污染首屏 chunk |
| **CSS 原子化引擎** | Tailwind CSS v4 (`@tailwindcss/postcss`, `@theme inline`, `tw-animate-css`) | **UnoCSS `presetWind4`** | UnoCSS 配置保持单一来源，禁止子包独立配置；已显式关闭 `preflights.reset` 避免与 reset 双重叠加；**禁用 `tw-animate-css` 与未知 CSS 变量简写动态规则** |
| **基础 UI 组件** | shadcn/ui（Radix UI + Base UI 双原语 + `cmdk` + `vaul`） | **Element Plus（已否定 `shadcn-vue` 方案）** | 组件尺寸统一由根组件全局配置控制，**严禁业务组件硬编码 `size`**；避免从内部共享包根 barrel 导入，共享工具与请求客户端走显式子路径或统一导出层；Command Palette 若需实现，基于 `ElDialog` + 输入过滤 + 键盘监听自建或按需封装，不引入 `shadcn-vue` / `reka-ui` |
| **数据表格** | TanStack Table v8（Headless + FlexRender） | **既有表格组件；严禁在未确认底座选型时混用新表格组件** | 若目标项目已有统一表格底座，存量保持现状；**禁止在未获确认的情况下新增第二种表格组件用法**；新建数据密集表格页须待底座选型独立立项后再落码，轻量展示场景评估 `ElTable` 时提前与维护者确认 |
| **数据可视化图表** | Recharts `3.8.0`（声明式 JSX 图表组件 + `RadialBarChart`） | **双轨兼容：ECharts 通用映射 vs `@unovis/vue` 现网实情** | • 若目标端采用 **ECharts**：将 Recharts 的 `AreaChart/BarChart/PieChart/RadialBar` 映射为统一 option 工厂，**禁止在 option 中硬编码 hex**，渲染时通过 `getComputedStyle` 读取图表/文本/分隔线语义变量并响应 `.dark` 切换重绘<br>• **若目标项目工作台已用 `@unovis/vue`**：优先复用 `@unovis/vue` + 统计图表复用模块，避免引入 1MB 级平行图表栈造成双引擎包体膨胀 |
| **动效与交互细节** | Motion + Framer Motion 弹簧、`transition-all` | **项目全局缓动 + `motion-v`（仅在需要时）+ 克制动效规范** | 禁 `transition-all`、禁卡片 `hover:scale` 夸张放大、禁无动量交互过冲弹簧（采用临界阻尼无过冲曲线或 `ease-out`）；仅动画 `transform`/`opacity`；Popover/菜单 `transform-origin` 锚定触发源；响应 `prefers-reduced-motion` 为短淡入淡出（150–200ms），不全局 `0.01ms` 灭杀 |
| **表单校验与 HTTP** | React Hook Form + Zod / Formisch + Valibot、`fetch`/本地 JSON | **Element Plus `ElForm` rules / 自定义校验 + 项目统一请求客户端** | 禁止业务代码直接使用 `axios`；接口路径与类型定义遵循项目既有约定；推行**即时内联校验**（报错写清问题与恢复路径），不堆到提交时弹窗轰炸 |
| **中文工程与范围守卫** | 英文占位符、长英文标签、`lucide`/`tabler` 混用、Demo 跨页链接 | **简体中文全覆盖 + 功能零破坏零丢失 + 存量页范围锁** | 所有按钮/状态/空态改为直指内容的简体中文，禁用“赋能/一站式/无缝/AI 驱动 ✨”等 AI 腔；图标统一用项目既有图标库并保持同界面框宽；严格锁定改造范围，未经影响清单确认禁改未点名存量业务页；涉及存量改造先盘点功能保护清单与单测守卫，零丢失交付 |

---

## 4. 可直接落地的最小迁移流程建议（Checklist）

1. **只取骨架不取皮**：从 `shadcnuikit` 对应行业页面提取**信息层级（首屏锚点→次屏分布→底层明细）**与 **Grid 配比**，写成纯逻辑规格；跳过 JSX/Tailwind 颜色/文字。
2. **清洗文案与副标题**：按第 3.3 节「布局自解释」表逐条删除 `CardDescription` 冗余解释语，仅保留必要字段标签与带参照变化量。
3. **语义色与 UnoCSS 对齐**：仅用目标项目 UnoCSS 主题暴露的语义类名及宿主 Token 变量，并运行项目类型检查与静态检查，验证无硬编码违规。
4. **图表与表格底座确认**：若目标项目工作台沿用 `@unovis/vue`，则复用统计图表复用模块；涉及新表格时先确认表格底座选型，避免混用。
5. **真机双主题与最小窗口验收**：在亮/暗双主题及 `900×600` / `1024×900` / `1440×900` 视口实测对比度（≥ 4.5:1）、CJK 长文本防溢出与键盘可达性。

---

## 和先验不一样的地方

对照盲写先验快照 `references/research/00-prior.md`，本轮实证调研识别出以下 **6 项** 实质增量结论：

1. **【推翻】并非“所有行业看板都是 4 KPI + 1 图 + 1 表的换皮壳子”**  
   实机与 DOM 采样证明，至少在 2026 年后期推出的垂直看板中出现了显著的拓扑与工作流分化：`workflow-automation`（0 Cards / 0 Charts / 0 Tables）彻底抛弃统计卡片改用节点流画布+左右步骤栏；`hotel/bookings` 是房间×时段排班矩阵；`logistics` 采用 5 指标顶栏 + `8:4` 实时地图/告警面板；`real-estate/filter` 为左侧 320px 筛选栏+房产画廊。不过传统分析类看板（`ecommerce`、`ai-analytics`、`project-management`）仍保留了较明显的“顶栏 KPI + 多图 + 底部表格”家族特征。

2. **【推翻】并非“只绑定 Radix UI + Tailwind v3 且无主题定制能力”**  
   仓库源码与官网均证实，`shadcnuikit` 已随 2025 年底至 2026 年初的升级全面切入 **Tailwind CSS v4**（`@theme inline` + OKLCH/Lab CSS 变量）与 **Next.js 16 + React 19**，并在 2026 年完成了 **Radix UI (`radix-ui: latest`) + Base UI (`@base-ui/react: ^1.2.0`) 双原语兼容**（如 `Soho v2` 即基于 Base UI，且 527→1,159 组件变体保持同一套 Tailwind 标记层），还于 2026-03-29 上线了可交互的 Theme Generator。

3. **【推翻】用户项目目标栈“ECharts”与真实代码库现状存在版本代差**  
   调研前默认按背景设定“迁移到 ECharts”，但只读核对目标项目源码发现，工作台应用已在统计重构中**全面卸载了 1.1MB 的 `ECharts`，改用 `@unovis/vue`**（统计图表复用模块），而管理端应用当前无图表依赖；同时 `shadcn-vue` 接入方案也已正式废弃。迁移时不能机械照搬 ECharts 或 `shadcn-vue` 指南。

4. **【加深】“Demo 偏科与商业更新落差”有了量化与时间线实证**  
   不仅存在静态 Demo 问题，而且发现了结构性维护落差：商业版已迭代到 18 套看板、1,159 组件、Figma、Page Builder 与 MCP，但开源仓 `bundui/shadcn-ui-kit` 一年只集中同步一次（2025-12、2026-10），导致公开文档计数长期停留在 `16`；官网 `widgets/analytics` 与 `widgets/ecommerce` 在推出 13 个月后仍为 `"Coming soon..."`；`hotel/bookings` 出现 `"13:00 AM"` 时制错乱；社区实付买家明确吐槽页面耦合过重与暗色模式小 Bug。

5. **【新增】从“单纯 UI 套件”转向“AI 编排基础设施”与“极简去噪回摆”的 2026 年演进趋势**  
   `shadcnuikit` 在 2026 年的核心增量不再只是堆页面数量，而是依次补齐 **Registry + MCP Server（2 月）→ Theme Generator（3 月）→ Page Builder（9 月）→ Figma 同步（10 月）→ 8 套 Design Skills（11 月）**；与此同时，2026-11-23 的更新主动将 100 个看板块与 33 张 Stat Cards 从早期重装饰风格回调为“更平静的极简风（小字号、分割行、细进度条、圆点徽章）”，反而从侧面印证了目标项目“去 AI 味 + 布局自解释”方向的合理性。

6. **【新增】`CardDescription` 泛滥构成向目标项目迁移的第一大隐形语义冲突**  
   先验仅关注色彩和网格密度，实测却发现 `shadcnuikit` 几乎每张卡片都挂有一句 `CardDescription`（`ai-analytics` 12/12、`default` 6/6、`affiliate` 7/7、`logistics` 7/7），而目标项目在设计系统规则文档与统计页中将「布局自解释（禁装饰性副标题）」设为最高硬边界之一，必须在组件映射前设立显式清洗关卡。

---

## 信息不足的维度

以下维度在当前公开抓取与只读核对中仍缺乏直接一手实证，标注为未核验，后续如需深入实施建议按需补充：

1. **Pro 闭源仓内部源码组织与目录耦合度**：本次仅获取免费版 `bundui/shadcn-ui-kit` 源码快照及线上 SSR/DOM 渲染结果，无法直接阅读 18 套 Pro 看板与 17 个 Web Apps 的 TSX 源码，因此 Reddit 买家所称“walls of html / 缺少抽象复用”在 Pro 最新 `v2`（2026-08）及极简重构（2026-11-23）后是否已改善，尚无法源码证实。
2. **Radix UI 与 Base UI 在复杂组件中的具体差异实现**：已证实 `package.json` 同时引入了双原语且官方宣称同套 Tailwind 类名兼容，但具体组件（如 Dialog / Combobox / Select）内部是分目录维护双份文件还是通过适配层切换（如 `asChild` vs `render` prop），在免费仓 `components/ui/` 的全量 diff 层面尚未逐个文件审计。
3. **非统计类复杂面板的全量暗色模式实机对比度审计**：目前 `audit-summary.md` 已读取 `/dashboard/default` 的 `:root` vs `.dark` Token，但尚未在 `ego-browser` 中对全部 18 套看板在 `.dark` 状态下逐一跑完 WCAG 对比度与渲染缺陷扫描（社区 2026-02 提及的暗色小 Bug 是否已在后续修复未证实）。
4. **`bundui.io` 与 `shadcnuikit.com` 更早期（2024 年 5–8 月）的精确上线日期**：可证实 GitHub 仓库创建于 2024-08-05/08-15、X 注册于 2024-05、官网首版记录为 2024-09-24，但 2024 年中 `bundui.io` 最早内测/上线日及从 `bundui` 独立出 `shadcnuikit.com` 域名的早期商业决策记录缺一手公开归档。
5. **MCP Server 内部检索与 Page Builder 导出代码的实测质量**：已核对官网文档与接入命令（`https://shadcnuikit.com/api/mcp`），但未持有付费 `API_KEY` 进行真实 MCP Tool 调用（`search_catalog`、`plan_page`、`get_dashboard`）与 Next.js `.zip` 导出代码质量实测。
