# 第 5 路调研：Emil Kowalski 重大决策与实际行动

> **调研范围**：早期起步、职业迁徙（Compound → Vercel → Linear → 全职独立）、开源取舍（Sonner / Vaul / shadcn/ui / skills）、商业化路径（`animations.dev` → `aiforui.dev`），以及公开的改主意、放弃与张力/矛盾点。
> **可信度分级**：
> - **[S1 一手实证]**：Emil Kowalski 个人博客（`emilkowal.ski`）、课程官网与更新日志（`animations.dev`、`aiforui.dev`）、本人 GitHub 提交记录与仓库 `README` / `SKILL.md`。
> - **[S2 官方生态佐证]**：`shadcn/ui` 官方文档与发布日志、GitHub 仓库公开时间戳与统计数据。
> - **[S3 二手社区讨论]**：Peerlist、Reddit、GitHub Issue 讨论及第三方汇总站点（仅作交叉补充或标出与一手信息之差异）。

---

## 1. 关键决策与时间线总览

| 时间 | 关键节点 | 决策/行动 | 核心结果与影响 | 来源分级 |
| :--- | :--- | :--- | :--- | :--- |
| **2021** | 波兰 Agency 起步与转战 React | 在外包/代理机构用 Vue.js 写应用，业余靠 React2025 等教程自学 React，上线首个公开项目 `ui-snippets.dev`；投本地 React 公司连代码面试都没进就被拒，转而在 Twitter 公开发布动效复刻。 | 一条复刻 Vercel Tab 组件的视频爆火，直接引来 Compound 的 Jordan Gonen 私信面试，拿到第一份 VC 支持的创业公司 React 工作。 | S1 |
| **2021-12 → 2023-01** | `ui.land` 预告失误 | 2021-12-15 在 Twitter 发 `"ui.land - Coming soon"` 预告，结果拖延到 2023 年 1 月才上线。 | 事后自嘲 `"I know, embarassing"`，认识到提前预告会透支成就感、削弱完成动力，成为日后课程“零内容先预售”的反向教训。 | S1 |
| **2022 年底** | 加入 Vercel | 在 Compound 期间持续公开分享作品（做过 Command Menu 和设计系统），获 Vercel CEO Guillermo Rauch 在 Twitter 私信邀请，于 2022 年底加入 Vercel 设计团队。 | 参与 Next.js 文档、新版 Learn 体验、Geist 设计系统、Vercel Dashboard 与黑客松项目，建立自信并孕育出 Sonner 与 Vaul。 | S1 |
| **2023-02** | 开源 **Sonner** | 明知 Toast 市场已极度拥挤，仍于 2023-02-23 创建 `emilkowalski/sonner`，以法语“鸣响”命名，主打可打断的堆叠过渡动画与免 Context 的 `toast()` / `toast.promise` DX。 | 迅速出圈，后被 OpenAI、Cursor、X 等采用；截至课程页面数据，Sonner 与 Vaul 合计周下载量超 9,000 万次（单 Sonner 文中已达 4,000 万+/周，GitHub 13.4k+ Stars）。 | S1 / S2 |
| **2023-07** | 开源 **Vaul** | 在 Vercel 内部用现成抽屉组件时不满其缺少拖拽关闭与输入框兼容问题，于 2023-07-16 从零重写并开源基于 Radix Dialog 的移动端抽屉 `vaul`。 | 做出对标 iOS 原生手感的跟手阻尼、Snap points 与背景缩放；GitHub 8.8k+ Stars。 | S1 / S2 |
| **2023-12** | 借力 **shadcn/ui** 爆火 | 并未主动请求 `shadcn` 收录，但 `shadcn/ui` 在 2023 年 12 月重大更新中正式将 Sonner 和 Vaul（作为 Drawer 底层）纳入组件体系。 | Sonner 与 Vaul 成为现代 React / Next.js 生态默认基础设施级组件。 | S1 / S2 |
| **2024-01-16** | **零内容预售** `animations.dev` | 吸取 `ui.land` 教训，在“零课程内容”状态下直接公开推文发起《Animations on the Web》预售，以已收款的公开截止日期倒逼自己交付。 | 9 个月后于 2024 年 9 月正式发布初版；原定长期目标 1,000 名学员，后突破 10,000+，截至 2026 年底累计超 13,000+ 学员。 | S1 |
| **2024–2025（具体月未公开）** | 离开 Vercel，加入 **Linear** | 离开 Vercel 设计团队，加入 Linear Web 团队担任 Design Engineer（曾参与 `linear.app/ai` 等产品与营销界面动效）。 | 在极高工艺标准的团队打磨动效克制美学与商业落地（精确入离职月份未公开）。 | S1 |
| **2025-10-03** | **果断停更 Vaul** | Vaul 在 2024-09 后实质功能停滞；2025-10-03 提交 `3e97aac` 删去 README 全部用法文档，声明 *"unmaintained... hobby project"*。 | 引发 `shadcn/ui` 生态迁移讨论；2026 年 `shadcn/ui` 将 Drawer 转向 Base UI，Emil 自己也在 `pick-ui-library` 中改推 Base UI Drawer。 | S1 / S2 |
| **2025–2026（具体月未公开）** | 离开 Linear，**全职独立** | 离开 Linear 全职投入独立教育产品与 AI-for-UI 工具研发，持续迭代 `animations.dev`（每季 1 次大更新至 2026-11）。 | 将个人身份彻底转向独立教育者与工具作者（精确离职月份未公开）。 | S1 |
| **2026-03 → 2026-12** | **开源 `skills` + 第二门高价课 `aiforui.dev`** | 2026-03-16 创建开源仓库 `emilkowalski/skills`（将审美与动效规则编码为 Agent Skills）；推出第二门课程《AI for UI》（定价 \$399/席，含 32 个 Skills 与动画审片工具 Lapse）。 | `emilkowalski/skills` 在 GitHub 斩获 6.3 万+ Stars；`aiforui.dev` 已招收 4,600+ 学员，并于 2026-12-08 再次开放报名。 | S1 / S2 |

---

## 2. 早期起步：波兰外包、被拒与“公开写动画”破局

### 2.1 处境与选项（2021 年，波兰）
2021 年职业生涯刚起步时，Emil Kowalski 在波兰一家代理机构（agency）工作，日常技术栈是 **Vue.js**。但他非常想转去做 **React**，却没有任何商业 React 经验。

### 2.2 行动与受挫
- **自学与首个公开作品**：他通过 *React2025*（Lee Robinson 的实战课程）等视频教程自学 React，并动手做了几个练习项目；其中 **`ui-snippets.dev`** 是他人生中第一个公开发布的开源/展示项目（*Animating in Public* [S1]）。
- **求职碰壁**：练习一段时间后他自信地投递了波兰本地一家 React 公司的职位，结果**连代码面试（coding interview）都没进去就直接被拒**。他判断是自己简历不够硬，于是决定在 Twitter 上公开张贴自己写的组件和动画，最初的想法非常务实——“等下次投简历时把 Twitter 主页链接附上去，让招聘方看到我是真热爱写代码”。

### 2.3 转折点与结果
前几条推文几乎没有水花，直到他发布了一段**复刻 Vercel Tab 组件动效的视频**：
> *"My first few tweets didn’t get much traction, but then I posted a video where I recreated Vercel’s tab component, and it changed everything. I suddenly got a lot of messages from people saying that they liked my work and that they wanted to work with me. One of them was Jordan from Compound."* ——《Animating in Public》[S1]

他通过面试加入了由 VC 支持的创业公司 **Compound**，终于用上了梦想中的 React，参与构建 Command Menu（命令菜单）和 Compound 的设计系统——而这恰恰孕育了日后爆火的 **Sonner** 的最初灵感。

### 2.4 同时期的失败教训：`ui.land` 过早画饼（2021-12 → 2023-01）
2021 年 12 月 15 日，他在 Twitter 提前预告了一个名为 `ui.land` 的项目（`"ui.land - Coming soon"`），结果直到 **2023 年 1 月**才真正上线。他后来在《Building an animation course》中直白复盘这次失误：
> *"A mistake I made previously with a project called ui.land was teasing that I was working on it. That made me less motivated to finish it, because just talking about it already felt rewarding enough. This teaser was posted in December of 2021, but the project launched in January 2023. I know, embarassing."* [S1]

---

## 3. 职业迁徙决策：Compound → Vercel → Linear → 全职独立

### 3.1 从 Compound 到 Vercel（2022 年底）
在 Compound 期间，Emil 没有停止公开展示作品，最终直接吸引了 **Vercel CEO Guillermo Rauch** 在 Twitter 上私信他。**2022 年底**，他正式加入 Vercel 设计团队担任 Design Engineer [S1]。
- **在 Vercel 做了什么**：参与 Next.js 官方文档及新版学习体验（Learn）、Geist 设计系统、Vercel Dashboard，以及黑客松实验项目。
- **隐藏意义**：Vercel 的高密工程审美给了他足够底气，他在职期间陆续开源了 **Sonner**（2023-02）和 **Vaul**（2023-07）。他后来总结：“如果没有 2021 年那条复刻 Vercel Tab 的推文，我根本不可能去 Compound、Vercel 和 Linear，也不会写出 Sonner 和 Vaul，更不可能发布课程。”[S1]

### 3.2 离开 Vercel 加入 Linear（2024 年前后的迁移，精确月份未公开）
公开一手资料（包括 `animations.dev` 初版作者简介与《You Don't Need Animations》）证实，他离开 Vercel 后加入了 **Linear** Web 团队担任 Design Engineer。
- **在 Linear 做了什么**：主要负责产品与营销页面的视觉及交互体验，包括 Linear AI 产品页面（`linear.app/ai`）中解释 Product Intelligence 功能的营销动效 [S1]。
- **离开 Vercel 原因与精确日期（信息边界）**：Emil 未发表公开的“离职小作文”解释离开 Vercel 的具体原因，外部媒体与开源资料也未记录精确到月日的交接节点。在 `animations.dev` 2024 年发布后的首页简介里，他的自我介绍写作 *"I’m currently working at Linear as a design engineer. In the past, I’ve worked on the design team at Vercel"* [S1]。

### 3.3 离开 Linear，转向全职独立教育与 AI 工具（2025–2026，精确月份未公开）
2026 年他的个人主页 `emilkowal.ski` 与新课官网 `aiforui.dev` 已全部切换为过去时态：
- `emilkowal.ski`：*"Today: Currently working on AI for UI. In the past, I’ve worked at Linear and Vercel where I helped build the visual side of the product and marketing surfaces."* [S1]
- `aiforui.dev`：*"I previously worked as a design engineer at Linear, and before that on the design team at Vercel."* [S1]
- **判断**：尽管他未公开离职 Linear 的具体月份与个人长文说明，但结合 `animations.dev`（2024-09 上线、2025–2026 保持季度更新，累计 1.3 万+ 付费学员）以及 2026 年初推出第二门独立课程 `aiforui.dev`（4,600+ 学员）和开源 `emilkowalski/skills` 仓库（2026-03-16 创建）的密度来看，他已经脱离大厂全职雇佣，全面转为以独立设计教育、AI 设计工程工具（如 Lapse）与开源生态为核心的独立创作者状态。

---

## 4. 开源决策：为什么写、怎么火、为什么敢“停更”

### 4.1 Sonner（2023-02）：在红海市场靠“体面默认”与“非功能命名”突围
2023 年他决定写 Toast 组件库时，React 生态早已存在 `react-hot-toast`、`react-toastify` 等成熟方案。他在《Building a toast component》中拆解了自己的反直觉决策 [S1]：
1. **刻意避开功能型命名**：他认为 `react-toast`、`react-snackbar` 太廉价平庸（*"feel cheap / boring and generic"*），于是去查与“通知/铃声”相关的法语词，选中了意为“响铃”的 **Sonner**。他明确意识到自己**主动牺牲了 SEO 可发现性与字面清晰度**，来换取高级感和辨识度（*"While I’m sacrificing discoverability and clarity, it feels elegant to me"*）。
2. **用“可打断动画”制造第一眼传播点**：他敏锐发现一些商业产品做过平滑的堆叠 Toast 动画，但从来没有人开源。一开始他用 CSS `@keyframes` 实现，发现连续触发多个 Toast 时旧 Toast 会生硬跳变（因为 keyframes 不可打断），于是改用**可中途重定向的 CSS `transition`** 搭配 `useEffect` 挂载状态与 CSS 变量。发布前他专门反复打磨展示堆叠动画的推文视频——这成了 Sonner 瞬间引爆 X 社区（包括 Theo 等 KOL 自发盛赞）的关键。
3. **DX 借鉴与架构重构**：他坦承渲染思路和 `toast.promise` API 灵感直接来自 Timo 的 `react-hot-toast`（*"Timo did a great job there"*），但在状态管理上决定**放弃 React Context**，改用简单的**观察者模式（Observer Pattern）**，让用户只需放一次 `<Toaster />` 即可在任何地方直接调用 `toast()`。
4. **“隐形细节”堆出护城河**：包括 `useIsDocumentHidden`（切走浏览器标签页时暂停倒计时，防止用户漏看）、用 `:after` 伪元素填满 Toast 间距以防悬停展开态闪断、开启 Pointer Capture 防止拖拽滑出区域中断，以及向上拖时的阻尼减速。

### 4.2 Vaul（2023-07）：不满公司现有抽屉，从零开源移动端 Drawer
2023 年 7 月仍在 Vercel 时，团队原本已经在使用某个移动端抽屉组件，但它**缺少拖拽关闭（drag-to-dismiss）且在移动端输入框弹出虚拟键盘时存在严重 Bug** [S1]。
- **决策**：他决定从零重写一个，并选择**直接开源**（*Building a drawer component*）。原因很朴素：开源能吸引更多人使用，倒逼出更多边界反馈，从而把组件打磨得更好（*"Open-sourcing meant that more people will use it, which will result in more feedback, ultimately making the component better"*）。
- **工程取舍**：为了不重复造无障碍轮子，底层直接架在 **Radix Dialog Primitive** 上保证焦点的可访问性，API 也刻意对齐 Radix 以降低迁移心智；为了追求 iOS 原生 Sheet 手感，用 `window.visualViewport` 应对键盘遮挡、用 100ms 防误触冷却避免快速滚顶误关、甚至曾尝试用 50 阶贝塞尔插值去动态修改 Safari 顶栏 `meta[name="theme-color"]`（因掉帧不同步最终未放入正式版）。遇到 20+ 列表项拖拽卡顿时，他排查数小时才发现更新 CSS 变量会触发所有子节点样式重算，果断改为直接写元素内联 `transform` 才解决 [S1]。

### 4.3 与 `shadcn/ui` 的绑定：零商务公关的自然耦合（2023-12）
2023 年 12 月，`shadcn/ui` 发布了里程碑式更新，正式引入基于 **Vaul** 的 `<Drawer />` 与 **Sonner**（标注为 *"The last toast component you'll ever need"*）[S2]。
- **Emil 本人的解释**：很多人以为他找过 shadcn 合作推广，但他在文章里明确澄清：**从未开口请求过**——
  > *"I never asked shadcn to add Sonner or Vaul to shadcn/ui, he did it because he liked those libraries, that's my guess at least."* [S1]
- 这种“不靠 BD 靠产品力让生态主动集成”的路径，让 Sonner 与 Vaul 借助 `shadcn/ui` 的病毒式扩散，周下载量冲上数千万级。

### 4.4 停止维护 Vaul（2025-10-03）与生态“反手替换”（2026）
随着使用量暴增，Vaul 面临大量移动端 PWA 焦点隔离、嵌套弹窗与边缘交互的 Issue/PR 压力。
- **维护停滞与彻底断腕**：`emilkowalski/vaul` 的功能代码提交在 **2024 年 9 月**后实质停止，仅在 2024-10-01 与 10-05 修复过两次文档。整整一年后的 **2025 年 10 月 3 日**，Emil 提交了 commit `3e97aac`（`"Explain maintenance"`），**直接删去了 README 中的所有安装和使用文档（-34 行），只留下 3 行冷峻声明** [S1]：
  > *"This repo is unmaintained. I might come back to it at some point, but not in the near future. This was and always will be a hobby project and I simply don't have the time or will to work on it right now."*
- **后续连锁反应与他自己的替代决策**：`shadcn/ui` 社区随后因 Vaul 无人修 Bug 陷入困扰，最终官方将 `<Drawer />` 迁移至 **Base UI** [S2]。而令人意外的是，Emil 自己在 2026 年推出的 `emilkowalski/skills`（`pick-ui-library` 技能）中写明“防止 AI 安装被遗弃的包（*abandoned package*）”，并在自己的官方推荐列表里**直接把 Drawer 推荐换成了 `Base UI Drawer`，不再推荐 Vaul**（同时保留了仍在维护的 `Sonner`）[S1]。

### 4.5 转向 AI Skills 开源（2026-03）：用开源规则库引流课程
2026 年 3 月 16 日，他创建了 `emilkowalski/skills` 仓库，把“为什么动画感觉不对”的隐性品味拆解成可被 Claude Code / Cursor / Codex 执行的 Markdown 规则（如 `/emil-design-eng`、`/animate`、`/review-animations`、`/pick-ui-library`），同时作为 `aiforui.dev` 的开源入口。截至 2026 年 12 月，该仓库在 GitHub 已积累 **63,300+ Stars** [S1 / S2]。

---

## 5. 商业化决策：从免费博客到两门高口碑付费课程

### 5.1 核心转折：零内容预售（2024-01-16）→ 9 个月交付（2024-09）
2024 年 1 月 16 日，他在没有任何课程内容的情况下发推宣布开启《Animations on the Web》（`animations.dev`）预售。之所以敢这么做，正是为了用外部压力对抗拖延症（吸取 `ui.land` 教训）：
> *"What helped me the most though, is deliberately offering a presale for the course when I had zero content for it. That way I had to work on it. I set a public deadline and had to stick to it because people had already paid for it."* [S1]

他花了 **9 个月**于 **2024 年 9 月**正式交付初版。最初他的心理预期仅仅是“有朝一日能凑够 1,000 名学员”[S1]；结果上线后突破 **10,000+**，截至 2026 年底累计超过 **13,000+ 名学员**（含 OpenAI、Anthropic、Apple、Stripe、Delphi 团队批量采购）[S1]。

### 5.2 平台与基建决策：为什么不买现成 SaaS，全栈自研？
在《How I built my course platform》中，他解释了拒绝 Teachable/Gumroad 类现成课程平台的原因：他要让学员在浏览器里“摸到（touch）”好动画与坏动画的质感差异，并零门槛直接写代码 [S1]。
- **技术栈与交互体验**：Next.js App Router + Supabase（Magic Link 登录与反馈后台）+ MDX 交互组件 + **Sandpack** 内置代码编辑器（支持自动保存和 `Cmd+S` Prettier 格式化，不用 clone 仓库）。
- **多媒体取舍**：最初视频托管在 **Vimeo**，不久后迁至 **Mux**，理由是“对开发者更友好、价格更低、且可完全自定义播放器外观（融入招牌黄油色调）”。
- **品牌细节**：和 Nev Flynn 共创“融化黄油块（melting butter）”Logo（呼应“buttery smooth”），甚至设计彩蛋：每当招生窗口临近关闭，Logo 的 SVG 路径会逐小时融化一点；新学员注册后会生成一张个性化“Motion Passport”建立仪式感 [S1]。

### 5.3 定价、PPP 购买力平价、Drop 制与无条件售后
- **定价与涨价策略**：
  - 《Animations on the Web》（`animations.dev`）：社区讨论记录其早期标准单人价约为 **\$199**（随后在 2024 年 10 月 4 日关窗前他曾公告“这是该价格的最后机会，下期将涨价”；第三方汇总站 `getleadwave.io` 记录其后续价格上调至 **\$299**，另有团队采购 10%–20% 折扣与大学生 20% 折扣）[S1 / S3]。
  - 《AI for UI》（`aiforui.dev`，2026）：定位更高阶的 AI 设计工程工作流（含 25+ 课、32 个完整 Skills 与动画审片工具 **Lapse**，以及 244 个设计词表），单人一次性买断价大幅拉升至 **\$399/席**，5 人及以上团队享最高 20% 折扣 [S1]。
- **PPP（购买力平价）机制**：为了照顾波兰、印度等非高收入地区开发者，他接入 **ParityDeals + Lemon Squeezy** 自动识别 IP 并展示区域折扣码（社区记录印度区可达约 6 折 / \$80 左右），同时用 ParityDeals 防 VPN 套利，并在规则中限制“使用 PPP 码购买仅限在购买国访问课程”[S1 / S3]。
- **Drop 限时开放制 + 永久免费更新**：他刻意**不长期开放购买**，而是采用类似球鞋/潮牌的“Drops”节奏——每次开窗约 10 天（`animations.dev` 每年开放 4 个窗口），关窗期间只留 Waitlist 邮箱收集（送两节试看课与双周幕后邮件）。每次重新开窗必伴随实质大更新（2025-01 补纯 CSS 动画模块、2025-10 全面重写 Theory 模块、2026-01 联合学员做 Hero SVG 实战并首次内置 `SKILL.md`、2026-04 增加 *Train Your Judgement* 25 道对比评测与 Josh Puckett 客座课、2026-11 上线 15 个独立 Skill 交互对比页），且承诺老学员永久免费获更。
- **售后零摩擦**：`animations.dev` 甚至承诺“无论任何原因不满意，随时发邮件到 `e@emilkowal.ski` 即可退款”（`aiforui.dev` 设为 30 天全额退款）[S1]。
- **营收数据边界**：他从未直接公开美元总收入数字，但仅以公开学员数估算（`animations.dev` 13,000+ 人 × 折后均价 + `aiforui.dev` 4,600+ 人 × 折后均价），已构成高度可观的百万美元量级独立数字产品营收（此为基于公开人数的量级推断，非本人披露数字）。

---

## 6. 公开的改主意、放弃与行为矛盾（不强行调和）

1. **从“艺术玄学论”转向“可编码规则论”**
   - *早期*：在《7 Practical Animation Tips》自承职业早期误以为设计和动效是“要么有天赋、要么一窍不通的魔法（art you either 'get' or you don't）”[S1]。
   - *后来*：他不仅总结出 Easing 决策树和 Duration 表格，在 2026 年更进一步认为“几乎所有品味判断都有逻辑可循（*Almost every 'taste' decision has a logical reason*）”，甚至能写进 `SKILL.md` 教给 AI Agent [S1]。
2. **从“提前画饼”彻底转向“零内容先收款 / 先做后发”**
   - *早期*：2021-12 提前预告 `ui.land` 导致失焦拖延 13 个月。
   - *后来*：2024-01 做 `animations.dev` 时改成“零内容直接开启预售”用付费用户倒逼自己，而 2026 年做《Friction as a Feature》时更反思 AI 时代“低成本快速实现”若没有验证与摩擦过滤，只会制造毫无想法的垃圾产品 [S1]。
3. **Vaul：从“会持续完善的主力抽屉”到“直接删文档停更并改推竞品”**
   - *早期态度*：《Building a drawer component》末尾写道 *"This library is not finished yet, I’ll be adding more of my notes here as the component matures"*，2024 年也在持续合并 PR [S1]。
   - *矛盾/反转*：2025-10-03 提交 `3e97aac` 直接删空 README 原有文档，强硬标注“始终只是业余项目，没时间也没意愿维护”；2026 年在自己的 `pick-ui-library` 技能中，他一面保留 `Sonner`，一面把抽屉组件推荐直接换成了 **`Base UI Drawer`**，并注明该清单是为了“避免安装被遗弃的包（abandoned package）”[S1]。
4. **“不主动营销”的理念 vs 极精密的增长飞轮**
   - *原话*：他多次表示 *"Me posting 3 times a day about it would feel cheap and tasteless"*（每天发 3 条营销推文很廉价），主张“做出好东西就会自传播”[S1]。
   - *实际动作*：他在《Animations on the Web》采用“饥饿营销式 Drop 限时开关窗 + 熔化黄油倒计时 + Waitlist 双周邮件培育 + 免费送 `emilkowalski/skills` 大开源漏斗导流至 `aiforui.dev`”——本质上是**极高水准的产品化克制增长**，而非完全不做营销设计。
5. **全职状态在不同页面间的表述残留（信息不同步，如实记录）**
   - 截至 2026 年 12 月抓取时，`animations.dev` 页面的自我介绍区块仍残留旧文案 *"I’m currently working at Linear as a design engineer"* [S1]；而更新的 `emilkowal.ski` 首页与 `aiforui.dev` 均已明确改为 *"In the past, I’ve worked at Linear and Vercel"* / *"I previously worked as a design engineer at Linear"* [S1]。结合 `aiforui.dev` 与 `emilkowalski/skills` 的重度投入，应以新版个人主页和 `aiforui.dev` 的“前 Linear（全职独立）”表述为准，但需保留这一官网信息更新滞后的现象。
6. **拥抱 AI Agent 编码 vs 警惕“去摩擦化 Vibe Coding”**
   - 一方面他在 2026 年全力押注 Claude Code / Agent Skills 教学（`aiforui.dev` 卖到 \$399），鼓励把人类品味打包成 Skills 放大杠杆；另一方面他在《Friction as a Feature》与《Agents with Taste》里又反复提醒：AI 消除了写代码的摩擦成本，导致大量没有思考和质感的“Vibe-coded”垃圾涌现，“我们仍然需要摩擦来强迫思考和筛选创意”[S1]。

---

## 7. 和先验不一样的地方（对照 `00-prior.md`）

### 推翻（被一手证据证伪或修正）
1. **推翻先验对“是否停留在 Linear / Vercel 任期内”的模糊猜测**：先验不确定他是否去过 Linear 以及 2025–2026 是否仍在职。实证表明：**他确实先后在 Vercel（2022 年底加入）和 Linear 担任过 Design Engineer，且目前已离开这两家公司，转为独立创作者**（主攻课程与 AI for UI 工具）。
2. **推翻“Vaul 只是维护变慢”的温和认知**：Vaul 并非普通意义上的“更新变慢”，而是作者在 **2025 年 10 月 3 日主动删空 README 教程并明确宣布 `unmaintained`（没时间也没意愿维护）**；更戏剧性的是，**Emil 本人在 2026 年的推荐工具链里已用 Base UI Drawer 替代了自己写的 Vaul**。
3. **推翻“他只是个单纯做小组件 + 一门动画课的工匠”**：他并没有停留在《Animations on the Web》这一门课上，而是在 2026 年完成了向 **“AI for UI + Agent Skills + 审片工具（Lapse）”** 的全面跃迁，其开源的 `emilkowalski/skills`（6.3 万+ Stars）在社区体量上甚至远超 Sonner（1.34 万）与 Vaul（8.8k）。

### 加深（原有判断获得硬核一手事实与机制支撑）
1. **加深“公开展示（Show, don't tell）”的真实起点与偶然性**：不是成名后的锦上添花，而是 **2021 年波兰本地求职连简历关都过不去时的被迫突围**；正是那条复刻 Vercel Tab 的推特视频，触发了 Compound → Vercel → Linear 的多米诺骨牌。
2. **加深“开源爆火机制”的细节**：Sonner 明知 Toast 是红海仍敢入局，靠的是“法语高雅命名牺牲搜索换辨识度 + 可打断 CSS transition 堆叠动效 + 借鉴 `react-hot-toast` API 但用观察者模式去 Context”；而 `shadcn/ui` 在 2023-12 的集成完全是 **零公关被动入选**。
3. **加深“课程产品力与商业打法”的理解**：不是传统录播课，而是 Next.js + Sandpack + Mux 自研交互平台；不是随手定价，而是“零内容预售逼自己交付 + 每年 4 次限时 Drop + 永久免费更新 + ParityDeals PPP 定价（照顾波兰等非美元高收入区）”的完整独立商业飞轮。

### 新增（先验完全未提及的关键事实）
1. **第一份 React 工作是 Compound（由 Jordan Gonen 招聘），而非直接去 Vercel**：Sonner 的概念早在做 Compound 设计系统时就已萌芽。
2. **早年翻车项目 `ui.land`（2021-12 预告，2023-01 才发）**：这段尴尬经历直接塑造了他日后“零内容先开预售”的反拖延决策机制。
3. **视频托管从 Vimeo 迁移到 Mux**、**第二门高客单价课程 `aiforui.dev`（\$399/席，4,600+ 学员）** 以及 **自研动画逐帧审片工具 Lapse**，构成了他离开 Linear 后的全新独立商业版图。

---

## 8. 参考一手来源 URL 清单（与 `sources/decisions/` 存档对应）

- **个人博客决策复盘（一手）**：
  - https://emilkowal.ski/ui/animating-in-public
  - https://emilkowal.ski/ui/building-a-toast-component
  - https://emilkowal.ski/ui/building-a-drawer-component
  - https://emilkowal.ski/ui/building-an-animation-course
  - https://emilkowal.ski/ui/how-i-built-my-course-platform
  - https://emilkowal.ski/ui/agents-with-taste
  - https://emilkowal.ski/ui/you-dont-need-animations
  - https://emilkowal.ski/ui/friction-as-a-feature
- **GitHub 与产品官网一手出处**：
  - https://github.com/emilkowalski/vaul/commit/3e97aac6a38e4481bade71d7233ed6002e80f9b0
  - https://github.com/emilkowalski/skills
  - https://github.com/emilkowalski/skills/blob/main/skills/pick-ui-library/SKILL.md
  - https://animations.dev/changelog
  - https://aiforui.dev/
  - https://emilkowal.ski/
- **官方生态与二手参考**：
  - https://ui.shadcn.com/docs/components/drawer
  - https://ui.shadcn.com/docs/components/sonner
