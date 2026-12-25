# 封存件（Holdout — 仅用于阶段三独立盲评验证）

> **封存铁律**：本文件记录的 5 件一手实证材料在阶段二提炼成形时**严禁写入 `SKILL.md`、`references/casebook.md` 或 `references/voice.md`**，以确保验证阶段能够提供独立于成品文档之外的事实基准。验证完成后再视情况解封。

## H1 · 开源仓「Radix UI + Base UI 双原语支持」的真实代码落地边界

- **出处**：`https://github.com/bundui/shadcn-ui-kit/blob/main/components/ui/autocomplete.tsx`、`https://github.com/bundui/shadcn-ui-kit/blob/main/components/admin/nav-user.tsx`、`https://github.com/bundui/shadcn-ui-kit/blob/main/package.json`、`https://github.com/bundui/shadcn-ui-kit/blob/main/registry.json`（一手源码快照）
- **问题**：官方宣称「同时支持 Radix UI 与 Base UI 双原语」，如果你正在基于 `shadcnuikit` 的开源仓库与 Registry 构建一个需要兼容 Base UI 的后台，代码层面实际上能直接复用双原语吗？具体边界和阻力在哪里？
- **实际怎么设计 / 实证要点**：
  1. 依赖层确实同时安装了 `radix-ui`（`latest`）与 `@base-ui/react`（`^1.2.0`），但开源仓并非实现了两套平行的双原语组件库。
  2. `components/ui/` 中绝大部分组件仍绑定 `radix-ui` 的 `Slot.Root` 与 `asChild` 写法，甚至侧边栏组件 `nav-user.tsx` 直接写死了 Radix 专属 CSS 变量 `--radix-dropdown-menu-trigger-width`。
  3. 在开源仓 `components/ui/` 中，真正导入 `@base-ui/react` 的实际上只有 Radix 原生缺失的 `autocomplete.tsx`（`@base-ui/react/autocomplete`）这一处单点特例。
  4. `registry.json`（559 条条目）对每个组件只登记单份源码文件，并不内置两套原语分发版本，无法自动抹平 Radix `asChild` 与 Base UI `render` prop 的 API 差异。
- **为什么选它**：立场明确且反直觉，直接戳破官方宣传口号与仓库真实实现之间的断层；熟读本次调研底稿的人能够准确指出 `autocomplete.tsx` 单点特例与 `asChild` / `--radix-*` 耦合，而只听过双原语宣传或盲猜的人会误以为它已经做了双原语并行封装。

## H2 · `sales` Dashboard 首屏与表格头部的逆常规布局决策

- **出处**：`https://shadcnuikit.com/dashboard/sales`（一手 SSR 源码与 `round2-audit.json` 实机几何审计）
- **问题**：传统商业/销售后台首屏往往习惯在最上方排满 4 张等宽 KPI 卡片，下方再放主趋势图和订单表。面对「销售监控与订单履约」场景，`shadcnuikit` 的 `/dashboard/sales` 在首屏栅格配比和表格区域信息密度上做了哪几处关键的逆转取舍？
- **实际怎么设计 / 实证要点**：
  1. 首屏放弃全宽 4 连 KPI 条带，改用 `xl:grid-cols-8` 对半并排结构：左半（`558×293px`）直接放置主收入趋势图卡片 `Revenue Chart`，右半（`558px` 总宽）嵌套 `2×2` 四张紧凑 KPI 卡片（`271×139px`），每张 KPI 底部内嵌单行 `View details` 钻取动作链路。
  2. 中屏与底屏均按 `1:2`（`367px : 749px`）非对称排布：中屏左为 `Best Selling Product` 紧凑排行卡、右为 `Sales by Countries` 地域分布卡；底屏左为轻量 `Monthly Sales` 目标卡、右为 `Track Order Status` 核心订单表。
  3. 为在单张底部表格卡片内一眼交待各履约状态比例，没有另开一张饼图/柱状图卡片，而是把 4 态（`New Order / On Progress / Completed / Return`）汇总数与 4 根等长 `Progress` 进度条直接前置嵌入 `Track Order Status` 表格卡片顶部，并附带 `Filter` 与 `Columns` 列显隐控列。
  4. 同时暴露了跨模板复用瑕疵：该订单表底部 `CardDescription` 错贴了网站流量统计的文案（`"Analyze growth and changes in visitor patterns"`），且 `Best Selling Product` 排行既未按销量降序也存在占比和仅 1.8% 的算术问题。
- **为什么选它**：有清晰的二维栅格岔路（`xl:grid-cols-8` 左图右 2×2 KPI、非对称 `1:2`、表头前置 4 态 `Progress` 条）和一手真实瑕疵，完全无法凭通用商业常识猜中。

## H3 · `hotel/bookings` 排期视图的去卡片重构与数据接缝实情

- **出处**：`https://shadcnuikit.com/dashboard/hotel/bookings`（一手 SSR 采集与 `round2-audit.json` 实机渲染审计）
- **问题**：当酒店管理系统从「经营概览」切入具体的「房间与时段预订排期」子页面时，`shadcnuikit` 如何处理页面容器结构与交互单元？同时如果你打算直接参考这页的界面与时间轴逻辑，实测暴露了哪些必须警惕的接缝问题？
- **实际怎么设计 / 实证要点**：
  1. 与概览主看板（10 张卡片）完全不同，`hotel/bookings` 子页实机检测为 **`0 Card / 0 Chart / 0 Table`**——彻底卸下 `[data-slot="card"]` 圆角外壳，直接全幅铺开二维「房间（Room 1~7）× 小时时间槽（`07:00 AM` 起）」排期日程矩阵。
  2. 排期格彻底突破全站常规的黑白灰底或微圆点编码，使用整格高面积浅色铺底（`bg-yellow-50`、`bg-blue-50`、`bg-orange-50` 及其 `dark:*-950` 暗色变体）高亮已预订区间，而空闲时段格子直接内联可点击的 `Add` 动作按钮，形成 Action-First 的直接排期操作面。
  3. 实机检查暴露出明显的 Demo 逻辑瑕疵：顶部横向时间轴依次出现 `07:00 AM` 到 `12:00 AM` 后紧接非法的 **`13:00 AM`**；且表头全标 `AM` 而单元格内部预订标签却全写 `PM`（甚至出现 `11:00 PM - 12:00 PM` 的上下午混用错乱），同时粒度按小时排期与酒店主看板按晚（`nights`）口径割裂。
- **为什么选它**：具体到容器取舍（去卡片化二维色块矩阵）、操作内联（空槽 `Add`）和实机捕捉到的硬伤（`13:00 AM`），具有极高辨识度，裸答极易泛泛答成“加一个日程表格和日历组件”。

## H4 · `website-analytics` 零表格监测流看板的架构特征与模板错位问题

- **出处**：`https://shadcnuikit.com/dashboard/website-analytics`（一手 SSR/RSC 结构快照）
- **问题**：在 `shadcnuikit` 的增长分析类页面中，`/dashboard/website-analytics` 在容器成分（图表 vs 表格）和模块选型上做出了什么反常组合？它暴露出哪些源自早期模板移植的结构与数值问题？
- **实际怎么设计 / 实证要点**：
  1. 它是商业营收与分析大类中**唯一全页 `0 张 Table`（无任何分页数据表）** 的页面，完全由 12 张基于 `lg:grid-cols-12` 组织的统计卡、Recharts 图表和进度列表构成。
  2. 首屏 4 张 KPI 卡片放弃了全站最常见的 `vs last month` 口径，统一切为 `Increased by / Decreased by` + `vs last week` 周环比格式。
  3. 中底屏存在显著的「经典 Vuexy 后台模板移植跑题」问题：明明是网站流量分析看板，却在下半部塞入了大量与流量分析无关的财报和客服模块，包括 `Earning Reports`、`Tickets`（工单）、`Sales Overview`、`Sales by Countries`、`Total Earning` 和 `Monthly Campaign State`（邮件营销）。
  4. 内部存在多处硬编码算术倒挂：如 `Monthly Campaign State` 中显示 `Emails 1,503` 却有 `Opened 6,043`（打开数是发信数的 4 倍），`Sales Overview` 的 `Orders 62.2%` 与 `Visits 25.5%` 合计仅 `87.7%`，`Earning Reports` 周总计 `$1,468.00` 与下方 `$545.69` 及分项之和 `$353.63` 三者互不相等。
- **为什么选它**：能精确检验 Skill 是否真正掌握“零表格纯图表形态”与“模板跑题/数据算术硬伤”这类只有实证审计才能知晓的真实细节。

## H5 · `widgets/analytics` 与 `widgets/ecommerce` 的线上交付落差及路由定义瑕疵

- **出处**：`https://shadcnuikit.com/dashboard/widgets/analytics`、`https://shadcnuikit.com/dashboard/widgets/ecommerce`、`https://shadcnuikit.com/sitemap.xml`（一手 SSR + `round2-audit.json` 实机水合检测 + `lib/routes-config.tsx` 线索）
- **问题**：`shadcnuikit` 官网顶部/侧边导航列出了 `Widgets` 专题（涵盖 Fitness、E-commerce、Analytics 三个子标签），如果你计划直接从这三个页面拆取独立的数据分析卡片和电商小组件参考，线上实际情况与你的预期会有哪些落差？
- **实际怎么设计 / 实证要点**：
  1. `widgets/analytics` 与 `widgets/ecommerce` 的静态 SSR HTML 只有约 196KB 的空壳，经 `ego-browser` 实机渲染等待水合后确认：两者均只渲染出标题 `Widgets`、三选一 Tabs 栏以及正文 **`Coming soon...`** 占位文案（`0 Card / 0 Chart / 0 Table`），推出 13 个月后仍未实际交付卡片。
  2. 三者中仅有 `/dashboard/widgets/fitness` 真正落地了 11 张自闭环原子卡片（如卡内嵌套 `grid-cols-7` 周历、`Checkbox` 状态与「目标余量/差值」文案）。
  3. 路由配置与索引存在多处接缝问题：在侧边栏搜索配置 `lib/routes-config.tsx` 中，`Fitness` 与 `E-commerce` 条目残留了来自 `Error Pages` 的错误搜索关键词拷贝 `["pages", "400", "error"]`；此外，官网导航及 `Ctrl+K` 面板里存在正常上线且完整度极高的 `/dashboard/affiliate`，但它却未被写入 `sitemap.xml`，导致官方宣称的“16 dashboards”与实际可访问数（18/19 路由）口径相互打架。
- **为什么选它**：直接区分「认真做过实机与 sitemap 核验的调查结论」与「只听官网宣传以为 Widgets 套件已全部齐备的盲猜」。
