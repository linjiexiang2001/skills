# 商业营收与增长分析类 Dashboard 深度解剖（7 页全拆）

> **调研范围**：`shadcnuikit` 商业营收与增长分析类共 7 个 Dashboard（`default`、`ecommerce`、`sales`、`crm`、`website-analytics`、`finance`、`affiliate`），并与开源免费版 `/admin`（`bundui/shadcn-ui-kit`）及先验基准（[00-prior.md](00-prior.md)）对照核验。
> **证据来源与可信度说明**：
> - `default`、`ecommerce`、`crm`、`finance`：**一手**（SSR 源码快照 + Round 1 `1440×900` Chromium 实机几何与 Computed Styles 审计；`ecommerce` 含 `1024×900` 响应式实测）。
> - `sales`：**一手**（SSR 源码快照 + Round 2 `1440×900` Chromium 实机几何审计；无字体 `titleStyle`/`kpiStyle` 与 `1024px` 实测）。
> - `website-analytics`、`affiliate`：**一手**（SSR 源码快照 + 全量 Grid/组件/语义类提取与可见文本；**未被纳入 18 页实机浏览器采样，无实机像素坐标**，具体栅格列跨度依据其 DOM 类名顺序与卡片序列推导并明确标注）。

---

## 一、全局壳层与共同设计基线（7 页共享底座）

实机测量（`1440×900` 视口）显示，商业版 Dashboard 在进入具体业务区之前共享一套高度一致的 App Shell 与 Card 物理基线（数据源：`round1-audit.json`、`audit-summary.md`）：

- **壳层几何骨架（`1440×900`）**：
  - **Sidebar**：固定左侧 `x=0, y=0, w=256px`（内容区拉高时随页面通长延伸，如 `default` `1336px`、`ecommerce` `1722px`）；在 `ecommerce` 的 `1024×900` 实测中，Sidebar **仍维持 `256px` 宽未自动折叠**，将主区压缩至 `750px`（有效内容宽 `716px`）。
  - **Top Header**：`x=257, y=9, w=1164, h=48px`，内含侧栏触发器、`Shadcn Outlet` 切换按钮、`Download`、`Toggle theme` 与用户头像 `TB`（`Ctrl+K` 呼出 Command Palette，含 39 个侧栏链接，分组为 `Dashboards` / `Apps` / `AI Apps` / `Pages` / `Others`）。
  - **Main 主画布**：`w=1166px`，内边距使卡片起始于 `x=273`、止于 `x=1405`，**标准桌面有效内容总宽恒定为 `1132px`**，列间距实测恒定为 `16px`（`gap-4`）：
    - 2 等分（`6:6`）：`558 + 16 + 558 = 1132px`
    - 3 等分（`4:4:4`）：`367 + 16 + 367 + 16 + 367 = 1133px`（含 1px 亚像素舍入）
    - 4 等分（`3:3:3:3`）：`271×4 + 16×3 = 1132px`
    - 1:2 / 2:1（`4:8` / `8:4`）：`367 + 16 + 749 = 1132px`
    - 7:5（`xl:grid-cols-12`）：`654 + 16 + 462 = 1132px`
    - 3:2（`lg:grid-cols-5`）：`673 + 16 + 443 = 1132px`
- **商业版 Page Header 与开源版 `/admin` 的核心分化**：
  - 前 6 页（除 `affiliate` 外）顶部均采用「左 `h1`（`18px / fontWeight 600 / lineHeight 28px`）+ 右侧日期范围控件 `11 Nov 2026 - 08 Dec 2026` + `Export` 按钮」；字体全局为 `Geist, "Geist Fallback"`。
  - 对比开源免费版 `/admin`（[admin-dashboard-source.md](../sources/repo/admin-dashboard-source.md#L683-L695)）：开源版页内 `h1` 为 `text-2xl font-bold`（`24px/700`，`"Welcome Toby"`），顶部无日期筛选与导出按钮，卡片使用 `@container/card` + `from-primary/5 to-card` 微渐变，而官网 Pro 商业版实测**全部为纯白无渐变卡片（`--card: lab(100% 0 0)`）**。
- **Card 容器与灰阶 Token 实测**：
  - 圆角 `radius: 14px`（对应实机 `:root` `--radius: 0.625rem` [10px] 叠加 `--radius-xl: calc(var(--radius) + 4px)` = 14px）。
  - 边框与阴影：`borderColor: lab(90.952 0 -0.0000119209)` + `0px 0px 0px 1px oklab(0.145 ... / 0.1)`，无扩散投影。
  - 内边距：`padding: 16px 0px`（含底部贴边表格或输入框的卡片收紧底边距为 `16px 0px 0px`）；内部模块间距 `gap: 12px`（仅 `finance` 的 `My Wallet` 为 `16px`）。
  - **图表调色板全灰阶**：实机 `:root` 下 `--chart-1` 至 `--chart-5` 分别为 `lab(84.92% 0)`、`lab(48.496% 0 0)`、`lab(34.924% 0 0)`、`lab(27.036% 0 0)`、`lab(15.204% 0)`，全部零色度；仅正负趋势徽章与状态标签引入 Tailwind 语义色（`emerald-*` / `green-*` / `red-*` / `rose-*` / `amber-*` / `sky-*`）。

---

## 二、7 个 Dashboard 逐页深度解剖

### 1. `default`（Classic Dashboard）

- **页面 URL**：`https://shadcnuikit.com/dashboard/default`（可信度：**一手**，SSR + Round 1 实机审计）
- **核心骨架拓扑**：**`3 等列混搭 → 4:8 → 8:4` 的 S 型视觉交错骨架**（共 7 张卡，全页高度至 `y=1310`）

| 区域 | 栅格类名与配比 | 实测坐标 `(x,y)` 与尺寸 `(w×h)` | 卡片 / 模块内容与控件 |
|---|---|---|---|
| **Header 控件区** | 单行左右对齐 | `h1`: `18px/600/28px` | `Dashboard` + `11 Nov 2026 - 08 Dec 2026` + `Export` |
| **首屏黄金区（Row 1）** | `lg:grid-cols-3`（1:1:1） | `(273,121) 367×244`<br>`(656,121) 367×244`<br>`(1038,121) 367×244` | 0. `Team Members`（3 成员 Avatar + 角色下拉 `Viewer`/`Developer` + `Invite`）<br>1. `Subscriptions`（`+4,850`，`+18.1% vs last month`，**内嵌 Recharts 图**）<br>2. `Total Revenue`（`$15,231.89`，`+20.1% vs last month`，**内嵌 Recharts 图**） |
| **中屏核心区（Row 2）** | `lg:grid-cols-3`（1:2 ≈ `4:8`） | `(273,381) 367×335`<br>`(656,381) 749×335`（`lg:col-span-2`） | 3. **无标题即时对话卡**（`title: ""`，`OM Sofia Davis`，气泡消息 + `Input` + `Send`，`padding: 16px 0px 0px`）<br>4. `Exercise Minutes`（`This week 2,429 min` / `Average 1,955 min` + `Export` + **Recharts 对比图**） |
| **底屏明细区（Row 3）** | `lg:grid-cols-3`（2:1 ≈ `8:4`） | `(273,732) 749×578`（`lg:col-span-2`）<br>`(1038,732) 367×578` | 5. `Latest Payments`（TanStack 4 列表格：`Customer`, `Email`, `Amount`, `Status`；8 行/页，共 16 条，带分页与行菜单，`padding: 16px 0px 0px`）<br>6. `Payment Method`（纯表单卡：`Card`/`Paypal`/`Apple` 切换 + 卡号/城市/有效期/CVC + `Checkbox` + `Continue`） |

- **KPI 与图表语法特征**：
  - 没有采用 4 张纯 KPI 横排，而是把 1 张协作卡片（`Team Members`）和 2 张高达 `244px` 的「数字 + 迷你图表」卡并置首屏，两张 KPI 卡均采用 `titleStyle: 14px/600` + `kpiStyle: 24px/600/tabular-nums`。
  - S 型布局平衡了高密度表单/对话与宽幅图表/表格：中屏重视觉在右侧（`749px` 图表），底屏重表格切回左侧（`749px` 表格），右侧用 `367×578` 录入表单配重。
- **真实问题与拼装痕迹（必须保留）**：
  1. **严重跨领域拼贴穿帮**：全页其余 6 张卡均为 SaaS 团队管理、订阅营收、客服沟通与收付款表单，唯独中屏核心大卡（`749×335`）硬塞入健身追踪卡 **`Exercise Minutes`**（`"Your exercise minutes are ahead of where you normally are."`），显系早期 shadcn 官方示例卡合集直接移植进 `lg:grid-cols-3` 栅格所致。
  2. **免费版 `/admin` 与 `default` 完全不同**：开源 `/admin` 是 `Welcome Toby + 4 卡片 SectionCards + 通栏 ChartAreaInteractive + 68 行文档审阅表`；Pro 版 `/dashboard/default` 是 7 卡片混合面板，两者非同一代码模板。
  3. **跨页复用的占位数据**：`Total Revenue` 的 **`$15,231.89`** 与 `ecommerce` 撞车；`Latest Payments` 出现 `"Abraham Lincoln <abe45@gmail.com>"` 等搞笑测试数据。

---

### 2. `ecommerce`（E-Commerce Dashboard）

- **页面 URL**：`https://shadcnuikit.com/dashboard/ecommerce`（可信度：**一手**，SSR + Round 1 `1440×900` 与 `1024×900` 双视口实机审计）
- **核心骨架拓扑**：**`4 等宽 KPI → 6:6 双图 → 4:4:4 地域/渠道/评价 → 7:5 非对称双表` 的四层递进骨架**（共 11 张卡，全页高度至 `y=1698`）

| 区域 | 栅格类名与配比 | 实测坐标 `(x,y)` 与尺寸 `(w×h)` | 卡片 / 模块内容与控件 |
|---|---|---|---|
| **Header 控件区** | 单行左右对齐 | `h1`: `18px/600/28px` | `E-Commerce Dashboard` + `11 Nov 2026 - 08 Dec 2026` + `Export` |
| **首屏黄金区（Row 1）** | `sm:grid-cols-2 xl:grid-cols-4` | `(273,121) 271×115` × 4 | 0. `Revenue` (`$15,231.89`, `+65% vs last month`)<br>1. `MRR` (`$34.1K`, `+6.1% vs last month`)<br>2. `Active Users` (`500.1K`, `+19.2% vs last month`)<br>3. `User Growth` (`11.3%`, `-1.2% vs last month`) |
| **中屏核心区（Row 2）** | `lg:grid-cols-2` / `xl:grid-cols-2`（`6:6`） | `(273,252) 558×329`<br>`(847,252) 558×329` | 4. `Total Revenue`（`Income in the last 6 months`，`Desktop 24,828` / `Mobile 25,010`，**Recharts 图**）<br>5. `Returning Rate`（`Revenue from returning vs new customers`，内置 `Week`/`Month`/`Year` Tabs，`$42,379 +2.5%`，`Returning`/`New` 对比，**Recharts 图**） |
| **中下屏分布区（Row 3）** | `lg:grid-cols-2 xl:grid-cols-3`（`4:4:4`） | `(273,598) 367×438`<br>`(656,598) 367×438`<br>`(1038,598) 367×438`（`lg:col-span-2 xl:col-span-1`） | 6. `Sales by Location`（`Income in the last 28 days` + `Export`，8 国营收+涨跌徽章）<br>7. `Store Visits by Source`（`Where your visitors come from`，5 渠道明细 + **Recharts 图**）<br>8. `Customer Reviews`（`Based on 7,875 verified purchases` + `View All`，`4.5 out of 5` + 5~1 星分布条 + 1 条精选评价） |
| **底屏双表区（Row 4）** | `xl:grid-cols-12` → `xl:col-span-7` : `xl:col-span-5`（`7:5`） | `(273,1052) 654×646`<br>`(943,1052) 462×646` | 9. `Recent Orders`（16 笔近 30 天订单，`Status` 筛选 + `Export`，4 列：`Order`/`Customer`/`Status`/`Amount`，8 行带分页，`padding: 16px 0px 0px`）<br>10. `Best Selling Products`（Top 8，`Export`，3 列：`Product`/`Units sold`/`Revenue`，带排序按钮，`padding: 16px 0px 0px`） |

- **响应式折叠实测（`1024×900`）**：
  - 侧栏 `256px` 不折叠，主内容宽缩为 `716px`。
  - 排布退化为：**2 列（4 KPI 变 2×2，`w=350`）→ 1 列（`Total Revenue`、`Returning Rate` 各占 `w=716`）→ 2 列+跨行（`Sales by Location` 与 `Store Visits` 各 `w=350`，`Customer Reviews` 借助 `lg:col-span-2` 占满整行 `w=716` 避免孤儿半空位）→ 1 列（两张表格垂直堆叠 `w=716`）**。
- **KPI 与图表语法特征**：
  - Row 1 压缩至 `115px` 极矮高度（无副标题 `desc: ""`，无 Sparkline），且刻意将卡片标题降权为 **`14px / fontWeight 400`**（区别于下排所有图表/表格卡的 `14px / 600`），形成「轻标签 + 重数字（`24px/600/tabular-nums`）」的层级对比。
  - `7:5` 底屏配比非常克制地分配列宽：订单表有 4 列+头像+操作菜单，占 `654px`；畅销商品表只有 3 列（`Product`、`Units sold`、`Revenue`），收窄至 `462px`。
- **真实问题与业务错位**：
  1. **SaaS 指标混入电商**：Row 1 的 4 个指标中有 3 个是 SaaS/应用指标（`MRR $34.1K`、`Active Users 500.1K`、`User Growth 11.3%`），缺少电商核心的 Orders、AOV 或客单转化率；第 1 卡再次套用 **`$15,231.89`** 占位数字。
  2. **Mock 地理数据失真**：`Sales by Location` 中 **Greenland（格陵兰岛）以 `$1.20M (+7.8%)` 排全球第二**，高于中国（`$900K`）与德国（`$410K`）。
  3. **多图表计数细节**：SSR 抓取显示 `Recharts(3)`，实机 `chartCount: 6`（含客户端水合后的图表/子图 SVG），`Total Revenue` 沿用 `Desktop / Mobile` 双维度而非线上/线下或品类维度。

---

### 3. `sales`（Sales Dashboard）

- **页面 URL**：`https://shadcnuikit.com/dashboard/sales`（可信度：**一手**，SSR + Round 2 `1440×900` 实机审计）
- **核心骨架拓扑**：**`xl:grid-cols-8`（左 4 主图 : 右 4 嵌套 2×2 KPI）→ `1:2` → `1:2` 的重图前置骨架**（共 9 张卡，全页高度至 `y=1436`）

| 区域 | 栅格类名与配比 | 实测坐标 `(x,y)` 与尺寸 `(w×h)` | 卡片 / 模块内容与控件 |
|---|---|---|---|
| **Header 控件区** | 单行左右对齐 | `h1`: `Sales Dashboard` | `Sales Dashboard` + `11 Nov 2026 - 08 Dec 2026` + `Export` |
| **首屏黄金区（Row 1）** | `xl:grid-cols-8`（`md:col-span-4` : `md:col-span-4` 内嵌 `grid-cols-2`） | 左：`(273,121) 558×293`<br>右上：`(847,121) 271×139`、`(1134,121) 271×139`<br>右下：`(847,276) 271×139`、`(1134,276) 271×139` | 0. `Revenue Chart`（`Last 28 days`，内置 `Daily`/`Weekly`/`Monthly` Tabs + `Desktop 7,717`/`Mobile 6,437`，**Recharts 图**）<br>1. `Total Balance` (`$103,045`, `+3.6%`, `View details`)<br>2. `Total Income` (`$78,000`, `+2.5%`, `View details`)<br>3. `Total Expense` (`$15,010`, `-6.0%`, `View details`)<br>4. `Total Sales Tax` (`$9,090`, `+5.0%`, `View details`) |
| **中屏分析区（Row 2）** | `xl:grid-cols-3`（`xl:col-span-1` : `xl:col-span-2`） | `(273,430) 367×369`<br>`(656,430) 749×369` | 5. `Customer Orders`（`1 Jan - 12 Dec 2026`，突出数值 `45,637 +9.4% +245 this month` + May–Dec 趋势图，**Recharts 图**）<br>6. `Sales by Countries`（`Keep track of all orders here`，含 `All products`/`Top countries` 筛选 + 地域分布展示 + 摘要：`Top performing country $1,245,680 United States`、`Revenue growth +34%`） |
| **底屏排行与追踪区（Row 3）** | `xl:grid-cols-3`（`xl:col-span-1` : `xl:col-span-2`） | `(273,816) 367×620`<br>`(656,816) 749×620` | 7. `Best Selling Product`（`Top-Selling Products at a Glance`，9 个商品紧凑销量榜）<br>8. `Track Order Status`（`Analyze growth and changes in visitor patterns` + `Export`；**上半部**：4 态 `Progress` 条；**下半部**：带搜索 `Input` + `Columns` 列显隐的 6 列订单表，6 行/页，共 16 条，`padding: 16px 0px 0px`） |

- **骨架与交互语法特征**：
  - **打破「KPI 独占第一行」惯例**：使用 8 列主网格（`xl:grid-cols-8`），左侧半壁直接放主营收图表（`558×293`），右侧半壁用 `2×2` 矩阵放 4 张高度 `139px` 的财务 KPI 卡（`139 + 16 + 139 = 294px` 与左图精密平齐），每张 KPI 卡底部新增 `View details` 钻取入口。
  - **表头复合进度概览**：`Track Order Status` 在同一张 `749×620` 卡片内上方嵌 4 组状态计数器与 `Progress` 条（`43 New Order` / `12 On Progress` / `40 Completed` / `2 Return`），下方接 `Input` 搜索框、`Columns` 控制钮与 6 列表格，减少卡片碎片。
- **真实问题与复制粘贴漏洞（必须保留）**：
  1. **严重 `CardDescription` 错贴**：`Track Order Status`（订单追踪表）的副标题写着 **`"Analyze growth and changes in visitor patterns"`**（明显从流量分析卡片复制未改）；`Sales by Countries` 的副标题写着 `"Keep track of all orders here"`（订单追踪用语）。
  2. **排行与百分比逻辑硬伤**：`Best Selling Product` 列表并未按销量排序（`Sports Shoes 316` → `Black T-Shirt 274` → `Jeans 195` → **`Red Sneakers 402`** → `Red Scarf 280`）；`Track Order Status` 四状态占比分别标 `0.5% / 0.3% / 0.5% / 0.5%`（总和仅 1.8%，与其前方的整数订单数 43/12/40/2 完全不自洽）。
  3. **沿用 `Desktop / Mobile` 图表数据**：`Revenue Chart`（Last 28 days）仍以 `Desktop 7,717` / `Mobile 6,437` 拆维，与销售运营主题贴合度一般。

---

### 4. `crm`（CRM Dashboard）

- **页面 URL**：`https://shadcnuikit.com/dashboard/crm`（可信度：**一手**，SSR + Round 1 实机审计）
- **核心骨架拓扑**：**`通栏 12 列 Overview → 4:4:4 业务三元卡 → 8:4 线索表与龙虎榜` 的低噪音骨架**（共 6 张卡，全页高度至 `y=1315`）

| 区域 | 栅格类名与配比 | 实测坐标 `(x,y)` 与尺寸 `(w×h)` | 卡片 / 模块内容与控件 |
|---|---|---|---|
| **Header 控件区** | 单行左右对齐 | `h1`: `18px/600/28px` | `CRM Dashboard` + `11 Nov 2026 - 08 Dec 2026` + `Export` |
| **首屏黄金区（Row 1）** | 单卡通栏 `1132px` 内嵌 `sm:grid-cols-2 xl:grid-cols-4` | `(273,121) 1132×172` | 0. `Performance Overview`（`28 Oct - 24 Nov 2026`，`padding: 16px 0px 0px`）：<br>内嵌 4 个 KPI 分区：`Target completion`（`48 % of monthly target`）、`Total customers`（`1,890 +10.4%`）、`Total deals`（`1,300 -0.8%`）、`Total revenue`（`$435,578 +20.1%`） |
| **中屏三元业务区（Row 2）** | `xl:grid-cols-3`（1:1:1） | `(273,309) 367×385`<br>`(656,309) 367×385`<br>`(1038,309) 367×385` | 1. `Leads by Source`（`Where new leads come from` + `Export`，`Call 287 31%`/`Social 275 29%`/`Email 200 21%`/`Others 173 19%`，**Recharts 图**）<br>2. `Tasks`（`Track and manage your upcoming tasks` + `Add Task` 按钮，4 条可勾选 Checkbox 待办 + 优先级/截止时间标签）<br>3. `Sales Pipeline`（无 `desc`，5 阶段 `Progress` 进度条：`Lead` → `Qualified` → `Proposal` → `Negotiation` → `Closed Won`） |
| **底屏运营明细区（Row 3）** | `xl:grid-cols-3`（`xl:col-span-2` : 1 ≈ `8:4`） | `(273,710) 749×605`<br>`(1038,710) 367×605` | 4. `Leads`（无 `desc`，`Filters` + `Lead` 搜索框 + 勾选 Checkbox + 6 列：`Lead`/`Company`/`Source`/`Status`/`Amount`/`Date`；7 行/页，`padding: 16px 0px 0px`）<br>5. `Top Sales Reps`（`Closed deals this month` + `View all`，带序号/Avatar/成单额/单数排行榜） |

- **骨架与图表语法特征**：
  - **四分栏合并单卡（Overview Bar）**：首屏把 4 个独立 KPI 卡合并进同一张 `1132×172` 通栏容器（`titleStyle: 14px/600` + `kpiStyle: 24px/600/tabular-nums`），大幅减少卡片边框数量，在全组 7 个页面中卡片总数最少（仅 6 张）却信息承载紧凑。
  - **用 `Progress` 列表替代 SVG Funnel**：`Sales Pipeline` 未用脆弱的 SVG 漏斗图，而是用 5 行结构化条目 + Shadcn `Progress` 条展示交易阶段、单数、金额与占比（`38% → 24% → 18% → 12% → 8%`），兼顾可读性与响应式安全。
  - **中屏直接融入可操作待办**：`Tasks` 卡片占据中屏正中 `367×385` C 位，带 `Add Task` 动作按钮和可勾选 Checkbox，使 CRM 不止是只读报表。
- **真实问题与跨页复用痕迹**：
  - **`Leads` 表格直接套用 `default` 的 `Latest Payments` 测试数据**：7 条线索的客户姓名、邮箱与金额与 `/dashboard/default` 完全一致（如 `Kenneth Thompson / ken99@yahoo.com / $316.00`、`Abraham Lincoln / abe45@gmail.com / $242.00`、`Monserrat Rodriguez / $837.00`、`Silas Johnson / $874.00`、`Carmella DeVito / $721.00`、`Maria Garcia / $529.00`、`James Wilson / $438.00`），仅补充了 `Company`、`Source`、`Date` 字段。

---

### 5. `website-analytics`（Website Analytics）

- **页面 URL**：`https://shadcnuikit.com/dashboard/website-analytics`（可信度：**一手 SSR 源码快照**；**注：未在 18 页实机审计中采样，无实机 px 坐标**）
- **核心骨架拓扑**：**显式 `lg:grid-cols-12` 驱动的「4 KPI → 8:4 / 6:6 图表矩阵 → 三列监测卡」纯监测型 0 表格骨架**（共 12 个 `CardTitle` / 13 个 `Card` 容器，**0 张 Table**）

| 区域 | SSR 类名依据与推演配比 | 卡片 / 模块内容（按 SSR DOM 顺序） |
|---|---|---|
| **Header 控件区** | 单行左右对齐 | `Website Analytics` + `11 Nov 2026 - 08 Dec 2026` + `Export` |
| **首屏黄金区（Row 1）** | `lg:col-span-12` 内嵌 `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | 1. `Daily active users`（`Increased by +12.1%`, **`3,450`** `vs last week`）<br>2. `Weekly sessions`（`Decreased by -9.8%`, **`1,342`** `vs last week`）<br>3. `Avg. session duration`（`Increased by +7.7%`, **`5.2 min`** `vs last week`）<br>4. `Conversion rate`（`Increased by +4.3%`, **`2.8%`** `vs last week`） |
| **中屏核心监测区（Row 2~3）** | 依据 `lg:grid-cols-12`、`xl:col-span-8`、`xl:col-span-4`、`lg:grid-cols-2` 推演 | 5. `Earning Reports`（`Weekly earnings overview` + `Export`；`$1,468.00 +4.2%`，`Best day · Sun $348.00`，底部 `xl:grid-cols-4` 子汇总：`Earnings`、`Profit`、`Expense`、`Tax` + **Recharts 图**）<br>6. `Tickets`（`Support requests this week`：`New Tickets 40`、`Open Tickets 25`、`Response Time 1 Day`）<br>7. `Website Analytics`（`Total 28.5% conversion rate`，2×3 矩阵：`Direct 432`、`Organic 216`、`Sessions 29%`、`Page views 2.3K`、`Leads 1.6K`、`Conversions 8%`）<br>8. `Average Daily Sales`（`$28,450 -3.2% vs last month` + **Recharts 图**）<br>9. `Sales Overview`（`$42.5K total sales this month`，`Orders 62.2%` vs `Visits 25.5%`） |
| **底屏明细卡区（Row 4）** | `lg:col-span-4` × 3（`4:4:4`） | 10. `Sales by Countries`（`Last 28 days` + `View all`，6 国列表：US `$1,999.00` 等）<br>11. `Total Earning`（`+24.2%`，`83% of yearly earning goal` + **Recharts 图** + `Client Payment +$126` / `Refund -$98`）<br>12. `Monthly Campaign State`（`8.5K social visitors`，6 行邮件与订阅漏斗列表） |

- **分化特征**：
  - **7 页中唯一的「零 `<Table>`」纯监测流看板**：全页无任何分页表格，全部由短周期 KPI、Recharts 图表（SSR 线索 `Recharts(4)`、`RadialBarChart(4)`）与进度/列表型 Widget 组成。
  - 首屏 4 张 KPI 卡片放弃了通用的 `vs last month` 套话，统一采用 `Increased by / Decreased by` + `vs last week` 周环比口径及 `emerald-500/10` / `red-500/10` 软底色徽章。
- **严重问题与模板移植惯性（必须保留）**：
  1. **高度主题跑题（经典 Vuexy Analytics 模板结构移植）**：页面名为 `Website Analytics`，却在中底屏塞入了 **`Earning Reports`（财报）、`Tickets`（客服工单）、`Average Daily Sales`、`Sales Overview`、`Sales by Countries`、`Total Earning`、`Monthly Campaign State`（邮件营销）**，真正讲网站流量指标的只有首屏 4 KPI 与 1 张 `Website Analytics` 小卡。
  2. **多处算术硬伤**：
     - `Monthly Campaign State` 副标题是 `8.5K social visitors`，内文却是 `Emails 1,503`、`Opened 6,043`（邮件打开数竟是发信数的 **4 倍**！），且 `Subscribe` 与 `Complaints` 同为 `490`。
     - `Earning Reports` 总周收入标 `$1,468.00`，下方 `Earnings` 却标 `$545.69 this week`（Profit `$256.34` + Expense `$74.19` + Tax `$23.10` = `$353.63`，与两者均不相符）。
     - `Sales Overview` 中 `Orders 62.2%` + `Visits 25.5%` = `87.7%`，既不构成互补比例也不属同一量纲。

---

### 6. `finance`（Finance Dashboard）

- **页面 URL**：`https://shadcnuikit.com/dashboard/finance`（可信度：**一手**，SSR + Round 1 `1440×900` 实机审计）
- **核心骨架拓扑**：**`4 等宽动作 KPI → 4:4:4（30px 大数字资金三元）→ 左 3 : 右 2 纵切嵌套（lg:grid-cols-5）` 的高自洽财务骨架**（共 10 张卡，全页高度至 `y=1290`）

| 区域 | 栅格类名与配比 | 实测坐标 `(x,y)` 与尺寸 `(w×h)` | 卡片 / 模块内容与控件 |
|---|---|---|---|
| **Header 控件区** | 单行左右对齐 | `h1`: `18px/600/28px` | `Finance Dashboard` + `11 Nov 2026 - 08 Dec 2026` + `Export` |
| **首屏黄金区（Row 1）** | `xl:grid-cols-4` | `(273,121) 271×163` × 4 | 0. `My balance`（`$125,430 +12.5%` + 底部动作按钮 **`Transfer`** / **`Request`**）<br>1. `Net profit`（`$38,700 +8.5%` + `Margin 42.1% of total income`）<br>2. `Expenses`（`$26,450 -5.5%` + `Budget $30,000 · 88% used`）<br>3. `Pending invoices`（`$3,200`, `3 overdue invoices` + **内嵌 Recharts 迷你图**） |
| **中屏资金结构区（Row 2）** | `xl:grid-cols-3`（`4:4:4`） | `(273,300) 367×445`<br>`(656,300) 367×445`<br>`(1038,300) 367×445` | 4. `Income Sources`（`Total income this month` + `Details`，大数 **`$92,000`** + 6 项收入比例条）<br>5. `Monthly Expenses`（`Last 6 months` + `View report`，大数 **`$26,450`** + **Recharts 6 月趋势图**）<br>6. `Spending Summary`（`Expenses by category this month`，**Recharts 环形/饼图** + 4 项支出比例与金额） |
| **底屏流水与钱包区（Row 3）** | **`lg:grid-cols-5`（`lg:col-span-3` : `lg:col-span-2` = `3:2` 纵切嵌套）** | 左：`(273,761) 673×529`<br>右上：`(962,761) 443×148`<br>右下：`(962,925) 443×365` | 7. `Transactions`（`Latest activity this month` + `View all`，4 列表格：`Transaction`/`Date`/`Type`/`Amount`，7 条精确到分钟的收支绿/红双色流水，`padding: 16px 0px 0px`）<br>8. `Saving Goal`（`Emergency fund, due Dec 31` + `View report`，**`$1,052.98`** `of $1,200` + `88 % Progress`）<br>9. `My Wallet`（`4 cards` + `Add new`，4 张 `font-mono` 掩码银行卡列表 + `Total balance $34,118.10` + 月限额进度 `62%`，`gap: 16px`） |

> **关键配比勘误说明**：`finance` 底屏外观接近 7:5，但源码与实机像素均证实其实际使用的是 **`lg:grid-cols-5`（`3:2` = `673px : 443px`，占 60% : 40%）**，而真正的 `7:5`（`xl:grid-cols-12`，`654px : 462px`）发生在 `ecommerce` 底屏。右下 `148 + 16 + 365 = 529px` 与左侧流水表 `529px` 实现完美等高闭环。

- **KPI 与数字精度特征**：
  - **两档标题与两档主数字体系**：Row 1 保持 `14px/400` 标题 + `24px/600` 数字（高度因嵌操作区升至 `163px`）；Row 2 与 `Saving Goal` 的重点汇总数字**跃升至 `30px / fontWeight 600 / lineHeight 36px / tabular-nums`（`text-3xl`）**，全组仅本页采用此 `30px` 财务焦点字号。
  - **全组最高数据自洽度**：
    - `Income Sources` 6 项明细 `$35,000 + $24,000 + $18,000 + $9,000 + $4,000 + $2,000 = $92,000`（占比合计 `100%`）；
    - `Spending Summary` 4 项明细 `$12,696 + $8,464 + $3,439 + $1,851 = $26,450`（占比合计 `100%`，与 `Expenses` 卡片、 `Monthly Expenses` 卡片完全相等）；
    - `My Wallet` 4 张卡余额 `$5,325.57 + $10,892.43 + $2,156.89 + $15,743.21 = $34,118.10`（与下方 `Total balance` 精确一分不差）。
- **细微瑕疵**：Row 1 `My balance`（`$125,430`）与右下 `My Wallet` `Total balance`（`$34,118.10`）缺少账户口径说明；`Transactions` 表格仅有 `View all`，无页内筛选与翻页。

---

### 7. `affiliate`（Affiliate Dashboard）

- **页面 URL**：`https://shadcnuikit.com/dashboard/affiliate`（可信度：**一手 SSR 源码快照**；**注：未在 18 页实机审计中采样，无实机 px 坐标**）
- **核心骨架拓扑**：**`叙事问候 Header → 5 列 KPI 条（xl:grid-cols-5）→ 领域激励/结算卡组 → 2:1（Top links : Channels）` 深度定制骨架**（共 13 个 `Card` 容器，其中 7 个带主标题的功能大卡）

| 区域 | SSR 类名依据与推演配比 | 卡片 / 模块内容（按 SSR DOM 顺序） |
|---|---|---|
| **Header 控件区（重大破格）** | 抛弃全站统一顶栏 | `h1`: **`Welcome back, Toby`** + 2 行情景摘要（`"Here is how your links are doing. Black Friday week is live."`）<br>右侧：**抛弃通用日期选择器与 `Export`**，改为 **`Today` \| `7 days` \| `This month` Tabs + 主行动按钮 `New link`** |
| **首屏黄金区（Row 1）** | `grid-cols-2 md:grid-cols-3 xl:grid-cols-5`（`col-span-2 md:col-span-1` 防孤儿） | 1. `Earnings`: `$4,535.21` (`35.1%`)<br>2. `Clicks`: `7,511` (`30.8%`)<br>3. `Conversions`: `260` (`30.0%`)<br>4. `Conversion rate`: `3.46%` (`0.6%`)<br>5. `EPC`（单次点击收益）: `$0.60` (`3.3%`)<br>*全部统一为 `vs same days last month` 同期对比口径* |
| **中屏联盟工作台（Row 2~3）** | 依据 `lg:grid-cols-3`、`lg:col-span-2`、`lg:grid-cols-2` 推演 | - `Partner level`（`Higher levels add a bonus on top of every commission`：白金 `+3%`，`$17,040 / $30,000`，5 级进度条 `Starter → Diamond`，附退款不计入说明）<br>- `Available balance`（`PayPal · hello@tobybelhome.com`：可提现 **`$3,317.44`** + **`$5,342.50` 30 天退货窗口锁定期资金** + **`Pay out`** 按钮 + `Dec 1` 自动打款预告）<br>- `Earnings this month`（`$4,535.21 by Nov 24 · + $1,178 vs Oct 24`，配 **Recharts 月度对比图**）<br>- `Monthly goal`（`$6,000 in November`：`76% of goal`，`Earned $4,535`/`To go $1,465`/`Projected $5,810`，附 **run-rate 动态预警文案**） |
| **底屏排行与渠道区（Row 4）** | `lg:grid-cols-3`（`lg:col-span-2` : 1 = `2:1`） | - `Top links`（`By commission, last 30 days` + `All links` 按钮，4 列表格：`Link`[标题+短链/品牌/平台副信息]、`Clicks`、`Conv. rate`、`Commission`）<br>- `Clicks by channel`（`9,072 clicks, last 30 days`，`YouTube` / `TikTok` / `Instagram` / `Blog` / `Newsletter` 五行分流条）<br>- `Recent activity`（`Latest orders and payouts` 混合流水列表） |

- **领域建模与产品完成度（7 页天花板）**：
  - **100% 真实业务公式自洽**：`Earnings ($4,535.21) / Clicks (7,511) = $0.6038 ≈ $0.60 (EPC)`；`Conversions (260) / Clicks (7,511) = 3.4616% ≈ 3.46%`；`Projected ($5,810)` 对应日均 `$193.75 × 30 ≈ $5,812.5`，因此预警文案给出 `"At $193.75 a day you reach the goal only if Black Friday week beats your average"`。
  - **色彩语义升级**：放弃了早期的 `red-*`，负向徽章全部升级为更克制的 **`bg-rose-500/10 text-rose-700`**（配合 `bg-emerald-500/10 text-emerald-700`）。
- **细微不足**：底部 `Top links` / `Clicks by channel` 统计窗口为 `last 30 days`（9,072 clicks），与首屏 `This month` 截至 Nov 24 的 `7,511 clicks` 存在双时间窗口切换；`Visible Main Text` 截断导致 `Recent activity` 完整条目未全量收录，且缺实机像素测量。

---

## 三、KPI 指标卡与图表/组件语法横评汇总

### 1. KPI 卡片结构、尺寸与排版四档分型（实测对比）

| 分型 | 代表页面与卡名 | 实测尺寸 `(w×h)` | 标题字号/字重 | 主数字样式 | 内嵌附加层 |
|---|---|---|---|---|---|
| **档位 A：极简紧凑纯数卡** | `ecommerce` Row 1 (4 张) | `271×115` | **`14px / 400`** | `24px / 600 / tabular-nums` | 仅单行涨跌对比（`+65% vs last month`），无 `desc`、无图表 |
| **档位 B：单行钻取动作卡** | `sales` 右上 2×2 (4 张) | `271×139` | `14px / 400`（推演） | `24px / 600 / tabular-nums` | 底部增加 `View details` 钻取链路（+24px） |
| **档位 C：财务交互/通栏聚合卡** | `finance` Row 1 (4 张)<br>`crm` Row 1 (通栏 1 张) | `271×163`<br>`1132×172` | `14px / 400` (`finance`)<br>`14px / 600` (`crm`) | `24px / 600 / tabular-nums` | `finance` 嵌入双按钮（`Transfer`/`Request`）、`Margin`、`Budget 进度`、**迷你图表**；`crm` 用单卡 4 分栏消除多余边框 |
| **档位 D：内嵌主图卡 / 30px 焦点卡** | `default` Row 1 (`Subscriptions`/`Revenue`)<br>`finance` Row 2/3 (`Income`/`Expenses`/`Saving Goal`) | `367×244`<br>`367×445` / `443×148` | `14px / 600` | `24px / 600` (`default`)<br>**`30px / 600`** (`finance`) | `default` 强行把 Sparkline 塞入 KPI 卡使高度翻倍；`finance` 用 `30px`（`text-3xl`）放大核心总账数字 |

### 2. 数据类型 → 图表与组件选型语法规律

| 业务数据语义 | `shadcnuikit` 实际采用的组件文法 | 典型页面与卡片实例 |
|---|---|---|
| **周期时序趋势**（收入、订单、支出、运动量、佣金） | **Recharts（Area / Bar / Line）**，配合 card 内 `Tabs`（`Daily`/`Weekly`/`Monthly` 或 `Week`/`Month`/`Year`）+ 顶部双列汇总数 | `sales` `Revenue Chart`、`ecommerce` `Total Revenue` & `Returning Rate`、`finance` `Monthly Expenses`、`default` `Exercise Minutes` |
| **短小指标脉冲**（微趋势展示） | KPI 卡内嵌迷你 Recharts Sparkline（仅在不需要交互按钮的 KPI 上保留） | `default` `Subscriptions` & `Total Revenue`、`finance` `Pending invoices`、`website-analytics` `Average Daily Sales` |
| **结构占比（<=5 类）** | Recharts 环形/饼图 + 紧邻百分比图例 | `crm` `Leads by Source`、`ecommerce` `Store Visits by Source`、`finance` `Spending Summary` |
| **漏斗 / 阶段转化 / 评分分布 / 渠道分流** | **放弃 SVG Funnel，改用 `Shadcn Progress` + 结构化 `tabular-nums` 列表**（抗换行、易响应式） | `crm` `Sales Pipeline`、`sales` `Track Order Status` 表头、`ecommerce` `Customer Reviews`、`finance` `Income Sources`、`affiliate` `Partner level` & `Monthly goal` |
| **国家/地域营收分布** | 分化为两派：① 纯排行列表 + 涨跌徽章（窄卡 `367px`）；② 地图/区域高亮 + 指标摘要（宽卡 `749px`） | 窄卡：`ecommerce` `Sales by Location`、`website-analytics` `Sales by Countries`<br>宽卡：`sales` `Sales by Countries` |
| **带操作/筛选/分页明细** | **TanStack Table** + 行内头像/徽章/`Open menu`，卡片设 `padding-bottom: 0px` 贴边 | `default` `Latest Payments`、`ecommerce` `Recent Orders`、`crm` `Leads`、`sales` `Track Order Status`、`affiliate` `Top links` |
| **轻排行 / 动态流水 / 即时任务** | 紧凑 **Card List**（无 `<table>` 表头开销），按需挂 Checkbox 或动作按钮 | `crm` `Tasks` & `Top Sales Reps`、`sales` `Best Selling Product`、`finance` `My Wallet`、`affiliate` `Recent activity` |

---

## 四、证伪「套壳换皮」假设：实事求是的双面定性

针对 [00-prior.md](00-prior.md) 的核心假设，经逐页源码与实机审计交叉验证，结论并非非黑即白，而是**「外壳与 Mock 数据层存在明显复用偷懒，但页面信息架构与业务工作流确实做出了实质性分化」**：

1. **确实存在套路化与拼凑复用的一手实证**：
   - **顶栏硬编码同构**：前 6 页（除 `affiliate`）无一例外套用 `<Title>` + `11 Nov 2026 - 08 Dec 2026` + `Export` 模板。
   - **Mock 语料跨页直接拷贝**：`$15,231.89` 在 `default` 和 `ecommerce` 重复出现；`default` 的 `Latest Payments` 与 `crm` 的 `Leads` **一字不差共用同一套 7 个姓名、邮箱与金额**；`Desktop / Mobile` 双系列被横跨 `/admin`、`ecommerce` 和 `sales` 反复套用。
   - **早期模板拼贴遗留与文案漏改**：`default` 混入健身卡 `Exercise Minutes`；`ecommerce` 混入 `MRR` 且把格陵兰岛排成全球第二市场；`sales` 把流量描述 `"Analyze growth and changes in visitor patterns"` 错贴到订单表；`website-analytics` 移植了包含客服工单与邮件群发的经典后台面板，甚至出现邮件打开数（6,043）是发送数（1,503）4 倍的穿帮数字。
2. **「全盘套壳换皮」假设确实不成立（7 页无一拓扑重复）**：
   - **7 个看板的二维栅格骨架完全不同**：没有任何两页重复「4 KPI + 1 图 + 1 表」。它们分别演化出 S 型混合（`default`）、四层渐进非对称（`ecommerce`）、8 栏主图置顶（`sales`）、12 列通栏压扁首屏（`crm`）、0 表格纯监控矩阵（`website-analytics`）、3:2 纵切钱包布局（`finance`）以及 5 列 KPI + 情景化 Header（`affiliate`）。
   - **针对业务的动作区与建模分化清晰可见**：越晚近构建的看板（尤其是 `finance` 与 `affiliate`，以及 `crm` 的 `Tasks`），越脱离「展示型截图壳子」——从首屏直接放 `Transfer / Request`、`Pay out`、`New link`、`Add Task`，到精确算平的预算/钱包/EPC 数学体系，均体现了针对不同角色（财务人员、销售主管、联盟客）工作流的真实重构。

---

## 和先验不一样的地方

1. **推翻**：「多行业模板都是『4 KPI + 1 图 + 1 表』换皮」的先验认知不成立。这 7 个同属商业营收大类的看板在二维栅格骨架上竟然**零重复**：`default` 用 `3→4:8→8:4` S 型交错且首屏混入成员表与内嵌图；`sales` 把主营收图和 `2×2` KPI 并排置顶于 `xl:grid-cols-8`；`crm` 用通栏 `1132×172` 单卡压缩 4 个 KPI；`website-analytics` 全页 **0 表格**；`affiliate` 首屏改为 **`xl:grid-cols-5` 5 列 KPI 条**且彻底撤掉了通用日期范围选择器和 `Export` 按钮。
2. **推翻**：商业版 `default`（Classic）**并不是**开源仓库 `/admin` 的加长版。开源 `/admin` 采用 `@container/card` 4 卡渐变条 + 通栏面积图 + 68 行文档表，而商业版 `/dashboard/default` 是 7 张卡片组成的混合工作台（含团队管理、聊天窗口、付款表与信用卡录入表单），二者在代码结构与信息架构上完全独立。
3. **推翻**：「统一 12 列等宽栅格与宽松内边距（`p-6/gap-6`）」的假设被实机打破。`shadcnuikit` 根据模块特点灵活选用 `grid-cols-3`、`grid-cols-5`（`3:2`）、`grid-cols-8`（`4:4` 嵌套）、`grid-cols-12`（`7:5`）；卡片外间距实测收紧为 `16px`（`gap-4`），卡片本体 `padding` 收紧为 `16px 0px`（含表格时底边距 `0px`），且仅 KPI 高度就分出了 `115px`、`139px`、`163px`、`172px`、`244px` 五级密度梯度。
4. **加深**：不仅证实了「直接沿用 Neutral/Zinc 无彩色灰阶」的先验，实机读取 `:root` 更发现它连 Recharts 的 **`--chart-1` 至 `--chart-5` 都全部锁死为纯灰阶**（`lab(84.92% 0)` 至 `lab(15.20% 0)`）；而在此之上，Pro 看板**新增**了两项细微排版规则——用标题字重降级（`14px/400` vs `14px/600`）区分「轻量数字卡」与「图表/业务卡」，并在 `finance` 中首次引入 `30px/600`（`text-3xl`）大字号与 `font-mono` 银行卡掩码形成层级跃迁。
5. **加深**：「展示型 Demo 拼贴与静态数据瑕疵」比先验预期更具体、更隐蔽。它不是简单的数据假，而是呈现出明显的新旧演化断层：早期页面（`default`、`ecommerce`、`sales`、`website-analytics`）残留跨页复用的客户名与 `$15,231.89`、错贴的 `CardDescription`、健身卡片穿帮与算不平的占比；但**新增**发现是近期打磨的页面（`finance`、`affiliate`）已做到交叉算术 100% 自洽（92,000 / 26,450 / 34,118.10 钱包明细与 EPC/Projected run-rate 预测公式完全闭合）。
6. **新增**：发现套系在图表工程上的重要反直觉取舍——在 367px 窄卡片及漏斗/阶段占比场景（`Sales Pipeline`、`Track Order Status`、`Income Sources`、`Customer Reviews`、`Partner level`），套件**刻意不用 Recharts SVG 漏斗或复杂条形图，而是大量采用 `Shadcn Progress` + `tabular-nums` 列表**；同时在 `1024px` 平板/小笔电视口下，实测暴露了**左侧 `256px` Sidebar 不自动折叠**的布局代价，迫使 `ecommerce` 通过 `lg:col-span-2 xl:col-span-1` 特化规则防止第 3 张中屏卡片变成半行孤儿。

---

## 信息不足的维度

1. **`website-analytics` 与 `affiliate` 缺乏浏览器实机审计数据**：这两页未进入 18 页实机采样（`round1`/`round2-audit.json`），缺少 `1440×900` 与 `1024×900` 下的真实卡片像素坐标 `(x,y,w×h)`、Computed Styles（如 `affiliate` 5 列 KPI 的精确高度、标题字重是 `400` 还是 `600`）以及是否发生横向溢出或断点错位。
2. **Pro 版源码与卡片内部细节未开源**：`bundui/shadcn-ui-kit` 仅开源了 `/admin` 与部分 Registry Blocks，商业版 7 个看板的 JSX 源码（特别是 Recharts 组件实际选用 `AreaChart`/`BarChart`/`PieChart`/`RadialBarChart` 的精确比例——SSR 脚本对多页均误判/混计了同等数量的 `RadialBarChart(N)` 线索）无法直接从源码逐行核实，仅能依据可见数据形态与实机 `hasChart` 标志确认。
3. **动态交互与状态流未实测**：受限于静态快照与单轮视口几何采样，各页内置 Tabs（如 `ecommerce` `Week/Month/Year`、`sales` `Daily/Weekly/Monthly`、`affiliate` `Today/7 days/This month`）、`Columns` 列显隐、`Status` 筛选、`Tasks` 勾选及 `Add Task` / `Pay out` / `New link` / `Transfer` 按钮点击后是否具有真实前端状态响应（或仅静态占位），尚未进行点击态验证。
4. **暗色模式（`.dark`）跨页实测缺失**：目前仅 `default` 页采样了暗色 CSS 变量（`--card: lab(7.78% 0 0)`、`--border: lab(100% 0 0/.1)`），其余 6 个看板在暗色主题下语义色徽章（如 `emerald-500/10`、`rose-500/10`、`sky-500`）与 `font-mono` 银行卡样式的对比度未实测。
5. **长文本与 CJK（中文）本地化耐受度未测试**：目前所有看板均基于英文短词（如 `MRR`、`EPC`、`Paid`）排版，在 `271×115` 极矮 KPI 卡、`xl:grid-cols-5` 5 列卡与 `367px` 窄表（如 `Best Selling Product`、`Top links`）中，遇到中文长词或超长数字时的换行撑高与截断表现尚属未知。
