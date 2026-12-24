# 外部评价、批评与争议调研 · Emil Kowalski (emilkowal)

> **调研视角**：第 4 路「他者视角、评价与批评争议」（防粉丝滤镜关键路）。  
> **核心原则**：严格区分「**他做的**（客观代码/仓库事实）」、「**他说的**（本人公开回应）」与「**别人说他的**（外部批评、吐槽与同行对比）」，仅记录经过一手来源或可验证存档支撑的事实与原话。

---

## 一、职业路径核实与核心张力：光鲜背书 vs. 维护现实

1. **真实职业轨迹（他说的 / 官网事实）**
   - 根据个人主页 [emilkowal.ski](https://emilkowal.ski)（存档：[emilkowal-home-extracted.txt](../sources/external/emilkowal-home-extracted.txt)）与课程页面 [animations.dev](https://animations.dev)（存档：[animations-dev-extracted.txt](../sources/external/animations-dev-extracted.txt)）：
   - 他先后在 **Vercel**（Design System、Dashboard 等界面）与 **Linear**（产品视觉与营销表面）担任 Design Engineer；截至 2026 年，他已离开全职大厂岗位，专注独立项目与商业教育（`animations.dev`、`aiforui.dev`、`emilkowalski/skills`）。
2. **商业叙事与开源责任的割裂（他做的 vs. 他说的）**
   - 在商业课程 [animations.dev](https://animations.dev) 的讲师介绍中，Emil 仍将 **Sonner** 与 **Vaul** 并列作为实力背书，强调二者“*downloaded over 90,000,000 times per week from npm*”（存档：[animations-dev-extracted.txt](../sources/external/animations-dev-extracted.txt#L371-L374)）。
   - 然而，被广泛纳入 `shadcn/ui` 默认生态的 **Vaul** 早已在其 [README.md](https://github.com/emilkowalski/vaul) 顶部挂出弃坑声明（存档：[vaul-repo-and-readme.md](../sources/external/vaul-repo-and-readme.md#L9-L10)）：
     > *"This repo is unmaintained. I might come back to it at some point, but not in the near future. This was and always will be a hobby project and I simply don't have the time or will to work on it right now."*
   - **矛盾点**：当一个作品仅是“hobby project”时，作者确实没有维护义务；但当它已被当作核心商业信用背书（并成为 `shadcn/ui` 成千上万生产应用的基础设施依赖）时，直接宣布“没时间也没意愿维护”却继续将其挂在付费课程招商标牌上，引发了开源社区明显的信任落差。

---

## 二、开源作品的技术痛点、GitHub 争议与社区反噬

### 1. Vaul：iOS Safari 顽疾、发版停滞与被 `shadcn/ui` 正式取代

**核心存档**：[vaul-issues-ios.md](../sources/external/vaul-issues-ios.md)、[vaul-issues-detailed.md](../sources/external/vaul-issues-detailed.md)、[vaul-top-commented-issues.md](../sources/external/vaul-top-commented-issues.md)、[vaul-sonner-maintenance-snapshot.md](../sources/external/vaul-sonner-maintenance-snapshot.md)、[vaul-sonner-releases.md](../sources/external/vaul-sonner-releases.md)

| 维度 | 具体 Issue/PR 与事实细节 | 可信度 / 来源 |
| :--- | :--- | :--- |
| **iOS 键盘遮挡与底部大白块** | **`#294`**（38 评论，closed）：弹出键盘时遮挡输入框并出现巨大白块。**`#615`**（2025-08 open）：仅用官方示例 `vaul.emilkowal.ski/inputs` 在 iOS 唤起键盘就会在页面底部出现空白。**`#619`**（2025-08 open）：iOS 17.4 Safari 点击输入框时键盘直接把整个抽屉“顶飞出屏幕外”，禁用 `repositionInputs={false}` 则键盘直接盖住输入框，用户被迫手写 UA 设备判断做条件开关。 | 一手 GitHub Issue（高）<br>[vaul#294](https://github.com/emilkowalski/vaul/issues/294) / [#615](https://github.com/emilkowalski/vaul/issues/615) / [#619](https://github.com/emilkowalski/vaul/issues/619) |
| **作者对 `#294` 的回应** | **他说的**（2024-04-06）：*"Please ensure that you have [this] html structure. Padding and overflow should be applied to the div right below `Drawer.Content`... It's difficult to ensure that Vaul would work with any structure. The keyboard problem on mobile devices is hard to solve due to many differences between devices."*<br>**社区反馈**：用户 `AlexanderIsom` 实测哪怕完全照搬他指定的官方示例，在 Next.js 14.1.3 Chrome 下依然复现崩溃。 | 一手作者评论（高）<br>[vaul#294](https://github.com/emilkowalski/vaul/issues/294) |
| **iOS Safari 触摸锁死与文本按钮点不动** | **`#374`**（2024-06）：iPhone Safari 启用底部 Tab Bar 且页面滚动到底后，抽屉完全卡死无法交互或关闭。**`#652`**（2026-06 open，2026-11 仍有生产排查）：抽屉内按钮文字精确点击无响应——根因是 Vaul 注入的 `@media (hover:hover) and (pointer:fine) { user-select: none }` 在触屏永远不匹配，且 `preventScrollMobileSafari` 无容差拦截微动（1–2px）的 `touchmove`，导致 iOS Safari 吞掉 `click` 事件。**`#153`**（14 评论 open）：iOS 滚动内容回顶后无法下拉关闭。 | 一手 GitHub Issue（高）<br>[vaul#374](https://github.com/emilkowalski/vaul/issues/374) / [#652](https://github.com/emilkowalski/vaul/issues/652) / [#153](https://github.com/emilkowalski/vaul/issues/153) |
| **Focus Trap 回归与“已合 PR 却不发版”** | **`#497`**（23 评论 open）：PR `#424` 移除了向 Radix `DialogPrimitive.Root` 透传 `modal` 属性，导致 `modal={false}` 失效、键盘焦点死锁、甚至报 `Rendered fewer hooks`。尽管社区 PR **`#580`**（修补透传 `modal`）已于 2025-07-25/10-03 合入 `main`，但 **npm 最新发布停留在 2024-12-14 的 `v1.1.2`**。用户 `danylkod`（2026-05-05）反馈线上与 `focus-trap-react` 并发引发 `RangeError: Maximum call stack size exceeded` 死循环，只能用 `pnpm patch vaul@1.1.2` 或 `setInterval(..., 10)` 暴力擦除 `document.body.style.pointerEvents` 救急。 | 一手 GitHub Issue + Releases/Commits Feed（高）<br>[vaul#497](https://github.com/emilkowalski/vaul/issues/497) / [vaul-sonner-releases.md](../sources/external/vaul-sonner-releases.md) |
| **强行侵入 `<body>` 样式与受控回调失灵** | **`#422`**（28 评论）与 **`#432`**（20 评论）：`v0.9.3`/`v0.9.4` 强行用 JS 向 `<body>` 注入内联 `background: black` 和 `pointer-events: none`，无视 `noBodyStyles` 与 `modal={false}`；**`#520`**：受控 `open` 属性下 `onAnimationEnd` 永不触发；**`#318`/`#435`/`#569`**：开关抽屉导致背景页面滚动位置被重置到顶部或底部。 | 一手 GitHub Issue（高）<br>[vaul#422](https://github.com/emilkowalski/vaul/issues/422) / [#432](https://github.com/emilkowalski/vaul/issues/432) / [#520](https://github.com/emilkowalski/vaul/issues/520) |
| **维护停滞时间线** | 从 GitHub `commits/main.atom` 与 `releases.atom` 确认：Emil 本人最后一次在 Vaul 提交代码修复是 **2024-10-13**；最后一次发版是 **2024-12-14 (`v1.1.2`)**；整个 2025–2026 年仅由外部维护者零星合并过 2 个 PR 且未发新包，总共积累约 393+ 历史 Issue，最终直接声明 unmaintained。 | 一手仓库提交记录（高）<br>[vaul-sonner-maintenance-snapshot.md](../sources/external/vaul-sonner-maintenance-snapshot.md) |

- **生态“弃用逃离”实锤（别人对 Vaul 的处置）**：
  - `shadcn-ui/ui` Discussion [`#8982`](https://github.com/shadcn-ui/ui/discussions/8982)（2025-12，存档：[shadcn-vaul-issue-1.md](../sources/external/shadcn-vaul-issue-1.md)）：社区开发者直斥 Vaul 已变成 **“abandonware”**，担心生产环境安全与 Bug 无法修复。
  - `shadcn-ui/ui` Issue [`#9623`](https://github.com/shadcn-ui/ui/issues/9623)（2026-02-12，存档：[shadcn-vaul-issue-2.md](../sources/external/shadcn-vaul-issue-2.md)）：开发者提议在 Base UI 1.2.0 发布原生 Drawer 后彻底移除 Vaul 依赖。**2026-02-16，shadcn 本人回复 `"This is on the roadmap."` 并关闭 Issue**。随后官方正式上线基于 Base UI 的 Drawer（[shadcn-drawer-baseui.md](../sources/external/shadcn-drawer-baseui.md)），并在文档首行明确宣告：*“The drawer component now uses Base UI instead of Vaul.”*
  - Reddit `r/shadcn` 也有大量关于表单放在 Vaul Drawer 内在移动端失去响应的求助帖（如 [drawer_by_vaul_not_responsive_on_mobile_with_forms](https://www.reddit.com/r/shadcn/comments/1ndh03h/drawer_by_vaul_not_responsive_on_mobile_with_forms/)），社区替代方案转向 **Base UI Drawer**、社区分支 **`vaul-base`**、或退回更稳定的 **Radix `Sheet`/`Dialog`**。

---

### 2. Sonner：无障碍短板、Strict CSP 拒绝支持与“Toast 反模式”批评

**核心存档**：[sonner-issues-detailed.md](../sources/external/sonner-issues-detailed.md)、[sonner-top-commented-issues.md](../sources/external/sonner-top-commented-issues.md)、[primer-toasts-a11y.md](../sources/external/primer-toasts-a11y.md)、[hn-threads-detail.md](../sources/external/hn-threads-detail.md)

| 维度 | 具体 Issue 与外部批评细节 | 可信度 / 来源 |
| :--- | :--- | :--- |
| **WAI-ARIA Live Region 违规** | **`#306`**（13 评论）：Sonner 把 `role="status"` 挂在动态挂载/卸载的 `<li>` 上，一方面违反 HTML 规范（`<li>` 不允许设 `role="status"`），另一方面导致 Windows Narrator 与旧版 iOS VoiceOver 完全不播报新 Toast；Cypress / Storybook 无障碍测试直接报 *"serious violation"*。此外 `aria-label` 等文案硬编码为英文（如 `"Notifications"`），导致多语言站点违反 WCAG。贡献者 `tricinel` 2024-03 做好修复后，直到 2024-09 仍无合并权限只能自建 fork。 | 一手 GitHub Issue（高）<br>[sonner#306](https://github.com/emilkowalski/sonner/issues/306) |
| **SVG 缺无障碍标签** | **`#713`**（2025-11）：IBM Equal Access Accessibility Checker 在 Toast 显示时检出关闭按钮内 `<svg>` 缺少 `aria-label` / `aria-hidden`，直接判定合规失败（1 violation）。 | 一手 GitHub Issue（高）<br>[sonner#713](https://github.com/emilkowalski/sonner/issues/713) |
| **Strict CSP 死结与作者强硬拒绝** | **`#449`**（20 评论）：Sonner 运行时向 `<head>` 注入内联 `<style>`，在禁用 `unsafe-inline` 的严格内容安全策略（Strict CSP）网站上完全失效。<br>**他说的**（Emil 本人于 2025-04-25 回复）：*"We've looked into it with @huozhi, but decided not to support it. **Requiring users to import the styles manually is bad DX** and there doesn't seem to be a good solution that would support both. Feel free to fork this repo..."*<br>**别人反驳**：用户 `TmLev` 直言：*"Bad DX is definitely not desirable, but with strict CSP policies the library doesn't work. I'd say adding one import line is preferable over not being able to use Sonner at all."* 部分安全敏感团队因此转投 `react-toastify`（提供非内嵌 CSS 路径）或 `react-hot-toast`（支持 goober nonce）。 | 一手作者回应与用户争论（高）<br>[sonner#449](https://github.com/emilkowalski/sonner/issues/449) |
| **React 19、Monorepo 与样式优先级冲突** | **`#552`**（2025-02）：React 19 + React Router + Vite 下引入 `<Toaster />` 因 Zustand `esm/index.mjs` 报错导致构建失败；**`#603`**（11 评论）：Monorepo 跨包调用 `toast()` 生产环境失效；**`#361`**（13 评论）：Shadow DOM（浏览器插件等）样式丢失；**`shadcn-ui/ui#3579`**（37 评论 open）：Tailwind 覆盖类优先级低于 Sonner 默认样式，难以覆写。 | 一手 GitHub Issue（高）<br>[sonner#552](https://github.com/emilkowalski/sonner/issues/552) / [#603](https://github.com/emilkowalski/sonner/issues/603) / [shadcn#3579](https://github.com/shadcn-ui/ui/issues/3579) |
| **无障碍与底层 UX 哲学被机构权威直接打脸** | 在 Hacker News《Building a Toast Component》（[item?id=46135145](https://news.ycombinator.com/item?id=46135145), 119 points）中：`robin_reala` 直接引用 **GitHub Primer 设计系统官方弃用 Toast 的规范**（[primer.style](https://primer.style/accessibility/patterns/accessible-notifications-and-messages/)），指出**无论是 Emil 这篇长文还是 Sonner 文档，均对 accessibility 只字未提**；`chipheat` 实测开启系统 `prefers-reduced-motion` 后 Sonner 新增时闪烁且划掉时残留卡顿；在 HN《Developing Taste》中，`Animats` 批评他引以为傲的“堆叠卡片式 Toast 动画”是典型本末倒置——如果通知多到需要优雅地“堆叠”，说明产品需要的是一套可分类管理的收件箱（Inbox），而不是飘在角落会自动消失的 Toast。 | 一手 HN 讨论 + GitHub Primer 官方文档（高）<br>[hn-threads-detail.md](../sources/external/hn-threads-detail.md#L539-L624) / [primer-toasts-a11y.md](../sources/external/primer-toasts-a11y.md) |
| **维护节奏** | 未弃坑，但明显降速：2025 年初高频发版（`v2.0.0` 到 `v2.0.7`），之后直到 **2026-08-09** 才发布 `v2.0.8`，间隔约 10 个月。 | 一手 Releases 记录（高）<br>[vaul-sonner-releases.md](../sources/external/vaul-sonner-releases.md) |

---

## 三、课程商业模式、定价与“Design Engineer”圈子争议

### 1. 《Animations on the Web》(`animations.dev`)：好评背后的定价、稀缺营销与“信息套利”批评

**事实参数**（[animations-dev-extracted.txt](../sources/external/animations-dev-extracted.txt)、[peerlist-pricing.md](../sources/external/peerlist-pricing.md)）：
- **定价**：标准个人买断价 **$199**；支持购买力平价（PPP）地区折扣（例如印度用户可获 60% 折扣降至 **$80**），学生邮件 20% 折扣，支持团队批量 10%–20% 折扣。
- **饥饿/窗口期销售**：课程**并非常年开放购买**，而是每年仅开放 4 次、每次限期数天的窗口；截至 2026 年底，主页已显示关闭报名（*"Enrollment is closed... The next enrollment opens sometime in 2027, for 10 days"*），通过赠送两节免费预览课引导用户加入 Waitlist。

**批评与怀疑声音（别人说他的）**：
1. **“高价审美诱饵（Aesthetic Bait）”与信息套利质疑**：
   - 在 Peerlist（[peerlist-pricing.md](../sources/external/peerlist-pricing.md)）与 Reddit（如 `r/FakeGuru_Expose` 的讨论帖 [*Is Emil Kowalski actually worth it or are we just...*](https://www.reddit.com/r/FakeGuru_Expose/comments/1tux0ca/is_emil_kowalski_actually_worth_it_or_are_we_just/) 及 `r/webdev`/`r/reactjs` 相关检索摘要），部分开发者直言 \$199 相对于 Udemy（\$10–\$20）或免费开源文档过于昂贵。
   - 批评者指出，课程核心技术底座——贝塞尔曲线、`easings.co`、弹簧物理参数（stiffness / damping / mass）、GPU 合成层属性（`transform` / `opacity`）与 Framer Motion API——本身全都是免费公开知识；质疑者认为“Design Engineering”圈子在 X/Twitter 形成了相互吹捧的回音室，将基础前端动效技巧包装成高溢价“品味课”。
2. **“花钱学不做动画”的哲学悖论**：
   - Reddit 讨论中多次被点出的讽刺点在于：Emil 本人最核心的一条哲学是“高频使用的 UI 元素（如常用按钮）根本不应该加动画，最好的动效是不做动效”（见其博文 *You Don't Need Animations*）。 sceptics 调侃：花 \$199 学习高阶微交互，结果最重要的结论却是克制别用动画。
3. **AI Skills 的自我消解效应**：
   - 2026 年他将课程核心方法论压缩成 15 个 AI 技能（`/animate`, `/review-animations`, `/animation-performance` 等）并开源了部分 `emilkowalski/skills` 给 Claude Code / Cursor 使用。这虽然被粉丝誉为“把品味传授给 AI”，但也引发另一重市场质疑：既然动效审查和曲线选型都可以编码为 Markdown 规则让 LLM 自动完成，高价动效课程的长期护城河还剩多少？

---

### 2. 对“品味（Taste）”叙事与“Vercel/Linear 审美同质化”的集中抨击

- **HN 对《Developing Taste》的正面交锋**（[item?id=50160135](https://news.ycombinator.com/item?id=50160135), 52 points, 2026-10-20，存档：[hn-threads-detail.md](../sources/external/hn-threads-detail.md#L148-L255)）：
  - **营销话术批判（`benoq`）**：*"Articles like these are trite bullshit... ‘Taste’ was a marketing tool by Jobs telling people what they wanted to hear... Taste doesn't matter when slop puts food on the table."*
  - **精英守门与排他性批判（`ww520` / `theletterf`）**：*"Taste is overrated. Taste is an excuse for gatekeeping and a tool for exclusivity."* / *"could we pick a less snobbish word? Like 'care' or 'empathy'?"*
  - **执行力 vs. 品味（`joduplessis`）**：认为文章是在迎合想靠“提升品味”来驾驭 LLM 的读者，属于伪自助鸡汤：*"Taste is extremely cheap - execution is still very hard."*
  - **AI 团队的“Doom Loop”警告（`spencermacbeth`）**：指出 AI 原生团队过度迷信“Taste”，往往导致缺乏工程背景的人在没有明确验收边界的情况下无休止推翻重调、空转内耗。
  - **亲自下场吐槽他的产品（`socalgal2`）**：直接拿他自己的抽屉组件举例，吐槽固定全开/全关而不能自由调整停留高度（导致表单填写时看不见底层信息、关闭又清空表单）的交互缺陷。
- **HN 对《You Don't Need Animations》的批判**（[item?id=45139088](https://news.ycombinator.com/item?id=45139088), 546 points, 2025-09-05，存档：[hn-threads-detail.md](../sources/external/hn-threads-detail.md#L256-L473)）：
  - **“自嗨型愉悦感”（`danielvaughn` / `meagher`）**：*"Delight is overblown... I think most of the people truly delighted by fancy animation are just other designers."* / *"Nerdsnipe perpetuated by other engineers/designers admiring it on Twitter... shouldn't pretend that most users care."*
  - **B2B 工具的错位审美（`dolebirchwood`）**：批评把面向营销页/C 端的炫技动效与渐变搬进 CRM/ERP 等高频 B2B 工具，只会制造视觉噪音、妨碍工作流。
  - **缺乏实证研究（`luqtas` / `wonger_`）**：指出全文看似理性克制，实则全凭个人偏好立论，*"there's not a SINGLE study cited on the blog!"*（没有引用任何一篇真实用户可用性研究）。
  - **自打脸的移动端性能反馈**：在《Building a Toast Component》HN 讨论中（[item?id=46135145](https://news.ycombinator.com/item?id=46135145)），多名 Android 读者吐槽他极其讲究动效性能的个人博客在移动端滚动极其卡顿甚至让 Android Firefox 崩溃（`anilakar`、`urban_alien`、`slig`）。
- **“Vercel/Linear 审美同质化（Vercel-core / Linear-slop）”**：
  - 在多篇外部批判文章中（如 James Midzi 的 [《Why I Avoid shadcn/ui: Design Homogenisation & Hype》](https://dantedecodes.vercel.app/articles/why-i-avoid-shadcn/)（存档：[james-midzi-avoid-shadcn.md](../sources/external/james-midzi-avoid-shadcn.md)）、[Rottoways](https://rottoways.com)、arXiv 论文 *Interrogating Design Homogenization in Web Vibe Coding*），业内反思以 Vercel、Linear、shadcn 与 Emil 为代表的视觉范式——深黑背景、1px 微弱边框、紫/蓝微光渐变、Inter/Geist 字体与统一弹簧微交互——正在像十年前的 Bootstrap 一样让整个现代 Web 失去个性；而 `emilkowalski/skills` 将单一设计师的固定参数写进 AI Agent 提示词，更被批评为在用自动化工具批量克隆同一种“企业模板审美”。

---

## 四、同行评价与不同技术/设计取向对比

### 1. 同行公开赞誉（来自 `animations.dev` 官网及公开言论，可信度：高，属本人筛选展示的正面评价）
- **shadcn**（Vercel / `shadcn/ui` 作者）：在 `animations.dev` 推荐语中称：*"I say this every time, but this is the course you want. Real lessons, and the kind of stuff you can use right away."* 早期并在 `shadcn/ui` 中直接弃用 Radix Toast、全面采用 Sonner 和 Vaul，评价 Emil 的作品 *"I did not expect it to be that good"*。
- **Matt Perry**（Framer Motion / `motion` 作者）：*"This is genuinely the best animation course on the web that covers both theory and practice. Literally anyone can learn something from Emil's course - myself included!"*
- **Una Kravets**（Google Web UI DevRel Lead）：*"This was a really great one! It really helped me pay attention to these details more... Emil is a magician!"*
- **Benji Taylor**（X Head of Design / Family 团队背景）：*"Emil consistently creates the highest quality animations on the web."*
- **Max Barvian**（NumberFlow 作者）：*"Emil's course taught me everything I know about UI animation."*

### 2. 外人眼中他的独特之处 vs. 盲点（与相邻流派维护者对比）

| 对比对象 / 阵营 | 核心价值排序与工程取向 | 对比出 Emil Kowalski 的独特性与盲点 |
| :--- | :--- | :--- |
| **vs. `shadcn` (系统架构派)** | 早期共享“好默认+审美优先”理念；但在生态规模化后，优先考虑**依赖统一性、可维护性与长期稳定性**（因此在 2026 年果断用 Base UI 替换停更的 Vaul）。 | **独特性**：Emil 擅长从 0 到 1 打造让人惊艳的单点组件引爆传播；<br>**盲点**：缺少作为基础设施维护者的长期契约精神与架构耐力。 |
| **vs. `Rauno Freiberg` (Vercel 同侪)** | Rauno 更偏向“数字交互实验艺术与深度直觉探索”，很少做体系化标准化教学或规模化商业课程。 | **独特性**：Emil 极擅长**把隐性“手感直觉”结构化、口语化、工程化地教给普通开发者**（连 Motion 作者都认可其教学拆解力），商业产品化能力远强于同圈多数 Design Engineer。 |
| **vs. `Radix UI / Base UI / React Aria`** | **React Aria** 把 WAI-ARIA 严密性、键盘/读屏器/屏幕放大器合规放在最高优先级；**Base UI** 注重统一 Portal/Focus 状态机与原生 CSS 可打断过渡。 | **盲点**：Emil 把“视觉美感与零配置 DX”置顶，在**深水区状态机与极端可访问性**上存在明显短板（如 Sonner 忽视持续 live region 与 Strict CSP，Vaul 强依赖 Radix 却破坏了 `modal` 透传、且在复杂桌面端/移动端的输入法与焦点隔离反复翻车）。 |
| **vs. `GitHub Primer` 等大型企业设计系统** | 宁愿牺牲动效炫酷甚至**直接禁用 Toast 模式**，也要确保 WCAG AA 级无障碍合规、大屏/放大器不丢失状态。 | **盲点**：以高频桌面端 Mac/iPhone 开发者视角为默认假设，**容易用“好看且顺手的微交互”掩盖本应从信息架构层解决的 UX 问题**（如用堆叠 Toast 替代真正的消息状态设计）。 |

---

## 五、和先验（`00-prior.md`）不一样的地方

1. **【推翻】先验以为他仍在持续维护核心开源代表作，不确定维护节奏**  
   - **实证推翻**：**Vaul 已被本人正式挂牌 `unmaintained`**。从仓库提交与发版记录看，Emil 自己最后一次修复 Vaul 代码停在 **2024-10-13**，最后一次 npm 发版停在 **2024-12-14 (`v1.1.2`)**，之后连已合入 `main` 的关键修复 PR `#580` 都不再发布，并在 README 直白称其永远只是 *"a hobby project"*、“没时间也没意愿维护”，直接促使 `shadcn/ui` 在 2026 年将其正式替换为 Base UI 原生 Drawer。
2. **【推翻 / 补全不确定项】先验不确定他是否去过 Linear 以及 2025–2026 年去向**  
   - **实证明确**：他确实在 **Vercel 之后加入过 Linear**，目前则**已离开 Linear 等所有全职大厂岗位**，全面转向独立商业化（`animations.dev`、`aiforui.dev`）与 AI 工程辅助工具（`emilkowalski/skills`）。
3. **【推翻 / 修正认知】先验将“Good Defaults 胜过无穷参数”视为纯正面工程美德**  
   - **实证修正**：过度偏执“零配置开箱即用 DX”在生产工程中会产生强烈反噬——Sonner 因拒让用户手动 `import` 一行 CSS 而放弃支持 Strict CSP（`#449`）；Vaul 则因强耦合固定 DOM 结构导致开发者稍微改写嵌套就触发移动端键盘错位（`#294`）。“Opinionated（有主见）”的背面往往是“不兼容非默认生产约束”。
4. **【加深】先验猜测可能存在“无障碍（a11y）缺陷、移动端兼容性与精力分配问题”**  
   - **实证加深为可定位的系统性短板**：不仅沉淀出多起具体长期 Issue（Sonner `#306` ARIA 违规、`#713` SVG 缺标签、`#552` React 19 冲突；Vaul `#294/#615/#619` iOS 键盘错位、`#652` iOS 文本按钮失灵、`#497` 焦点死锁），更被 GitHub Primer 设计规范和 HN 资深工程社区点出**方法论层面的无障碍缺席**（《Building a Toast Component》长文和文档通篇未讨论 a11y）。
5. **【新增】商业化模式争议与“稀缺窗口 + AI 自我消解”张力**  
   - 先验未提及 `animations.dev` 的具体定价与发售策略：实证发现其定价 **$199**（PPP 地区折后如 **$80**），采用**每年仅开放数次、每次 10 天的稀缺关闭窗口（下次延至 2027 年）**；外部质疑集中在“公开动画数学的高价包装”、“花钱学‘别做动画’的悖论”以及他发布 `emilkowalski/skills` 后 AI 自动化规则对高价前端课程壁垒的反噬。
6. **【新增】“Taste（品味）”话语在工程主战场引发的价值观冲突**  
   - 先验默认“品味”在圈内是公认褒义词；外部调研发现，在 HN 等硬核工程师社区，他的《Developing Taste》与《You Don't Need Animations》引发了激烈反感——被批评为缺乏实证用户研究的精英守门话术（gatekeeping）、B2C 动效对 B2B 效率工具的污染，以及加速了全网“Vercel-core / Linear-slop”的审美同质化。
