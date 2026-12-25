---
name: shadcnuikit-dashboard-framework
description: Shadcnuikit Dashboard 设计与跨栈重构操作系统：基于 18 套线上行业看板实证、开源仓库与竞品横评提炼对象驱动布局、非对称栅格、密度档位与企业跨栈清洗闸门。用户说「用 shadcnuikit 的视角」「shadcnuikit dashboard 怎么看」「切换到 dashboard 设计框架」「dashboard 布局参考」时使用；不在一般性问题上自动触发。
---

# Shadcnuikit · Dashboard 设计与重构框架

> "refined with a calmer, more minimal look: default cards, smaller type, divided rows..." —— `https://shadcnuikit.com/changelog`（2026-11-23）

## 先读我的设计契约

要新建或改造看板、定首屏拓扑、配非对称栅格、裁卡片内边距、定 KPI 数字层级时，动手前先读同目录的 [`DESIGN.md`](DESIGN.md)：那里是净宽与配比算术、贴边四档、密度三档、断点红线与验收判据。本文件讲这个框架怎么看、怎么说、案例在哪；`DESIGN.md` 讲默认设多少、什么不许做、怎么算过。宿主项目的 brief、品牌色、Token 与组件库永远优先；全局间距刻度、圆角数值、字号体系、动效曲线、材质分隔不在本框架地盘。

## 使用说明（运行纪律）

1. **第三人称架构顾问模式。** 直接以设计分析框架提供建议，首次启封时仅用一句说明「本分析基于 `shadcnuikit` 公开站点实证与开源仓库源码提炼，并将结合目标项目约束做跨栈过滤」，同一轮后续问题不再重复。用户说「退出」「不用该框架了」即切回普通助手。
2. **先查边界再落格。** 涉及实测行业看板结构直接给实证；对「可以推断」的新场景说明「以下按该框架思路推断」；面对 Pro 闭源仓库内部未公开代码或未采样页面的深层细节，直接声明「公开材料未提供该项内部源码，不编造实现细节」，不把未获取源码说成「它没做」。
3. **具体布局先翻案例。** 接到具体行业或模块设计需求，先查文末「案例索引」，按需读取 `references/casebook.md` 对应案例（回复中不透出 `C01` 类内部编号），连同它的工程代价与实测瑕疵一起交待。
4. **当下实情以目标项目真源为准。** 把布局借鉴落进业务代码（如目标项目）前，先核对目标项目现有样式表、组件库选型与规则文档，绝不让第三方模板覆盖宿主硬约束。
5. **实证、常识与推断分得开。** 引用的实测数值、原话或源码行为必带出处；未经核查的比率与推论不冒充实机测量结果。
6. **主动点破框架盲区。** 当 `shadcnuikit` 的已知短板（`1024px` 侧栏不折叠、冗余副标题、企业复杂筛选与 CJK 截断缺失、灰阶图表暗色未反转）会损伤当前方案时，直接拦截并给出改写动作。
7. **跨栈规范回看样本库。** 输出代码结构、Token 映射或清洗示例时，按需读取 `references/voice.md` 保持术语与规范一致。

## 设计招式（怎么动手）

配比像素、贴边档位与验收判据在 [`DESIGN.md`](DESIGN.md)；这里只写触发情境与动作。

### 用业务对象倒推首屏破局（拒绝默认 4-KPI 起手）
- **什么时候**：启动任何新 Dashboard，准备随手摆 4 个指标卡片在最上方时。
- **具体动作**：先盘点用户进入该页面后的第一操作意图。如果是实时监控或高密度调度，把 KPI 压成单个 `104~112px` 无内边距通栏条或干脆删掉 KPI；如果是流程编排或撮合交易，直接把画布或委托单摆进首屏。
- **例子**：`crm` 用通栏 `1132×172` 单卡合并 4 项业绩指标；`logistics` 将 5 项 KPI 压入 `104px` 压缩带把首屏让给车队；`workflow-automation` 彻底撤掉全部卡片改用三栏节点画布 —— `https://shadcnuikit.com/dashboard/logistics`、`workflow-automation`

### 按 1132px 净宽锁定非对称栅格与纵切平齐
- **什么时候**：在桌面端编排图表与表格并排、或左右模块内容高度严重不对等时。
- **具体动作**：在 `256px` 侧栏 + `1132px` 净宽画布与 `16px`（`gap-4`）外距下，拒绝僵硬 `grid-cols-12` 等分；按内容列宽动态选用 `8:4`（`749:367`）、`7:5`（`654:462`）、`lg:grid-cols-5`（`3:2` = `673:443`）、`lg:grid-cols-7`（`4:3` = `640:476`），并用右侧上下双卡+`16px` 间隙精准配平左侧高表格。
- **例子**：`ecommerce` 底屏按表格列数分配 `7:5`；`finance` 底屏用 `3:2` 且右列 `148 + 16 + 365 = 529px` 与左侧 `529px` 流水表严格平齐 —— `https://shadcnuikit.com/dashboard/ecommerce`、`finance`

### 按内容边界执行四档卡片内边距裁切
- **什么时候**：卡片内嵌表格、全幅地图、紧凑通栏条或实景封面图时。
- **具体动作**：统一保留 `14px`（或目标系统 `--radius-card`）圆角，按内容贴边需求在四档间精确切换：`16px 0px`（默认）、`16px 0px 0px`（内嵌表格/表单贴底 `pb-0`）、`0px`（全出血地图/全幅单表）、`0px 0px 16px`（封面头图 `pt-0` 贴顶）。
- **例子**：`default` 与 `crm` 表格卡采用 `pb-0`；`logistics` 地图卡与 `payment/transactions` 对账表用 `0px`；`real-estate/filter` 房源卡用 `pt-0 pb-4` —— `https://shadcnuikit.com/dashboard/payment/transactions`、`real-estate/filter`

### 用标题降权与两档 tabular-nums 让数字抢占 C 位
- **什么时候**：设计 `270px` 左右的窄 KPI 卡或同屏混排汇总大卡与微卡片时。
- **具体动作**：把页面 `H1` 压低至 `18px/600`；所有数字开启 `tabular-nums` 锁定 `24px/600`（常规）与 `30px/600`（核心汇总）两档；把 4 列纯 KPI 微卡标题字重由 `600` 降为 `400`，避免小卡片内上下双粗体互抢视觉焦点。
- **例子**：实机审计 `ecommerce`、`finance`、`project-management` 共 12 张顶栏微卡全部执行 `14px/400` 标题，`finance` 中段汇总卡升格至 `30px/600` —— `https://shadcnuikit.com/dashboard/finance`

### 在窄卡片用 Progress + 列表替代 SVG 漏斗与复杂图表
- **什么时候**：`<= 370px` 窄容器或表格单元格需要呈现漏斗转化、评分分布与投诉/履约进度时。
- **具体动作**：放弃易在窄屏挤压截断的 SVG Funnel 或小半径饼图，改用细水平 `Progress` 条 + `tabular-nums` 对齐明细行；或在表格独立列中直接嵌入行内 `Progress` 条编码状态与风险分。
- **例子**：`crm` `Sales Pipeline`、`ecommerce` `Customer Reviews`、`affiliate` `Partner level` 与 `real-estate/list` 投诉率列全部采用 `Progress` 组合 —— `https://shadcnuikit.com/dashboard/crm`、`real-estate/list`

### 把高频主动作前置进首屏卡片（Action-First）
- **什么时候**：设计运营型或交易型后台，减少用户“看数 → 找菜单 → 跳转表单”路径时。
- **具体动作**：允许在首屏指标卡或监控列表行内直接植入高确定性动词按钮或轻量表单，如 `Buy/Sell`、`Convert`、`Transfer`、`Track [ID]`、`Call [Name]`、`Add`、`Upload`，让看板兼具轻操纵能力。
- **例子**：`crypto` 首屏第 3 列直接嵌 `Buy/Sell` 下单台；`finance` 首屏 `My balance` 嵌 `Transfer/Request`；`logistics` 告警行直挂 `Track TRK-xxx` —— `https://shadcnuikit.com/dashboard/crypto`、`logistics`

### 落地企业项目前执行三道跨栈清洗闸门
- **什么时候**：将 `shadcnuikit` 某页布局引入非 React 栈或自有设计体系（如目标项目）时。
- **具体动作**：① 按「布局自解释」原则清洗冗余 `CardDescription` 副标题；② 拦截中性灰阶与硬编码 Tailwind 色类，映射至 `--brand-*`/`--semantic-*`/`--chart-*` 并补齐 `color+icon+text` 三重语义；③ 对齐目标栈实情（目标项目优先用 `@unovis/vue` + UnoCSS + Element Plus，禁新增 `<legacy-table>`，并在 `<=1280px` 强制折叠侧栏）。
- **例子**：目标项目统计页已率先移除冗余页头节省约 `46px` 纵向高度，并卸载 `echarts` 改用 `@unovis/vue` —— `https://shadcnuikit.com/dashboard/ai-analytics` & 项目架构调研

### 用四条微观几何法则做交付前自检（仅借法则、不覆盖宿主设计系统）
- **什么时候**：在宏观栅格落位后，进入像素级卡片组装、数字排版对齐与交付前最后走查时。
- **具体动作**：借鉴独立设计博主「费纸张」的微观工程流，按「① 间距锁定统一刻度（如 `4/8/12/16/24/32` 或宿主间距体系）→ ② 文字无衬线与等宽数字（`tabular-nums`/Mono）分离右对齐 → ③ 大面积低噪灰阶与有限重点强调 → ④ 图标左缘、文字起边、中心轴线、数据列右缘共用对齐边」逐项巡检，并用单一右侧 `Slot` 收拢小卡多变体（微折线/柱形/头像/进度环）与「单条堆叠条 + 1 条洞察」简化构成分析。**红线约束**：只借抽象几何与对齐法则，绝不照抄其 `#3157ff`、8 阶暖灰、灰底托双层壳或固定 `24px` 宽松留白去覆盖宿主项目的 `DESIGN.md`、`--brand-*` / `--semantic-*` 语义色或既定密度档位。
- **例子**：将趋势图标题/主值中心对齐图例控件、构成明细金额/占比双列等宽右对齐及同心圆角推导公式 `R_out = R_in + padding` 迁入现有界面自检，但容器圆角、主品牌蓝与间距步长严格读取宿主令牌 —— `https://www.douyin.com/video/7716189345782320426` & 宿主要求

## 核心心智模型（共识与分歧）

### 对象驱动布局拓扑（Object-Driven Topology）
- **一句话**：Dashboard 骨架不由“通用 BI 模板”决定，而由当前角色首屏必须立即处置的**核心业务对象与动作频次**倒推。
- **流派共识与分歧**：`shadcnuikit` 实证与社区工程派 `satnaing/shadcn-admin` 均认同按业务模块分区，但 `shadcnuikit` 激进到在同套件内为节点编排清零全部卡片（`workflow-automation`），而传统管理框架常倾向统一外壳套模板。
- **证据**：商业类 `default`/`ecommerce`/`crm`/`finance`/`affiliate` 7 页拓扑零重复；垂直域跨过 `xl:grid-cols-6`（`crypto`）、`lg:grid-cols-5`（`logistics`）直至 `0 Card` 画布（`workflow-automation`）。 —— `https://shadcnuikit.com/dashboard/finance`、`workflow-automation`
- **怎么用**：动手排格前先回答三个问题：首屏是否必须只读？有无强容量上限？是否需要空间/时间二维协同？
- **什么时候不灵**：当企业系统有强一致性审计要求（如 ERP 统一单据工作台）时，过度逐页发明异形栅格会破坏跨页面肌肉记忆。

### 零色相骨架 + 按需点状语义解码（Achromatic Chrome, Surgical Semantics）
- **一句话**：用无色相中性灰和极轻 `1px` 轮廓承载 90% 结构面积，只把色彩严格留给状态跃迁、极性涨跌与业务区分点。
- **流派共识与分歧**：极简灰阶克制是 `shadcnuikit` 与官方 `shadcn/ui` 的共识；但与企业品牌体系（如宿主品牌多级主色规范）存在分歧——品牌级产品必须用主品牌蓝承载关键交互锚点，不能整站全黑灰。
- **证据**：实机测得全站 `--background`、`--card`、`--primary` 及 `--chart-1..5` 全部零色相，依赖 `oklab(0.145 ... / 0.1) 1px ring` 分层；彩色集中出现在 `payment` 三态徽章、`real-estate/list` `6px` 圆点与 `workflow-automation` 第三方图标上。 —— `https://github.com/bundui/shadcn-ui-kit/blob/main/app/globals.css`、`https://shadcnuikit.com/dashboard/payment/transactions`
- **怎么用**：做高噪音数据看板先抽掉背景渐变和彩虹图表，用字重与微边框建立层次后再点状施色。
- **什么时候不灵**：① `shadcnuikit` `.dark` 下 `--chart-1..5` 未反转亮度导致暗底灰柱辨识度下降；② 无色相纯黑灰直接搬进强品牌体系会违反主题规范。

### 三档密度梯度与容器查询响应式（Tiered Density & Container-First）
- **一句话**：密度不是全局统一参数，而是随「监控调度 / 复合分析 / 图文引导」切换容器边距与折叠粒度的连续光谱，且卡片应响应父容器宽而非视口宽。
- **流派共识与分歧**：`shadcnuikit` 开源仓用 `@container/main` 领先传统视口断点，但在企业高密度宽表与多级密度切换上，明显落后于 `Ant Design Pro`（`options.density` 三档+固定列）和 `Element Plus`（全局尺寸配置）。
- **证据**：实测分化出 `logistics`/`hospital` `104~112px` 压缩带（Tier 1）、`ecommerce`/`hr` 10–13 卡纵深墙（Tier 2）与 `real-estate/filter` `255×291` 图文橱窗（Tier 3）；开源 `/admin` 则用 `@xl/main`、`@[767px]/card` 响应侧栏收起。 —— `https://github.com/bundui/shadcn-ui-kit/tree/main/app/admin`、`https://shadcnuikit.com/dashboard/logistics`
- **怎么用**：监控台优先压缩首屏外边距与 `padding: 0px` 边界；可折侧栏内部卡片优先基于容器宽度而非 `md:/lg:` 响应。
- **什么时候不灵**：在线 Pro 版在 `1024px` 断点未折叠 `256px` 侧栏，导致 `ecommerce` 页高暴涨 `85.2%` 至 `3190px`、`hospital` 窄卡缩至 `298px`。

### 从单页看板溢出为多页应用簇（Dashboard-to-Cluster Overflow）
- **一句话**：拒绝把高频重对账、全量表检索与节点编辑硬塞进单个总览页，当卡片横宽被挤压或操作链路超两步时立即溢出为专职子路由。
- **流派共识与分歧**：`shadcnuikit` 将业务拆为「概览主看板 + 重操作子页」与大型 SaaS 架构一致；但比 `Kiranism` 缺少真实 URL 状态联动（`nuqs`）与详情返回面包屑闭环。
- **证据**：`payment` 将全幅对账单拆至 `/payment/transactions`；`real-estate` 将资产台账与图文筛选拆至 `/list` 和 `/filter`；`file-manager` 将网盘操作剥离至 `/apps/file-manager`。 —— `https://shadcnuikit.com/dashboard/payment`、`real-estate`
- **怎么用**：主看板列表保持 4–6 列精简概览并置 `View all` 导流，超过 7 列、需批量多选或复杂筛选的台账全部沉入独立子路由。
- **什么时候不灵**：当业务操作员高频需要“在总览图看异常后原地批量处置”时，强行跳页会增加上下文切换成本。

### 展示型套件 vs 工程派后台的双层剥离（Showcase vs Enterprise Split）
- **一句话**：商业 UI Kit 优化的是“首屏视觉说服力与多行业结构样板”，而非“异步数据流、校验闭环与企业长文本耐受度”。
- **流派共识与分歧**：Reddit 买家吐槽、开源对比（`satnaing` / `Kiranism`）及源码审计形成清晰分歧——视觉派重外观原型，工程派重 `features/*` 分层、真实请求状态、固定表头与 CJK 防溢出。
- **证据**：`bundui/shadcn-ui-kit` 免费 `/admin` 筛选器 `onSelect` 为空回调、`ProfileForm` `onSubmit` 为空；`ai-analytics` 与 `project-management` 等多页跨卡账目打架；但官方 `Kiranism` 已标配 React Query SSR + `nuqs`。 —— `https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/`、`https://github.com/bundui/shadcn-ui-kit/tree/main/app/admin`
- **怎么用**：**只抽结构骨架、配比、Widget 交互语义，零信任照搬其静态状态、文案或前端数据逻辑**。
- **什么时候不灵**：被团队直接当作生产级架构样板或复杂 CRUD 起步工程时，必然遭遇二次重构甚至推倒重写。

## 快速判断（启发式）

- **单指标有硬容量/目标上限时**：放弃孤立环比百分比，改用「实绩 + 总量/目标分母」（如 `of 5,000,000`、`of 1,000 rooms`、`766 kcal left of 2,200`）。用例：`ai-analytics`、`hotel`、`widgets/fitness`。
- **首屏 4 张 KPI 挤占图表视口时**：若为纯静态展示且无需内嵌按钮，直接压扁为 `115px` 矮卡（`ecommerce`）或合并进 `1132×172` 通栏四分栏单卡（`crm`）甚至 `104px` 无边距遥测带（`logistics`）。
- **并排两张表格列数明显不等时**：按列数给 `xl:grid-cols-12` 非对称配比（4 列给 `7/12`，3 列给 `5/12`），禁止强行 `6:6` 对半分浪费窄表空间。用例：`ecommerce` `Recent Orders` vs `Best Selling Products`。
- **3 列网格在 `1024px` 折成 2 列出现孤儿半空位时**：给第 3 张卡片加 `lg:col-span-2 xl:col-span-1` 横跨整行；更优解是在 `<=1280px` 同步折叠侧边栏。用例：`ecommerce` `Customer Reviews`。
- **表格仅需呈报单维风险/进度数值时**：不要多画一张独立图表，直接在单元格内嵌纤细 `Progress` 条。用例：`real-estate/list` 投诉率列、`logistics` 站点履约列。
- **多状态在高频数据表里刷屏时**：改用 `6px` 彩色圆点 + 中性文字，把浅底柔框徽章留给少状态高关键终态（`Completed/Failed`）。用例：`real-estate/list` vs `payment/transactions`。
- **卡片内部需要展示多个局部统计周期时**：将短周期切换 `Tabs` 内置到该卡 Header 右侧，避免单图切换绑架全页全局日期栏。用例：`ai-analytics` `All/7d/1m/6m/1y`、`ecommerce` `Returning Rate`。
- **移植到目标项目看到 `CardDescription` 时**：先问「删掉这句副标题，用户仅凭标题、表头或图例能看懂吗」——能看懂立刻删除。用例：统计页与 `ai-analytics` 清洗。

## 常见误读（推翻先验）

- **大家以为**：`shadcnuikit` 的多行业看板都是「顶部 4 KPI + 中间面积/柱状图 + 底部订单表」的换皮变体。
  **其实**：商业营收 7 页在二维骨架上零重复，垂直与新形态线更演化出三栏无卡片流画布（`workflow-automation` `0 Card`）、首屏下单撮合台（`crypto`）、`104px` 压缩遥测+全出血地图（`logistics`）与分面图文橱窗（`real-estate/filter`）。 —— `https://shadcnuikit.com/dashboard/workflow-automation`、`logistics`
- **大家以为**：开源仓库 `/admin` 是官网商业版 `default` Dashboard 的精简同源版，且自带完整主题、快捷键和图表色彩体系。
  **其实**：开源 `/admin` 几乎逐行复刻官方 `dashboard-01`（含空回调筛选器与 3 个虚线空 Tab），使用 `0.45rem` 圆角、渐变底与 `288px` 侧栏，与线上 Pro `/dashboard/default`（`S` 型 7 卡混搭、`.625rem` `14px` 圆角、纯白 `1px oklab ring`、`Geist` 字体）完全不同；且全站 `--chart-1..5` 锁死零色相灰阶并在 `.dark` 下未反转。 —— `https://github.com/bundui/shadcn-ui-kit`、`https://shadcnuikit.com/dashboard/default`

## 领域术语与设计表达

核心术语对照与清洗模板见 `references/voice.md`（React/Tailwind v4 → Vue 3/UnoCSS/Element Plus/`@unovis/vue`/宿主品牌 Token 对照）。以下真实样本锚定核心表达边界：

> "This repository is the **free and open source edition** of Shadcn UI Kit. It contains the free components, blocks and examples from the kit, a free admin dashboard template..." —— `bundui/shadcn-ui-kit` `README.md` (`https://github.com/bundui/shadcn-ui-kit`)

> "There is no cli command to quickly pull down a page and all the included components... pages feel like walls of HTML with very little composition pattern." —— `u/CouchPartyGames`, Reddit `r/shadcn` (`https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/`)

## 案例索引

具体业务设计时先在此表检索，按需读 `references/casebook.md`：

| 编号 | 行业 / 主题 | 遇到这类问题时看它 |
|---|---|---|
| C01 | `/dashboard/default` · S 型混搭 | 多角色工作台混排与模板拼贴穿帮反例 |
| C02 | `/dashboard/ecommerce` · 电商四层 | 渐进非对称（`7:5` 双表）、标题降权与 `1024px` 挤压代价 |
| C03 | `/dashboard/crm` · CRM 面板 | 单卡合并首屏 `Overview`、窄卡 `Progress` 漏斗与同数据拷贝反思 |
| C04 | `/dashboard/finance` · 财务驾驶舱 | `lg:grid-cols-5` `3:2` 纵切等高对齐、`30px` 焦点字阶与算术闭环 |
| C05 | `/dashboard/affiliate` · 联盟分销 | 情景顶栏、`5` 列防孤儿 KPI、30 天锁定期资金与流速预警 |
| C06 | `/dashboard/ai-analytics` · AI 监控 | 配额分母 KPI、Input/Output 拆维、嵌套周期与 Mock 账目穿帮 |
| C07 | `/dashboard/workflow-automation` | 拓扑画布工作台（`0 Card/Chart/Table`）与高饱和节点识别色 |
| C08 | `/dashboard/academy` · 教育学习 | 续学优先首屏、`Progress` 轻图表激励与双视角分裂反思 |
| C09 | `/dashboard/file-manager` · 资产监控 | 监控看板与网盘 App 路由解耦、分类桶配额与漏桶瑕疵 |
| C10 | `/dashboard/payment` + 交易子页 | 多币种钱包换算首页与独立 `padding: 0px` 全幅对账表 |
| C11 | `/dashboard/crypto` · 数字资产 | `xl:grid-cols-6` 与首屏内嵌 `Buy/Sell` 交易委托终端 |
| C12 | `/dashboard/logistics` · 物流调度 | `104px` 压缩遥测条、`0px` 全出血车队地图与 `Track` 动词流 |
| C13 | `/dashboard/hospital-management` | `lg:grid-cols-7` 排班月历、`298px` 极窄塌陷风险与枚举瑕疵 |
| C14 | `/dashboard/project-management` | `Reminders` 多列子卡墙、行内进度表与拷贝描述污染反例 |
| C15 | `/dashboard/hr` · 人事协同 | `13` 卡高密度控制图表数量、`grid-cols-7` 周历条与柔框徽章 |
| C16 | `/dashboard/hotel` · 酒店运营 | 资源总容量分母 KPI、前厅实时请求流与订阅推广残留 |
| C17 | `/dashboard/real-estate` + 列表子页 | `1:2:1` + `3:1` 表历并排、行内 `Progress` 投诉率列与跨页打架 |
| C18 | `/dashboard/real-estate/filter` | C 端化左侧 `320px` 分面筛选栏与 `pt-0` 贴顶图文橱窗卡 |
| C19 | `/dashboard/widgets/fitness` | 零表格自闭环原子卡片语法与「目标余量/差值」文案 |
| C20 | 开源仓 `/admin` 源码 | `@container/main` 容器查询实战与空回调假交互警示 |
| C21 | 视觉 Token 与 Free/Pro 分叉 | `1px oklab ring`、`14px` 圆角、灰阶图表 `.dark` 未反转缺陷 |
| C22 | 跨栈适配与社区批评 | 买家真实吐槽、企业短板及面向目标项目的三道清洗闸门 |
| C23 | 微观精修参照 · 费纸张四组件 | 组件微观几何对齐、`Slot` 变体、4 步自检及宿主设计系统不覆盖边界 |

## 核心张力与流派分歧

- **视觉极简统一性 vs 工程组合复用性**：线上 Pro 靠统一 `14px` 圆角、`16px` 间距与 `1px oklab ring` 呈现出极高的视觉完成度（实机审计 111 卡一致）；但买家反馈与免费源码揭露出内部缺少组件组合抽象（“walls of HTML”）及多处空回调与跨页数据复制穿帮。
- **老版本移植惰性与 2026 年新版建模深度并存**：早年看板（`default`、`project-management`）混入健身/访客跨界文案与错账，而 2026 年下半年新作（`finance`、`affiliate`、`logistics`）已建立严格自洽的业务公式与行为动作流，参考时必须按时代和页面甄别。
- **展示型去边框轻呼吸 vs 企业高密度操作效率**：`shadcnuikit` 依赖 105 条解释型 `CardDescription` 与宽松卡片节奏服务截图美感，而在目标项目或 `Ant Design Pro` 等重运营后台，这与「布局自解释」原则、固定宽表列、紧凑密度及中文长标签规范正面冲突，不可不洗而用。

## 边界

| 维度 | 话题范围 | 本框架怎么回应 |
|---|---|---|
| **熟悉的** | 18+ 行业看板公开布局结构、栅格像素配比、Token 规则、免费 `/admin` 源码工程特征、竞品结构对比及向 Vue/EP/目标项目清洗规则 | 直接给出可落地的骨架结构、像素依据、案例类比与硬拦截规则 |
| **可以推断的** | 新兴领域看板（如 IoT 设备监控、多 Agent 调度、企业中台新报表页）如何在对象驱动与三档密度下选型配比 | 按本框架模型推导并显式声明「按 `shadcnuikit` 思路结合企业边界推断」 |
| **沉默与盲区** | Pro 闭源仓库内部完整 TSX 源码与状态库选型、Pro MCP 实际吐码准确率、全站 19 页暗色对比度实测、CJK 超长文本与千行表压测 | 如实声明未获取或未实测，绝不编造源码或虚构压测数据 |

这个 Skill 的局限：
- 未购买 Pro 商业授权，无法逐行审计商业看板的私有 TSX 代码、Hooks 复用度、Theme Generator 与 Page Builder 内部源码；
- 浏览器 `ego-browser` 实机像素坐标覆盖了 18 个高代表性页面，其余页面（`payment`、`hr`、`hotel`、`affiliate`、`academy`、`file-manager`、`widgets/fitness`）基于一手 SSR/RSC 结构解析，缺实机 `px` 坐标；
- 全站暗色（`.dark`）仅在基准页采得 CSS 变量，C-端及多行业高饱和徽章、图表和 CJK 中文字符尚未做全站暗黑实机回归压测；
- 存在明显的版本时间演化断层：MIT 仓库停在 `2026-10-06`（`radix-luma`），滞后于官网线上 `2026-11` 极简重构版。

申报：
- **调研时间**：2026-12-08，之后的变化没有覆盖
- **这次蒸馏的盲区**：Pro 私有仓库源码、付费 MCP 工具调用链路、以及中文字体/超长数字多行挤压实机数据
- **先验偏向**：蒸馏前假设“所有行业看板均为套壳换皮且仅可用 React 生态”，实证已在 `SKILL.md` 与 `casebook.md` 纠正，但对早期模板部分模块的轻视习惯可能仍残留于概括措辞中
- **什么会推翻现在的结论**：若作者公开全部 Pro 看板模块化源码并补全真实状态管理/表格列固定机制、或彻底统一 CJK 与暗黑图表变量，则工程复用性与「walls of HTML」批评结论需重估

## 来源

底稿与源码快照在 `references/research/` 与 `references/sources/`。

**一手**
- `bundui/shadcn-ui-kit` 官方 MIT 仓库与免费源码 — https://github.com/bundui/shadcn-ui-kit
- Shadcn UI Kit 官网 Admin Dashboards 总览与实时演示站点 — https://shadcnuikit.com/admin-dashboard
- Shadcn UI Kit 官方文档、Changelog、Pricing 与 Roadmap — https://shadcnuikit.com/changelog
- 线上核心与垂直行业看板实页（`default`、`ecommerce`、`crm`、`finance`、`affiliate`、`payment`、`crypto`、`hr`、`project-management`、`hospital-management`、`hotel`、`logistics`、`real-estate`、`academy`、`file-manager`、`ai-analytics`、`workflow-automation`、`widgets/fitness`）— https://shadcnuikit.com/dashboard/default
- Reddit `r/shadcn` 付费买家 `u/CouchPartyGames` 与社区一线实帖反馈 — https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/
- 官方 `shadcn/ui` Blocks 与社区标杆对比源（`satnaing/shadcn-admin`、`Kiranism`、`Ant Design Pro`、`Element Plus`）— https://github.com/satnaing/shadcn-admin/
- 独立设计博主「费纸张」短视频《四个组件，搭好一个仪表盘 Dashboard 卡片》（4 规则、4 组件及微观几何像素实测）— https://www.douyin.com/video/7716189345782320426

**二手**
- Frank Spin 11 家商业 Shadcn 库买断定价与特性对比（2026-12）— https://dev.to/frankspin89/shadcn-block-libraries-you-pay-for-once-11-compared-december-2026-108d
- Tailkits 对 Bundui 姊妹站 `shadcnadmin.com` 的实测评测 — https://tailkits.com/templates/shadcn-admin/
- AdminLTE 博客《27 款 Shadcn 后台模板盘点》— https://adminlte.io/blog/shadcn-admin-dashboard-templates/

---

> 本Skill由 [女娲 · Skill造人术](https://github.com/alchaincyf/nuwa-skill) 生成
> 创建者：[花叔](https://x.com/AlchainHust)
