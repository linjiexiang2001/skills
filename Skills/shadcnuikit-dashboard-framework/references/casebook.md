# shadcnuikit · Dashboard 设计案例库（22 张行业实证卡）

> 按「商业营收」「AI 与新形态工作台」「垂直行业对象驱动」「底座工程与反模式警示」四类收录 22 张一手实证案例卡；其中超四分之一（8 张）包含实测数据穿帮、交互断层或响应式退化反思。所有像素尺寸取自 `1440×900`（及标明的 `1024×900`）浏览器实机审计或 SSR/源码快照，未实测部分如实留白。

---

## C01 · 商业综合 · `/dashboard/default` S 型交错混搭与早期模板拼装反思

- **处境**：通用 SaaS 经典工作台首页，既要展示订阅与营收数字，又想在同一屏放进团队成员管理、客服即时对话、付费方式录入与近期付款表格。
- **实际做法**：
  1. 放弃顶栏 4 等宽 KPI 条带，全页采用 3 栏基网格（`lg:grid-cols-3`）构成「1:1:1 → 4:8 → 8:4」S 型交错：Row 1 并排 `Team Members`、`Subscriptions`（`+4,850`）与 `Total Revenue`（`$15,231.89`）三张 `367×244px` 等宽卡片；
  2. Row 2 左窄右宽（`367px : 749px`）：左侧放无标题即时对话卡片（`padding: 16px 0px 0px`），右侧 `lg:col-span-2` 放宽幅趋势图卡；
  3. Row 3 反转为左宽右窄（`749px : 367px`）：左侧 `Latest Payments` 表格（4 列 8 行带分页，`padding: 16px 0px 0px`），右侧 `Payment Method` 付款录入表单。
- **实证摘录**：首屏 KPI 因内嵌迷你图被撑高至 `244px`（标题维持 `14px/600`，数字 `24px/600/tabular-nums`）；全部 7 张卡片均采用 `radius: 14px`、`gap-4`（`16px`）与 `1px oklab(0.145 ... / 0.1)` ring。—— `https://shadcnuikit.com/dashboard/default`（实机审计）
- **结果与代价**：S 型交错在视觉上平衡了「窄表单/聊天」与「宽图表/表格」的配重，并与开源仓库 `/admin` 截然不同；**但暴露了严重拼贴穿帮**——中屏核心大卡（`749×335`）竟硬塞入健身追踪卡 `Exercise Minutes`，且 `$15,231.89` 与 `ecommerce` 撞车、`Latest Payments` 7 条客户数据（如 `Abraham Lincoln`）与 `crm` 线索表一字不差。
- **可以类比到**：需要把协作卡片、对话、轻量表单与图表/表格混排在同一工作台首页，但需警惕组件拼装后主题跑题的场景。
- **出处**：`https://shadcnuikit.com/dashboard/default` · 可信度：一手

## C02 · 商业电商 · `/dashboard/ecommerce` 四层渐进非对称与 1024px 侧栏挤窄代价

- **处境**：电商经营分析主看板，需要在有限首屏后逐步展开增长趋势、地域/渠道/评价三维归因，并在底部并排呈现订单履约与热销商品两张明细表。
- **实际做法**：
  1. Row 1 用 `sm:grid-cols-2 xl:grid-cols-4` 压出 4 张极矮紧凑纯数 KPI（`271×115px`），刻意将卡片标题降权为 **`14px/400`**，让位给下方 `24px/600/tabular-nums` 数字；
  2. Row 2 用 `xl:grid-cols-2`（`6:6`）并排两张 `558×329px` 趋势对比卡（`Total Revenue` 与内置 `Week/Month/Year` Tabs 的 `Returning Rate`）；
  3. Row 3 用 `lg:grid-cols-2 xl:grid-cols-3`（`4:4:4`）排三张 `367×438px` 归因卡，并为第 3 张 `Customer Reviews` 加 `lg:col-span-2 xl:col-span-1` 防两列折行孤儿；
  4. Row 4 改用 `xl:grid-cols-12` 实现 **`7:5` 非对称双表**（`Recent Orders` 4 列占 `654×646px`，`Best Selling Products` 3 列收窄至 `462×646px`）。
- **实证摘录**：`1024×900` 实测下 `sidebar` 仍维持 `256px` 展开，主区缩至 `750px`（净宽 `716px`），卡片重排为 `350px` 两列并触发 `Customer Reviews` 占满 `716px` 整行，整页高度从 `1722px` 暴增至 **`3190px`（+85.2%）**。—— `https://shadcnuikit.com/dashboard/ecommerce`（双视口实机审计）
- **结果与代价**：`1440px` 下四层节奏递进极佳，且 `7:5` 按列数精确分配桌宽的做法非常合理；**代价与瑕疵**：① `1024px` 侧栏不折叠引发页高翻倍；② Row 1 4 指标中有 3 个是 SaaS 指标（`MRR`/`Active Users`/`User Growth`）而非 Orders/AOV；③ 地域榜将格陵兰岛排为 `$1.20M` 全球第二。
- **可以类比到**：标准「指标概览 → 双图趋势 → 多维分布 → 非对称双表」电商/SaaS 经营分析页；落地时必须在 `<=1280px` 启用侧栏自动收起。
- **出处**：`https://shadcnuikit.com/dashboard/ecommerce` · 可信度：一手

## C03 · 商业客户 · `/dashboard/crm` 通栏四分栏压扁首屏与窄卡进度条漏斗

- **处境**：销售团队 CRM 看板，既要交待核心销售业绩指标，又要在中屏放进线索来源、销售待办和 5 阶段商机漏斗，同时保留底部宽敞的线索跟踪表。
- **实际做法**：
  1. 首屏放弃 4 张独立小卡边框，把 `Target completion`、`Total customers`、`Total deals`、`Total revenue` 合并进同一张 `1132×172px` 通栏卡片 `Performance Overview`（内嵌 `sm:grid-cols-2 xl:grid-cols-4`）；
  2. 中屏 `xl:grid-cols-3` 三等分（`367×385px`）：左放 `Leads by Source` 分布图，中置可勾选 Checkbox + `Add Task` 的 `Tasks` 待办卡，右用 **`Shadcn Progress` + 5 行列表**替代 SVG 漏斗渲染 `Sales Pipeline`（`Lead → Closed Won`）；
  3. 底屏按 `8:4`（`749×605px` : `367×605px`）左置带筛选与搜索框的 `Leads` 6 列表，右置 `Top Sales Reps` 排行榜。
- **实证摘录**：全页仅 **6 张卡片**却承载完整闭环；`Sales Pipeline` 用 5 条进度条直接列出各阶段单数、金额与占比（`38% → 24% → 18% → 12% → 8%`），避免了 `367px` 窄卡放 SVG 漏斗的文字截断风险。—— `https://shadcnuikit.com/dashboard/crm`（实机审计）
- **结果与代价**：单卡合并首屏使视觉噪音明显低于多卡并排；**但存在直接数据串台**：`Leads` 表中 7 位线索姓名、邮箱与金额（如 `ken99@yahoo.com $316.00`、`abe45@gmail.com $242.00`）直接拷贝自 `default` 付款表，仅补拼了 `Company`/`Source`/`Date`。
- **可以类比到**：卡片过多显凌乱的中后台页面（用单卡多列分栏合并顶栏 KPI），以及窄容器内需要展现转化漏斗的组件选型。
- **出处**：`https://shadcnuikit.com/dashboard/crm` · 可信度：一手

## C04 · 商业财务 · `/dashboard/finance` `3:2` 纵切嵌套对齐与 `30px` 焦点字阶

- **处境**：企业/团队资金与财务驾驶舱，需要在同一屏容纳账户可支配余额（附转账/收款动作）、预算使用率、收入/支出对比结构，以及下方多卡钱包与交易流水。
- **实际做法**：
  1. Row 1 用 `xl:grid-cols-4` 排出 4 张增高动作 KPI 卡（`271×163px`，`14px/400` 标题 + `24px/600` 数字）：`My balance` 底部内嵌 **`Transfer` / `Request`** 按钮，`Expenses` 嵌入预算进度，`Pending invoices` 嵌入迷你 Recharts 趋势图；
  2. Row 2 三等分（`367×445px`）将 `Income Sources`（`$92,000`）与 `Monthly Expenses`（`$26,450`）的主数字升格至 **`30px / 600 / tabular-nums`** 焦点字阶；
  3. Row 3 采用 **`lg:grid-cols-5`（`lg:col-span-3` : `lg:col-span-2` = `673px : 443px`）**，左侧为 `Transactions` 4 列表（`529px` 高），右侧拆为上下纵切双卡：`Saving Goal`（`148px` 高，`30px` 数字）+ `16px` 间距 + `My Wallet`（`365px` 高，4 张 `font-mono` 掩码银行卡），总高 `148 + 16 + 365 = 529px` 与左表精确平齐。
- **实证摘录**：全页算术 100% 闭环——`Income Sources` 6 项求和 = `$92,000`；`Spending Summary` 4 项求和 = `$26,450`（精确等于顶卡及中卡月支出）；`My Wallet` 4 张卡余额相加 = `$34,118.10`（精确等于 `Total balance`）。—— `https://shadcnuikit.com/dashboard/finance`（实机审计）
- **结果与代价**：`finance` 是商业类算数一致度与空间几何对位最高的一页（非 `7:5` 而是 `3:2` 纵切等高闭环）；**不足之处**：`My balance`（`$125,430`）与 `My Wallet`（`$34,118.10`）缺少口径注释，且流水表仅有 `View all` 无页内筛选。
- **可以类比到**：左右模块高度不对等时，用 `grid-cols-5`（`3:2`）或右侧纵向拆分两张小卡来配平高表格的精细二维布局。
- **出处**：`https://shadcnuikit.com/dashboard/finance` · 可信度：一手

## C05 · 商业分销 · `/dashboard/affiliate` 情景化顶栏、5 列 KPI 与锁定期余额建模

- **处境**：面向分销合伙人/联盟客的运营结算台，核心关注链接点击、单次点击收益（EPC）、等级佣金加成与 30 天退货锁定期后的可提现资金。
- **实际做法**：
  1. **顶栏彻底破格**：撤掉通用 `DateRange + Export`，改用 `Welcome back, Toby` + 实时活动摘要（`"Black Friday week is live."`）+ `Today / 7 days / This month` 分段 Tab + **`New link`** 主行动按钮；
  2. 首屏采用 **`grid-cols-2 md:grid-cols-3 xl:grid-cols-5`** 5 列 KPI 条（含防孤儿 `col-span-2 md:col-span-1`），统一为 `vs same days last month` 同期对比口径，并把 `rose-500/10` 替代刺眼正红；
  3. 中屏聚焦领域机制：`Partner level`（白金 `+3%` 与 5 级进位条）、`Available balance`（可提现 `$3,317.44` vs **30 天锁定期 `$5,342.50`** + `Pay out` 按钮）、`Monthly goal`（按日均 `$193.75` 推算 `Projected $5,810` 并附 run-rate 动态预警）；底屏用 `2:1` 排 `Top links` 表与 `Clicks by channel`。
- **实证摘录**：全页关键公式 100% 吻合：`$4,535.21 / 7,511 clicks = $0.60 EPC`、`260 / 7,511 = 3.46% Conversion rate`，动态提示 `"At $193.75 a day you reach the goal only if Black Friday week beats your average"`。—— `https://shadcnuikit.com/dashboard/affiliate`（SSR 采集；缺实机 px 测量）
- **结果与代价**：业务仿真度极高，示范了如何在 5 列 KPI 下做好响应式防孤儿，以及如何用「在途锁定期 + 目标流速预警」替代空泛统计数；**局部接缝**：底部排行是 `last 30 days`（9,072 clicks），与首屏 `This month`（7,511 clicks）时间窗口未联动统一。
- **可以类比到**：渠道分销、创作者收益结算、返佣中心及多指标 5 列响应式仪表盘。
- **出处**：`https://shadcnuikit.com/dashboard/affiliate` · 可信度：一手

## C06 · AI 监控 · `/dashboard/ai-analytics` 配额分母 KPI 与 Input/Output 拆维主图

- **处境**：AI 应用与大模型用量监控后台，团队关心的核心不是同比营收，而是 Token 额度红线、输入输出成本剪刀差、Prompt 缓存命中率以及成员/模型消耗排行。
- **实际做法**：
  1. 顶栏切换为实时性更强的 `Last 24 hours / Last 7 days / Last 30 days` 分段 Tab + `Export Report`，使首屏 KPI 起点下移至 `y=161`；
  2. 4 张 `271×141px` KPI（`Volume / Activity / Cost / Efficiency`）中 3 张用**容量/目标分母**（`of 5,000,000`、`of 18,000`、`of 80% goal`）替代环比 %，并将 `Cache Hit Rate` 提至首排；
  3. 紧随其后横插通栏 `1132×401px` `Daily token consumption` 主图，**显式拆分 `Input tokens` 与 `Output tokens`** 双序列并支持 `Tokens / Cost` 原地切换；中段 3 列卡分别嵌套 `All / 7d / 1m / 6m / 1y` 五档周期 Tab，下段引入 `Sarah vs team benchmark` 个人效率对标，底部放 7 列可排序 `Member usage`（`1132×386px`）。
- **实证摘录**：全页共 12 卡、10 图、1 表、15 个 Tab 触发器，串联起「总量额度 → 日级输入输出 → 模型占比 → 个人基准 → 成员费用分摊」的完整归因链。—— `https://shadcnuikit.com/dashboard/ai-analytics`（实机审计）
- **结果与代价**：信息架构极契合 LLM FinOps 场景；**但暴露多处 Mock 漏洞**：两张中屏卡同时写着美元符号后置的错误格式 `( 23$ )`；顶部 `Cost`（`$245.80`）与中屏 `Cost Breakdown`（`$97.61`）及底部 5 人合计（`$5,171.30`）账目相差逾 20 倍；且把 `Deep research` 任务与基础模型混列比较。
- **可以类比到**：AI 客服 Token 消耗监控、配额预警驾驶舱、多模型调用费用归因看板。
- **出处**：`https://shadcnuikit.com/dashboard/ai-analytics` · 可信度：一手

## C07 · 编排工作台 · `/dashboard/workflow-automation` 零卡片三栏画布破局与高饱和节点色

- **处境**：自动化工作流编辑器虽属于 `Apps` 工具族，但在展示架构中却挂载在 `/dashboard/` 一级路由下，核心任务是触发器选择、有向无环图（DAG）节点连线与试运行保存。
- **实际做法**：
  1. **彻底放弃通用 Dashboard 容器语法**：实机检测为 **`0 Card / 0 Chart / 0 Table`**，不用 `rounded-xl` 卡片栅格与 Recharts 图标，全面改为「左栏 `Steps`（Favorites 2 / Triggers 6 / Actions 6 搜索与拖放库）+ 中栏 `Order processing` 顶栏（`Active` Switch + `Test run` + `Save`）与流程画布 + 右栏 `Add step` 属性面板」的三栏工作台；
  2. 为节点画布内置完整的键盘无障碍操作提示（Enter/Space 选中、方向键移动、Delete 删除、Escape 取消）；
  3. 打破全站低饱和单色图表习惯，在画布节点上集中使用 11 种高饱和实底色（`bg-emerald-600`、`bg-violet-500`、`bg-orange-500`、`bg-blue-600` 等）区分 Stripe / Google Sheets / ChatGPT / Email / Slack / HubSpot 等第三方集成。
- **实证摘录**：`cardCount: 0, chartCount: 0, tableCount: 0, hasFlowCanvas: true`，在主区域内靠线框画布与色块图标建立毫秒级节点辨识度。—— `https://shadcnuikit.com/dashboard/workflow-automation`（实机审计）
- **结果与代价**：证明了在真正需要拓扑编辑的后台页面，强套统计卡片栅格会撕裂操作视口，应当果断切为三栏画布工作台；**工程瑕疵**：路由配置里它的 `icon` 字段沿用了相邻 `Courses` 条目的 `"BookA"` 拷贝残留。
- **可以类比到**：Agent 工作流编排、规则引擎画布、营销自动化触达流程编辑器（落地自有系统时第三方节点色须映射到规范生态色而非裸写 Tailwind）。
- **出处**：`https://shadcnuikit.com/dashboard/workflow-automation` · 可信度：一手

## C08 · 教育学习 · `/dashboard/academy` 断点续学引导与双视角混杂反思

- **处境**：在线教育/学习平台控制台，既包含学员的在学课程推进与排行榜激励，也包含学院的整体完课率统计。
- **实际做法**：
  1. 首屏缩窄常规 KPI：顶部用 `Welcome back, Toby` + 紧凑 `sm:grid-cols-4` 内联 4 指标条（`12 / 48h / 3 / 5`）+ **2 张带 `Resume` 主按钮的续学卡片**（`Module 6 of 10 · 60%`），把第一视觉让给立即继续学习；
  2. 压缩重图表至仅 `2` 个，全页大量改用 **`Progress(10)`** 进度条与 `Leaderboard` 排行榜（`Avatar(5)` + 金银铜牌浅底徽标 `bg-amber-100 / bg-slate-200 / bg-orange-100`）；
  3. 底部以 `Popular Courses` 4 列表收尾（带 `Continue` 动作）。
- **实证摘录**：页面显式包含 `h2: Welcome back, Toby`、`Progress(10)` 与 `Filters / Continue` 动作链，将复杂学习路径统一转化为进度百分比呈现。—— `https://shadcnuikit.com/dashboard/academy`（SSR 采集；缺实机 px 测量）
- **结果与代价**：确立了「轻图表 + 强进度 + 首屏续做 CTA」的引导型面板写法；**但犯了信息架构视角分裂的错误**：上半区以学员第一人称续学（`Welcome back`、`day streak 5`、`Resume`），中段却切入管理员视角的 `Total students 1,500` 与 `Course status across all students`（88% 通过率），真实产品中两类角色看板必须拆分。
- **可以类比到**：员工培训平台、任务闯关型工作台与进度驱动面板，设计前必须先锁死单一角色视角（学员端 vs 教务管理员端）。
- **出处**：`https://shadcnuikit.com/dashboard/academy` · 可信度：一手

## C09 · 资产存储 · `/dashboard/file-manager` 监控/网盘双路由解耦与漏桶瑕疵

- **处境**：云存储/文件管理系统既有「查看存储配额与传输异常」的管理员诉求，也有「管理文件夹与权限」的操作诉求。
- **实际做法**：
  1. **路由解耦**：把重文件树与预览操作拆给独立应用 `/dashboard/apps/file-manager`，主看板 `/dashboard/file-manager` 专心做存储监控；
  2. Header 右侧直放 `Upload` 主按钮，首屏直接列出 `Documents / Images / Videos / Others` 4 张分色容量桶卡片（`lg:grid-cols-4`）；
  3. 中段展示 `Storage`（`1,232 GB used of 2 TB (60%)`、`816 GB free`）与桌面/移动传输趋势图；底部用 `xl:grid-cols-3`（`2:1`）并排 `Recently Uploaded Files` 8 行列表与 `Storage usage` 占比卡。
- **实证摘录**：`file-manager` 通过 4 组 `bg-*-500/10` 浅色图标底区分文件大类，将容量阈值告警直观前置到首屏桶卡片上。—— `https://shadcnuikit.com/dashboard/file-manager`（SSR 采集；缺实机 px 测量）
- **结果与代价**：将「监控视角」与「资源浏览操作」解耦为两条路由的思路清晰高效；**但演示数据与命名暴露低级疏漏**：底部 `Storage usage` 里占 26%（320 GB）的第二大类 `Audio` 在顶部 4 个大卡中竟完全消失；且同一实体在一张卡叫 `Photos`、在另外两张卡叫 `Images`。
- **可以类比到**：知识库空间监控、媒体素材库容量治理与双路由职责分离模式。
- **出处**：`https://shadcnuikit.com/dashboard/file-manager` · 可信度：一手

## C10 · 金融支付 · `/dashboard/payment` + `/payment/transactions` 首屏钱包换算与独立全幅对账单

- **处境**：跨境支付与多币种资金平台，首屏需要核对多币种余额与即时换汇，同时财务人员有高频全量流水检索与对账诉求。
- **实际做法**：
  1. 主页 `/dashboard/payment` 不做 4 KPI 统计图，首屏先放 `Total funds` 汇总 + 黄色 KYC 身份核验告警条（`Submit now` / `Dismiss`）+ `sm:grid-cols-3` 三张带国旗的币种实体钱包卡（USD/EUR/GBP）；主体采用 `xl:grid-cols-3`（`2:1`），左为带正负绿红 `tabular-nums` 的精简双行流水流（`0 Tables`），右为内嵌 `Swap currencies / Convert / Rate alerts` 与 `7D/30D/90D` 图表的实时汇率终端；
  2. 重对账能力直接剥离到子页 `/dashboard/payment/transactions`：卸载全部 KPI 与图表（`0 Charts`），全屏仅留 **1 张 `padding: 0px` 的全幅数据表容器**（`1142×679px`），集成日期区间、`Latest / Upcoming` Tabs、`Filters`、`Checkbox(11)` 与 `Completed`（绿框）/ `Pending`（橙框）/ `Failed`（红框）柔框徽章。
- **实证摘录**：主看板 `Transactions` 卡片底部只留 `View all` 导流至独立子页；子页实机测得 `cardCount: 1, chartCount: 0, tableCount: 1`，消除主表同屏宽度争夺。—— `https://shadcnuikit.com/dashboard/payment` & `https://shadcnuikit.com/dashboard/payment/transactions`（SSR + 子页实机审计）
- **结果与代价**：优雅解决了「高交互钱包换算」与「全幅对账宽表」在单页共存时的空间冲突；但主看板与子页交易筛选之间未体现更复杂的多维对账单条件（如按币种/通道/手续费分段折叠筛选）。
- **可以类比到**：多币种账户、余额结算中心、以及需要拆出全屏重对账清单的应用簇架构。
- **出处**：`https://shadcnuikit.com/dashboard/payment`、`https://shadcnuikit.com/dashboard/payment/transactions` · 可信度：一手

## C11 · 金融交易 · `/dashboard/crypto` `xl:grid-cols-6` 与首屏内嵌买/卖撮合台

- **处境**：数字资产组合与实时交易台，需要同时追踪多链钱包高精度余额、即时下达买/卖/兑换指令并对比持仓成本与已实现损益。
- **实际做法**：
  1. 全页 **`0 Tables`、零孤立小 KPI 卡**，仅用 **5 张大卡片**建立在 **`xl:grid-cols-6`** 上；
  2. 上排三等分（3 × `367×378px`）：左 `Overview`（`$46,200 +11.6%` + 走势图 + 快捷 `Buy`）；中 `Digital Wallets`（5 条 6 位小数高精度持仓如 `4.434953 BTC`）；右直接把 **`Buy / Sell` 双向换算交易委托单**作为第 3 列（含币种下拉、`Amount (BTC)`/`Amount (USD)` 联动、链上费用估算 `Network fee ≈ $1.20` 与 `Make Payment` 提交）；
  3. 下排按 `1:2`（`367×459px` : `749×459px`）左置 `Recent Activities` 跨链流水，右置 `Portfolio Value`（`1M / 2M / 6M / Max` Tabs + `Cost basis` / `Unrealized gains` + 6 项资金流拆解）。
- **实证摘录**：上排 3 卡实测同高 **`378px`**、同宽 **`367px`**，把原本藏在弹窗里的下单表单直接平铺为首屏核心一员。—— `https://shadcnuikit.com/dashboard/crypto`（实机审计）
- **结果与代价**：典型代表了 **Action-First** 思想——把高频核心动作终端直接嵌在首屏而非跳转二级页；受限之处在于全页未提供多列订单委托簿（Order Book）或高频行情表格。
- **可以类比到**：货币兑换台、快捷配额充值/调拨终端、高频即时操作型工作台。
- **出处**：`https://shadcnuikit.com/dashboard/crypto` · 可信度：一手

## C12 · 物流调度 · `/dashboard/logistics` `104px` 压缩遥测带与全出血地图告警流

- **处境**：同城物流车队调度台（`New York metro network`），调度员最先需要盯紧在途车队异常定位与紧急告警，而非 4 张大字号收入 KPI 卡。
- **实际做法**：
  1. **Row 0 压缩为 `lg:grid-cols-5` 通栏遥测带**：单张 `padding: 0px`、高仅 **`104px`** 的 `1132px` 横幅容纳 5 项核心指标（`Active vehicles 7/10 · 2 late`、`On-time 94.7%`、`Delivered today 64`、`Exceptions 2`、`Dock appointments 7`），为首屏节省近半高度；
  2. **Row 1 `2:1` 调度主控区（`756×680px` : `360px`）**：左 `Live fleet`（`padding: 0px`）展示 `Open live map` 车队焦点追踪（异常车 `TRK-208` 司机/ETA 延迟/剩余里程）+ 5 态车队分布；右拆上下双叠 `Operations`（`360×187px`，装载率/准点率/油量）+ `Alerts`（`360×477px`，列出 `TRK-115 97°C` 等分级告警，每行直挂 **`Track TRK-xxx` 动词按钮**）；
  3. Row 2 三等分统计卡（`367×287px`）含地区准点率 vs `90%` 基线对比；Row 3 为通栏 6 列 `Active shipments`（`1132×501px`）带行内履约进度条。
- **实证摘录**：首屏行 0 仅 `104px` 高且左右双控区紧贴在 `y=257` 展开，实现一屏同框监控地图、车辆告警与操作按钮。—— `https://shadcnuikit.com/dashboard/logistics`（实机审计）
- **结果与代价**：一线调度类看板最高水准代表作之一，用「压缩遥测带 + 全出血左主区 + 右置操作告警流 + 动词直达 CTA」完美落地 Tier 1 高密度监控档。
- **可以类比到**：车队/设备运维监控、SLA 告警指挥台、实时服务与坐席监控中心。
- **出处**：`https://shadcnuikit.com/dashboard/logistics` · 可信度：一手

## C13 · 医疗临床 · `/dashboard/hospital-management` `lg:grid-cols-7` 与内嵌排班月历

- **处境**：医院临床与门诊运营控制台，需要同时监控科室负荷、各年龄/性别人群就诊量、真实排班月历及病种康复率。
- **实际做法**：
  1. 同样采用 **`1132×112px`（`padding: 0px`）通栏压缩 KPI 带**；
  2. 行 1 独创 **`lg:grid-cols-7`（`4:3` = `640×458px` : `476×458px`）** 展示性别就诊柱图与四大科室负载（Cardiology 33% 等）；
  3. 行 2 三等分（`367×495px`）：左卡设为 **`padding: 0px` 零内边距月历容器**，内部嵌入 7 列 `December 2026` 月历并在下方直接挂出当天医生排班状态队列（`Dr. Sarah Wilson` 等 `active/pending`）；中置交接班 `Notes`（含 `Add`）；右置 `Top Treatment`（`3,278` 使用 **`30px/600` 焦点字号** + 病种康复率列表）；行 3 再次复用 `4:3` 并排 7 日预约表与近期手术患者。
- **实证摘录**：`1024×900` 实测下，三等分栏折为 `2+1`，但 `4:3` 行的 `lg:col-span-3` 卡片却被压窄至仅 **`298px`**，页面总高从 `1818px` 增至 `2332px`（+28.3%）。—— `https://shadcnuikit.com/dashboard/hospital-management`（双视口实机审计）
- **结果与代价**：月历与当日排班队列贴合一体、医疗科室微圆点色盘（indigo/purple/teal）克制清晰；**漏洞与隐患**：① `Patient Visits by Gender` 把 `Child` 与 `Female`/`Male` 并列为三种“性别”；② 顶卡 `2,350` 总预约与 `Top Treatment 3,278`（分项之和 `2,330`）账目打架；③ `1024px` 下 `298px` 极窄图表卡易引发标签挤压。
- **可以类比到**：资源排班日历与当日执行队列联动模块；警惕 `lg:grid-cols-7` 在 `1024px` 断点不切回全宽导致的极窄列塌陷。
- **出处**：`https://shadcnuikit.com/dashboard/hospital-management` · 可信度：一手

## C14 · 项目交付 · `/dashboard/project-management` 多图复合体与跨模板文案污染反例

- **处境**：多项目协同交付与工时效率追踪总台，涵盖宏观营收/活跃项目/工时指标、多期交付趋势、全员任务提醒墙、年度交付率与末尾项目台账。
- **实际做法**：
  1. Row 1 为 4 枚标准化 `271×115px` 紧凑 KPI（标题 `14px/400`，`Total Revenue $45,231.89`、`Time Spent 168h 40m`）；
  2. Row 2 为 `2:1`（`749×274px` : `367×274px`）：左 `Projects Overview`（`3 months / 30 days / 7 days` 切换，Completed vs Started 双指标对比），右 `Team`（`357 professionals` + `Today's heroes` 6 头像组）；
  3. Row 3 横跨通栏 `1132×415px` 的 `Reminders` 墙（内部再套 `2xl:grid-cols-4` 子格 + `high/medium/low` 色点 + `Set Reminder`）；Row 4 为 `6:6`（`558×401px`）年度交付与效率图；Row 5 为 `1132×495px` `Recent Projects` 6 列表（含行内 `Progress` 条）。
- **实证摘录**：全页总高 `1983px`、实测 `12` 个图表容器、`10` 张卡片；但 `Team` 卡混入了房产/销售用语 **`Avg. quotes 730`** 与 **`Avg. agent earnings $2,309`**，且 `Project Efficiency` 描述文案残留着 **`"Visitors by month, January to May"`**。—— `https://shadcnuikit.com/dashboard/project-management`（实机审计）
- **结果与代价**：在「通栏嵌套多列待办子卡 + 行内 Progress 表」上有借鉴价值，但同时是全站**模板拷贝残余（copy-paste leakage）**的典型反例，且与 `ecommerce` 一样大量复用 `$45,231.89` 官方示例数。
- **可以类比到**：需在主看板中插入多列提醒卡片网格（`Reminders`）与项目进度表时的布局结构；引用前务必彻底核查并清洗文案与模拟口径。
- **出处**：`https://shadcnuikit.com/dashboard/project-management` · 可信度：一手

## C15 · 人力资源 · `/dashboard/hr` 13 卡高密度人事编制与周历协同墙

- **处境**：HR 总监工作台，涵盖员工编制占比、今日设备分配、出勤结构、花名册、部门绩效、周程安排与休假审批。
- **实际做法**：
  1. 堆叠多达 **13 张具名卡片（DOM `Card(15)`）**、**13 个头像**与 **7 个 Checkbox**，但在视觉上依靠**扁平横向进度条（`Attendance Mix`）+ `grid-cols-7` 紧凑周历条（`1 Mo` ~ `7 Su`）**控制单卡体积，仅保留 1 处 Recharts 趋势图；
  2. 首屏 4 卡均嵌入 `See Detail` 钻取动作；第 4 层 `Your Next Agenda` 直接附带 `Join meeting` 按钮与会议室/线上标记，兼顾静态人事统计与日常办公执行。
- **实证摘录**：全页高度克制地使用 `Badge(6)` 柔框状态（如 `Full-time / Freelance`）和横向 `grid-cols-7` 周历选择条代替庞大月历组件。—— `https://shadcnuikit.com/dashboard/hr`（SSR 采集；缺实机 px 测量）
- **结果与代价**：展示了如何在多卡片（13 卡）高密度环境下控制图表数量（仅 1 图）以避免页面变成万花筒；缺点是花名册表格缺高级多条件筛选与定宽固定列。
- **可以类比到**：组织人员管理、排班/周历协同条（`grid-cols-7` 横向 7 天按钮带）与轻图表多列表混合看板。
- **出处**：`https://shadcnuikit.com/dashboard/hr` · 可信度：一手

## C16 · 酒店运营 · `/dashboard/hotel` 容量分母 KPI 与礼宾实时请求流

- **处境**：酒店集团或单店经营概览面板，关注当日入离店吞吐、客房总资源占比、前厅客诉响应与线上线下渠道订单。
- **实际做法**：
  1. 顶部 `lg:grid-cols-4` KPI 中将单纯百分比改写为**带容量分母的资源口径**（`Check-ins today 200 (+8.2% of 1,000 rooms)`、`Check-outs today 34 (-3.1% of 520 bookings)`）；
  2. 中段并置状态流转进度条 `Reservations`（`Confirmed 50% / Checked in 33% / Checked out 17%`）、营销转化、与前厅即时请求流 `Recent activities`（如 `Room 2747 · requested for a coffee and water · 16 mins ago`）；
  3. 底部配置 `Booking List` 7 列专业房态表（支持 `D/W/M/Y` 切换与首页/末页翻页），并拆出独立排期子路由（详见其他路由，本卡仅论主看板）。
- **实证摘录**：主看板 `Bookings` 渠道对比卡（`Online 73% vs Offline 27%`）底部仍残留一条商业诱导文案 `"Unlock in-depth analysis with a premium subscription."`。—— `https://shadcnuikit.com/dashboard/hotel`（SSR 采集；缺实机 px 测量）
- **结果与代价**：用总房量作分母的 KPI 写法显著优于孤立增长率，对所有重资产/席位限制型业务（客服坐席、算力集群、客房）均有直接参考价值；同时提醒我们移除演示壳里的推销占位句。
- **可以类比到**：带有明显容量上限（房间/坐席/并发通道数）的运营总览面板与工单实时消息流。
- **出处**：`https://shadcnuikit.com/dashboard/hotel` · 可信度：一手

## C17 · 不动产运营 · `/dashboard/real-estate` + `/real-estate/list` 明星实体卡与表内投诉进度列

- **处境**：房地产经纪与物业资产管理后台，既要看营收趋势、重点主推盘（`The Somerset`）及可立即拨号潜客，又需要单独的资产台账跟踪估值区间与业主投诉风险。
- **实际做法**：
  1. 主页 `/dashboard/real-estate`（13 张卡片）：Row 2 左侧放 `558×371px` `Performance` 图，右侧纵切为 `The Somerset` 实体摘要卡（`225px`）+ `Deals` 进度卡（`130px`），`225+16+130 = 371px` 完美平齐；Row 4 采用 `1:2:1`（`Leads [含 Call Jessica Chen 直接外呼钮] : Sales Analytics : Property Overview`）；Row 5 采用 **`3:1` 表历并排**（`845×591px` `Active Listings` 表 + `271×591px` 无标题 `padding: 0px` `Calendar`）；
  2. 资产列表子页 `/dashboard/real-estate/list` 卸载图表与汇总卡，全屏留 **1 张 `1132×962px` `padding: 0px` 表格卡**，把 `Complaints` 列创新地渲染为 **行内 `Progress(10)` 风险百分比条（`0%`–`90%`）**，并用 `6px` 彩色圆点而非厚胶囊标注 `For rent / Renovation / Under construction`。
- **实证摘录**：主看板 KPI 写 `Active Listing: 23`，下方列表描述写 `7 properties on the market`，而子页 `/list` 与 `/filter` 总条目均为 `16` 条；同页 `Total Revenue $96.7M` 与 `Sales Analytics` 4 渠道和 `$14,137` 相差悬殊。—— `https://shadcnuikit.com/dashboard/real-estate` & `https://shadcnuikit.com/dashboard/real-estate/list`（实机审计）
- **结果与代价**：`1:2:1`、右列纵切等高、潜客行内 `Call` 按钮和表格 `Progress` 风险列都是极佳的 B2B 模式；**但跨页总数 `23 vs 7 vs 16` 打架与孤立大数字违背财务一致性**。
- **可以类比到**：资产/商品健康度台账（把投诉率/风险分可视化为表格行内进度条）、主看板重点实体卡 + 列表 + 日历组合。
- **出处**：`https://shadcnuikit.com/dashboard/real-estate`、`https://shadcnuikit.com/dashboard/real-estate/list` · 可信度：一手

## C18 · 分面检索橱窗 · `/dashboard/real-estate/filter` C 端化左侧 320px 筛选栏与贴顶头图卡

- **处境**：当资产管理需要面向经纪人/客户按区域、价格区间、户型、配套设施进行可视化找房时，传统的统计卡片和窄行表格完全不胜任。
- **实际做法**：
  1. 彻底移除所有图表（`0 Charts`）与表格（`0 Tables`），改用「左固定分面筛选 + 右图文画廊」格局；
  2. 左侧 `Filter` 卡片固定宽度 **`320×736px`**，内建 `Reset`、Location 下拉、5 档价格单选、分类胶囊、8 项 `Amenities` 设施复选标签与即时计数器按钮 **`Show 16 results`**；
  3. 右侧 `xl:grid-cols-3` 排列 9 张等尺寸 **`255×291px`** 房源卡片，壳层设为 **`padding: 0px 0px 16px`（`pt-0 pb-4`）**，让物业实景封面图无缝贴合 `14px` 顶部圆角边框，底部展示价格、评分与 `8 rooms · 4 beds · 3 baths`。
- **实证摘录**：`round2-audit.json` 确认首屏 `10` 张卡严格为 `1 Filter + 9 图文卡`，静态首屏并未出现右侧常驻大地图面板（虽提取出 `Map/Geo(9)` 坐标标记与库内 `.maplibregl-popup-content` 样式）。—— `https://shadcnuikit.com/dashboard/real-estate/filter`（实机审计）
- **结果与代价**：展示了如何把后台业务页演进为 C 端化分面检索橱窗，以及 `pt-0` 贴顶封面卡的精确实现；但 `320px` 筛选侧栏为固定不可折叠，在密集管理型列表中会侵占过多表格横宽（不可混用于 `Antd QueryFilter` 场景）。
- **可以类比到**：素材库/模板库浏览、门店或图文资产多维分面检索页。
- **出处**：`https://shadcnuikit.com/dashboard/real-estate/filter` · 可信度：一手

## C19 · 原子小组件 · `/dashboard/widgets/fitness` 自闭环度量单元与“目标余量”文案语法

- **处境**：需要设计一套“即插即用、不依赖页面级全局筛选器和大表格”的独立 Dashboard Widget 原子卡片库。
- **实际做法**：
  1. 在 `grid-cols-1 lg:grid-cols-2 xl:grid-cols-3` 网格下排布 11 张**零 `Table`** 的原子卡，每张卡都是单一意图自闭环；
  2. **把子交互内化进卡内**：`Daily activity` 在卡内自建 `grid-cols-7` 周历条（`Mon 23`..`Sun 29`）；`Today's workouts` 右上内置 `Add` + 3 项可勾选复选框（`Done / Up next / Planned`）；`Heart rate` 内建 `grid-cols-3`（Resting/Avg/Peak）；
  3. **全面采用「目标余量/差值」文案语法**：用 `766 kcal left of 2,200`、`2.3 kg to go`、`1.63 km to your 5 km goal`、`94% of 8h goal` 替代孤立绝对值，并在计时器卡突破常规字阶采用 `text-4xl` 与 `p-5`。
- **实证摘录**：SSR 抓取显示 `11` 张卡片全部聚焦个人/状态闭环，`Card(13)`、`Recharts(4)`、`Avatar(4)`、`Checkbox(3)`、`0 Tables`。—— `https://shadcnuikit.com/dashboard/widgets/fitness`（SSR 采集；缺实机 px 测量）
- **结果与代价**：提炼出了极其优秀的「单卡自闭环 + 目标差值锚定」Widget 写作语法，可直接复用在用户首页定制仪表盘和健康/个人目标看板中。
- **可以类比到**：可拖拽自由拼装的工作台 Widget 库、个人效能/客服指标目标卡、SLA 达成余量进度卡。
- **出处**：`https://shadcnuikit.com/dashboard/widgets/fitness` · 可信度：一手

## C20 · 开源底座 · `/admin` `@container/main` 容器查询与“空回调假交互”警示

- **处境**：直接克隆免费开源仓库 `bundui/shadcn-ui-kit` 的 `/admin` 后台源码，评估其作为真实中后台起始工程的可用度。
- **实际做法（积极面 + 消极面）**：
  1. **积极工程亮点**：`layout.tsx` 与 `section-cards.tsx`、`chart-area-interactive.tsx` 采用了 Tailwind v4 **CSS Container Queries（`@container/main` + `@container/card`）**，让 `SectionCards` 的 4 列排版和图表header的 `ToggleGroup`→`Select` 切换响应**容器自身宽度**，从机制上免疫侧边栏折叠引起的主区宽变化；且搜索弹窗用 `next/dynamic(..., { ssr: false })` 懒加载；
  2. **消极照搬实情**：核对源码发现免费 `/admin` 主页几乎逐行复刻官方 `dashboard-01`（数据 `data.json`、`$1,250.00`、甚至未完成的 3 个虚线占位 Tabs 与 `navClouds` 死字段都保留，仅改标题为 `Welcome Toby` 并塞入 `Get Pro` 导流）；同时 `/admin/users` 3 个组合筛选器 `onSelect` 全为空函数 `{}`、`ProfileForm` `onSubmit` 为空、`register` 按钮错印为 `Sign in`、`500-page` 函数名仍叫 `Error404`。
- **实证摘录**：`onSelect={(currentValue) => {}}`（`admin-dashboard-source.md`）、`aspect-video w-full flex-1 rounded-lg border border-dashed`（3 个空 Tab 占位），且免费 `/admin` 壳层并无官网的 `Ctrl+K` 搜索与 Theme Toggle。—— `https://github.com/bundui/shadcn-ui-kit/tree/main/app/admin`（一手源码）
- **结果与代价**：用「容器查询响应式」给跨组件复用提供了高分工程答案，但也铁证了**免费版只是官方 Block 改名引流壳**，不能直接当成包含真实交互闭环的生产起点（工程起步应参考 `satnaing/shadcn-admin` 或 `Kiranism`）。
- **可以类比到**：如何用 CSS `@container` 解决可折叠侧边栏下的卡片自适应，以及审核开源后台模板时必须核对 `onSelect`/`onSubmit` 是否空实现。
- **出处**：`https://github.com/bundui/shadcn-ui-kit/tree/main/app/admin` · 可信度：一手

## C21 · 视觉系统 · `globals.css` 与实机 Token 分叉：1px Ring、纯灰阶图表与 `.dark` 未反转缺陷

- **处境**：审视 `shadcnuikit` 表面极度统一高级的视觉质感背后的 CSS 变量真相，评估直接套用其默认 Token 的风险。
- **实际做法与实机实测**：
  1. **表面层次革新**：线上 6 页实测全部 `52/52` 卡片放弃扩散投影（`shadow-none`），统一用 **`oklab(0.145 ... / 0.1) 0px 0px 0px 1px`**（10% 透明前景色 `1px` 微轮廓环）配合 `--radius: .625rem` 导出的 **`14px` 统一圆角**和 `16px 0px` 卡片内边距（含表格卡 `pb-0`）形成轻量现代轮廓；
  2. **Free vs Pro 基线漂移**：免费仓 `app/globals.css` 停留在 `radix-luma`（`--radius: 0.45rem`、`rounded-4xl`、`shadow-md`、`288px` 侧栏、`Inter/CalSans`、`bg-gradient-to-t` 渐变底），而线上 Pro 已重构为纯白无渐变、`.625rem`、`256px` 侧栏与 `Geist` 字体；
  3. **图表全灰阶与暗色未反转**：无论仓库还是实机 `:root`，`--chart-1` 至 `--chart-5` 全部零色相（亮度由 `84.92%` 降至 `15.20%`），且 **`.dark` 下 `--chart-1..5` 未做亮度反转**（在 `lab(7.78%)` 暗底卡片上低亮灰阶 `15.2%` 辨识度严重下降）。
- **实证摘录**：`--chart-1: oklch(0.87 0 0)` 至 `--chart-5: oklch(0.269 0 0)` 在 `.dark` 块中一字未改地照搬自 `:root`（`app/globals.css` & 线上 `:root/.dark` 实测）。—— `https://github.com/bundui/shadcn-ui-kit/blob/main/app/globals.css`（一手源码与实机 CSSOM）
- **结果与代价**：直接揭露了“看起来高级”的真正物理密码（`1px` 极低对比微环 + 严格 `16px` 栅格节奏），也暴露出若不改造直接套用其 `.dark` 图表 Token 会在暗色模式下出现低对比度故障。
- **可以类比到**：制定卡片表面材质规范（用克制微边框替代重投影），以及审查自有设计系统暗色图表色板是否随底色同步反转对比度。
- **出处**：`https://github.com/bundui/shadcn-ui-kit/blob/main/app/globals.css`、`https://shadcnuikit.com/dashboard/default` · 可信度：一手

## C22 · 跨栈适配与批评 · 买家差评、“walls of HTML” 与面向目标项目的三道清洗闸门

- **处境**：团队决定将 `shadcnuikit` 的多行业布局灵感引入基于 **Vue 3 + Element Plus + UnoCSS + `@unovis/vue` + 宿主品牌设计体系** 的目标项目企业中后台。
- **实际做法（外部验证 + 三道硬清洗闸门）**：
  1. **正视外部差评与企业短板**：Reddit 实付买家 `u/CouchPartyGames` 直批页面缺少组合抽象（`"walls of HTML"`）与强绑定三方库；企业级对比表明 `shadcnuikit` 在多条件折叠筛选（`QueryFilter`）、固定首尾列（`fixed="left/right"`）、紧凑密度切换与 CJK 长标签对齐上远逊于 `Ant Design Pro / Element Plus`，绝不能当全栈业务底座照搬；
  2. **闸门 ① ·「布局自解释」清洗 `CardDescription`**：全站 18 看板共堆砌 **105 条冗余副标题**（如 `"Input and output token volume across your workspace"`）。落地目标项目前必须对照设计系统规则文档逐条删除同义解释副标题，只保留必要字段标签或把时间作用域收敛至工具条；
  3. **闸门 ② · 品牌与表面 Token 拦截**：严禁引入 Neutral/OKLCH/Lab 灰阶、`bg-gradient-to-t`、日常毛玻璃或硬编码 `bg-emerald-600`，全量映射至 `--brand-*` / `--semantic-*` / `--chart-*` 并落实 color+icon+text 三重语义；
  4. **闸门 ③ · 图表/表格栈真实对齐**：核实目标项目已卸载 `ECharts`、全面采用 `@unovis/vue` 且废弃 `shadcn-vue`，因此新建监控流优先复用 `@unovis/vue` + 统计图表复用模块，同时严守 **禁止新增 `<legacy-table>` / `<legacy-grid>`** 与 Element Plus 全局尺寸配置（禁硬编码 `size`）规则。
- **实证摘录**：买家原话 `"There is no cli command to quickly pull down a page... pages feel like walls of HTML"`（Reddit `r/shadcn` 2026-02-17）；目标项目统计页已率先示范移除冗余页头以遵循「布局自解释」节省约 `46px` 纵向空间。—— `https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/` & 目标项目规范
- **结果与代价**：只萃取 `shadcnuikit` 最值钱的「对象驱动布局骨架 + 数学栅格配比 + Action-First 交互前置」，彻底剥离其展示型赘肉（废话副标题、硬编码色彩、React/Tailwind 耦合与 1024px 侧栏不折叠缺陷），防止污染企业项目代码基线。
- **可以类比到**：任何从 React/Tailwind 商业 UI Kit 向自研 Vue/Element Plus 企业设计系统做架构借鉴时的标准清洗流程。
- **出处**：`https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/`、`https://github.com/satnaing/shadcn-admin/` · 可信度：一手与二手交叉印证

## C23 · 微观精修参照 · 费纸张《四个组件，搭好一个仪表盘 Dashboard》微观构造与不覆盖原则

- **处境**：`shadcnuikit` 解决了「18 个行业的首屏对象破局与跨栏栅格配比」，但在单卡内部几何细节（嵌套圆角数学、右侧微可视化插槽抽象、图表表头中心线对齐、构成明细单条堆叠+单洞察克制）以及上线前微调清单上颗粒度偏粗；此时引入独立博主「费纸张」的微观拼装规范作互补参考，但必须防止其展示型视觉参数直接覆盖业务项目自有 Design System。
- **实际做法（提取可迁移规律 vs 隔离原型皮肤）**：
  1. **四条微观对齐与排版法则（直接采纳法则，参数按宿主映射）**：
     - **间距锁定统一刻度**：演示取 `4/8/12/16/24/32px`（反例随意取值 `13/19/22/5/7`），如侧栏项高 `40px`、左距 `12px`、图标 `20×20px`、图文距 `12px`；白卡内距 `16px`、底托内距 `8px`、辅助信息距底 `12px`；
     - **双字体职能与等宽右对齐**：中文自然语言无衬线（`Noto Sans SC`）配数值等宽（`Geist Mono` / 宿主 `tabular-nums`），收入构成明细列严格保证金额与占比**右侧对齐**；
     - **灰阶主底 + 克制强调**：用中性灰建立层次、单一品牌主色突出核心重点（如新客户线/主类目），涨跌语义色严守「绿色只标涨幅」；
     - **共用对齐边与中心线**：图标列/文字起边共享垂直对齐边；顶栏问候与右侧控件、趋势图左侧主值与右侧图例/分段器各自共享水平中心轴；问候语、首卡与底图共享左边界。
  2. **四组件内部微构造与插槽抽象**：
     - **同心圆角推导**：双层底托卡片严格服从 `外圆角 (20) = 内圆角 (12) + 内边距 (8)`，拒绝凭视觉手调内外圆角；
     - **KPI 单卡右侧 `Slot`**：统一卡片壳层 + 右侧插槽切换 4 种轻型状态呈现（迷你折线 / 6 根柱形 / 重叠头像组 / 圆环目标进度）；
     - **趋势图 5 规范**：去竖线保留浅灰水平虚线、黑白vs强调色双曲线、单 Tooltip 同框双值、底部 3 项衍生摘要（客单价/复购/退款率）；
     - **收入构成复合件**：用「汇总金额 + 1 根带间隙分段堆叠条 + 4 列表（色标/类别/右对齐金额/右对齐占比）+ 底部唯一 1 条 AI 洞察（`一条洞察，不要十条`）」代替低信息密度环形饼图。
  3. **严守宿主项目不覆盖红线（按实际项目裁剪）**：
     - 博主示例中的 `#3157ff`、8 阶暖中性灰（`#fafaf8`/`#f3f2ef`/`#151514`）、灰底托套白卡的双层外壳、`24px` 宽松卡距、`40px` 控件高度与「早上好，张三 + 一行副标题」均为该独立案例视觉皮肤；
     - 落入如目标项目等自有设计系统时，**禁止用上述颜色/字体/圆角/双层壳覆盖宿主 `DESIGN.md`、`--brand-*` / `--semantic-*` 令牌、Element Plus 全局尺寸配置或「布局自解释」原则**；仅保留等宽右对齐、同心圆角计算、中心线对齐、Slot 抽象、单条洞察与 `1 间距 → 2 字体 → 3 配色 → 4 对齐边` 四步交付走查流。
- **实证摘录**：「外圆角等于内圆角加内边距，`20 = 12 + 8`」「一根堆叠条展示整体、每个类别独占一行、一条洞察不要十条」「绿色只标涨幅，问候语、首张卡片和图表共用左边线」。—— `https://www.douyin.com/video/7716189345782320426`（96 秒原片逐帧核实）
- **结果与代价**：完美补齐 `shadcnuikit`“中观栅格强、单卡微几何粗”的另一半拼图，同时避免因为照搬极简作品的暖灰/双层底托与固定 `24px` 稀疏留白而破坏企业级中后台的品牌规范与信息密度。
- **可以类比到**：所有需要给宏观 Dashboard 骨架补充组件内部微对齐、表单/图表头部空间锚定、以及交付前像素走查清单的企业前端研发场景。
- **出处**：`https://www.douyin.com/video/7716189345782320426` · 可信度：一手原片逐帧实测
