# 05 — 新形态 Dashboard、Widgets 原子体系与可观察设计决策实证

> **调研范围与一手证据说明**：本文基于 `shadcnuikit.com` 线上页面 SSR/RSC 解析（`sources/dashboards/*.md`、`_index-matrix.json`）、`ego-browser` Chromium 实机渲染与 Computed Styles 采样（`sources/browser-audit/round1-audit.json`、`round2-audit.json`、`audit-summary.md`），以及开源仓库 `https://github.com/bundui/shadcn-ui-kit` 配置与路由真源（`sources/repo/tokens-and-config.md`、`admin-dashboard-source.md`、`dashboard-blocks-samples.md`）。所有设计判断均落到可观察的 DOM 计数、像素几何、Tailwind 类名、文案内核与 Computed Styles 数值，不使用空泛形容词概括。

---

## 1. `ai-analytics`（`/dashboard/ai-analytics`）：面向 LLM 成本与配额治理的垂直布局重构

- **主来源**：`https://shadcnuikit.com/dashboard/ai-analytics`（[可信度：一手]；对照 `sources/dashboards/ai-analytics.md`、`sources/browser-audit/round2-audit.json`、对照基准 `sources/dashboards/website-analytics.md`）
- **实测体量（`1440×900`）**：`12` 张卡片、`10` 个图表、`1` 张数据表、`Tabs(8)` 线索（页面含 `15` 个 Tab 触发器）、`5` 个用户头像、总高度 `2002px`（末卡 `y=1616, h=386`）。

### 可观察的差异化设计决策

1. **顶部全局控件从「静态日期范围 + Export」改为「时段分段 Tabs + Export Report」，并下移 KPI 起点 `40px`**
   - 常规 SaaS 看板（`default`、`ecommerce`、`crm`、`finance`、`sales`、`website-analytics`）在 H1 右侧放置静态日期胶囊（如 `11 Nov 2026 - 08 Dec 2026`）+ `Export` 按钮，首排卡片统一始于 `y=121`（实测 `round1-audit.json`、`round2-audit.json`）。
   - `ai-analytics` 将顶部控制条升级为三档短周期实时分段 Tab（`Last 24 hours` [激活] / `Last 7 days` / `Last 30 days`）与 `Export Report` 按钮，首排 KPI 卡片起点下移至 **`y=161`**（多出 `40px` 工具栏垂直空间），贴合 AI 用量按小时/天快速波动而非按自然月复盘的监控节奏（来源：`https://shadcnuikit.com/dashboard/ai-analytics`，[可信度：一手]）。
2. **首屏 4 KPI 卡用「配额上限 / 目标基准分母」替代常规「环比增减百分比」**
   - 传统 SaaS 看板（如 `ecommerce` `Revenue +65% vs last month`、`website-analytics` `Daily active users +12.1% vs last week`）几乎全部采用「当期值 + 环比 %」。
   - `ai-analytics` 首排 4 张等宽卡（`271×141`，高度比 `ecommerce`/`project-management`/`real-estate` 的 `271×115` 高出 `26px`）将 **Token 吞吐、请求互动量、预估成本、缓存命中率**并列，并在 3 张核心卡片中直接把「环比」替换为**配额/目标分母**：
     - `Volume`（Total Tokens Generated）：`2,450,230`（`of 5,000,000`）
     - `Activity`（Total Interactions）：`14,302`（`of 18,000`）
     - `Cost`（Estimated Cost）：`$245.80`
     - `Efficiency`（Cache Hit Rate）：`68.4%`（`of 80% goal`）
   - 将 **Cache Hit Rate**（提示词缓存命中率）提升至顶排 4 KPI 之一，是因为在 LLM 业务中缓存直接决定单位推理成本与响应延迟；用 `of 5,000,000` / `of 80% goal` 锚定容量红线，则直接服务于团队额度预警而非单纯增长汇报（来源：`https://shadcnuikit.com/dashboard/ai-analytics`，[可信度：一手]）。
3. **首排 KPI 下方直接横插 `1132×401` 通栏趋势大卡，并拆解 Input/Output 与 Tokens/Cost 双维切换**
   - 对比 `ecommerce`（KPI 下方为两张 `558×329` 半宽图表卡 `Total Revenue` + `Returning Rate`）或 `finance`（三张 `367×445` 三列并排卡），`ai-analytics` 在 `y=318` 直接横插一张**占满 12 列的通栏大卡** `Daily token consumption`（`1132×401`，`lg:col-span-12`）。
   - 该卡片做出两项 AI 计费专属结构取舍：
     1. 序列拆分：`Input tokens` 与 `Output tokens` 独立双序列（因主流大模型输出单价远高于输入单价，混合总 Token 会掩盖成本驱动因素）；
     2. 双维切换：卡片内置 `Tokens` [激活] / `Cost` 维度切换 Tab，允许同一条每日时间轴（`Apr 2026` `1..29`，Y 轴 `0..1.80M`）在用量视图与金额视图之间原地切换（来源：`https://shadcnuikit.com/dashboard/ai-analytics`、`round2-audit.json`，[可信度：一手]）。
4. **中段双层 3 列矩阵：嵌套 5 档时间粒度 Tab + 成本/模型/个人基准三向归因**
   - 第 3 行（`y=736`，3 张 `367×302`）：
     - `#5 Additional Tokens`（`Avg 296.96K (23$)`）与 `#6 Usage by Model`（`Avg 5.42K (23$)`，`Claude 3.5: 26.4k tokens (23% of total volume)`）各自内嵌一套完整的 **`All / 7d / 1m / 6m / 1y` 5 档局部时间粒度 Tab**，实现局部周期下钻；
     - `#7 Requests`（`By country, last 28 days`）列出主要调用来源国家请求数（Australia `5,459`、United States `4,863`、Philippines `4,592`、United Kingdom `3,952`、Netherlands `963`），兼顾多区域流量/延迟分布。
   - 第 4 行（`y=1054`，3 张加高卡 `367×546`）：
     - `#8 Cost Breakdown`（`padding: 16px 0px 0px`）：用环图给出 `$97.61 Total` 下 `GPT-4 $51.96 (53.2%)`、`Claude 3 Opus $27.68 (28.4%)`、`Gemini 1.5 Pro $15.97 (16.4%)`、`Other/Unclassified $2.00 (2.0%)`，并附 **`View full breakdown`** 下钻按钮；
     - `#9 Token Usage`（`padding: 16px 0px 0px`）：展示趋势汇总 `339,170`（`8.3% vs last month`）与 **`View data table`** 跳转按钮；
     - `#10 Model usage comparison`（`Sarah vs team benchmark`）：罕见地引入**个人 vs 团队基准**对照条（`GPT-4o -30%`: Sarah `45%` vs Benchmark `75%`；`Deep research -18%`: `37%` vs `55%`；`Claude 3.5 -13%`: `58%` vs `71%`；`Gemini 1.5 Pro -6%`: `24%` vs `30%`），把模型偏好从全局占比细化到研发个体效率对标（来源：`https://shadcnuikit.com/dashboard/ai-analytics`、`round2-audit.json`，[可信度：一手]）。
5. **底部通栏 `1132×386` 成员成本分摊表（`Member usage`）**
   - 7 列结构：`User | Role | Requests | Tokens used | Estimated cost | Change | Actions`，将 `MC Maya Chen (Product designer)`、`NW Noah Williams (ML engineer)` 等成员的请求数、Token 消耗与预估费用全部设为可排序表头按钮（`Requests`、`Tokens used`、`Estimated cost`、`Change`），完成「团队总额 → 日级 Input/Output → 模型份额 → 个人基准 → 成员费用归因」的闭环（来源：`sources/dashboards/ai-analytics.md`、`round2-audit.json`，[可信度：一手]）。
   - **一线 Demo 瑕疵实录**：`#5` 与 `#6` 描述文案均出现 `(23$)` 美元符号后置且数值完全重复，`#2 Cost ($245.80)` 与 `#8 Cost Breakdown ($97.61 Total)` 模拟账面未对齐，且 `Model usage comparison` 中将任务型能力 `Deep research` 与基础模型并列对比。

---

## 2. `workflow-automation`（`/dashboard/workflow-automation`）：跨分组嵌套的零卡片三栏编排工作台

- **主来源**：`https://shadcnuikit.com/dashboard/workflow-automation` 及 `https://github.com/bundui/shadcn-ui-kit`（[可信度：一手]；对照 `sources/dashboards/workflow-automation.md`、`sources/browser-audit/round2-audit.json`、`sources/repo/admin-dashboard-source.md` `lib/routes-config.tsx`）
- **实测 DOM 指标（`1440×900`）**：`cardCount: 0`、`chartCount: 0`、`tableCount: 0`、`hasFlowCanvas: true`（SSR 仅见 `FlowGraph(1)`、`Switch(1)`、`Input(1)`、壳层线索 `Card(1)`）。

### 为什么在导航归入 `Apps` 分组，却在路径与视觉上呈现为看板区核心页面？

1. **路由真源与分组错位实证**：
   - 在源码 `lib/routes-config.tsx`（`sources/repo/admin-dashboard-source.md` 第 5314–5400 行）中，`Workflow Automation` 归属于 **`Dashboard Apps`** 分组末尾（紧接 `Courses` 之后）；在实机侧边栏 `sidebarLinks`（`round2-audit.json` 第 1663–1673 行）中，则渲染在 **`Apps`** 分组下的 `Social Media` 与 `Mail` 之间。
   - 但与同组其他 12 个应用全部使用 `/dashboard/apps/<slug>` 子路径不同（如 `/dashboard/apps/kanban`、`/dashboard/apps/notes`、`/dashboard/apps/mail`、`/dashboard/apps/api-keys`），`Workflow Automation` 破例占用了与 18 个行业看板平级的 **`/dashboard/workflow-automation` 一级路径**；且源码配置中其 `icon` 字段仍保留着上一条 `Courses` 复制过来的 `"BookA"`（来源：`admin-dashboard-source.md` 第 5389–5399 行，[可信度：一手]）。
   - 功能定位上它并非只读统计看板，而是包含 `Order processing` 启停开关（`Switch`）、节点拖拽编排、试运行（`Test run`）与保存（`Save`）的有状态编辑器；因此信息架构上归入 `Apps` 工具族，但因其与 AI/SaaS 自动化强绑定且直接复用统一 App Shell（256px Sidebar + 48px Header），被放到 `/dashboard/` 一级展示路径作为新形态生产力代表页面（来源：`round2-audit.json`，[可信度：一手]）。

### 为什么彻底抛弃 `[data-slot="card"]` 与 Recharts，改用三栏工作台？

1. **DAG 拓扑编辑与卡片栅格的根本冲突**：
   - 流程自动化工具的核心交互是**有向无环图（DAG）节点连线、拖拽定位与步骤参数配置**，而非多指标聚合对比。若将画布塞进 `16px` 间隔的 `rounded-xl` 统计卡片与 Recharts 图标中，不仅会割裂 `900px` 桌面首屏高度，也会让节点连线失去可操作视口。
   - 因此实机 DOM 中直接清零了 `[data-slot="card"]`（`0` 张）、Recharts（`0` 个）与 DataTable（`0` 张），以全区三栏工作台接管主区域（来源：`round2-audit.json`、`audit-summary.md`，[可信度：一手]）。
2. **三栏工作台结构拆解（以 DOM Headings 与可见文本为证）**：
   - **左栏：节点库面板（`H2: Steps` — `"Click or drag onto the canvas."`）**：
     - 配备搜索框（`Input(1)`）及三组带计数徽标的节点分类：`Favorites 2`（ChatGPT、Slack）、`Triggers 6`（Stripe Payment succeeded / Checkout completed、Webhook、Schedule、Form、Email）、`Actions 6`（Google Sheets、ChatGPT、Email、Slack、HubSpot、Delay）。支持点击与拖拽双入口。
   - **中栏：工作流顶栏 + ReactFlow 风格画布（`H1: Order processing`）**：
     - 顶栏集成状态徽标 `Active`、步骤与保存时间戳（`5 steps · Saved 2 hours ago`）、`Active` 启停 `Switch` 与 **`Test run` / `Save`** 双操作按钮；
     - 画布内置完整键盘无障碍交互提示（`"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel."` 及连线选删提示），依次串联 5 个真实业务节点：`Stripe (USD 200+ payments Trigger)` → `Google Sheets (Add row to Orders 2026)` → `ChatGPT (Summarize with gpt-4o-mini)` → `Email (Send "Your order receipt")` → `Slack (Post to #orders)`。
   - **右栏：步骤添加/属性面板（`H2: Add step` — `"Select a trigger or action to add to the workflow"`）**：形成经典的 **节点库（左）+ 拓扑画布（中）+ 步骤配置（右）** 三栏工作台（来源：`sources/dashboards/workflow-automation.md`、`round2-audit.json`，[可信度：一手]）。
3. **语义色彩策略反转**：
   - 常规看板在图表区使用低饱和单色灰阶 `--chart-1..5`（`lab(84.92%)` 到 `lab(15.20%)`），而 `workflow-automation.md` 检出的 `27` 个语义/强调色类名中集中包含 11 个高饱和实底色（`bg-emerald-600`、`bg-violet-500`、`bg-orange-500`、`bg-blue-500`、`bg-blue-600`、`bg-sky-500`、`bg-green-600`、`bg-red-500`、`bg-orange-600`、`bg-purple-600`、`bg-emerald-500`）。原因在于连接画布上必须靠第三方集成图标的品牌底色（Stripe/Slack/Sheets/HubSpot/OpenAI）让用户在毫秒级区分 Trigger 与不同 Action 类型（来源：`sources/dashboards/workflow-automation.md`，[可信度：一手]）。

---

## 3. `academy` & `file-manager`：领域业务流对主视觉与组件配比的取舍

- **主来源**：`https://shadcnuikit.com/dashboard/academy`、`https://shadcnuikit.com/dashboard/file-manager`（[可信度：一手]；对照 `sources/dashboards/academy.md`、`sources/dashboards/file-manager.md`、`sources/dashboards/_index-matrix.json`）

| 对比维度 | `academy`（`/dashboard/academy`） | `file-manager`（`/dashboard/file-manager`） |
|---|---|---|
| **首屏第一动作** | 个性化欢迎语 `Welcome back, Toby` + 内联 4 指标条（`12 / 48h / 3 / 5`）+ **2 张带 `Resume` 按钮的续学卡片** | `h1: File Manager` 右侧直接给 **`Upload`** 主操作按钮，下方即铺 **4 张文件类型容量桶卡片**（`Documents / Images / Videos / Others`） |
| **核心可视化原语** | **`Progress(10)` 占绝对主导**，压缩 Recharts 到仅 `2` 个（`Course Progress by Month` 等） | **容量环 + 双设备/用户活跃趋势图 `Recharts(3)`** + **类别分色 Progress/分布条** |
| **社交/激励模块** | 引入 **`Leaderboard` 排行榜**（`Avatar(5)` + 金银铜牌语义色 `bg-amber-100` / `bg-slate-200` / `bg-orange-100`） | 无社交排行，围绕 **空间配额（`1,232 GB used of 2 TB (60%)`、`816 GB free`）** 与 **上传审计** 展开 |
| **表格定位与配比** | 底部 `Popular Courses`（4 列：`Course name | Category | Score | Progress`，带 `Continue` 按钮与 `Filters`） | 底部采用 **`xl:grid-cols-3`（2:1 非对称）**：左 `xl:col-span-2` 放 `Recently Uploaded Files` 8 行文件表，右放 `Storage usage` 按类型统计卡 |
| **暴露的原型设计瑕疵** | **角色视角混杂**：上半区为学员个人视角（`Welcome back, Toby`、`day streak 5`、`Resume`），中段却切入教务管理视角（`Total students 1,500`、`Course status across all students`） | **分类统计不一致**：顶部 4 卡含 `Documents/Images/Videos/Others` 而省略了占 `26% (320 GB)` 的第二大类 `Audio`；同一实体在 `Storage` 卡中叫 `Photos`，在顶部和 `Storage usage` 卡中叫 `Images` |

- **取舍逻辑提炼**：
  1. **`academy` 以「断点续学 + 进度闭环」压倒宏观图表**：把常规的 4 个独立 KPI Box 压缩为 `grid-cols-2 sm:grid-cols-4` 内联条，腾出首屏黄金区展示正在学的课程模块（`Module 6 of 10 · 60% · Resume`），并用 10 处 `Progress` 组件贯穿学习路径、通过率拆解（Passing `88.0%` vs Needs support `12.0%`）、课程完成状态（30%/50%/20%）与热门课程表，显著降低认知负担以服务学习留存（来源：`sources/dashboards/academy.md`，[可信度：一手]）。
  2. **`file-manager` 以「分类桶 + 容量告警 + 传文件流水」解耦监控与网盘操作**：在 `shadcnuikit` 中同时存在 `/dashboard/file-manager`（数据监控看板）与 `/dashboard/apps/file-manager`（文件浏览应用，见 `lib/routes-config.tsx` 第 5372 行）。前者因此刻意不做文件夹树形列表，而是聚焦「当前 2 TB 配额被哪类文件吃掉（Video 42% / Audio 26% / Documents 16%）」+「桌面端与移动端传输量（`Monthly File Transfer`）」+「最近上传大文件清单（`Recently Uploaded Files`）」，并用 4 组 `bg-*-500/10` 浅底色标区分文档/图片/视频/其他文件类型（来源：`sources/dashboards/file-manager.md`、`admin-dashboard-source.md`，[可信度：一手]）。

---

## 4. `widgets/fitness` vs `widgets/analytics` & `widgets/ecommerce`：原子卡片语法与线上真实交付缺口

- **主来源**：`https://shadcnuikit.com/dashboard/widgets/fitness`、`https://shadcnuikit.com/dashboard/widgets/analytics`、`https://shadcnuikit.com/dashboard/widgets/ecommerce`（[可信度：一手]；对照 `sources/dashboards/widgets-fitness.md`、`widgets-analytics.md`、`widgets-ecommerce.md`、`round2-audit.json`、`admin-dashboard-source.md` 第 5841–5863 行）

### 4.1 真实交付缺口实证（拒绝过度美化）

1. **3 个子页中仅 1 个实际交付，其余 2 个为 `Coming soon...` 占位**：
   - 虽然左侧导航 `Pages → Widgets` 与页面内三级 Tab（`Fitness | E-commerce | Analytics`）均已上线，且 HTML/RSC 返回状态码 `200`，但实机 Chromium 渲染（`round2-audit.json` 第 1501–1549 行）与 SSR 抓取一致证实：
     - **`/dashboard/widgets/fitness`**：HTML `286,014 B` / RSC `52,453 B`，正常渲染 **`11` 张独立卡片**（SSR 线索 `Card(13)`、`Recharts(4)`、`RadialBarChart(4)`、`Avatar(4)`、`Checkbox(3)`）。
     - **`/dashboard/widgets/analytics`**（HTML `196,650 B` / RSC `28,632 B`）与 **`/dashboard/widgets/ecommerce`**（HTML `196,758 B` / RSC `28,686 B`）：实机 `cardCount: 0`、`chartCount: 0`、`tableCount: 0`，主区仅渲染 13 字占位文本 **`Coming soon...`**。
2. **源码路由配置中的拷贝遗留 Bug**：
   - 在 `lib/routes-config.tsx` 第 5841–5863 行中，`Fitness`、`E-commerce`、`Analytics` 三项全部使用不搭调的 `"ChefHatIcon"` 图标，且 `Fitness` 与 `E-commerce` 的 `searchKeys` 直接残留了上面 `Error Pages` 的 `["pages", "400", "error"]`（来源：`sources/repo/admin-dashboard-source.md`，[可信度：一手]）。

### 4.2 `widgets/fitness` 11 张原子卡片的独立度量单元设计语法

在页面定位 `"Ready-made cards you can drop into any dashboard."` 与主题子区 `h2: Ignite your momentum` + `Start workout` 下，11 张卡片按 `grid-cols-1 lg:grid-cols-2 xl:grid-cols-3` 排布，彻底不设 `Table`（`0` 张表格），每张卡片都是一枚自给自足的**单意图度量单元（Atomic Metric Unit）**：

| 序号 | 卡片标题 | 核心数据与单位 | 独立设计语法（内置子结构 / 交互 / 状态） |
|---:|---|---|---|
| 1 | **Heart rate** | `Fat burn zone · 62% of max` | 心脏分区状态标 + 内部 3 列（`grid-cols-3`：`Resting 58` / `Average 92` / `Peak 176`）+ 心率曲线图 |
| 2 | **Sleep** | `7h 32m` | 宏观时长 + 双指标锚点（`94% of 8h goal` · `96m deep` 深睡时长） |
| 3 | **Active time** | `58 min` | 单指标达成度闭环（`97% of 60 min goal` 环图/进度条） |
| 4 | **Workout timer** | `00:22:50`（`Paused`） | 实时控制态（暂停计时器，内部大字号含 `text-4xl`）+ 紧凑 3 条历史记录（`Recent runs`：`Nov 19 10.37 km` 等） |
| 5 | **Daily activity** | `Week of Nov 23 to 29` | **卡内嵌 7 天选择器（`grid-cols-7`：`Mon 23`..`Sun 29`）** + 4 项并行进度条（Steps / Active calories / Water / Mindfulness）及明确状态标签（`In progress 68%` / `Not started 0%`） |
| 6 | **Today's workouts** | `1 of 3 done · 135 min planned` | 右上角内置 **`Add`** 动作 + 3 项可勾选复选框（`Checkbox(3)`）+ 三态递进枚举（`Done` → `Up next` → `Planned`） |
| 7 | **Weekly distance** | `8.6 km this week` | 当周实绩 vs 历史均值对比（`19.0 km weekly average`）+ 柱/折线图 |
| 8 | **Body weight** | `74.3 kg` | 双重锚点语法：目标值（`Target 72 kg`）+ 已减与待减双差值（`-4.1 kg since Jun · 2.3 kg to go`） |
| 9 | **Distance today** | `3.37 km` | 剩余倒计时差值（`1.63 km to your 5 km goal`） |
| 10 | **Nutrition** | `766 kcal left of 2,200` | 剩余热量预算标题 + 宏量营养素三行条（`Carbs 168 / 250 g`、`Protein 96 / 140 g`、`Fat 42 / 70 g`） |
| 11 | **Friends** | `Recent activity` | 4 位好友头像（`Avatar(4)`）+ 1 行动态与相对时间（`2h ago`、`4h ago`、`6h ago`、`Yesterday`） |

- **原子化语法总结**：
  1. **卡内自闭环**：每张卡片把原本可能外溢到页面的筛选与子表（如 `grid-cols-7` 周历、`grid-cols-3` 三值对比、`Checkbox` 待办列表）内化到卡片内部，消除跨卡片状态联动依赖，实现真正的 drop-in 复用；
  2. **“目标余量/差值”文案规范**：几乎所有进度指标均以「当前值 + 剩余差值/目标值」（如 `766 kcal left of 2,200`、`2.3 kg to go`、`1.63 km to your 5 km goal`）而非孤立数字表达；
  3. **字体与内边距微调**：与常规看板最大只用到 `text-2xl`/`text-3xl` 不同，`widgets/fitness` 在计时器/独立大数卡中使用了 `text-4xl` 与 `p-5`（`20px`）内边距类（来源：`sources/dashboards/widgets-fitness.md`，[可信度：一手]）。

---

## 5. 全站实机视觉尺度实证总结（`round1` + `round2` 18 页 / 111 张卡片）

基于 `sources/browser-audit/round1-audit.json`（6 个典型看板、52 张卡片，含完整 `boxShadow` / `gap` / `titleStyle` / `kpiStyle` 与 Light/Dark `:root` 变量及 `1024×900` 对比）和 `sources/browser-audit/round2-audit.json`（12 个扩展页面、59 张卡片，合计 **18 页 / 111 张渲染卡片**），全站已形成高度统一且可量化的视觉节律：

### 5.1 表面材质、边框与阴影体系：1px Ring 彻底取代投影

- **卡片底色与边框（`111/111` 卡片 `100%` 一致）**：
  - Light 模式：`bg = lab(100 0 0)`、`borderColor = lab(90.952 0 -0.0000119209)`（对应 `--card` 与 `--border`）。
  - Dark 模式（实机 `.dark` 读取）：`--background: lab(2.75381% 0 0)`、`--card: lab(7.78201% -.0000149012 0)`、`--border: lab(100% 0 0/.1)`（`10%` 白透明度细线，与开源仓 `app/globals.css` `oklch(1 0 0 / 10%)` 一致）。
- **1px Ring 替代重阴影（`round1` 全部 `52/52` 卡片 `100%` 一致）**：
  - 实机 `boxShadow` 为 `rgba(0, 0, 0, 0) 0px 0px 0px 0px` × 4 层 + **`oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px`**。
  - 即扩散半径与模糊半径全部归零，仅保留 `1px` 的 `oklab(..., 0.1)` 外轮廓环（搭配 `dashboard-blocks-samples.md` 中高频出现的 `<Card className="shadow-none">`），在保持白底无色差对比的同时维持锐利现代的轻量边界。

### 5.2 圆角与空间栅格节奏：`14px` 圆角 + `16px` 外距 + 四档内边距裁切

1. **统一 `14px` 圆角（`111/111` 卡片 `100%` 一致）**：
   - 所有 14 个有卡页面的 111 张卡片 `border-radius` 实测全部为 **`14px`**。
   - 对照实机 `:root` 变量 `--radius: .625rem`（`10px`）与 `app/globals.css` `@theme inline` 中的 `--radius-xl: calc(var(--radius) + 4px)`：`10px + 4px = 14px`，证实全站卡片严格绑定 `rounded-xl` Token。
   - **开源版 vs 线上 Pro 站 Token 漂移**：免费仓库 `app/globals.css` 第 458 行将 `--radius` 设为 `0.45rem`（`7.2px`，对应 `rounded-xl = 11.2px`），而线上 `shadcnuikit.com` 实机已将 `--radius` 调大至 `.625rem` 产出 `14px` 圆角。
2. **严格 `16px`（`gap-4`）卡片外距与 `1132px` 12 列数学对齐**：
   - 在 `1440×900` 下，`Sidebar` 占 `256px`，`Main` 占 `1166px`，内内容净宽固定为 **`1132px`**（左右边距约 `17px/16px`）。
   - 全站相邻卡片外距（实测 `48` 组水平相邻卡对为 `16px`、`12` 组因 3 列小数四舍五入为 `15px`；`43` 组垂直相邻卡对为 `16px`、`7` 组为 `17px`）精准锁定 **`16px`（`gap-4`）**，所有卡片宽度严格服从 `1132px` 栅格公式：
     - 4 列（`xl:grid-cols-4`）：`271px × 4 + 16px × 3 = 1132px`（如 `ai-analytics#0..3`、`ecommerce#0..3`、`finance#0..3`）
     - 3 列（`lg/xl:grid-cols-3`）：`367px × 3 + 16px × 2 = 1133px`（如 `ai-analytics#5..10`、`default#0..2`、`crm#1..3`）
     - 2 列（`lg/xl:grid-cols-2`）：`558px × 2 + 16px = 1132px`（如 `ecommerce#4..5`、`project-management#7..8`）
     - 非对称 `8:4`：`749px + 16px + 367px = 1132px`（如 `default#4/#3`、`crm#4/#5`、`crypto#4/#3`）
     - 通栏（`col-span-12`）：`1132px`（如 `ai-analytics#4/#11`、`crm#0`、`logistics#0/#7`）
   - 在 `1024×900` 视口下（实测 `ecommerce` 与 `hospital-management`），**256px Sidebar 并未折叠为抽屉**，主区缩至 `750px`（净宽 `716px`），4 列/3 列卡片折叠为 2 列 `350px`（`350×2 + 16 = 716px`），仍维持 `16px` 外距。
3. **`16px 0px` 卡片壳层内边距为主干，辅以 3 类场景化裁切**：
   - **`16px 0px`（`78/111`，`70.3%`）**：全站主干卡片壳层规范（上下 `py-4` = `16px`，左右 `px-0` 交由子插槽 `CardHeader/CardContent` 控距；卡内 Flex/Grid Gap 在 `round1` 中 `51/52` 为 **`12px`**，仅 `finance#9 My Wallet` 为 `16px`）。
   - **`16px 0px 0px`（`17/111`，`15.3%`）**：`pb-0` 去底边距变体，专用于内嵌 `Table` 或贴底边缘 `Chart/Footer` 的卡片（如 `ai-analytics#8/#9/#11`、`default#5`、`ecommerce#9/#10`、`crm#4`、`finance#7`、`logistics#7`）。
   - **`0px`（`7/111`，`6.3%`）**：全出血包裹容器，用于顶部多指标拼接条（`hospital-management#0`、`logistics#0`）、全出血地图卡（`logistics#1 Live fleet` `756×680`）或单卡满屏表（`real-estate-list#0`、`payment-transactions#0`）。
   - **`0px 0px 16px`（`9/111`，`8.1%`）**：`pt-0 pb-4` 去顶边距变体，专用于 `real-estate-filter#1..#9` 房源封面图卡，使照片顶部直接贴合 `14px` 圆角边界。

### 5.3 排版字阶与字重分化：让数字抢占 C 位，标题退让

1. **克制的页面 H1（`18px / 600 / 28px`）**：
   - `round1` 全部 6 页 H1 实测为 `18px / fontWeight: 600 / lineHeight: 28px`（`text-lg font-semibold`），刻意低于所有指标数字字阶，将页面标题弱化为区域导航锚点（注：开源免费版 `/admin` `page.tsx` 则采用 `text-2xl font-bold` `Welcome Toby`，两者存在明显精修落差）。
2. **两档刚性 KPI 数字字阶（`round1` 23 张含 KPI 卡片 `100%` 开启 `tabular-nums` + `Geist`）**：
   - **基础档 `24px / 600 / 32px`（`tabular-nums`）**：共 `18` 张（另 `project-management#7` 为 `24px / 600 / 24px`），覆盖所有顶部 4 列 KPI 条（`271×115`、`271×163`）与常规复合卡（`default#1/#2`、`crm#0`、`finance#9`、`project-management#5`、`hospital-management#0`）。
   - **主视觉放大档 `30px / 600 / 36px`（`tabular-nums`）**：共 `4` 张，仅授予中段承担视觉焦点的核心汇总卡（`finance#4 Income Sources $92,000`、`finance#5 Monthly Expenses $26,450`、`finance#8 Saving Goal $1,052.98`、`hospital-management#5 Top Treatment 3,278`）。
   - **字体族漂移实证**：开源仓 `app/layout.tsx` 配置 `Inter` + 本地 `CalSans-SemiBold`，而实机网站 `body` 计算字体为 **`Geist, "Geist Fallback"`**。
3. **卡片标题的 `14px/600` vs `14px/400` 精细权重分化**：
   - 在 `round1` 49 张有标题卡片中，**`37` 张**图表/表格/列表复合卡使用 **`14px / 600 / 19.25px`**（`font-semibold`），即使 `default#1 Subscriptions`（`367×244`，因带趋势图）也维持 `600`。
   - **全部 `12` 张顶部 4 列纯 KPI 微卡**（`ecommerce#0..3`、`finance#0..3`、`project-management#0..3`，均为 `w=271px`）一致把标题字重降为 **`14px / 400 / 19.25px`**（`font-normal`），主动退居次级，让位于正下方 `24px/600` 的数值，避免在狭窄 `271px` 卡片内出现上下双粗体抢焦点。

---

## 和先验不一样的地方

1. **`[推翻]` 推翻「18 个行业看板只是换皮换文案的 4 KPI + 1 图 + 1 表模板」假设（对照 `00-prior.md` §1.1 & §3.1）**：
   - 实证揭示了高度分化的多范式架构：存在彻底弃用 `[data-slot="card"]`（实机 `0 Card / 0 Chart / 0 Table`）改用 ReactFlow 画布 + 左右面板的三栏工作台 **`workflow-automation`**；存在将常规环比替换为配额分母（`of 5,000,000` / `of 80% goal`）、首屏下插 `1132×401` Input/Output 双序列大卡并嵌套 `Tokens/Cost` 与 `All/7d/1m/6m/1y` 的 **`ai-analytics`**；以及用 10 个 `Progress` 条与续学动作驱动的 **`academy`**、用 4 资产桶与 2:1 文件/容量分布驱动的 **`file-manager`**。
2. **`[推翻]` 推翻「shadcn 衍生模板普遍依赖 `p-6`/`gap-6` 宽松密度与默认阴影」假设（对照 `00-prior.md` §1.2 & §1.4）**：
   - 全站 `111` 张卡片实机实测收紧为统一的 **`16px`（`gap-4`）外距 + `16px 0px` 壳层内边距 + `12px` 卡内间距**，并演化出 `pb-0`（表格/底置图）、`0px`（全出血地图/通栏条）、`pt-0 pb-4`（房源封面图）四档边界裁切；表面层级放弃模糊阴影，全部改用 **`1px` `oklab(0.145 ... / 0.1)` ring** 搭配 **`14px` 统一圆角**。
3. **`[推翻]` 推翻「官网上架的商业 Matrix 子页均已完成交付」的预期（对照 `00-prior.md` §1.5 & §2.3）**：
   - 实机验证揭示显著的交付半成品现象：`Pages → Widgets` 下的 **`/dashboard/widgets/analytics`** 与 **`/dashboard/widgets/ecommerce`** 在线上至今仍仅输出 `Coming soon...` 占位文案（`0 Card`），仅 `widgets/fitness` 交付了 11 张真实原子卡片；且 `lib/routes-config.tsx` 留有 `Error Pages` 的 `searchKeys`（`"400"`, `"error"`）拷贝残留，部分业务数据也存在跨卡总额冲突（`ai-analytics` `$245.80` vs `$97.61`）与视角混杂（`academy` 学生与教务指标混排）。
4. **`[加深]` 加深对「数字字阶与标题去重权重控制」精密程度的认识（对照 `00-prior.md` §1.4）**：
   - 不只是简单的“大数字 + 小标签”，实机测量证明了完整的视觉权重阶梯：H1 压低至 `18px/600`，KPI 严格锁定 `Geist` + `tabular-nums` 的 **`24px/600`**（高频条）与 **`30px/600`**（中段焦点汇总卡）两档，且顶部 4 列纯 KPI 微卡刻意把卡片标题从 `14px/600` 降为 **`14px/400`** 来主动让出焦点。
5. **`[新增]` 新增「`Apps` 路由命名空间破例」与「免费开源仓 vs 线上 Pro 站双轨 Token 漂移」发现（`00-prior.md` 未曾覆盖）**：
   - 发现 `workflow-automation` 虽在导航中归属 `Apps`，却占据 `/dashboard/workflow-automation` 一级展示路由；`file-manager` 也存在监控看板与操作网盘双路由分离。同时，对比开源仓与实机 CSS 变量发现两者并非同一套参数：开源仓用 `--radius: 0.45rem` 与 `Inter/CalSans`，线上 Pro 站则已演化为 `--radius: .625rem`（导出 `14px` 圆角）与 `Geist` 字体，且 `1024px` 断点下 `256px` Sidebar 保持常驻、卡片自动重排为 `350px` 两列。
6. **`[新增]` 新增「独立原子 Widget 卡片的内嵌交互与目标余量语法」（`00-prior.md` 未调研 `/widgets/*` 体系）**：
   - `widgets/fitness` 揭示了可插拔 Widget 与页面内卡片的设计边界差异：零 `Table`，将 `grid-cols-7` 周历、`grid-cols-3` 三值子栅格、`Checkbox` 任务状态与「剩余目标差值（`1.63 km to 5 km`、`766 kcal left of 2,200`）」内聚到单张卡片内部，实现零跨卡依赖的独立度量单元。

---

## 信息不足的维度

1. **`academy`、`file-manager`、`widgets/fitness` 缺乏 `ego-browser` 实机几何与 Computed Styles 采样**：这 3 个页面不在 `round1-audit.json` 与 `round2-audit.json` 的 18 个实机采样名单内，目前仅掌握其 SSR HTML/RSC 解析出的类名统计与可见文本摘要，无法确认每张卡片的精确像素宽高（`x, y, w, h`）以及 `widgets/fitness` 中 `p-5`、`text-4xl` 类名的具体应用卡片与实测值。
2. **`round2` 页面的 `boxShadow`、`gap`、`titleStyle`、`kpiStyle` 与暗色变量及响应式断点缺失**：`round2-audit.json`（含 `ai-analytics` 与 `workflow-automation`）未采集 `boxShadow`、`gap`、`titleStyle`、`kpiStyle` 与 `.dark` 变量快照，且 `1024×900` 响应式折叠仅实测了 `ecommerce` 与 `hospital-management`，未能实机验证 `ai-analytics`（`1132×401` 大卡）及 `workflow-automation` 三栏工作台在平板/窄屏与暗色模式下的真实重排与画布可用性。
3. **Pro 专属页面与组件（如 `ai-analytics`、`workflow-automation`、`academy`、`file-manager`、`widgets/fitness`、`card.tsx`）的 TSX 源码未公开**：开源仓库 `bundui/shadcn-ui-kit` 仅包含免费版 `/admin` 与免费组件，上述 5 个重点页面与 Pro 站 `card.tsx`（含 `16px 0px` 与 `oklab` ring 实现）的具体 TSX 源码未在 `sources/repo/` 中获取，其状态管理、ReactFlow 节点 Schema 与 Recharts Props 细节目前仅能从 DOM/SSR 反推。
4. **`ai-analytics` 与 `workflow-automation` 的深层点击与拖拽交互态未实测**：`round2-audit.json` 仅记录了 `ai-analytics` 初始 Tabs 状态，未实机点击 `Cost`、`7d/1m/6m/1y`、`View full breakdown`、`View data table`，也未在 `workflow-automation` 上执行节点拖拽、连线删除或点击 `Test run` / `Save`，因此两者的交互是真实客户端数据重算还是静态演示尚缺实测证据。
