# 外部评价、真实批评、短板局限与主流竞品横向对比（04-external-views.md）

> **调研立场（防粉丝滤镜声明）**：本底稿严格剥离 `shadcnuikit.com` 官网的营销宣传口径，将**外部独立声音**（社区真实反馈、第三方测评与竞品对比）与**仓库源码 / 实机采集一手证据**严格分栏核验。所有结论均标注来源 URL 与可信度评级（`一手` / `二手交叉印证` / `单一二手`），严禁将演示壳外观直接等同于企业生产就绪度。

---

## 一、外部独立声音、真实批评与商业模式争议

### 1.1 正面声音的真实构成与营销样本偏差

- **官网评价高度依赖创始人 X 互动回复的筛选与跨站复用**：`shadcnuikit.com` 与其定价页（https://shadcnuikit.com/pricing ，`一手`）展示的“What are people saying about the Shadcn UI Kit?”板块，全部由回复 `@TobyBelhome` 的 X 短评（如“looks really clean”“Sleek UI, mate!”）构成，缺乏来自独立技术长评或大型工程团队的生产落地复盘。第三方模板评测站 Tailkits（https://tailkits.com/templates/shadcn-admin/ ，2026-10-25，`二手交叉印证`）在审计 Bundui 旗下姊妹站 `shadcnadmin.com` 时明确揭露：后者标注的“5.0 based on 15 developer reviews”实际上照搬了 `@TobyBelhome` 在 `shadcnuikit.com` 的同一批 X 回复，甚至其中一条评价原文就直接写了“Shadcn UI Kit”。
- **第三方盘点站仅肯定其“视觉抛光度”，同时提示免费版严重缩水**：AdminLTE 博客在 27 款免费 Shadcn 后台模板盘点中（https://adminlte.io/blog/shadcn-admin-dashboard-templates/ ，2026-09-29，`单一二手`）评价其设计抛光度和间距比例具备商业模板质感，但同时明确指出免费版仅提供一个基础后台布局、约 5+ 页面和单一配色方案，核心多看板体系被严格锁在 PRO 付费墙后。

### 1.2 付费买家的直接差评与开发者抱怨

- **Reddit `r/shadcn` 付费买家直言“如果重来不会购买”**：在作者关联账号 `u/EstablishmentOne8448` 发布于 `r/shadcn` 的推广帖下（https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/ ，2026-02-17，`一手`），已实际购买 Pro 套餐用于搭建原型的开发者 `u/CouchPartyGames` 给出 4 条具体差评：
  1. **强耦合第三方库**：页面紧密绑定特定依赖（如 `zod`、`toast` 等），削弱了原本预期“快速拼装原型”的敏捷度；
  2. **缺乏整页级 CLI 拉取能力**：“There is no cli command to quickly pull down a page and all the included components”——虽然官网文档与开源 README 大力宣传 `@shadcnuikit` CLI Registry，但免费与付费页面间存在交付割裂，买后无法像组装小组件那样一条命令拉取完整看板页及全部依赖组件；
  3. **“HTML 墙（walls of HTML）”且缺乏组件组合抽象**：页面代码被评价为大段平铺标签堆砌，除 `shadcn/ui` 原语本身外，几乎看不到高内聚的组合抽象（composition pattern）；
  4. **交付物与宣传存在时间差 / 缺口**：评论明确指出截至 2026 年 2 月“Figma files are still missing”。同帖下另有用户 `u/AdJust5676` 指出“Is not free”，`u/generatean` 质疑截图视觉与 `shadcnblocks.com` 高度雷同。
- **独立开发者对付费 Dashboard 普遍“预览惊艳、源码粗糙”的警惕**：`r/nextjs` 中关于可靠样板的讨论帖（https://www.reddit.com/r/nextjs/comments/1i39stq/looking_for_reliable_boilerplates/ ，2025-01-17，`一手`）反映了普遍痛点——很多付费后台在预览页极其光鲜，购买下载后才发现内部代码质量堪忧；该帖高赞回复未推荐任何付费 Kit，而是推荐了免费开源的 `Kiranism/next-shadcn-dashboard-starter`（https://github.com/Kiranism/next-shadcn-dashboard-starter ）。
- **Bundui 姊妹演示的工程实测缺陷**：Tailkits 对 Bundui 另一套商业产品 `shadcnadmin.com` 的实机测试（https://tailkits.com/templates/shadcn-admin/ ，2026-10-25，`二手交叉印证`）显示：在线演示表单不发送任何 POST 请求、刷新即丢失修改（无浏览器持久化），产品创建表单甚至出现“产品名称字段报错用户名校验失败（flags the product name with a username error）”的硬编码校验错位；且该付费体系中展示的 529 个组件在 53 个分类里有 43 个与 `bundui/shadcn-ui-kit` 免费 MIT 仓库的数量完全一致。

### 1.3 商业模式、定价口径与维护风险争议

- **`$79` 低门槛背后的单项目授权限制与商业边界**：
  - 官网定价页（https://shadcnuikit.com/pricing ，`一手`）与独立竞品定价横评（https://dev.to/frankspin89/shadcn-block-libraries-you-pay-for-once-11-compared-december-2026-108d ，Frank Spin，2026-12-06，`二手交叉印证`）核实：Shadcn UI Kit 主打一次性买断终身使用，**Pro 档现价 `$79`（限时折扣，划线原价 `$119`；2026 年 10 月促销期亦曾标注原价 `$129`）**，Plus（10 人）现价 `$199`（原 `$309`），Max（不限席位）现价 `$399`（原 `$619`）。
  - 虽然它在 11 个同类买断制 shadcn 付费库中入门价最低，但 **`$79` Pro 档严格限制为“1 位用户 + 1 个项目（1 project）”**（`shadcnuikit.com/pricing` 条款明确写明：“The Pro license covers one project”；`dev.to` 文章亦特别点出这一前提），团队多项目或外包接单必须升级 `$199`/`$399`；此外，授权协议严禁将付费资产用于任何开源项目、公开仓库或可视化建站器/二次模板产品，一般情况不予退款（仅在证明代码本身存在技术缺陷时破例受理）。
- **页面与区块宣传数字自相矛盾**：
  - 同一套产品在官方多个入口给出不一致的数量宣称：`shadcnuikit.com/pricing` 首屏写 **“18 admin dashboards, 640+ premium blocks, 9 templates”**，下方对比表却写 **“670+ Shadcn Blocks”**，同页 FAQ 的 Figma 介绍写 **“16 admin dashboards”** 和 **“550+ blocks”**（https://shadcnuikit.com/pricing ，`一手`）；`/blocks` 页面写 **“650+ / 655 production ready blocks”**（https://shadcnuikit.com/blocks ，`一手`）；GitHub 仓库 `README.md` 则写 **“16 admin dashboards”**、**“500+ premium blocks”** 及 Page Builder **“519 blocks”**（https://github.com/bundui/shadcn-ui-kit ，`一手`）。正如 Frank Spin 在 11 家组件库横评中指出，商业库普遍存在将变体、片段与整页混算导致数量难以横比的问题。
- **单人维护风险与“每周重大更新”宣传的严重落差**：
  - Gappsy 评测（https://www.gappsy.com/tools/shadcnuikit/ ，2026-08-07，`单一二手`）将“小型单人维护产品（single-maintainer product）导致长期支持与更新节奏存在风险”列为核心缺点。
  - 官网 FAQ（https://shadcnuikit.com/pricing ，`一手`）明确承诺 **“You can expect significant updates every week（可期待每周都有重大更新）”**；但对开源仓库 `bundui/shadcn-ui-kit` 提交历史的直接抓取（本地 `github-commits-and-issues.json` 与 https://github.com/bundui/shadcn-ui-kit ，`一手`）显示：全仓自 2024-08 创建以来公开记录仅 **15 次 Commit**、**458 Stars / 69 Forks**，且更新呈极端的脉冲空窗期——2024-12-08 提交后沉寂 **整整 1 年** 才在 2025-12-19 升级 Next.js 16，随后再沉寂近 **10 个月** 至 2026-10-06 才补交 2 次更新；唯一开放 Issue `#2`（https://github.com/bundui/shadcn-ui-kit/issues/2 ，2026-09-05）询问如何在 Codex 接入 MCP 至今 **0 回复**，PR `#1`（https://github.com/bundui/shadcn-ui-kit/pull/1 ，2026-07-12）仍挂在 Open 状态未处理。
- **在开源与企业选型讨论中的低存在感**：在 Reddit `r/shadcn` 搜寻高完成度后台或企业级后台的真实求助帖中（如 https://www.reddit.com/r/shadcn/comments/1u270e5/what_is_best_admin_panel/ 与 https://www.reddit.com/r/shadcn/comments/1vqixhc/looking_for_a_shadcn_enterprise_admin_template/ ，`一手`），社区高频点名的是 `shadcnblocks`、`Marmelab Shadcn Admin Kit` 与 `Kiranism/next-shadcn-dashboard-starter`，极少有开发者将 `shadcnuikit` 作为企业级复杂后台的首选方案推荐。

---

## 二、主流竞品与标杆横向结构对比

### 2.1 四维结构总览矩阵

| 对比维度 | `shadcnuikit`（Free + Pro） | 官方 `shadcn/ui` Blocks (`dashboard-01` / `sidebar`) | 开源标杆 `satnaing/shadcn-admin` & `Kiranism` | 企业重型框架 `Ant Design Pro` / `Element Plus` 后台 |
|---|---|---|---|---|
| **代表源与热度** | `bundui/shadcn-ui-kit`（458★，MIT 开源版 + Pro `$79` 起） | `shadcn-ui/ui` 官方免费开源（`dashboard-01` 等） | `satnaing`（17,142★，MIT）；`Kiranism`（7,337★，MIT） | Ant Design Pro `ProTable`/`QueryFilter`；Element Plus `el-table`/`el-form` |
| **技术栈与原语** | Next.js 16 + React 19 + Tailwind v4 + Radix & Base UI 声明 | React + Tailwind v4 + Radix / Base UI（CLI 分发） | `satnaing`: Vite + TanStack Router；`Kiranism`: Next 16 + Base UI + TanStack Query/Form | React（Antd）或 Vue 3（Element Plus），独立于 shadcn 体系 |
| **免费版实际完成度** | **极低（引流壳）**：`/admin` 主页几乎直抄官方 `dashboard-01`，多处空回调与 `#` 死链 | **高（纯基准积木）**：完整提供无套壳参考实现，不含商业业务幻觉 | **极高**：`satnaing` 含完整多页与 RTL；`Kiranism` 含全栈 SSR+鉴权+CRUD 闭环 | **全量免费开源**：全部企业表格、查询表单与校验器开箱免费 |
| **目录与代码组织** | `app/(landing)` 展示站与 `/admin` 混置；付费页被买家批为“walls of HTML” | 扁平模块化 Block（`app/dashboard` + `components/*`），便于逐文件拆走 | **Feature-based 域隔离**（`src/features/*` / `features/*`），API/Schema/UI 高内聚 | 标准中后台工程分层（`services/` + `pages/` + Schema 驱动表格列配置） |
| **企业数据流闭环** | 纯前端静态 JSON，缺异步 Loading/Error/Empty 闭环，多页同数据串台 | 静态 `data.json` 演示，明确界定为 UI Block 而非全栈框架 | `satnaing` 纯客户端路由；`Kiranism` 完整提供 `HydrationBoundary` + `nuqs` + Zod Mutation | 原生托管 `request(params, sort, filter)` 分页/排序/筛选/异常与缓存 |
| **多维筛选与宽表控制** | 零散 Popover/Tabs，无固定列、无密度档位、无折叠条件栏 | 仅基础视图切换 Tabs + 列显隐 + 拖拽行示例 | `Kiranism` 支持 URL 同步搜索/筛选/排序/分页（TanStack Table + `nuqs`） | **降维打击**：`QueryFilter` 自动折叠/布局，`fixed` 固定列，`density` 三档切换 |
| **CJK 长标签与断行** | 仅面向英文短词设计，窄卡（`298~350px`）与固定行下极易折行挤压 | 英文基准示例，需业务方自定断点与截断策略 | `satnaing` 强于 RTL 双向布局；CJK 长标题需自行加 `truncate` | **原生级完备**：`labelWidth: 'auto'` 自适应标签、`show-overflow-tooltip`、两端对齐方案 |

---

### 2.2 分对象深度拆解：多了什么、冗余了什么、真实差距在哪

#### 1. 对比官方 `shadcn/ui` Dashboard Blocks（`dashboard-01` / `charts` / `sidebar`）
- **官方基线事实**：官方 `dashboard-01` 于 2025-03-18 合入 `shadcn-ui/ui`（https://github.com/shadcn-ui/ui/commit/516ed3d17ed6461ae3e9e13eb292db4768114895 ，`一手`；预览 https://ui.shadcn.com/view/new-york-v4/dashboard-01 ，`一手`），由 `SectionCards`（4 张 KPI 卡：`Total Revenue $1,250.00`、`New Customers 1,234`、`Active Accounts 45,678`、`Growth Rate 4.5%`）、`ChartAreaInteractive`（`Total Visitors` `2024-04-01..06-30`）、`DataTable`（`data.json` 含 `Cover page`/`Eddie Lake`/`Jamik Tashpulatov`）及 `SidebarInset` 组成（https://ui.shadcn.com/blocks ，`一手`）。
- **shadcnuikit 比官方多了什么**：
  1. 商业 Pro 矩阵提供了 **18 套行业皮肤化布局与业务模块组合**（含 `workflow-automation` 节点画布、`logistics` 车队调度、`hospital-management` 诊室日历、`hotel/bookings` 房态矩阵等非通用结构）；
  2. 额外打包了 17 个应用外壳（Kanban、Notes、Mail、Chat 等）、大量营销 Landing Sections、以及 Theme Generator / Page Builder 等外围工具。
- **shadcnuikit 冗余与“伪增量”在哪里**：
  - 将本地 `admin-dashboard-source.md`（`一手`）与官方 `dashboard-01`（https://github.com/shadcn-ui/ui/blob/HEAD/apps/v4/registry/new-york-v4/blocks/dashboard-01/page.tsx ，`一手`）逐行核对发现：**`bundui/shadcn-ui-kit` 的免费 `/admin` 首页几乎完全照搬官方 `dashboard-01`**——数据文件 `app/admin/(dashboard)/data.json`、4 张卡片文案与数字（`$1,250.00` / `45,678`）、图表日期与数据（`2024-04-01..06-30`）、甚至官方 `data-table.tsx` 中那 3 个未填充的虚线占位 `<TabsContent>`（`past-performance`、`key-personnel`、`focus-documents`，`admin-dashboard-source.md#L3382-L3396`）和未使用的 `navClouds` 数据结构（`#L2377-L2424`）都原样保留，仅将 H1 改为 `Welcome Toby` 并在 `SiteHeader` 和 `Sidebar` 底部塞入 `Get Pro` / `Bundui` 引流链接（`#L2425-L2441`, `#L3955-L3964`）。
  - 在线付费展示页 `/dashboard/default` 则直接套用了官方早期 `cards` 示例的组合（`Total Revenue $15,231.89`、`Subscriptions +4,850`、`Sofia Davis` 聊天框、`Exercise Minutes`、`Payment Method` 表单）（`dashboards/default.md`，`一手`）。这意味着**最基础的“免费样板”并非自研工程资产，而是官方免费 Block 的改名导流页**。

#### 2. 对比社区开源标杆：`satnaing/shadcn-admin` 与 `Kiranism/next-shadcn-dashboard-starter`
- **`satnaing/shadcn-admin`**（https://github.com/satnaing/shadcn-admin/ ，17,142 Stars，MIT，`一手`）：
  - **代码与功能优势**：纯 Vite + React + TanStack Router，采用清晰的 `src/features/*` 业务域分层目录（`auth`、`dashboard`、`users`、`tasks`、`chats` 等）；免费提供 10+ 完整后台页面、全局搜索命令面板，以及专门改造过 10+ shadcn 原语的 **原生 RTL（从右到左）支持**。
  - **短板对照**：仅限客户端 SPA、无后端数据层，且因定制 RTL 修改了 `scroll-area`/`sidebar`/`table` 等组件，通过 shadcn CLI 升级需手工合并。即便如此，其免费完整度和目录可维护性仍远胜 `bundui/shadcn-ui-kit` 免费仓库。
- **`Kiranism/next-shadcn-dashboard-starter`**（https://github.com/Kiranism/next-shadcn-dashboard-starter ，7,337 Stars，MIT，`一手`）：
  - **代码与功能优势**：同样采用 Next.js 16 + React 19 + Tailwind CSS v4 + Base UI 原语，但定位直指“反演示壳”的真实生产起点——内置 **TanStack React Query SSR（`HydrationBoundary` + `useSuspenseQuery`）**、**`nuqs` URL 参数同步搜索/筛选/排序/分页**、**TanStack Form + Zod 真实创建/更新与缓存失效**、**Clerk 多租户组织/计费与 RBAC 菜单权限过滤**、**Sentry 错误追踪**及**一键剥离多余示例的清理脚本**，且采用高内聚的 `features/*` 模块化结构。
  - **短板对照**：强绑定 Clerk 鉴权与较激进的工具链（OxLint/Oxfmt），若企业使用自建 SSO/JWT 需剥离替换 Clerk 钩子。但对比 `shadcnuikit` 将所有页面与组件库强绑定 Next.js Showcase 站点、缺乏数据请求与真实状态流的设计，`Kiranism` 在**企业可改造性与真实交互工程化**上处于完全不同的维度。

#### 3. 对比高密度企业后台：Ant Design Pro 与 Element Plus 运营后台
- **参考源**：Ant Design Pro `ProTable` / `QueryFilter` 文档（https://pro-components.antdigital.dev/en-US/components/table/ 、https://pro-components.antdigital.dev/en-US/components/query-filter.html 、https://pro-components.antdigital.dev/components/table/api.html ，`一手`）、Ant Design `Table`（https://ant.design/components/table/ ，`一手`）及 Element Plus `Table` 文档（https://element-plus.org/en-US/component/table.html 、https://element-plus.org/zh-CN/component/table.html ，`一手`）。
- **`shadcnuikit` 在 5 项企业实战刚需上的真实短板**：
  1. **多条件组合筛选栏**：`QueryFilter` 原生支持 24 栅格断点排版、`defaultCollapsed` 超出自动收起、“展开/收起”隐藏字段计数、与表格 `request` 自动联动及 `LightFilter` 轻量切换；`shadcnuikit` 的看板表格上方通常只有 1 个输入框或 1 个静态 `Filters` 按钮（`payment-transactions.md`、`real-estate-list.md`），唯一带多条件卡片的 `real-estate/filter`（`real-estate-filter.md`）则硬占左侧 `320px` 固定宽，既不能折叠也不能复用到普通密集列表页。
  2. **定宽表格列与固定列机制**：`Element Plus` `el-table-column` 与 `Antd Table` 原生支持 `fixed="left" | "right"` 锁定主键列与操作列、精确 `width` 与 `min-width` 比例分配、`scroll.x` 容器协调及固定表头；`shadcnuikit` 仅在原生 `<table>` 上叠 TanStack Table，全量抓取的 27 个页面（含未入 sitemap 的 `affiliate`）和免费版 `/admin` 源码均**无固定首尾列、无列宽拖拽、无吸顶表头契约**，遇到 10~20 字段的企业订单/对账宽表极易出现错行或无序横向溢出。
  3. **操作密度与密度切换（Density）**：`ProTable` 工具栏原生提供 `options.density`（Default/Middle/Compact 三档一键切换）、列显隐持久化（`columnsState`）与全屏模式；`Element Plus` 通过 `<el-config-provider :size>` 全局统一控制表单、按钮与表格行高；`shadcnuikit` 卡片固定 `14px` 大圆角、头部/卡片内垂直留白偏松（`p-4`/`gap-3`/`gap-4`），缺乏高密度业务（监控、流水核对、批量审核）所需的紧凑档位与行内批量操作工具栏设计。
  4. **表单/详情/异步联动闭环**：企业后台依赖“列表查询 → 抽屉/弹窗表单 → 校验提交 → 错误回显 → 列表刷新”闭环（`ProTable.request` 与 `ModalForm`/`DrawerForm` 原生托管 Loading 与重查）。`shadcnuikit` 在实测中所有列表均为硬编码前端数组；开源仓库中 `/admin/users` 表格的 `Status`、`Plan`、`Role` 三个筛选器 `onSelect` 全是空函数（`admin-dashboard-source.md#L1325,#L1359,#L1393`），行菜单 `View user`/`Delete` 无回调，`ProfileForm` 提交函数 `onSubmit` 为空（`#L852`），`Add New User` 与 `Settings` 子标签链接均为 `#`（`#L719-L733,#L1932`）。
  5. **CJK 中文长标签适配与溢出控制**：英文后台字段名与按钮极短（如 `MRR`、`EPC`、`Role`、`Status`），但在中文企业后台中常见 6~12 字业务标题与长表单标签（如“累计核销优惠券金额（元）”“跨主体审批流转状态”）。`Ant Design Pro` 与 `Element Plus` 原生提供 `labelWidth: 'auto'` / `label-width="auto"` 自动对齐异长中文标签、`show-overflow-tooltip` 单元格单行省略悬浮提示；`shadcnuikit` 缺乏长标签自适应策略与全局单元格截断规范，且在 `1024px` 视口下部分卡片仅剩 `298px~350px` 宽（`audit-summary.md#L133`），一旦替换成中文双行标题极易撑高卡片或挤碎数字对齐。

---

## 三、本地 `sources/` 一手实测缺陷、自相矛盾与粗糙痕迹汇总

以下缺陷均直接观测自本项目 `references/sources/` 下的实机抓取、DOM 几何审计与仓库源码快照（可信度均为 **`一手`**）：

1. **线上公开路由仍挂着 `Coming soon...` 空壳占位**
   - 证据：`references/sources/dashboards/widgets-analytics.md#L84`、`widgets-ecommerce.md#L84`、`browser-audit/audit-summary.md#L262,#L268,#L279`。
   - 事实：`https://shadcnuikit.com/dashboard/widgets/analytics` 与 `/dashboard/widgets/ecommerce` 在线上返回 HTTP 200（HTML 约 196 KB），但客户端水合后主区域仅渲染 `Widgets Ready-made cards you can drop into any dashboard. Fitness E-commerce Analytics Coming soon...`，仅有 `widgets/fitness` 渲染了 11 张真实卡片。
2. **README、Command Palette 与 Sitemap 三套页面数量口径打架**
   - 证据：`repo/tokens-and-config.md#L60,#L99`、`browser-audit/audit-summary.md#L272`、`dashboards/_index-matrix.md#L3`、`dashboards/affiliate.md#L1-L4`。
   - 事实：开源 `README.md` 宣称全套包含 **16** 个 Admin Dashboards；线上按下 `Ctrl+K` 打开的 Command Palette 菜单列出 **18** 个 Dashboard（含 `Affiliate`）；官网 `sitemap.xml` 采集矩阵（`_index-matrix.md` 共 26 页）**漏收了 `/dashboard/affiliate`**，但直接访问 `https://shadcnuikit.com/dashboard/affiliate` 可正常返回 HTTP 200 并渲染 7 张完整业务卡片（甚至页面标题写着 `Welcome back, Toby`，邮箱写着 `hello@tobybelhome.com`）。
3. **多看板跨页复制同一占位数据与跨行业文案穿帮**
   - **`$15,231.89` 与 `$45,231.89` 跨看板复用**：`/dashboard/default`（Total Revenue）与 `/dashboard/ecommerce`（Revenue）显示完全相同的 `$15,231.89`；`/dashboard/project-management`（Total Revenue）显示 `$45,231.89`——均为沿用 shadcn/ui 早期官方示例数字（`audit-summary.md#L52,#L63,#L109`，`default.md#L135`，`ecommerce.md#L153`，`project-management.md#L151`）。
   - **付款表与线索表完全共用同一批虚构客户数据**：`/dashboard/default` 的 `Latest Payments` 表格与 `/dashboard/crm` 的 `Leads` 表格，除了列头把 `Email` 拆成 `Company/Source` 外，7 行数据的**姓名、邮箱、金额与状态完全一致**（`Kenneth Thompson / ken99@yahoo.com / $316.00 / success`、`Abraham Lincoln / abe45@gmail.com / $242.00 / success`、`Monserrat Rodriguez / monserrat44@gmail.com / $837.00 / processing`、`Silas Johnson / $874.00`、`Carmella DeVito / $721.00 / failed`、`Maria Garcia / $529.00`、`James Wilson / $438.00`），且这批邮箱与金额原本即复制自 `ui.shadcn.com` 官方 `DataTableDemo`（`default.md#L135`、`crm.md#L137`）。
   - **项目管理看板串入房产经纪与访客统计文案**：`/dashboard/project-management` 的 `Team` 卡片展示 `Avg. quotes 730` 与 `Avg. agent earnings $2,309`（销售/房产代理指标误植）；同页 `Project Efficiency` 柱状图副标题竟写着 **`Visitors by month, January to May`**（流量图直接复用未改描述）（`project-management.md#L28,#L151`）。
   - **Mock 时间与逻辑硬伤**：
     - `/dashboard/hotel/bookings` 排期矩阵表头存在不存在的 **`13:00 AM`**（紧跟在 `12:00 AM` 之后），下方预约时段又写着 `07:00 PM - 08:00 PM` 及反向跨天的 **`11:00 PM - 12:00 PM`**（`hotel-bookings.md#L93`、`audit-summary.md#L248,#L280`）。
     - `/dashboard/ai-analytics` 两张独立卡片（`Additional Tokens` 与 `Usage by Model`）同时出现完全相同的格式错别字 **`( 23$ )`**（美元符号后置且数字雷同），与同页其余 `$245.80` 前置写法冲突；且同页数字严重矛盾——顶部 `Cost` 卡片为 `$245.80`，中段 `Cost Breakdown` 4 项相加仅 `$97.61`，底部 `Member usage` 5 人合计却达 `$5,171.30`；顶部总消耗 `2,450,230` tokens，底部仅 5 人合计就高达 `16.15M` tokens（`ai-analytics.md#L32-L33,#L157`）。
     - `/dashboard/hospital-management` 的 `Patient Visits by Gender`（按性别就诊统计）将 `Child` 与 `Female`/`Male` 并列为第三种“性别”；顶部总预约 `2,350`，下部 `Top Treatment` 宣称 `3,278`（而分项患者数相加仅 `2,330`）（`hospital-management.md#L182`）。
     - `/dashboard/real-estate` 顶部总营收 `$96.7M`，同页 `Sales Analytics` 4 渠道金额相加仅 `$14,137`；单栋房屋 `Cheery Castle` 列表状态写着 `24/28 Occupied`（`real-estate.md#L198`）；`/dashboard/ecommerce` 地理销量榜将 `Greenland`（格陵兰）列为全球第二大市场 `$1.20M`（`ecommerce.md#L153`）。
4. **`1024×900` 笔记本断点下侧边栏不折叠，造成主区挤压与页面高度翻倍**
   - 证据：`browser-audit/audit-summary.md#L74,#L133`、`browser-audit/computed-styles-and-geometry.json#L334-L355,#L720-L768,#L2188-L2205,#L2470-L2520`。
   - 事实：在 `1024×900` 常见笔记本视口下，左侧 `256px` Sidebar **仍保持完全展开不折叠**，导致主区宽度从 `1440px` 视口下的 `1166px` 被压缩至 **`750px`**（缩水 35.7%）：
     - `ecommerce` 顶部 4 张 KPI 卡被迫由 4 列折行成 2×2（宽度由 `271px` 变为 `350px`），中段大卡片堆叠拉长，整页高度从 `1722px` 暴增至 **`3190px`**（**+85.2%**）；
     - `hospital-management` 页面高度从 `1818px` 增至 **`2332px`**（**+28.3%**），其中 `Patients by Department` 与 `Patients with Last Procedure` 两张卡片宽度被压窄至 **`298px`**，几乎退化为手机端窄卡片。
5. **大量装饰性 `CardDescription` 膨胀与免费源码“空回调假交互”**
   - 证据：全局检索 `dashboards/` 27 个已采集页（26 个 sitemap 页 + `affiliate`）、`repo/admin-dashboard-source.md#L713-L734,#L852,#L894,#L1203-L1204,#L1322-L1408,#L1932,#L2011,#L2183,#L2246`。
   - 事实：
     - **装饰性副标题泛滥**：采集库中 18 个看板页共堆砌了 **105 条 `CardDescription`**（单页 2~12 条不等，如 `ai-analytics` 12 条、`ecommerce`/`affiliate`/`logistics`/`widgets-fitness` 各 7 条），大量属于“同义重复标题的冗余文案”（如 `Total Revenue` 配 `Revenue this month`，`Store Visits by Source` 配 `Where your visitors come from`），增加卡片竖向高度却无助于决策理解。
     - **空状态/错误态/加载态链路缺失**：全部在线看板仅依赖静态本地 JSON，缺少异步骨架屏、接口失败重试及空筛选兜底策略。
     - **免费仓库源码大量未接线与复制残留**：`app/admin/(dashboard)/users/data-table.tsx` 的 `Status`/`Plan`/`Role` 三个组合筛选浮层 `onSelect` 全为空实现 `{}`，`Checkbox` 无受控状态；行操作菜单 `View user`/`Delete` 无事件；`users/page.tsx` 的 `Add New User` 链接为 `#`；`settings/profile-form.tsx` 的 `onSubmit` 为空实现且含 `/examples/forms` 死链；`settings/layout.tsx` 4 个导航项全指向 `#`；`register/page.tsx` 导出函数仍叫 `LoginPageV1` 且提交按钮文字错印为 **`Sign in`**；`500-page/page.tsx` 函数名仍叫 `Error404`。

---

## 四、何时不要参考 / 抄 `shadcnuikit`（工程决策边界）

基于上述外部证据与一手源码审计，建立以下 **6 条“不要参考 / 必须拦截”硬边界**：

1. **做多条件复杂筛选、宽表列固定或高密度批量操作后台时，不要参考它**：遇到超过 4 个筛选字段、需要折叠/展开条件栏、超过 8~10 列需固定首尾操作列（`fixed="left/right"`）、或需要紧凑行高（Compact）与批量勾选操作条的企业后台（如订单核对、财务审批、CRM 线索库），必须直接采用 `Ant Design Pro (ProTable/QueryFilter)` 或 `Element Plus + vxe-table / 规范化数据表` 模式，切勿参考 `shadcnuikit` 的散装 `Popover` 筛选与无定宽原生表格写法。
2. **做真实数据流、异步状态闭环与权限门控时，不要参考它**：`shadcnuikit` 的看板与免费源码没有 `Loading / Empty / Error / Retry` 状态流转，也没有服务端分页、URL 参数同步、表单提交防抖及 RBAC 菜单裁剪。需要 Next.js 全栈架构参考时应直接对标 **`Kiranism/next-shadcn-dashboard-starter`**（MIT），而不是从 `shadcnuikit` 抄静态 Mock 壳子。
3. **做跨技术栈（Vue 3 + Element Plus）或自有品牌设计系统项目时，不要照搬其样式与 Token 结构**：`shadcnuikit` 强耦合 React + Next.js + Tailwind v4（`@theme inline` + `lab()`/`oklch()` 无色相中性灰阶），且所有语义色与间距依赖 Tailwind 工具类直接内联在 JSX 中（“walls of HTML”）。向 Vue + Element Plus 体系迁移时，**绝不照抄其灰阶值、Tailwind 类名或无交互组件结构**，仅可作为“特定业务域（如物流调度、流程编排、AI 监控）首屏区块编排灵感”进行概念拆解。
4. **追求低成本多项目商业复用或可控依赖升级时，不要购买其 `$79` Pro 档**：Pro 档 `$79` 严格限定“1 个项目”，多项目或外包团队需升级至 `$199` / `$399`；且整页级别缺少 shadcn CLI 一键拉取机制、长期更新主要靠单人脉冲式维护（半年~一年集中提交），不适合作为核心长期依赖底座，更不能在开源仓库中使用其付费资产。
5. **做笔记本小屏（`1024px~1280px`）常驻工作台时，不要照抄其壳层栅格断点**：`1024×900` 下 `256px` 侧边栏不自动收缩成图标态，会把主区挤窄至 `750px` 并让页面高度暴增 85%。真实企业壳层必须在 `<= 1280px`（或更早）提供自动收起/icon-rail 模式，并避免让包含图表的容器被挤压到 `< 340px` 宽。
6. **做中文（CJK）企业表单与信息密度排版时，不要照搬其卡片副标题和字号配比**：坚决拦截每张卡片硬加 `CardDescription` 解释句的习惯（违背“布局自解释”原则，删掉副标题依然能看懂的文字一律不加）；同时必须额外补齐中文表单 `label-width="auto"` 对齐、表头折行防护与单元格省略号悬浮提示（`truncate + tooltip`），不能直接套用英文短词下的窄列设计。

---

## 和先验不一样的地方

对照盲写基准 `00-prior.md`，本次外部调研与一手源码/实机审计产出以下 **6 条关键认知增量**：

1. **【推翻】并非全系“4 KPI + 1 图 + 1 表”套壳，高阶垂直看板存在真实信息架构分化**
   - 先验 1 认为多行业看板只是换文案与图标的同一网格模板。实测证明该判断仅适用于部分常规看板（如 `default` / `ecommerce` / `crm`），而高阶垂直场景（`workflow-automation` 零卡片纯节点画布、`logistics` 的 `756×680` Live Fleet 地图与右侧实时告警流、`real-estate/filter` 左栏 320px 筛选 + 房源卡、`hotel/bookings` 房间×时段二维矩阵）确实按行业核心工作流重构了首屏锚点与非对称拓扑。
2. **【推翻】底层并非停留在“Radix + Tailwind v3 强绑定”，而是已全面升级至 Tailwind v4 与双原语架构**
   - 先验 3 预判这类商业模板仍锁死 Radix UI 与 Tailwind v3。通过仓库 `package.json` 与 `globals.css` 一手核实，项目已跑在 `Next.js 16.2.6`、`React 19.2.4`、`Tailwind CSS v4.2.0`（CSS-first `@theme inline` 与 `lab()`/`oklch()` 变量）上，且同时接入了 `radix-ui` 与 `@base-ui/react`。
3. **【加深】“展示型 Demo 偏科”严重到出现大面积“空回调假交互”与算术/常识级穿帮**
   - 先验 5 仅笼统估计其生产能力偏弱、停留在静态展示层。实际查验后发现其粗糙程度远超预期：免费 `/admin/users` 三个筛选项 `onSelect={() => {}}` 纯属摆设、`ProfileForm` 提交函数为空、`register` 按钮印着 `Sign in`、线上两个 `widgets` 页面至今挂着 `Coming soon...`，且 `ai-analytics`、`hospital-management`、`project-management`、`hotel/bookings` 存在大量跨页面复制穿帮（如“Avg. agent earnings”出现在项目管理、性别分组出现“Child”、时间轴出现 `13:00 AM`、同页账目差几十倍），说明其质检重心完全偏向前台“看图下单”而非功能闭环。
4. **【加深】商业模式存在“低价单项目限制”、自相矛盾的数量营销与长周期脉冲更新**
   - 先验仅知道存在 Free/Pro 分层。结合外部买家差评、11 家竞品横评、Tailkits 对姊妹站的揭露以及 GitHub 提交记录，深度确认了其营销与交付的落差：`$79` 低价仅限单项目；官网区块/看板计数前后打架（16 vs 18、500+ vs 670+）；号称“每周重大更新”实则开源库曾断更长达 1 年与 10 个月；付费买家直接吐槽其整页缺少组合模式与整页 CLI 工具。
5. **【新增】发现“免费版 `/admin` 几乎直接照搬官方 `dashboard-01`”的真相**
   - 先验假定开源仓库 `/admin` 是 Bundui 自研代表作。通过将 `admin-dashboard-source.md` 与 `ui.shadcn.com` 官方 `dashboard-01` 源码交叉比对，确认 `/admin` 主页、数据 JSON、图表、表格乃至未完成的虚线空 Tab 和 `navClouds` 残留字段几乎原封源自官方免费 Block，仅加了个人头像和 `Get Pro` 导流按钮。
6. **【新增】实机量化暴露了“`1024px` 断点侧栏不折叠导致页面拉长 85%”及“105 条装饰性副标题膨胀”**
   - 这两点在先验中完全未被预料。`ego-browser` 实测证明 `1024×900` 视口未自动折叠 `256px` 侧栏，导致主区压窄至 `750px`、`ecommerce` 高度飙升至 `3190px`、`hospital-management` 卡片窄至 `298px`；同时 18 个页面共堆砌 105 条冗余 `CardDescription` 副标题，成为实际开发中必须剥离的噪音源。

---

## 信息不足的维度

为守住证据边界，以下 4 个维度在本次调研中**尚无足够一手实证**，后续若需评估不可凭推理补全：

1. **Pro 付费版私有仓库（18 看板 + 17 App）内部源码真实结构**：因未购买商业授权，无法逐行查看付费后台私有仓库的组件拆分、Hooks 复用率与 TypeScript 严格度；目前关于付费代码为“walls of HTML”与强耦合的判断主要依据 Reddit 已购买家 `u/CouchPartyGames` 的证词，以及公开 SSR 页面 DOM/类名特征的反推。
2. **Pro 专属 AI 工具（MCP Server / 8 Design Skills）与 Page Builder / Figma 实机交付质量**：官方在文档和定价页列出了 MCP 服务、设计技能、主题生成器和 Figma 文件，但无法实测 MCP 在 IDE 中的实际吐码准确性、Page Builder 导出工程的整洁度，以及 Figma 文件当前的真实完备度（鉴于 2026-02 买家曾反馈其缺失）。
3. **大数据量渲染性能与 WCAG 无障碍深度压测**：官网所有演示表均只有 5~16 行静态数据，未实测 1,000+ 行表格渲染卡顿、虚拟滚动表现、键盘焦点全程可达性以及 `.dark` 模式下各类细灰/彩色徽章的对比度合规情况。
4. **中文（CJK）长标签与极端字段在真实浏览器中的排布重排数据**：本次实机审计均在英文环境下采样，对 CJK 场景下的截断溢出与换行挤压风险，主要基于 `1024px` 实测窄卡片尺寸（`298px~350px`）与 `Ant Design Pro` / `Element Plus` 显式对齐机制的架构对比，尚缺注入真实中文超长业务字段后的实机回归截图。
