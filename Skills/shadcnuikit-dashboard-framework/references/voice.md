# shadcnuikit · 领域术语、设计语法与实证样本库

> 主题 Skill 不模拟特定人物口吻，本文件沉淀四类可按需取样的真实参考文本：官方演进与定位原文、外部真实批评原话、可照抄的布局/样式代码语法、以及向企业项目（以目标项目为例）落地时的清洗前后对照样本。所有引语均核对自一手源并附出处。

---

## 一、官方定位与设计演进原文样本

> "This repository is the **free and open source edition** of Shadcn UI Kit. It contains the free components, blocks and examples from the kit, a free admin dashboard template and the full source code of the browsing site, so you can run everything locally, read the code and copy what you need into your own project." —— `bundui/shadcn-ui-kit` `README.md` (`https://github.com/bundui/shadcn-ui-kit`)
> （中文大意：开源仓库只是免费版快照，包含免费组件、示例与 1 套免费 `/admin` 后台及浏览站源码；完整多行业商业看板集中在闭源 Pro 版。）

> "refined with a calmer, more minimal look: default cards, smaller type, divided rows..." —— `https://shadcnuikit.com/changelog`（2026-11-23 更新日志）
> （中文大意：2026 年 11 月底官方主动对 100 个看板模块与 33 个 Stat Cards 做了去噪重构——改用无渐变默认白卡、缩小标题字号、用细分割行与克制状态点替代重装饰。）

> "No database, authentication, payment provider or environment variables are required. Clone the repository, install the dependencies and run it." —— `bundui/shadcn-ui-kit` `README.md` (`https://github.com/bundui/shadcn-ui-kit`)
> （中文大意：全系设计以纯前端静态演示与零环境配置启动为目标，这解释了其界面视觉完整但天然缺少异步请求态、服务端分页与真实权限闭环的结构性特征。）

---

## 二、外部独立批评与商业边界原文样本

> "There is no cli command to quickly pull down a page and all the included components... pages feel like walls of HTML with very little composition pattern." —— `u/CouchPartyGames`（Reddit `r/shadcn` Pro 实付买家反馈，2026-02-17，`https://www.reddit.com/r/shadcn/comments/1r7fwpo/preprepared_blocks_and_examples_for_shadcn/`）
> （中文大意：付费用户指出的核心工程痛点——无法一条 CLI 命令拉取整页及全部关联组件，且看板页面内部往往是大段平铺 JSX 标签堆砌，缺乏高内聚的组合复用抽象。）

> "The Pro license covers one project... You can expect significant updates every week." —— `https://shadcnuikit.com/pricing`（条款与 FAQ 一手文本）
> （中文大意：虽然 `$79` 入门买断价在同类商业库中最低，但严格锁定单项目授权；且“每周重大更新”仅反映在官网 Pro 侧，MIT 公开仓库实测呈半年到一年的脉冲同步节奏。）

> "a lot of small bug on the dark mode" —— `u/o-Dasd-o`（Reddit `r/shadcn` 付费用户反馈，2026-02-28，`https://www.reddit.com/r/shadcn/comments/1rh1srj/500_free_component_patterns_for_shadcn_ui_are_now/`）
> （中文大意：付费用户直接反馈暗色模式存在细节瑕疵，与源码实测发现 `--chart-1..5` 在 `.dark` 下未做亮度反转及局部硬编码 Tailwind 色类相互印证。）

---

## 三、布局、容器查询与微排版代码语法样本

### 样本 A · CSS Container Queries 容器自适应（摘自开源仓 `components/admin/section-cards.tsx`）

```tsx
// 外层 Main 建立容器上下文：@container/main
// 卡片网格响应父容器宽度，而非屏幕宽度（免疫侧栏展开/收起引起的宽度挤压）
<div className="@container/main flex flex-1 flex-col gap-2">
  <div className="grid grid-cols-1 gap-4 px-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 lg:px-6">
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>Total Revenue</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          $1,250.00
        </CardTitle>
        <CardAction>
          <Badge variant="outline">+12.5%</Badge>
        </CardAction>
      </CardHeader>
    </Card>
  </div>
</div>
```
—— 出处：`https://github.com/bundui/shadcn-ui-kit`（`components/admin/section-cards.tsx` & `app/admin/(dashboard)/layout.tsx`）

### 样本 B · 线上 Pro 实测视觉尺度与四档内边距裁切表（提取自 `round1` / `round2` 实机审计）

```text
画布基线（1440×900）：
  Sidebar: 256px | Header: 48px | Main 净宽: 1132px | 卡片外距 gap-4: 16px
  常用精确分栏宽度：
    - 4 等分 (271×4 + 16×3 = 1132px)
    - 3 等分 (367×3 + 16×2 = 1133px)
    - 2 等分 (558×2 + 16 = 1132px)
    - 8:4 / 4:8 (749 + 16 + 367 = 1132px)
    - 7:5 (xl:grid-cols-12 -> 654 + 16 + 462 = 1132px)
    - 3:2 (lg:grid-cols-5 -> 673 + 16 + 443 = 1132px)

表面材质与字阶：
  - 统一圆角：14px（--radius: 0.625rem → rounded-xl = calc(10px + 4px)）
  - 边框与阴影：shadow-none + 1px oklab(0.145 ... / 0.1) ring；Dark 边框 lab(100% 0 0 / 0.1)
  - 字体权重倒置：H1 18px/600 | 复合卡标题 14px/600 | 4列纯KPI微卡标题 14px/400 | KPI主值 24px/600 或 30px/600 (tabular-nums)

四档内边距裁切规则：
  1. 默认主干卡片：padding: 16px 0px; gap: 12px;（内部子槽自控左右 px）
  2. 底部含表格/表单/贴底图卡：padding: 16px 0px 0px; (pb-0，消除底部双层留白)
  3. 顶部遥测通栏/全出血地图/全幅单表：padding: 0px; (消除壳层冗余边界)
  4. 带封面实景头图卡片：padding: 0px 0px 16px; (pt-0 pb-4，头图贴合 14px 顶圆角)
```
—— 出处：`https://shadcnuikit.com/dashboard/default`、`ecommerce`、`finance`、`logistics`、`real-estate/filter`（实机 Chromium CSSOM 审计）

---

## 四、面向企业项目（目标项目）的跨栈清洗前后对照样本

### 样本 C · 「布局自解释」清洗 `CardDescription` 废话副标题

- **清洗前（`shadcnuikit` `ai-analytics` / `default` 原型写法）**：
  - 卡片标题：`Daily token consumption` + 副标题：`Input and output token volume across your workspace`
  - 卡片标题：`Latest Payments` + 副标题：`See recent payments from your customers here.`
  - 卡片标题：`Top contributors` + 副标题：`Top contributors by token volume`
- **清洗后（遵循目标项目设计系统规则文档布局自解释规范）**：
  - 删除同义重复或解释组件用途的副标题行；
  - 仅保留精确业务标题（`每日 Token 消耗`、`最近收款`、`成员用量排行`），让图例（`输入 Token` / `输出 Token`）、表头列名与右上角时间范围控件直接自解释；
  - 若原副标题中藏有真实筛选范围（如 `Last 28 days` / `1,232 GB used of 2 TB (60%)`），拆出并结构化为右上角静默状态胶囊或关键容量副值。

### 样本 D · 颜色与状态编码跨栈映射样本

- **清洗前（`shadcnuikit` JSX 硬编码写法）**：
  ```html
  <span class="bg-emerald-500/10 text-emerald-700">+12.5%</span>
  <div class="bg-gradient-to-t from-primary/5 to-card rounded-4xl shadow-md">...</div>
  ```
- **清洗后（目标项目 UnoCSS + `--brand-*` / `--semantic-*` 规范写法）**：
  ```html
  <!-- 状态采用语义令牌 + 趋势箭头/文字三重编码，不写死 emerald/rose -->
  <span class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs tabular-nums bg-[var(--semantic-success-bg)] text-[var(--semantic-success)]">
    ▲ +12.5% 较上月
  </span>
  <!-- 纯实底表面 + 语义微边框，禁用渐变底卡片与硬编码圆角 -->
  <section class="rounded-[var(--radius-card)] border border-[var(--semantic-border)] bg-[var(--semantic-bg-surface)]">...</section>
  ```

---

## 五、Dashboard 领域高频术语表

| 英文原词（`shadcnuikit`） | 设计语义与工程含义 |
|---|---|
| **App Shell / `SidebarInset`** | 包含固定侧边栏（256px）、顶部工具条（48px）与圆角主内容画布的后台全局壳层 |
| **Compact Telemetry Strip** | 将 4–5 个高频实时指标压入单个 `104~112px` 无内边距通栏容器，替代占空间的 4 卡片行（见 `logistics`、`hospital-management`） |
| **Action-First Terminal** | 打破看板只读限制，把高频操作表单或动作钮（`Buy/Sell`、`Convert`、`Track TRK-*`、`Call`）直接作为首屏核心面板平铺 |
| **Application Cluster** | 当单页无法同时承载概览与重对账/排期/分面检索时，拆出专职子路由（如 `/payment/transactions`、`/real-estate/list`、`/real-estate/filter`） |
| **`1px oklab Ring`** | 用 `box-shadow: 0 0 0 1px oklab(... / 0.1)` + `shadow-none` 取代模糊弥散阴影，塑造锐利扁平的卡片边界 |
| **Target Delta Grammar** | 抛弃孤立绝对值，使用「当前实绩 + 距目标余量/总量分母」（如 `766 kcal left of 2,200`、`of 5,000,000`、`of 1,000 rooms`）的指标表达文法 |

---

## 六、微观几何与四规则自检清单（借鉴自费纸张，须按宿主项目裁剪）

> 来源：`https://www.douyin.com/video/7716189345782320426`（《四个组件，搭好一个仪表盘 Dashboard 卡片》）。以下先列四步上线前巡检表，再列出**哪些几何法则直接借、哪些视觉皮肤必须让位于宿主设计系统**。

### 上线前四步微调走查流（`1 间距 → 2 字体 → 3 配色 → 4 对齐边`）

```text
[1 间距]   全部边距/间隙是否落入宿主统一缩放阶梯？（禁出现 13/19/22/5/7 等手填杂数）
           双层嵌套容器是否满足 R_out = R_in + padding（如 R20 = R12 + 8px）？
[2 字体]   自然语言文本与数据数值（KPI/金额/百分比/摘要/Tooltip）是否分工明确？
           数据列与金额/占比是否开启 tabular-nums 或等宽字体并严格右对齐？
[3 配色]   大面积背景与图表网格是否足够低调不抢戏？重点系列是否只在关键点使用强调色？
           状态绿/红是否严守「仅标涨跌与终态语义」，避免五色杂陈夺目？
[4 对齐边] 侧栏图标左缘与文字起边是否各自垂直对齐？
           页头标题与右侧工具组、图内主数值与右侧图例/分段器是否共用水平中心轴？
           页头标题左缘、首张卡片左缘与主图左缘是否踩在同一条页面左对齐线上？
```

### 通用几何法则 vs 宿主项目裁剪对照表（禁止盲目覆盖既有体系）

| 维度 | 视频演示取值（仅作样例参照） | 必须继承的可迁移法则 | 落入宿主项目时的不覆盖裁剪规则 |
|---|---|---|---|
| **主色与中性灰** | 8 阶暖灰（`#fafaf8`/`#f3f2ef`/`#151514`）+ `#3157ff` | 高面积灰阶降噪 + 克制单点强调 + 绿仅标涨 | 严禁写入 `#3157ff` 或暖灰色值；全面替换为宿主 `--brand-*` / `--semantic-*` 品牌与语义变量 |
| **字体家族** | `Noto Sans SC` + `Geist Mono` | 文本无衬线与数字等宽严格分工（防参差） | 保留宿主全局中文字体栈；数字层优先启用宿主已有等宽/表格数字设置（`tabular-nums`） |
| **卡片壳与圆角** | 灰底托 `R20` 嵌白卡 `R12` + `8px` 底托内距 | 若采用双层容器，严格按 `R_out = R_in + padding` | 宿主已统一单层卡（如 `shadcnuikit` `14px` 或目标项目 `--radius-card`）时不强拆双层壳 |
| **全局留白与控件高** | `24px` 卡片间隔、`40px` 顶栏控件/菜单高度 | 所有间距收敛进有限离散阶梯，不手填奇异像素 | 高密度运营后台遵循宿主间距（如 `16px` `gap-4`）与 Element Plus 全局尺寸配置（禁写死 `40px`） |
| **文案与图注** | 问候副标题、`销售趋势 (i)`、`一条洞察不要十条` | 「单条叠条 + 单行 4 列 + 1 条洞察」极简总结结构 | 遵循企业「布局自解释」规范清洗无意义问候副标题与多余 `(i)` 图标提示，仅保留必要信息 |
