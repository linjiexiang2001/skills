# 第 6 路调研报告：Emil Kowalski (emilkowal) 时间线与近况（截至 2026-12）

> **调研范围**：早年波兰起步 → Compound → Vercel → Clerk → Linear → 独立创作（截至 `2026-12-07`）。  
> **信息源准则**：全部基于个人官网（`emilkowal.ski`）、课程站点（`animations.dev`、`aiforui.dev`）、GitHub 主页与提交/Release 记录、npm registry 元数据、Bluesky 公开接口、Wayback Machine 逐月快照及英文/波兰语开发者社区一手记录；未使用知乎、微信公众号、百度百科、百度知道。  
> **一手存档目录**：`references/sources/timeline/`

---

## 一、人物概览与核心身份核实

- **姓名 / 常用 ID**：Emil Kowalski（`emilkowal` / `emilkowalski`）
- **身份定位**：波兰 Design Engineer（设计工程师）、开源作者、独立教育创作者。
- **时区与地域佐证**：来自波兰（多个 GitHub 仓库提交记录显示本地时区为 `+01:00` / `+02:00` CET/CEST 华沙时间，如 `emilkowalski/skills` 与 `vaul` 提交记录；同代波兰技术社区 `meet.js` 将其列入 PPP 优惠推荐）。注：需注意区分同名已故波兰爵士单簧管演奏家 Emil Kowalski（1955–2008）。
- **个人关键站点与账号**：
  - 个人主页：<https://emilkowal.ski/>（当前简介：*"Currently working on AI for UI. In the past, I've worked at Linear and Vercel where I helped build the visual side of the product and marketing surfaces."*）
  - GitHub：<https://github.com/emilkowalski>（10.3k followers，仅置顶/公开 3 个核心仓库：`sonner` 13.5k stars、`vaul` 8.8k stars、`skills` 63.3k stars，截至 2026-12-07）
  - X / Twitter：<https://twitter.com/emilkowalski>
  - Bluesky：<https://bsky.app/profile/emilkowal.ski>（建于 `2024-11-01`，当时简介为 *"Design Engineer at Linear"*）
  - 课程站点：<https://animations.dev/>、`https://aiforui.dev/`
- **重要辟谣（防张冠李戴）**：
  - **`Devouring Details`（`devouringdetails.com`）不是 Emil Kowalski 的项目**，而是另一位前 Vercel Design Engineer **Rauno Freiberg** 的课程/项目。
  - Emil Kowalski 在 2024–2026 年的核心课程是 **《Animations on the Web》（`animations.dev`）** 与 **《AI for UI》（`aiforui.dev`）**，配套自研动画帧级审查工具 **Lapse** 与开源技能库 **`emilkowalski/skills`**。

---

## 二、完整时间线（按时间顺序，标注可信度与未证实项）

### 阶段 1：早年教育与波兰 Agency 起步（至 2021 年）

| 时间 | 事件 / 角色 | 详情与核查状态 | 来源与可信度 |
| :--- | :--- | :--- | :--- |
| **早年（年份未公开）** | 出生年份、高中/大学教育背景 | **未证实 / 未公开**：公开访谈、个人主页、自述文章均未披露其出生年份、具体波兰城市及大学学历/是否退学或科班出身。 | 检索交叉核验（缺失项明确标出） |
| **2021 年初（或更早，具体起止月未公开）** | 波兰本地 Digital Agency（前端开发，Vue.js） | 自述 *"Back in 2021, when I was just starting my career, I was working at an agency building apps with Vue.js"*。因没有 React 职业经验，在投递本地 React 公司简历时连 coding interview 都未进入即被拒。 | 个人自述《[Animating in Public](https://emilkowal.ski/ui/animating-in-public)》\[高·一手\] |
| **2021 年中** | 自学 React 与公开首个项目 `ui-snippets.dev` | 观看 `React2025` 等教程自学 React，并上线人生第一个公开分享项目 **`ui-snippets.dev`**。随后决定在 Twitter 公开分享构建过程，以弥补简历不足。 | 《Animating in Public》\[高·一手\] |
| **2021-09-27** | 个人网站 v1（"Design & Code"）与 Vercel Tabs 复刻爆火 | Wayback Machine `2021-09-27` 快照显示站点副标题为 `Design & Code`，首页置顶 `Sep 27, 2021 Tabs component`、`Saved sites`、`Collections`。他在 Twitter 发布复刻 Vercel Tab 组件的短视频后迅速出圈，收到多家创业公司与创始人私信。 | Wayback 快照 `20210927125633` +《Animating in Public》\[高·一手\] |
| **2021-12-15** | 预告 `ui.land` | 在 Twitter 发出 `ui.land - Coming soon` 预告（后因提前预告透支动力而拖延一年多才发布）。 | 《[Building an animation course](https://emilkowal.ski/ui/building-an-animation-course)》内嵌原推文截图 `2021-12-15` \[高·一手\] |

---

### 阶段 2：Compound 与进入 Vercel（2021 年末 – 2024 年初）

| 时间 | 事件 / 角色 | 详情与核查状态 | 来源与可信度 |
| :--- | :--- | :--- | :--- |
| **约 2021 年末 / 2022 年初 – 2022-08/09** | **Compound**（前端/UI 工程师，首份 VC 创业公司全职） | 凭 Vercel Tab 视频被 Compound 的 Jordan Gonen（`Jordan`）通过 Twitter DM 招募入职，远程全职使用 React，参与 **Command Menu** 与 **Compound Design System** 开发——**Sonner 的最初灵感正诞生于 Compound 的设计系统期间**。Wayback `2022-05-12` 至 `2022-08-12` 快照均显示 *"currently building ui at Compound"*。注：精确入职月份在 2021-10 至 2022-01 之间，2022-01-11 快照尚无公司署名，精确入职日未公开。 | 《Animating in Public》+ Wayback 快照 `20220512`–`20220812` \[高·一手\] |
| **2022-05-11** | 发表早期文章《Toast》 | `2022-05-12` 主页快照显示写作列表包含 `May 11, 2022 Toast` 与 `Sep 27, 2021 Tabs component`（早于 Sonner 开源近 9 个月）。 | Wayback 快照 `20220512131018` \[高·一手\] |
| **2022-08-12 至 2022-09-27 之间（2022 年 8–9 月）** | **入职 Vercel**（Design Engineer, Design Team） | 因在 Compound 期间持续在 Twitter 分享作品，收到 Vercel CEO **Guillermo Rauch** 私信招募。自述 *"late 2022"* 入职；Wayback 快照精准将时间窗收敛至 **2022-08-12（仍在 Compound）至 2022-09-27（已显示 `Design engineer ... currently working at ▲Vercel`）之间**。在 Vercel 负责 **Next.js 文档与新版 Learn 体验、Geist Design System（与 Glenn Hitchcock 等人合作）、Vercel Dashboard（曾将标签页动画从 Framer Motion 改为 CSS 硬件加速修复掉帧）以及 v0 官网动效与营销页面**。 | 《Animating in Public》+《Great Animations》+ Wayback `20220927095420` + `glenn.me` \[高·一手\] |
| **2023-01** | **`ui.land` 正式上线** | *"The Digital Library for Designers and Engineers"*（2021-12 预告，2023-01 正式推出）。 | 《Building an animation course》+ Wayback `20231110` \[高·一手\] |
| **2023-02-05** | **Sonner 开源发布**（`v0.0.1`） | npm `sonner@0.0.1` 于 `2023-02-05T21:16:06Z` 发布。以法语 *sonner*（"to ring"）命名，凭可打断 CSS transition 堆叠动效及零 Context 的 `toast()` / `toast.promise` API 爆火；2023-09-20 发布 `v1.0.0`。 | npm registry 元数据 +《[Building a Toast Component](https://emilkowal.ski/ui/building-a-toast-component)》\[高·一手\] |
| **2023-07-18** | **Vaul 开源发布**（`v0.0.1`） | npm `vaul@0.0.1` 发布于 `2023-07-18T19:51:36Z`（npm 包创建于 2023-07-22）。起因是在 Vercel 内部使用的抽屉组件缺乏拖拽关闭和移动端键盘/输入框适配，遂基于 Radix Dialog 原语仿照 iOS Sheet 物理阻尼重写并开源。 | npm registry 元数据 +《[Building a Drawer Component](https://emilkowal.ski/ui/building-a-drawer-component)》\[高·一手\] |
| **2023 年下半年（2023-11 前）** | 个人网站改版与通讯 `DENG` | `2023-11-10` 快照显示网站已改版为极简长列表风格，出现 `"Today I work as a design engineer at Vercel."`、`/ui` 专栏（含 `Fluid controls`、`Origin-aware animations`、`Dynamic Island`）及月度通讯 `DENG (Design Engineering)`。 | Wayback `20231110163435` \[高·一手\] |
| **2024-01-16** | **官宣《Animations on the Web》（`animations.dev`）并开启零内容预售** | 在尚未撰写任何课程代码/视频前，刻意先在 Twitter 官宣并开放预售以倒逼自己完结（最初目标仅 1,000 名学员）。 | 《Building an animation course》内嵌原推文 `2024-01-16` \[高·一手\] |

---

### 阶段 3：短暂就职 Clerk、转战 Linear 与课程成型（2024 年 3 月 – 2024 年底）

| 时间 | 事件 / 角色 | 详情与核查状态 | 来源与可信度 |
| :--- | :--- | :--- | :--- |
| **2024-03-02 至 2024-04-21 之间（2024 年 3–4 月）** | **离开 Vercel，入职 Clerk（Design Engineer）** | **关键新发现**：Wayback `2024-03-02` 快照仍为 Vercel；`2024-04-21` 至 `2024-08-05` 快照均明确写着：*"Today I work as a design engineer at Clerk... Previously, I developed the design system, dashboard, and marketing pages at Vercel."* 同代设计工程师 `dimi.me` 页面亦有互证。注：2026 年新版个人主页简写履历时仅提 Linear 和 Vercel，已略去这段约 4–5 个月的 Clerk 经历。 | Wayback 快照 `20240421` / `20240720` / `20240805` + `dimi.me` \[高·一手\] |
| **2024-08 至 2024-09** | 离开 Clerk（过渡期）与 **`animations.dev` v1 正式发布** | `2024-09-08` 主页快照移除 Clerk 抬头，变为 `"Today I like to build things for designers and developers..."`。同月（**2024 年 9 月**）历时构思打磨的《Animations on the Web》正式向首期学员交付 v1 版本，同月 `2024-09-26` 发布 **Vaul `v1.0.0`**。 | Wayback `20240908021925` + `animations.dev/changelog` + npm `vaul` \[高·一手\] |
| **2024-09-08 至 2024-10-10 之间（2024 年 9–10 月）** | **入职 Linear（Design Engineer，后归属 Web 团队）** | Wayback `2024-10-10` 快照变为 *"Today I work as a design engineer at Linear."*；`2024-11-01` 注册 Bluesky 账号 `@emilkowal.ski` 时个人简介同样写为 *"Design Engineer at Linear"*。在 Linear 期间主导产品视觉与营销页面动效，包括 `linear.app/ai` 的 Product Intelligence 交互动效。 | Wayback `20241010003148` + Bluesky API +《You Don't Need Animations》\[高·一手\] |
| **2024-12-14** | Vaul 最后一个 npm 正式版 `v1.1.2` | `2024-12-14T00:56:00Z` 发布 `vaul@1.1.2`，此后未再在 npm 发布新版本。 | npm registry `vaul` \[高·一手\] |

---

### 阶段 4：近两年深耕与最近 12 个月最新动态（2025-01 – 2026-12）

#### 2025 年核心节点

| 时间 | 事件 / 动作 | 详情 | 来源与可信度 |
| :--- | :--- | :--- | :--- |
| **2025-01-14** | `animations.dev` 重大更新：CSS 动画模块上线 | 新增完整 **CSS Animations 模块**（Transforms、Transitions、Keyframes、3D transforms、`clip-path`）、Family 设计工程师 **Lochie Axon** 专访、70% 完课电子证书、代码编辑器进度自动保存；并开放 10 天注册窗口。 | `animations.dev/changelog` + Bluesky `2025-01-06` \[高·一手\] |
| **2025-02-18** | **Sonner `v2.0.0` 发布** | `2025-02-18T22:27:44Z` 发布大版本 `v2.0.0`，并在 `2025-02` 至 `2025-08` 间连续推出 `2.0.1`–`2.0.7`。 | GitHub Releases + npm `sonner` \[高·一手\] |
| **2025-04-08** | `animations.dev` 更新：Framer Motion Hooks 与 Fey 专访 | 新增 `useSpring` / `useTransform` 深度课、Hold to Delete 练习、"Animating in Public" 录屏技巧课，以及 Fey 设计师 **Dennis Brotzky** 一小时访谈。 | `animations.dev/changelog` \[高·一手\] |
| **2025-07-08** | **范式转向起点**：推出 **"Animations and AI"** 课程与 Cursor Rules | 在 `animations.dev` 发布 3 节导航菜单实战课同时，首次推出 **"Animations and AI"** 理论课及配套 **Cursor Rules** 文件，开始系统性尝试将动画品味编码进 LLM 规则。 | `animations.dev/changelog` \[高·一手\] |
| **2025-10-03** | **Vaul 正式宣告停止维护（Unmaintained）** | 在 `emilkowalski/vaul` 提交 `Explain maintenance`，于 README 顶部声明：*"This repo is unmaintained... This was and always will be a hobby project and I simply don't have the time or will to work on it right now."*（当时由 shadcn/ui 等生态广泛依赖，引发社区接手与 Base UI 迁移潮）。 | `github.com/emilkowalski/vaul` README & commits \[高·一手\] |
| **2025-10-07** | `animations.dev` 全面重制 Theory 模块 | 基于两年教学反思，重写全部 7 节基础理论课（强化好/坏示例对比），新增《Practical Animation Tips》（15+ 实用技巧），并在 10 月开放新一轮 10 天招生。 | `animations.dev/changelog` + Bluesky `2025-10-07` \[高·一手\] |

#### 2025-12 至 2026-12（最近 12 个月）详细动态

| 时间 | 事件 / 动作 | 详情 | 来源与可信度 |
| :--- | :--- | :--- | :--- |
| **2026-01-04 至 2026-07-18** | 在 Linear 担任 **Web team** 成员 | `2026-01-04` 起个人主页由 *"Design engineer at Linear"* 细化为 *"Today I work on the Web team at Linear."*，该状态一直持续到 `2026-10-12`。 | Wayback `20260104`–`20261012` \[高·一手\] |
| **2026-01-20** | `animations.dev` Hero 插画全解析与 **`SKILL.md`** | 与学员 `dimi` 联合推出 6 节 SVG Hero 动画实战课；**首次将 Cursor Rules 升级为跨 Agent 的 `SKILL.md` 文件**（适配 Claude Code / Cursor），并给每节课加上“复制为 Markdown 喂给 LLM”按钮。同时期《Building an animation course》显示课程学员已突破 **10,000+**（至年底达到 **13,000+**）。 | `animations.dev/changelog` +《Building an animation course》\[高·一手\] |
| **2026-03-16** | **创建开源仓库 `emilkowalski/skills`** | 在 GitHub 提交首个 `init` commit（CET `+01:00` 时区）。初期为随博文与课程公开的少量设计工程技能文件；6 月 18 日新增 `review` skill。 | `github.com/emilkowalski/skills/commits/main` \[高·一手\] |
| **2026-04-14** | `animations.dev` 上线 **"Train your judgement"** | 针对“AI 生成代码很快但审美平庸”的痛点，推出 25+ 组左右盲测判断练习（训练对细微动效差异的眼力），新增 Josh Puckett 客座课《Animations as Proof of Care》，全面从 `framer-motion` 迁移至 `motion/react`，并在 skill 中新增 Codex 支持。 | `animations.dev/changelog` \[高·一手\] |
| **2026-07-21 至 2026-07-28** | **全力开启新产品 `AI for UI`（`aiforui.dev`）早鸟内测 & `skills` 爆发迭代** | `2026-07-21` 起 `emilkowalski/skills` 进入密集提交期；`2026-07-28` Wayback 首次捕获 `aiforui.dev` 上线并开放首批 Early Access 注册（`Enroll Now`）。 | Wayback `aiforui.dev 20260728` + GitHub commits \[高·一手\] |
| **2026-08-09** | **Sonner `v2.0.8` 发布** | 在 `aiforui.dev` 首轮早鸟闭门后，保持对 Sonner 的低频稳定维护（此时 Sonner npm 周下载量已超 4,000 万次，与 Vaul 合计周下载超 9,000 万次，被 Cursor、X、OpenAI 等采用）。 | GitHub Releases + npm `sonner` + `aiforui.dev` \[高·一手\] |
| **2026-09-10** | `aiforui.dev` 开放第二轮 Early Access 窗口 | 主页顶部横幅提示 *"My new course called aiforui.dev is in early access! 6 days left to join."*（约 9 月上旬至 9 月 16 日开放）。 | Wayback `20260910022845` \[高·一手\] |
| **2026-10-12 至 2026-11-03 之间（2026 年 10 月下旬）** | **从 Linear 离职，彻底转向全职独立创作** | **关键时间窗**：`2026-10-12` 快照仍显示 *"Today I work on the Web team at Linear."*；**`2026-11-03` 快照已移除 Linear 现职状态，改为 *"Currently taking a break from work. In the past, I've worked at Linear and Vercel..."***，同时开启 `aiforui.dev` 公开招生（11 月初窗口）。 | Wayback `20261012` & `20261103` \[高·一手\] |
| **2026-11-10** | `animations.dev` 年终大更新 | 上线 15 个动画 Skill 独立演示页（含前后对比）、37 节课内嵌 78 个交互式术语表悬浮词条、重做带快捷键与字幕的视频播放器，JS 体积减少 40–65%；确认下一期招生延至 **2027 年**，当前学员已超 **13,000+**。 | `animations.dev/changelog` + `animations.dev` \[高·一手\] |
| **2026-11-12 至 2026-12-02** | `emilkowalski/skills` 爆火并演进至 **63.3k Stars** | 密集发布 `/learn-taste`（11-12，自动把人工修正沉淀进 `DESIGN.md`）、`/ask-emil`（11-15）、正式打包为 Claude Code Plugin（11-29，`#56`）、**正式改推 Base UI 的 Drawer 替代自家 Vaul（11-29，`#55`）**、`/fix-layout-shift`（12-02，`#58`）。截至 `2026-12-07`，该仓库达 **63.3k stars / 3.8k forks**，涵盖 20 个免费开源 Skill 与 3 条 Workflow。 | `github.com/emilkowalski/skills` + `aiforui.dev/skills` \[高·一手\] |
| **2026-12-02 至 2026-12-07（当前）** | **全职主攻 `AI for UI`（`aiforui.dev`）与配套工具 `Lapse`** | `2026-12-02` 起个人主页从 *"taking a break"* 改为 ***"Currently working on AI for UI."***。`aiforui.dev` 已累计 **4,600+ 付费学员**（涵盖 25+ 课、**32 个完整私有 UI Skills**、**244 个视觉词典术语**及自研动画帧级审查工具 **Lapse**），原定 2027-01-19 重开招生已提前至 **2026 年 12 月 8 日（即明日）重新开放**。 | `emilkowal.ski` + `aiforui.dev`（`2026-12-07` 实时抓取）\[高·一手\] |

---

## 三、2025–2026 核心著作、观点转向与传播方式

1. **官网精选文集收敛为 7 篇核心文章**（`emilkowal.ski` 2026-12 当前首页）：
   - 《You Don't Need Animations》：从“教怎么做动画”转向**强克制主义**——高频操作（如 Raycast、键盘快捷键驱动的菜单）绝不该加动画，*“有时候最好的动画就是没有动画”*。
   - 《Agents with Taste》：系统阐述如何将“设计直觉”拆解为可执行的严苛规则（如 `ease-out` 决策树、时长表、初始 `scale(0.95)` 而非 `scale(0)`、排版规则）并打包成 AI Agent Skill。
   - 《Developing Taste》：回应 AI 时代的软件商品化——当代码实现不再稀缺，**“品味是被训练出来的直觉”**成为唯一护城河。
   - 另有一篇未列在首页但仍在站点的短文《[Friction as a Feature](https://emilkowal.ski/ui/friction-as-a-feature)》：批判 AI 消除构建成本后带来的 *vibe-coded slop*，提出**“摩擦力是特性而非缺陷”**——正是开发成本曾经迫使人思考什么值得做。
   - 其余 4 篇为保留经典：《Building a Toast Component》、《The Magic of Clip Path》、《7 Practical Animation Tips》、《Building a Drawer Component》（而早期作品如《Fluid controls》《Dynamic Island》《Family's tray system》《Origin-aware animations》已从首页列表撤下，仅保留直链）。
2. **公开演讲/播客情况**：
   - 经检索，2023–2026 年间极少（几乎没有）在 Next.js Conf、React Conf、Figma Config 等大型大会主舞台或长篇播客留存公开记录；其影响力几乎完全通过 **X/Twitter 短视频对比、极高交互密度的博客长文、开源小组件、以及封闭式同期群课程（Cohort）** 实现口碑裂变。

---

## 四、和先验不一样的地方（推翻 / 加深 / 新增）

对照先验文件 [00-prior.md](00-prior.md) 的三条判断与不确定项，核查结果如下：

### 1. 推翻（与先验不符或纠正认知偏差）

1. **推翻「不确定是否去过 Linear / 只记得在 Vercel」与单一线性跳槽印象**：
   - 先验仅把握他在 Vercel 工作过、不确定是否去过 Linear 或去过多久。事实是他的完整职场链条为：**波兰 Vue Agency（2021）→ Compound（约 2021 末/2022 初–2022.08/09）→ Vercel（2022.08/09–2024.03/04）→ Clerk（2024.03/04–2024.08，他现版官网简介刻意略去了这段约 4–5 个月经历）→ Linear（2024.09/10–2026.10 下旬）→ 全职独立做 AI for UI（2026.11 起）**。
2. **推翻/修正「2025–2026 年只是继续维护 Sonner/Vaul 与 Animations on the Web」的惯性预期**：
   - **Vaul 早在 2025-10-03 已正式宣告 Unmaintained（停止维护）**，且他在 2026-11-29 的官方技能库中**亲自改推 Base UI 的 Drawer 替代自家 Vaul**；仅 Sonner 仍保持低频维护（2026-08 发至 `v2.0.8`）。
3. **防止将 Rauno Freiberg 的 `Devouring Details` 误植给 Emil**：
   - `Devouring Details` 归属 Rauno Freiberg；Emil 在 2026 年真正引爆前端与 AI 圈的新项目是 **`AI for UI`（`aiforui.dev`）**、配套工具 **`Lapse`** 与 **`emilkowalski/skills`**。

### 2. 加深（把先验的模糊直觉变成精确事实与机制）

1. **从“做动画的人”加深为“克制动画 + 判断力训练者”**：
   - 先验第 1 条已提到“高频操作不应加动画”，2025–2026 年的实证表明这已上升为他的核心反叛立场：《You Don't Need Animations》明确反对键盘快捷键动画，2026-04 在 `animations.dev` 上线 **25+ 盲测对比题《Train your judgement》**，明确提出当前设计工程最大的误区是“沉迷 slick demos 而非判断何时不该动”。
2. **在 Vercel 与 Linear 的具体产品贡献彻底落盘**：
   - 先验不确定他在 Vercel 负责什么。一手文章与同侪记录证实：他在 Vercel 负责 **Next.js 文档与 Learn 体验、Geist Design System、Vercel Dashboard（曾用 CSS 硬件加速修复标签页掉帧）与 v0 动效/营销页**；在 Linear 后半年（2026-01 起）归属 **Web team**，主导 `linear.app/ai` Product Intelligence 等营销交互动画。
3. **《Animations on the Web》的商业化起点与体量远超预期**：
   - 并非“做完再卖”，而是 `2024-01-16` **零内容直接开预售倒逼完成**，初始目标仅 1,000 人；至 2026 年底已迭代 7 次大版本更新，学员突破 **13,000+**。

### 3. 新增（先验完全未覆盖的 2025–2026 全新维度）

1. **2026 年最大主线转向「AI for UI」与 Agent Skill 生态（63.3k Stars）**：
   - 从 2025-07 在动画课中加入 Cursor Rules 起步，到 2026-03 建仓 `emilkowalski/skills`，再到 2026 年下半年全职推出 `aiforui.dev`（半年内吸引 4,600+ 付费学员）与 32 个 UI Skills（开源 20 个，截至 2026-12 获 **63.3k GitHub Stars**，远超 Sonner 13.5k 和 Vaul 8.8k 之和），他完成了从“手写组件库作者”向“把人类设计品味编码进 AI Coding Agent”的战略转型。
2. **自研动画调试新工具 `Lapse` 与 244 词视觉词典**：
   - 在 `aiforui.dev` 中推出了自研工具 **Lapse**（`ask-lapse`），用于减速、逐帧回放并把动画帧缺陷精确反馈给 AI Agent；同时整理出 244 个设计/工程视觉术语词典，解决“人类能看出不对但不知道怎么向 AI 描述”的瓶颈。
3. **AI 时代的“摩擦哲学”（《Friction as a Feature》）**：
   - 提出当 AI 把实现成本降为零时，“摩擦”才是逼迫创作者筛选创意、防止产出空洞 *vibe-coded slop* 的过滤网。
4. **个人主页的“极简断舍离”演进轨迹**：
   - 2023–2024 年主页曾挂满 `ui.land`、`DENG` 通讯、Dynamic Island 等十余项展示；至 2026-12 主页收敛至仅保留 4 个项目与 7 篇文章，聚焦度极高。
