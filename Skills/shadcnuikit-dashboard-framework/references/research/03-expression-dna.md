# 垂直行业运营、资源与资产类 Dashboard 表达基因拆解（03-expression-dna.md）

> **调研范围**：`shadcnuikit` 8 个垂直行业主看板（`payment`、`crypto`、`hr`、`project-management`、`hospital-management`、`hotel`、`logistics`、`real-estate`）+ 4 个关键子页（`payment/transactions`、`hotel/bookings`、`real-estate/list`、`real-estate/filter`），并以通用/横向看板（`default`、`ecommerce`、`sales`、`ai-analytics`、`academy`、`workflow-automation`）及实机审计数据（`1440×900` / `1024×900`）作为密度与拓扑参照系。
> **证据声明**：本底稿全部事实均直接采自 `shadcnuikit.com` 一手 SSR/RSC 采集源文档与 `ego-browser` 实机审计 JSON（标注为 `一手`）；**严禁引入任何二手或禁源内容**。其中 `payment`、`hr`、`hotel` 三页仅有一手 SSR/RSC 采集、暂无浏览器实机像素审计，文中均已显式标注边界。

---

## 1. 核心命题：垂直业务是如何打破通用 BI 模板的？

先验假设认为「多行业 Dashboard 本质上是 `4 等宽 KPI + 1 张折线/面积图 + 1 张 TanStack 表格` 的换皮复用」。交叉核对 8+4 个垂直页面与 `default` / `ecommerce` 基准后，发现 `shadcnuikit` 垂直业务线通过 **三条结构性手段** 打破了通用 BI 模板（Object-Driven Layout，对象驱动布局）：

1. **首屏锚点重构（去默认 4-KPI 化）**：
   - **金融合规与资金池（`payment`）**：首屏不用 4 张指标卡，而是「总可用余额横幅 + 身份核验拦截条 + 3 张分币种实体钱包卡（USD/EUR/GBP）」；
   - **实时行情与交易终端（`crypto`）**：彻底移除顶部 KPI 条与底部 DataTable（`0 Tables`），首屏第 3 列直接嵌入交互式买/卖委托单（Trading Ticket）；
   - **一线运营调度（`logistics`、`hospital-management`）**：将 4–5 项顶栏 KPI 压扁为 `104px`–`112px` 零内边距通栏横幅（`padding: 0px`），把第一屏黄金视野让给「实时车队 + 分级故障告警」或「分性别/科室接诊 + 医生排班日历」。
2. **非对称栅格配比（打破均等 12 列）**：
   - 依业务权重自由切换列基数：`xl:grid-cols-6`（`crypto` 上排 `2:2:2`、下排 `1:2`）、`lg:grid-cols-7`（`hospital-management` 的 `4:3` ≈ `57%:43%` 配比）、`lg:grid-cols-5`（`logistics` 5 列顶栏与 `756px:360px` ≈ `2:1` 主调度区）、`xl:grid-cols-3`（`payment` `2:1` 流水与牌价区）以及 `real-estate` 的 `1:2:1` 混排与 `3:1` 表历联动。
3. **单页溢出为「多页应用簇（Application Cluster）」**：
   - 当重对账、精细排期或 C 端化检索引擎无法塞入单个总览页时，直接裂变为专用子路由：`payment` → `/payment/transactions`（全幅对账单）、`hotel` → `/hotel/bookings`（零卡片二维房间×时间槽矩阵）、`real-estate` → `/real-estate/list`（全幅资产投诉进度表）+ `/real-estate/filter`（左 320px 多维筛选侧栏 + 右 3 列图文橱窗）。

---

## 2. 八大垂直行业 + 四个关键子页逐页深度拆解

### 2.1 金融交易与实时行情簇（`payment` + `payment/transactions` + `crypto`）

#### ① `payment`（多币种账户与外汇台）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/payment`（`一手` · SSR/RSC 采集；未测浏览器坐标）
- **核心业务对象**：多币种现金账户池、KYC 合规待办横幅、资金流水简表、即时汇率牌价转换器。
- **布局拓扑与关键实测**：
  - **顶部结构**：`h1: Balances` 下紧跟总资金汇总文案（`Total funds across all balances: 1,740.30 USD`）+ 可关闭告警横幅（`Submit now` / `Dismiss`）+ `sm:grid-cols-3` 3 张币种实体卡（`US Dollar 🇺🇸 1,240.30 USD Available to withdraw`、`Euro 🇪🇺 500.00 EUR Available to withdraw`、`British Pound 🇬🇧 0.00 GBP No funds yet`）。
  - **主体结构**：`xl:grid-cols-3` 中 `xl:col-span-2` 为 `Transactions` 卡片（`Latest / Upcoming` Tabs + `View all` 下钻入口，每行精简为银行尾号/收付款通道 + 状态/日期 + 右对齐带符号 `tabular-nums` 金额，如 `-3,420.00 USD`），右侧 `1/3` 为 `Exchange rates`（内置 `Swap currencies`、`7D / 30D / 90D` Tabs、Recharts 走势、`Convert` 与 `Rate alerts` 按钮）。
  - **为何打破通用 BI**：`0 Tables`（首页用双行紧凑交易流取代重表格，防止交易细节与汇率计算器争抢横宽），把交互操作（`Swap`、`Convert`、`Submit now`）直接放在首屏。

#### ② `payment/transactions`（全幅对账流水工作台 · 关键子页 1）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/payment/transactions`（`一手` · SSR 采集 + `1440×900` 浏览器实机坐标）
- **核心业务对象**：跨时间窗与跨清算状态的全量对账单（Settlement Ledger）。
- **布局拓扑与实测坐标（1440×900）**：
  - 彻底卸载所有概览 KPI 与图表（`chartCount: 0`），主区仅余 **1 张全幅数据表容器**（`Card 0`: `(273,169) 1142×679`，`padding: 0px`）。
  - 顶部工具栏集齐高密度对账控件：日期区间选择器（`11 Nov 2026 - 08 Dec 2026`）、`Latest / Upcoming` Tabs、`Filters` 按钮；表格含 `Checkbox(11)` 批量勾选、4 个业务列（`Transaction / Status / Amount[可排序] / Date[可排序]`）、行内 `Open menu` 操作及底部分页（`1 - 10 of 12`）。
  - **状态语义编码**：`Badge(10)` 严格区分 `Completed`（`bg-green-50 text-green-800 border-green-400`）、`Pending`（`bg-orange-50 text-orange-800 border-orange-400`）与 `Failed`（`bg-destructive/10 text-destructive border-destructive/50`）。

#### ③ `crypto`（链上钱包与即时撮合台）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/crypto`（`一手` · SSR 采集 + `1440×900` 浏览器实机坐标）
- **核心业务对象**：多链数字钱包持仓、即时买/卖交易表单、跨钱包链上流水、投资组合净值与会计级损益拆解（PnL）。
- **布局拓扑与实测坐标（1440×900）**：
  - **全局零表格、零孤立 KPI 卡**：共 **5 张核心卡片** + **4 个实测图表元素**，建立在 **`xl:grid-cols-6`** 6 等分基网格上：
    - **上排三等分（3 × `xl:col-span-2`，均实测 `367×378`）**：
      1. `Overview` `(273,121)`：组合净值 `$46,200 +11.6%` + 嵌入式图表 + 3 项内联微指标（`Transactions 150 / Wallets 5 / USDT 4,620,910 +12%`）+ 快捷 `Buy` 按钮。
      2. `Digital Wallets` `(656,121)`：`5 connected wallets`，展示 6 位小数高精度持仓（`4.434953 BTC`、`4.434953 ETH`、`3.434953 AVAX`、`12.508400 SOL`、`2,500.00 USDT`）。
      3. `$46,200`（`Trading`）`(1038,121)`：**直接把交易委托单嵌入首屏第 3 列**——`Buy / Sell` Tabs、币种选择器（BTC/AVAX/ETH/SOL/USDT/XRP/DOGE）、双向 `Amount (BTC)` / `Amount (USD)` 输入、`Make Payment` 提交及链上费用/到账预估脚注（`Network fee ≈ $1.20 · Settles in about 10 minutes`）。
    - **下排 `1:2` 非对称（`367×459` vs `749×459`）**：
      4. `Recent Activities` `(273,515) 367×459`：跨钱包流（如 `Ethereum Buy · 1.2500 ETH · $3,812.40`）。
      5. `Portfolio Value` `(656,515) 749×459`：顶部 `1M / 2M / 6M / Max` Tabs + 成本与未实现收益栏（`Cost basis $38,950 · Unrealized gains +$7,250`）+ Recharts 面积/曲线图 + 底部 6 项资金流拆解（`In / Out / Income / Expenses / Trading fees / Realised gains`）。

---

### 2.2 人力与项目协同簇（`hr` + `project-management`）

#### ④ `hr`（高密度组织编制、考勤与排班面板）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/hr`（`一手` · SSR/RSC 采集；未测浏览器坐标）
- **核心业务对象**：员工编制结构、出勤构成与设备资产、员工花名册、部门绩效、7 列周日程条、会议与休假审批。
- **布局拓扑与关键特征**：
  - **高卡片堆积密度**：含 **13 张具名卡片（DOM 含 `Card(15)`）**、`Avatar(13)`、`Badge(6)`、`Checkbox(7)`、`Table(2)`、`Recharts(1) / RadialBarChart(1)`、`Map/Geo(2)`。
  - **四层嵌套信息流**：
    1. 顶部 `xl:grid-cols-4` 4 KPI（`Total Employees 1,198`、`Attendance Rate 90.3%`、`Leave Requests 118`、`Average KPI 8.9/10`，均带 `View details` 下钻链）；
    2. 第二层结构拆解带（`xl:grid-cols-3` / `md:col-span-2`）：`Total Employees`（全职 948 vs 自由职业 250）、`Attendance Mix`（On time 75% / Day off 15% / Sick leave 10%）、`Today Used Devices`（100 台设备：Macbook 80 / Keyboard 13 / Headphones 7）与 `Attendance Overview`（`1,082 / 1,198` 今日到岗分解）；
    3. 第三层台账与部门绩效：`All Employees` 6 列花名册表（含头像+邮箱、`Full-time / Freelance` 状态）+ `Work Department Performance`；
    4. 第四层协同调度：`Work Calendar` 采用 **`grid-cols-7` 横向周历条**（`1 Mo` ~ `7 Su`）直接联动当日 3 场在线/会议室日程 + `Your Next Agenda`（含 `P1 P2 P3 P4 +36` 头像堆叠与 `Join meeting` CTA）+ `Attendance Report` 折线图 + `Upcoming Time Off`。

#### ⑤ `project-management`（多维度项目交付、工时与效率协同体）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/project-management`（`一手` · SSR 采集 + `1440×900` 浏览器实机坐标）
- **核心业务对象**：任务完成率漏斗、工时消耗、团队成员贡献榜（Today's heroes）、分优先级提醒（Reminders）、多年度交付数与月度效率、带进度条的项目台账。
- **布局拓扑与实测坐标（1440×900）**：
  - 全页纵深 `1983px`（Sidebar 高度），共 **10 张卡片 + 12 个实测图表元素（SSR 含 `Recharts(6)` + `RadialBarChart(6)`）+ 1 张表 + `Progress(6)` + `Avatar(6)`**：
    1. 行 1（`lg:grid-cols-4`，各 `271×115`）：`Total Revenue ($45,231.89)`、`Active Projects (1,423)`、`New Leads (3,500)`、`Time Spent (168h 40m)`。
    2. 行 2（`lg:grid-cols-3` `2:1` 比例）：`Projects Overview` `(273,308) 749×274`（`3 months / 30 days / 7 days` 切换，Completed 24,295 vs Started 14,246）+ `Team` `(1038,308) 367×274`（`357 professionals`、`Today's heroes` 6 头像组 + 3 项均值指标）。
    3. 行 3（全幅通栏 `(273,599) 1132×415`）：`Reminders` 内部再嵌套 `2xl:grid-cols-4` / `xl:grid-cols-2` 多列任务网格，每张子卡片带优先级色点（`high/medium/low`）+ `Set Reminder` 动作钮 + `Show 8 more reminders`。
    4. 行 4（`xl:grid-cols-2`，各 `558×401`）：`Achievement by Year`（57/29/35/41 projects）+ `Project Efficiency`（1–5 月效率占比）。
    5. 行 5（全幅通栏 `(273,1447) 1132×495`）：`Recent Projects` 6 列表格（`Project Name / Client Name / Start Date / Deadline / Status / Progress`）。
  - **真实观察瑕疵**：`Project Efficiency` 的 Card Description 误植为 `"Visitors by month, January to May"`（`project-management.md` 第 28 行与 `round1-audit.json` 第 2084 行），属于从流量分析模板拷贝后遗留的 Mock 文案污染。

---

### 2.3 医疗排班与酒店预定簇（`hospital-management` + `hotel` + `hotel/bookings`）

#### ⑥ `hospital-management`（`lg:grid-cols-7` 医疗排班与门诊临床面板）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/hospital-management`（`一手` · SSR 采集 + `1440×900` 及 `1024×900` 双视口实机坐标）
- **核心业务对象**：门诊/新患/手术总量、分性别就诊（含儿童维度 `Child`）、四大科室负荷（Cardiology/Neurology/Oncology/Pediatrics）、内嵌医生排班队列的真实月历、交接班备忘（Notes）、病种康复率（Top Treatment）、未来 7 天预约与近期手术患者。
- **布局拓扑与双视口实测（1440×900 vs 1024×900）**：
  - **行 0 通栏压缩指标带**：Card 0 `(273,177) 1132×112`（`padding: 0px`），4 项 KPI（`2,350` / `145` / `89` / `$9,583`）塞入单个通栏卡片，为下方高密度图表与月历节省了竖向空间。
  - **行 1 `lg:grid-cols-7`（4:3 非对称）**：`Patient Visits by Gender` `(273,305) 640×458`（Female 2,610 / Male 1,840 / Child 1,847）+ `Patients by Department` `(929,305) 476×458`（Cardiology 33% 275 / Neurology 24% 200 / Oncology 22% 187 / Pediatrics 21% 173）。在 `1024×900` 视口下，两卡依然保持按比例窄化同行（`402×458` vs `298×458`）。
  - **行 2 三等分临床协同区（`xl:grid-cols-3`，各 `367×495`）**：
    - Card 3（无标题，**`padding: 0px`**）：内嵌真实 7 列月历控件（`Calendar(139)`，`December 2026 Su–Sa`），底部直接下挂当日医生排班队列（`Dr. Sarah Wilson 02:00-03:00 PM pending`、`Dr. Mike Brown 11:00-12:00 PM active`、`Dr. Emma Lee 04:00-05:00 PM pending`）。
    - Card 4 `Notes`：团队交接班记录（如 `Dr. Smith's surgery at 10 AM`、`Night shift handover review` + `Add`）。
    - Card 5 `Top Treatment`：总治疗 `3,278`（`kpiStyle: 30px/600`），列出 7 类治疗人数与**康复率**（`Dermatology 89%`、`Diabetes Management 84%`、`Cardiac Care 48%`）。
    - *响应式变化*：`1024×900` 下这 3 张卡自动折成「2+1」两行（`350×495` + `350×495` + `350×464`）。
  - **行 3 再复用 `4:3`**：`Upcoming Appointments` 表（`640×486`，Next 7 days，含 Export）+ `Patients with Last Procedure`（`476×486`）。

#### ⑦ `hotel`（房态吞吐、客诉服务与渠道总览）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/hotel`（`一手` · SSR/RSC 采集；未测浏览器坐标）
- **核心业务对象**：当日入住/退房与总房量/预订分母基准、周预订流转漏斗、营销活动转化、客房即时请求流、实际 vs 预测营收、线上/线下渠道配比、房间预订单表。
- **布局拓扑与关键特征**：
  - 10 张具名卡片（`Card(11)`）+ `Recharts(3) / RadialBarChart(3)` + `Tabs(4)`（双粒度切换：`Week/Month/Year` 与 `D/W/M/Y`）+ `Badge(6)` + `Avatar(4)` + `Checkbox(7)`。
  - **垂直业务语义改写**：
    - 顶部 `lg:grid-cols-4` KPI 中，`Check-ins today 200 (+8.2% of 1,000 rooms)` 与 `Check-outs today 34 (-3.1% of 520 bookings)` 引入了**总资源容量分母**，而非单纯环比上周；
    - `Reservations` 呈现酒店独有的状态漏斗（`Confirmed 180 50%` → `Checked in 120 33%` → `Checked out 62 17%`）；
    - `Recent activities` 直接承载客房前厅工单流（如 `WW Wade Warren · Room 2747 · requested for a coffee and water · 16 mins ago`）；
    - `Bookings` 卡片拆解 `Online 14,839 (73%)` vs `Offline 5,556 (27%)`（底部附带一条模拟商业引导文案 `"Unlock in-depth analysis with a premium subscription."`）；
    - `Booking List` 7 列专业房态表：`Booking ID / Guest Name / Room Type / Room Number / Duration / Check-In & Check-Out / Status`（含 `Checked-In / Pending`）。

#### ⑧ `hotel/bookings`（房间 × 时间槽二维排期矩阵 · 关键子页 2）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/hotel/bookings`（`一手` · SSR 采集 + `1440×900` 浏览器实机审计）
- **核心业务对象**：多房间按时段切分的平面占用排期表（Room × Timeslot Matrix）。
- **布局拓扑与实机验证（1440×900）**：
  - **完全脱离卡片、图表与常规表格**：`round2-audit.json` 实测 `cardCount: 0`、`tableCount: 0`、`chartCount: 0`（SSR 仅外层匹配 `Card(1)`）。
  - 纵轴为 `Room 1`–`Room 7`，横轴为 7 个连续时间槽，顶部提供日期与 `Booking Room` 主动作按钮；已占用单元直接渲染跨时段彩色矩形块（`bg-yellow-50 dark:bg-yellow-950`、`bg-blue-50 dark:bg-blue-950`、`bg-orange-50 dark:bg-orange-950`），内置单号、客名、起止时间（如 `ID1928311 Damar 07:00 PM - 10:00 PM`），所有空闲槽位直接放置内联 `Add` 按钮。
- **真实观察瑕疵（一手保留）**：
  1. **横轴时间制严重错乱**：顶部时间刻度列为 `07:00 AM`、`08:00 AM`、`09:00 AM`、`10:00 AM`、`11:00 AM`、`12:00 AM`、**`13:00 AM`**（同时混用 24 小时制数值 `13:00` 与 `AM` 后缀）；
  2. **表头与单元格上下午矛盾**：表头全为 `AM`，而格子内预订时段全为 `PM`（`07:00 PM - 08:00 PM`、`09:00 PM - 10:00 PM`），且出现 **`11:00 PM - 12:00 PM`**（夜间 23 点至次日中午 12 点或午夜 `12:00 AM` 笔误）的 Mock 数据瑕疵；
  3. **业务粒度错位**：酒店主看板按「天/晚（`3 nights`）」建模，而 `/hotel/bookings` 实际按「小时槽」切分，更偏向会议室/钟点房排期模型。

---

### 2.4 物流与房产应用簇（`logistics` + `real-estate` + `real-estate/list` + `real-estate/filter`）

#### ⑨ `logistics`（`lg:grid-cols-5` 车队实时遥测、分级告警与运单追踪）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/logistics`（`一手` · SSR 采集 + `1440×900` 浏览器实机坐标）
- **核心业务对象**：在途车队焦点监控、单车装载率/油耗遥测、分级运维告警、分城市区域准点率、逐站履约运单表。
- **布局拓扑与实测坐标（1440×900）**：
  - **行 0 5 列通栏指令带（`lg:grid-cols-5`）**：`Card 0: (273,137) 1132×104`（`padding: 0px`），把 5 个物流核心状态压缩进单条横幅：`Active vehicles (7/10 · 2 running late)`、`On-time delivery (94.7%)`、`Delivered today (64 · 122 packages still on board)`、`Exceptions (2)`、`Dock appointments (7 · Next at 13:00)`。页头副标题显式注明网络与日期（`Tuesday, November 24 · New York metro network`）+ `Appointments` / `New shipment` 操作纽。
  - **行 1 `2:1` 实时车队与告警主控区（`756px` vs `360px`）**：
    - 左侧 `Live fleet` `(273,257) 756×680`（`padding: 0px`）：含 `Open live map` 交互入口、重点异常车辆追踪卡（`TRK-208 Box truck · NY 84-KLM · Delayed · Ethan Brooks · Next stop Long Island City · ETA 10:20 +25 min · Stops 3 of 7 · Remaining 16.4 km`）以及底栏 5 态车队分布（`On route 5 / Delayed 2 / Completed 1 / Idle 1 / In workshop 1`）。
    - 右侧上下双叠：`Operations` `(1045,257) 360×187`（`57% Load factor 22,930 of 40,300 kg`、`94.7% On-time`、`66% Avg fuel`）+ `Alerts` `(1045,460) 360×477`（`5 open · 1 critical`，列出 `Engine temperature high TRK-115 at 97 °C`、`Service overdue TRK-611`、`Low fuel TRK-520 at 43%` 等 5 条告警，每条直挂 `Track TRK-xxx` 定位按钮）。
  - **行 2 三等分统计栏（`xl:grid-cols-3`，各 `367×287`）**：`Deliveries`（`7d / 14d` Tabs + Recharts 图表）、`On-time by zone`（纽约 6 区准点率对比 `target 90%`，Bronx 82% 低于基线）、`Fleet status`（`10 vehicles` + 维保里程阈值提醒 `3 due for service within 1,000 km`）。
  - **行 3 全幅通栏运单表（`1132×501`）**：`Active shipments` 6 列（`Shipment / Route / Vehicle / Next stop / Progress / Status`），同行集成客户、仓网路线、车号司机、下一站 ETA 延迟、进度百分比与 `Exception / In transit` 状态。

#### ⑩ `real-estate`（资产运营总控台）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/real-estate`（`一手` · SSR 采集 + `1440×900` 浏览器实机坐标）
- **核心业务对象**：成交营收、明星房源实体卡（The Somerset）、交易成单率、分日历节点提醒、可外呼潜客流、销售渠道归因、在售房源与耦合排班日历。
- **布局拓扑与实测坐标（1440×900）**：
  - 共 **13 张实测卡片**（`Avatar(26)` 全站最多 + `Calendar(140)` + 2 图 + 2 表）：
    - 行 1（`xl:grid-cols-4`，各 `271×115`）：`Active Leads (120)`、`Total Revenue ($96.7M)`、`Active Listing (23)`、`Total Closed (42)`。
    - 行 2（左右等宽 `558px` 高度严丝合缝匹配：`225 + 16 + 130 = 371`）：左 `Performance` `(273,252) 558×371`（`W/M/Y` Tabs + Recharts 营收与访问曲线）；右拆为上卡 `The Somerset` `(847,252) 558×225`（明星房源摘要：`House · Recommended to 14 leads · Sold 175 · Rented 125 · Views 2K+`）与下卡 `Deals` `(847,493) 558×130`（`24% closed · Closed 42 / In progress 132`）。
    - 行 3：`Reminders` `(273,639) 558×381`（`All / Assigned / My Schedule` Tabs + `OCT 08..28` 月日方块 + 协作头像组）。
    - 行 4（`1:2:1` 配比，`y=1036, h=290`）：`Leads` (`271×290`，每条带地域与直接可执行按钮 `Call Jessica Chen` 等) + `Sales Analytics` (`558×290`，4 渠道占比) + `Property Overview` (`271×290`，`1,232 Total Property`：Listed 65% / Sold 35%)。
    - 行 5（`3:1` 表历并排，`y=1342, h=591`）：左 `Active Listings` Table `(273,1342) 845×591`（6 列：`Property[含地址] / Type / Cost / Active Leads[Avatar 堆叠] / Views / Status[Available 或 24/28 Occupied]`）；右为无标题 `Calendar` 卡片 `(1134,1342) 271×591`（`padding: 0px`）。
  - **跨页数据口径不一致细节**：主看板 KPI 卡片显示 `Active Listing: 23`，`Active Listings` 卡片描述写 `7 properties on the market`，而子页 `/list` 与 `/filter` 总条目数均为 `16` 条。

#### ⑪ `real-estate/list`（全量房源资产管理列表 · 关键子页 3）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/real-estate/list`（`一手` · SSR 采集 + `1440×900` 浏览器实机坐标）
- **核心业务对象**：不动产资产台账、区间定价与物业投诉风险监控。
- **布局拓扑与实测坐标（1440×900）**：
  - 全幅单表架构（`Card 0`: `(273,121) 1132×962`，`padding: 0px`，`0 Charts`）。
  - 工具栏提供 `Add property` 主按钮、`Filters`、`Checkbox(11)` 批量多选及 `Status / Price / Sqft` 列排序。
  - 5 个业务列：`Property name`（含 `ID4567` 资产编码）、`Status`（`For rent / For sale / Renovation / Under construction` 四态色点）、`Price`（**区间估值** `$610,000 – $630,000`）、`Sqft`（面积）、**`Complaints`（利用 `Progress(10)` 进度条直观可视化 0%–90% 投诉指数）**。

#### ⑫ `real-estate/filter`（C 端化多维属性检索引擎与图文房源橱窗 · 关键子页 4）
- **URL 与可信度**：`https://shadcnuikit.com/dashboard/real-estate/filter`（`一手` · SSR 采集 + `1440×900` 浏览器实机坐标 + 全局 `tokens-and-config.md` `.maplibregl-popup-content` 线索）
- **核心业务对象**：多维分面筛选器（Faceted Filter）与图文房源卡片目录（Property Catalog）。
- **布局拓扑与实测坐标（1440×900）**：
  - **彻底跳出后台仪表盘形态**（`0 Charts`、`0 Tables`）：
    - 左侧固定筛选侧栏 `Filter` `(273,73) 320×736`：含 `Reset` 按钮、Location 下拉、Price range 5 档单选（含 `Custom`）、Property type 分类胶囊（`All / House / Medical / Office / Shophouse / Apartment`）、Bedrooms、8 项 `Amenities` 设施标签（Backyard / Fireplace / Garden / Garage / Gym / Swimming Pool / Surveillance Cameras / Laundry）及实时汇总确认按钮 `Show 16 results`。
    - 右侧 `xl:grid-cols-3` 图文橱窗网格：共 9 张等尺寸卡片（每张严格为 **`255×291`**，`padding: 0px 0px 16px` 实现头图全幅贴顶无白边），呈现年租金（`$19,999 / year`）、`h3` 物业名、地址坐标（SSR 提取出 `Map/Geo(9)`，对应 9 张卡的地理节点；仓库 `globals.css` 亦预置了 `.maplibregl-popup-content` 与 `.maplibregl-popup-tip`）、评分（`4.2–5.0`）、空间结构（`8 rooms · 4 beds · 3 baths`）及底部分页（`Showing 1 to 9 of 16 properties`）。
  - **实机渲染校准**：在 `1440×900` 首屏静态实测中，全部 10 张 Card 为 `Filter`（1 张）+ 9 张图文房源卡，**并未**在首屏右侧默认渲染出一块常驻大地图画布（交互式地图切换/弹窗未在当前静态抓取中触发）。

---

## 3. 垂直行业的 Widget 语汇图谱（Domain Widget Vocabulary）

汇总 8+4 页面提炼出 6 大类超越「KPI Card / AreaChart / DataTable」的专属业务 Widget 语汇：

| Widget 语汇类型 | 典型代表页面 | 核心结构与数据密度特征 |
|---|---|---|
| **压缩遥测通栏（Compact Telemetry Strip）** | `hospital-management`、`logistics` | 取消独立 4 卡片外边距与呼吸感，将 4–5 项 KPI 压入 `padding: 0px`、`h: 104–112px` 的单张通栏卡片（`lg:grid-cols-5` 等），只为首屏让出 200px+ 纵向视口。 |
| **内嵌交易 / 换算终端（Inline Action Terminal）** | `crypto`、`payment` | 将表单（`Buy/Sell` Tabs、币种选择、双框换算、网络费/汇率实时提示、`Make Payment / Convert` 主钮）直接作为首屏平等卡片，打破 Dashboard“只读不写”限制。 |
| **时序资源排期矩阵（Calendar & Slot Matrix）** | `hr`、`hospital-management`、`real-estate`、`hotel/bookings` | 三种演化形态：① `grid-cols-7` 周历条（`hr`）；② 月历 `Calendar` 下挂医生队列或紧贴右侧列表（`hospital-management`、`real-estate`）；③ 彻底卸下 Card 外壳的「房间×时间槽」二维色块网格（`hotel/bookings`）。 |
| **实时追踪与行动流（Live Stream + Verb CTA）** | `logistics`、`real-estate`、`hotel`、`hr` | 列表行内不仅展示状态，直接挂载高确定性业务动词按钮：`Track TRK-115`（物流告警）、`Call Jessica Chen`（房产潜客）、`Join meeting`（HR 会议）、`Room 2747 · 16 mins ago`（酒店礼宾请求）。 |
| **结构化实体橱窗卡（Rich Entity Showcase）** | `payment`、`real-estate`、`real-estate/filter` | 含视觉锚点（国旗、实景头图 `padding: 0px 0px 16px`）、核心属性规格（`8 rooms 4 beds 3 baths` / `Available to withdraw`）与外部推荐度指标（`Recommended to 14 leads` / 评分 `4.6`）。 |
| **内联风险/进度单元格（Inline Bar Cell）** | `real-estate/list`、`project-management`、`logistics` | 在 DataTable 单元格内嵌入 `Progress` 进度条，分别映射为**物业投诉率（`Complaints 0%-90%`）**、**项目交付进度**与**运单站点履约率**。 |

---

## 4. 状态徽章与色彩语义编码规律（Color & Badge Semantics）

所有测试页面底座统一保持极简黑白灰系统（Light `--background: lab(100% 0 0)`、`--primary: lab(7.78% 0 0)`、`--border: lab(90.95% 0 0)`；Dark `--background: lab(2.75% 0 0)`、`--card: lab(7.78% 0 0)`），但在垂直业务层演化出 **四套克制而明确的语义编码规范**：

1. **柔和边框胶囊徽章（Soft Tinted Pill Badge）** —— 主用于金融对账、出勤等强状态终态页（`payment/transactions`、`hr`、`real-estate`）：
   - **正向 / 完成 / 可用**：`bg-green-50 text-green-800 border-green-400`（暗色 `bg-green-900/70`）或 `bg-green-500/10 text-green-700`（`hr` 也用 `/15` 变体；`crm`/`ecommerce` 通用对照多用 `emerald-500/10` + `emerald-700`）。
   - **待定 / 处理中 / 迟到**：`bg-orange-50 text-orange-800 border-orange-400`（暗色 `bg-orange-900/70`）或 `bg-amber-500/10 text-amber-800` / `bg-amber-500/15 text-amber-700`。
   - **失败 / 缺勤 / 违约**：使用系统语义令牌 `bg-destructive/10 text-destructive border-destructive/50`。
2. **微圆点 + 中性文字（`6px` Dot + Label）** —— 主用于高密度多状态表格或非极性分类枚举（`real-estate/list`、`project-management`、`hotel`、`logistics`），避免全表高饱和块干扰阅读：
   - 例如 `real-estate/list` 资产生命周期采用 4 色圆点：`bg-emerald-500`（可用租售）、`bg-blue-500`、`bg-amber-500`（翻新中 `Renovation`）、`bg-slate-400`（在建 `Under construction`）；
   - `hospital-management` 与 `hotel` 借助低冲突中明度色点（`bg-indigo-500`、`bg-purple-500`、`bg-teal-500`、`bg-sky-500`、`bg-violet-500`）区分科室与预订渠道。
3. **排期块铺底（Full-Cell Schedule Block）** —— 仅用于 `hotel/bookings` 二维时间槽：
   - 采用大面积极浅饱和背景 `bg-yellow-50 dark:bg-yellow-950`、`bg-blue-50 dark:bg-blue-950`、`bg-orange-50 dark:bg-orange-950`，让时段跨度与多人排期在矩阵中一眼可辨。
4. **金融极性与等宽对齐（Polarity + `tabular-nums`）** —— `payment`、`crypto`、`finance`：
   - 涨跌、资金流入/流出统一绑定 `tabular-nums`（全局所有 KPI 与金额均实测启用 `fontVariantNumeric: tabular-nums`），配合 `text-emerald-600 dark:text-emerald-400`（正）与 `text-red-600 dark:text-red-400` / `text-destructive`（负）。

---

## 5. 三档信息密度切换规律（Three-Tier Density System）

尽管全局卡片统一定型为 `border-radius: 14px`、卡片内主标题 `14px/600`（KPI 小卡标题 `14px/400`）、KPI 核心数字 `24px/600/tabular-nums`（偶见 `30px/600` 如 `hospital-management` `Top Treatment`），且卡片内部弹性间距默认 `gap: 12px`，但通过外边距清零、KPI 压缩与网格列数调节，整个垂直矩阵实测出清晰的三档密度：

| 密度档位 | 代表页面 | 首屏与容器特征（实测证据） | 高频 Spacing 类与交互密度 |
|---|---|---|---|
| **Tier 1：高密度监控 / 调度 / 交易操作档** | `logistics`、`hospital-management`、`crypto`、`payment`、`payment/transactions`、`hotel/bookings`、`real-estate/list`（对照：`ai-analytics`） | • **首屏 KPI 压扁或取消**：通栏 `1132×104`（`logistics`）或 `1132×112`（`hospital-management`），或首屏直接三列下单台（`crypto`）。<br>• **Card 容器广泛 `padding: 0px`**：地图、日历、全幅表格及矩阵去掉内边距消除双层嵌套感。<br>• **极简容器数**：子页集中为 0–1 张卡片（`hotel/bookings` `0 Cards`、`payment/transactions` `1 Card`）。 | `p-2`、`p-3`、`py-2`、`gap-1.5`、`gap-2`、`gap-3`、`gap-0.5`；单卡首屏即承载过滤、排序、勾选、`Track`/`Add`/`Make Payment` 动作。 |
| **Tier 2：中密度复合业务分析档** | `hr`、`project-management`、`hotel`、`real-estate`（对照：`ecommerce`、`sales`、`crm`、`finance`） | • **标准化 4-KPI 顶带 + 纵深卡片墙**：KPI 卡严格对齐 `271×115`（`padding: 16px 0px`），但卡片总数膨胀至 **10–13 张**（`hr` 13、`real-estate` 13、`project-management` 10、`hotel` 10）。<br>• **纵深多屏滚动**：如 `project-management` 实测高 `1983px`、`hospital-management` `1818px`，融合图表、Avatar 协作流、提醒与末尾大表格。 | 在 `p-3` / `gap-3` / `gap-4` 基础上混用 `gap-5`、`gap-6`、`gap-x-8`，兼顾多组件并列与可读性。 |
| **Tier 3：低密度引导 / 图文检索橱窗档** | `real-estate/filter`（对照：`academy`、`workflow-automation`、`widgets/fitness`） | • **去图表、去表格化**：`real-estate/filter` `0 Charts / 0 Tables`，固定 `320×736` 筛选侧栏 + `xl:grid-cols-3` 图文卡片（`255×291`，`padding: 0px 0px 16px` 顶图贴边）。<br>• 对照页 `academy` 引入欢迎引导头、`workflow-automation` 则全屏让位于节点拖拽画布（`0 Cards`）。 | 引入 `space-y-6`、`gap-6` 等更大组距；面向浏览选品、流程编排与学习引导。 |

---

## 6. 跨页面保留的一手真实瑕疵清单

1. **`hotel/bookings` 时间轴与数据逻辑错乱**（`https://shadcnuikit.com/dashboard/hotel/bookings`，`一手`）：表头时间槽依次出现 `07:00 AM` 到 `12:00 AM` 后紧接非法 **`13:00 AM`**；且表头全为 `AM`，格内预约全为 `PM`（并包含 **`11:00 PM - 12:00 PM`** 的上下午错乱字符串）；同时业务粒度按小时排期，与主看板 `/hotel` 的按晚（`nights`）预订口径割裂。
2. **`project-management` 卡片副标题跨模板残余**（`https://shadcnuikit.com/dashboard/project-management`，`一手`）：`Project Efficiency` 卡片描述写着 `"Visitors by month, January to May"`，明显系网站流量模板复用后未替换的文案。
3. **`real-estate` 跨页房源数量口径打架**（`https://shadcnuikit.com/dashboard/real-estate` vs `/list` & `/filter`，`一手`）：主看板 KPI 卡显示 `Active Listing: 23`，`Active Listings` 列表副标题写 `7 properties on the market`，而子页 `/list` 与 `/filter` 的分页总数均为 `16` 条。
4. **`hotel` 主看板混入 Pro 营销占位文案**（`https://shadcnuikit.com/dashboard/hotel`，`一手`）：`Bookings` 渠道卡片底部文本残留 `"Unlock in-depth analysis with a premium subscription."`。

---

## 和先验不一样的地方

1. **推翻**：「套壳换皮（4 KPI + 1 图 + 1 表）」假设被推翻（对照 `00-prior.md` §1.1 & §3.1）。实测显示 8 大垂直主看板中，`payment`、`crypto`、`logistics`、`hospital-management` 连首屏 4 KPI 条带都已重塑为币种钱包卡、6 列撮合下单台、5 列 104px 压缩遥测带与 4 合 1 通栏条；4 个子页更是彻底剥离图表与统计卡片。
2. **推翻**：「统一 12 列等宽栅格与 `p-6`/`gap-6` 均等密度」假设被推翻（对照 `00-prior.md` §1.4）。垂直业务按对象动态采用 `xl:grid-cols-6`（`crypto`）、`lg:grid-cols-7` 4:3（`hospital-management`）、`lg:grid-cols-5`（`logistics`）、`1:2:1` + `3:1`（`real-estate`），并且清晰分化出高/中/低三档间距与 `padding: 0px` 容器策略，而非全局统一的 `p-6 / gap-6`。
3. **加深**：「垂直业务延伸为多页应用簇（Application Cluster）」的组织深度超出先验（对照 `00-prior.md` §3.1）。不只是单一页面展示，`payment`、`hotel`、`real-estate` 均已拆出承担专业重操作（对账表、无卡片时间槽排期矩阵、投诉率资产表、分面筛选图文目录）的子路由，与主概览页分工协作。
4. **加深**：「Demo 级接缝瑕疵」的具体落点比先验更具体（对照 `00-prior.md` §1.5）。不仅缺少复杂边界防护，一线实机和 SSR 文本中存在 `hotel/bookings` 的 `13:00 AM` / `11:00 PM - 12:00 PM` 错乱、`project-management` 的 `"Visitors by month"` 拷贝残留、`real-estate` 跨页 `23 vs 7 vs 16` 数据口径冲突等硬编码接缝痕迹。
5. **新增**：发现 **「Action-First（动词与表单前置）」设计基因**。垂直业务不再把 Dashboard 局限为只读看板：`crypto` 首屏嵌入下单表、`payment` 首屏嵌入汇率换算与 KYC 横幅、`logistics` 告警直挂 `Track TRK-*`、`real-estate` 潜客卡直接放 `Call [Name]`、`hotel/bookings` 空槽位直接内联 `Add` 按钮。
6. **新增**：发现 **「`padding: 0px` 贴边容器 + 分层状态编码（柔框徽章 vs `6px` 色点）」规范**。`logistics` 地图卡、`hospital-management` 日历、`payment/transactions` 及 `real-estate/list` 均通过 `padding: 0px` 避免双重卡片内框，而表格高密区优先使用 `6px` 圆点而非全行高饱和胶囊，防止视觉过载。
7. **新增**：发现 **「中性黑白灰底座 + 垂直按需解锁语义色盘」机制**（对照 `00-prior.md` §1.2）。底层主题变量确实保持纯中性灰阶（`lab(100% 0 0)` / `lab(7.78% 0 0)`），但一旦进入医疗科室（`indigo/purple/teal`）、酒店房态（`yellow/blue/orange` 时间块）与房产状态（`emerald/blue/amber/slate`），局部按需调用 Tailwind 色阶做业务编码，并非全站死守单一黑白灰。

---

## 信息不足的维度

1. **`payment`、`hr`、`hotel` 缺少浏览器实机坐标与响应式折叠实测**：这 3 个主看板未纳入 `round1-audit.json` / `round2-audit.json`，因此缺少 `1440×900` 精确像素尺寸、页面总高度及 `1024×900` 响应式断点折行数据。
2. **地理地图（MapLibre）与动态交互状态未在浏览器中实机触发**：仓库 `globals.css` 确认引入了 `.maplibregl-popup-content`、`real-estate-filter` 提取出 `Map/Geo(9)` 线索、`logistics` 拥有 `Open live map` 按钮，但 `1440×900` 静态首屏审计中 `real-estate/filter` 仅呈现筛选栏与 9 张图文卡（未见常驻地图画布），未能实机点击验证地图弹层、缩放及客户端过滤联动逻辑。
3. **Pro 版 8+4 页面内部源码不可见**：开源仓库仅包含 `/admin` 免费版，商业 Pro 页面的 JSX 结构、状态管理（Zustand/本地 state）与组件拆分复用率无法通过源码直接审计，仅能由 SSR/RSC 及渲染 DOM 反推。
4. **暗黑模式（`.dark`）与移动端（`375×812`）在垂直子页上的表现未全量采集**：除 `hospital-management`（与对照 `ecommerce`）外，其余 7 个主看板与 4 个子页均缺乏 `1024×900` 及以下视口的实机布局审计；`hotel/bookings` 的三色排期块与 `real-estate/filter` 图文卡在 `.dark` 下的对比度亦未实机截图验证。
5. **极限长文本、CJK 字符与真实业务状态边界未测试**：全部页面均基于较短的英文/印尼地名 Mock 数据（如 `Jl. Klan Aldebaran Ou`、`Renata`），未测试中英文超长房源名、多行部门名称或空数据状态（Empty State）下的卡片高度撑破或截断表现。
