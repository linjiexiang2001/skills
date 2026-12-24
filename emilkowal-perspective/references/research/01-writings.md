# 01 · 著作与系统性长文调研（Emil Kowalski / emilkowal）

> 聚焦方向：**产品品味与独立/开源成长路径**（同时完整覆盖支撑其品味的动效与 Design Engineering 方法论）。
> 调研日期：2026-12-07｜归档目录：`references/sources/writings/`
> 事实原则：严格区分「他说的 / 他做的 / 别人说他的 / 我推断的」；所有英文原句均逐字核对自已抓取或已阅读的一手文件；存在演进或张力的观点并列保留，不做强行调和。

---

## 一、查到的一手文章与系统性文档清单

### 1. 个人博客长文（`emilkowal.ski`）

> 注：网站首页（`emilkowal.ski/`）当前仅直接列出前 7 篇 `/ui/*` 文章，另有 5 篇未在首页目录曝光但可正常访问的 `/ui/*` 长文通过内链与站内检索发现并完整存档。日期除明确标注者外，系根据文章内嵌推文时间戳、`animations.dev/changelog` 或第三方索引交叉锚定。

| # | 标题 | 发布/最后更新线索 | 来源 URL | 是否已存档（本地文件） | 可信度 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **You Don't Need Animations** | 2024–2025（含 `linear.app/ai` 案例） | https://emilkowal.ski/ui/you-dont-need-animations | 是（`you-dont-need-animations.md`） | 一手 |
| 2 | **Agents with Taste** | 2026-01 前后（文末预告 `aiforui.dev` 1/19 重开） | https://emilkowal.ski/ui/agents-with-taste | 是（`agents-with-taste.md`） | 一手 |
| 3 | **Building a Toast Component** | 2024-07 及以后（内嵌 2024-07-15 Theo 推文） | https://emilkowal.ski/ui/building-a-toast-component | 是（`building-a-toast-component.md`） | 一手 |
| 4 | **Developing Taste** | 2025-05-16（Glasp 日期索引） | https://emilkowal.ski/ui/developing-taste | 是（`developing-taste.md`） | 一手（日期为二手索引） |
| 5 | **The Magic of Clip Path** | 2024（开发者摘要收录） | https://emilkowal.ski/ui/the-magic-of-clip-path | 是（`the-magic-of-clip-path.md`） | 一手 |
| 6 | **7 Practical Animation Tips** | 2024–2026（含 Base UI `data-instant` 更新） | https://emilkowal.ski/ui/7-practical-animation-tips | 是（`7-practical-animation-tips.md`） | 一手 |
| 7 | **Building a Drawer Component** | 2023–2024（Vaul 早期开发笔记） | https://emilkowal.ski/ui/building-a-drawer-component | 是（`building-a-drawer-component.md`） | 一手 |
| 8 | **Building an animation course**（未在首页列表） | 2026-01 后（内嵌 2026-01-22 推文，写于课程满 2 年） | https://emilkowal.ski/ui/building-an-animation-course | 是（`building-an-animation-course.md`） | 一手 |
| 9 | **Animating in Public**（未在首页列表） | 2026 前后（`Previous` 链接指向 Friction as a Feature） | https://emilkowal.ski/ui/animating-in-public | 是（`animating-in-public.md`） | 一手 |
| 10 | **Great Animations**（未在首页列表） | 2024–2025（含 Vercel v0、dashboard 案例） | https://emilkowal.ski/ui/great-animations | 是（`great-animations.md`） | 一手 |
| 11 | **Train Your Judgement**（未在首页列表） | 2026-04 前后（对应课程 2026-04-14 更新模块） | https://emilkowal.ski/ui/train-your-judgement | 是（`train-your-judgement.md`） | 一手 |
| 12 | **Friction as a Feature**（未在首页列表） | 2026（引用 2026 年推文讨论 vibe-coded apps） | https://emilkowal.ski/ui/friction-as-a-feature | 是（`friction-as-a-feature.md`） | 一手 |
| 13 | **DENG (Newsletter 页面)** | 月更（未设网页存档列表，仅订阅页） | https://emilkowal.ski/deng | 是（`deng-newsletter.md`） | 一手 |

### 2. 课程平台公开文章、文档与方法论规范（`animations.dev` / `aiforui.dev` / `ui.land` / GitHub）

| # | 标题 / 资源 | 年份/日期 | 来源 URL | 是否已存档（本地文件） | 可信度 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 14 | **The Easing Blueprint**（课程公开免费章） | 2024–2026（随理论模块刷新） | https://animations.dev/learn/animation-theory/the-easing-blueprint | 是（`animations-dev-the-easing-blueprint.md`） | 一手 |
| 15 | **CSS Transitions Explained**（课程公开免费章） | 2025-01 新增模块，后更新 Tailwind v4 | https://animations.dev/learn/css-animations/transitions | 是（`animations-dev-transitions.md`） | 一手 |
| 16 | **Animation Vocabulary**（课程公开词表） | 2026-11 更新接入课程 | https://animations.dev/vocabulary | 是（`animations-dev-vocabulary.md`） | 一手 |
| 17 | **Animations on the Web — Changelog** | 2024-09 至 2026-11-10 | https://animations.dev/changelog | 是（`animations-dev-changelog.md`） | 一手 |
| 18 | **Animations on the Web — 首页与 Reviews** | 2024–2026 | https://animations.dev/ & `/reviews` | 是（`animations-dev-home.md`, `animations-dev-reviews.md`） | 一手 |
| 19 | **AI for UI — 首页与公开 Skills 目录** | 2026（2026-12-01 更新） | https://aiforui.dev/ & `/skills` & `/skills.md` | 是（`aiforui-home.md`, `aiforui-skills.md`, `aiforui-skills-index.md`） | 一手 |
| 20 | **Design Engineering Skill (`emil-design-eng`)** | 2026（GitHub 开源主纲领，689 行） | https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md | 是（`skill-emil-design-eng.md`） | 一手 |
| 21 | **Animation Standards Reference (`STANDARDS.md`)** | 2026（开源审查硬标准，193 行） | https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md | 是（`github-skill-review-standards.md`） | 一手 |
| 22 | **Apple Design / Choreograph / Pick-UI-Library / Prototype / Learn-Taste / Mobile-Native / Break-UI / Review-Animations Skills** | 2026（GitHub 开源完整 `SKILL.md`） | https://github.com/emilkowalski/skills | 是（`github-skill-*.md` 及 `skill-*.md`） | 一手 |
| 23 | **ui.land 首页与精选资源库 (`/resources`)** | 2023-01 上线 | https://ui.land/ & https://ui.land/resources | 是（`ui-land.md`, `ui-land-resources.md`） | 一手 |
| 24 | **ui-snippets.dev / Sonner / Vaul 文档与 README** | 2021 / 2023–2026 | `ui-snippets.dev`, `sonner.emilkowal.ski`, `vaul.emilkowal.ski` | 是（`ui-snippets.md`, `sonner-*.md`, `vaul-*.md`） | 一手 |

### 3. 外部平台合著文章（未完整存档）

| # | 标题 | 日期 | 来源 URL | 存档情况与说明 | 可信度 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 25 | **Improving readability with React Wrap Balancer**（Shu Ding, Emil Kowalski, Alice Alexandra Moore 合著） | 2023-01-19 | https://vercel.com/blog/improving-readability-with-react-wrap-balancer | **未存档正文**：当前直接访问返回 HTTP 404，Wayback 查询超时未取回；通过搜索引擎索引确认其合著署名与二分查找（binary search）平衡标题行宽的核心机制。 | 二手索引交叉印证（原链接已 404） |

---

## 二、反复出现 3 次以上的核心论点（带原文引用与出处）

### 论点 1：软件商品化与 AI 时代，「品味（Taste）」成为唯一真正的差异化杠杆

- **【他说的】** 在功能人人都能快速实现的时代（尤其 AI 出现后），"能用"只是及格线，美感与品味本身就是高杠杆的竞争优势：
  - *Developing Taste*：`“Simply shipping a product that works is no longer enough, everyone can do that, especially now with AI. It’s not the differentiator anymore as people expect things to work.”`（[developing-taste](https://emilkowal.ski/ui/developing-taste)，一手）
  - *Building a Toast Component*：`“People simply like beautiful things. Beauty is generally underutilized in software so you can use it as leverage to stand out.”`（[building-a-toast-component](https://emilkowal.ski/ui/building-a-toast-component)，一手）
  - *Great Animations*：`“People increasingly select their tools based on the overall experience rather than just functionality.”`（[great-animations](https://emilkowal.ski/ui/great-animations)，一手）
  - *Building an animation course* / *Developing Taste* 中反复引用 Anu Atluru 的名言：`“In a world of scarcity, we treasure tools. In a world of abundance, we treasure taste.”`（一手引用）
  - *emil-design-eng SKILL.md*：专门单列一节 `### Beauty is leverage`（[emil-design-eng](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md)，一手）

### 论点 2：品味不是天赋玄学，而是可训练的本能、可理性拆解的逻辑、甚至可编码喂给 Agent 的规则

- **【他说的】** 早年曾误以为设计和动效是一种“天生懂或不懂的魔法”，后来彻底祛魅——每个品味决策背后几乎都有清晰的逻辑原因（`the why`）：
  - *7 Practical Animation Tips*：`“One mistake I made early in my career was thinking that design, and animations in particular, are an art you either ‘get’ or you don’t. Everything beautiful felt like magic, and that magic felt completely out of reach.”`（[7-practical-animation-tips](https://emilkowal.ski/ui/7-practical-animation-tips)，一手）
  - *Developing Taste*：`“But what is good taste? It’s commonly mistaken as personal preference, but it’s more than that — it’s a trained instinct. The ability to see beyond the obvious and recognize what elevates.”`（[developing-taste](https://emilkowal.ski/ui/developing-taste)，一手）
  - *Agents with Taste*：`“That’s the why. There’s no magic involved. Almost every ‘taste’ decision has a logical reason if you look close enough.”`（[agents-with-taste](https://emilkowal.ski/ui/agents-with-taste)，一手）
  - *Train Your Judgement*：`“Putting into words why something feels right trains your ability to articulate your judgment, a skill that will be incredibly valuable in the AI era.”`（[train-your-judgement](https://emilkowal.ski/ui/train-your-judgement)，一手）
  - *github-skills README*：`“All the skills here are a side-effect of domain-expertise. AI doesn’t replace such expertise, it amplifies what you can get out of it...”`（[github-skills-readme](https://github.com/emilkowalski/skills/blob/main/README.md)，一手）
- **【他做的】** 他把这这套逻辑落成了产品：推出 `animations.dev` 训练人类直觉，再推出 `aiforui.dev`（含 32 个 UI Skills 与开源 20 个 `emilkowalski/skills`）和 `learn-taste` skill，专门把每一次对 AI 的微调反向沉淀进 `DESIGN.md` 或 lint 检查规则。

### 论点 3：隐形细节的复利效应（Unseen Details Compound）—— 最好的体验是用户根本注意不到

- **【他说的】** 单个微小细节或许不被肉眼察觉，但叠加在一起会形成压倒性的质感：
  - *7 Practical Animation Tips*：`“In the aggregate, unseen details become visible, they compound.”` 并引用 Paul Graham《Hackers and Painters》：`“All those unseen details combine to produce something that’s just stunning, like a thousand barely audible voices all singing in tune.”`（[7-practical-animation-tips](https://emilkowal.ski/ui/7-practical-animation-tips)、[building-a-toast-component](https://emilkowal.ski/ui/building-a-toast-component)、[emil-design-eng](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md)，一手至少 3 次逐字引用）
  - *Building a Toast Component*：`“The less details users notice, the better. It means the experience is intuitive. They don’t have to think about how it work and can focus at the task at hand.”`（[building-a-toast-component](https://emilkowal.ski/ui/building-a-toast-component)，一手）
  - *Building a Drawer Component*：`“When a feature functions as you assume it should, you proceed without giving it a second thought, which is our goal.”`（[building-a-drawer-component](https://emilkowal.ski/ui/building-a-drawer-component)，一手）
  - *The Magic of Clip Path*：`“You might say that not everyone is going to notice the difference, but I truly believe that small details like this add up and make the experience feel more polished. Even if they go unnoticed.”`（[the-magic-of-clip-path](https://emilkowal.ski/ui/the-magic-of-clip-path)，一手）
- **【他做的】** 在 Sonner 中实现了标签页失焦自动暂停计时器（`useIsDocumentHidden`）、用 `:after` 伪元素填满 toast 间距防止 hover 中断、`setPointerCapture` 防止鼠标拖出组件后断触、向上拖动的渐进阻力；在 Vaul 中专门处理多指触控跳转保护、滚到顶部后 100ms 防误触关闭延迟、Visual Viewport 虚拟键盘顶起修复。

### 论点 4：动效必须有明确目的、尊重使用频次，高频操作必须「零动画」

- **【他说的】** 好的设计工程大部分时候是在决定“什么不要加动画”：
  - *You Don't Need Animations*：`“The goal is not to animate for animation’s sake, it’s to build great user interfaces... Sometimes this requires animations, but sometimes the best animation is no animation.”`（[you-dont-need-animations](https://emilkowal.ski/ui/you-dont-need-animations)，一手）
  - *You Don't Need Animations* & *Great Animations* & *STANDARDS.md*：高频（100+ 次/天）及**所有键盘触发的操作**绝对禁止动画：`“The same goes for keyboard-initiated actions. These actions may be repeated hundreds of times a day, an animation would make them feel slow, delayed, and disconnected from the user’s actions. You should never animate them.”`（一手至少 4 处反复强调，并以 **Raycast** 零开合动画为正面标杆）
  - **【别人说他的】** shadcn 在 2026-01 评价他：`“Somewhere along the way, design engineering became about animations and slick demos. In reality, it’s mostly deciding what not to animate. Emil gets this. His course is about building great interfaces, not great demos.”`（[building-an-animation-course](https://emilkowal.ski/ui/building-an-animation-course)，一手收录的第三方原话）

### 论点 5：感知速度（Perceived Performance）与动效黄金法则（`<300ms`、优选 `ease-out`、自定义强曲线、禁止 `scale(0)`）

- **【他说的】**
  - **感知性能大于实际性能**：*The Easing Blueprint*：`“the perception of speed is often times more important than the actual performance of your app.”` 并反复用“更快的 loading spinner 让人觉得加载更快”、“180ms 下拉比 400ms 更跟手”举例（[the-easing-blueprint](https://animations.dev/learn/animation-theory/the-easing-blueprint)、[you-dont-need-animations](https://emilkowal.ski/ui/you-dont-need-animations)、[7-practical-animation-tips](https://emilkowal.ski/ui/7-practical-animation-tips)、[great-animations](https://emilkowal.ski/ui/great-animations)，一手）。
  - **时长上限与例外**：常规 UI 动画低于 `300ms`；**但有明确记录的例外是 Modal / Drawer / Toast**（例如 Vaul 500ms、Sonner 400ms）。
  - **Easing 决策流**：进出视口默认 `ease-out`，绝不对 UI 用 `ease-in`，屏幕内位移动形用 `ease-in-out`，hover 变色用 `ease`，匀速跑马灯/按住确认进度用 `linear`；且 CSS 内置曲线普遍不够强，需用自定义 `cubic-bezier`（如 `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`、`--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`、`--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`）。
  - **物理真实感**：现实世界没有物体从零点凭空出现，故禁止 `scale(0)`，至少从 `scale(0.9)`–`0.97` + opacity 起步；Popover 必须 `transform-origin` 指向触发器（Modal 居中除外）；可点击元素 `:active` 加 `scale(0.97)`。

> **【保留内部张力 / 规则演进，不作调和】**
> 1. **规则 vs 气质（`ease-out` + `<300ms` vs Sonner `400ms ease` / Vaul `500ms`）**：他在教程与规范中强硬要求入场用 `ease-out`、不用内置弱曲线、UI `<300ms`；但他在 *Building a Toast Component* 和 *Great Animations* 中公开解释自己给 Sonner 写了 `transition: transform 400ms ease`，在 *The Easing Blueprint* 中明确写道：`“ease-out would technically be the right choice, because a toast enters and exits the screen, but ease makes the component feel more elegant which was more important for me in this case.”`（在 `STANDARDS.md` 里他将 Modals/Drawers/Sheets/Toasts 单独列为“Cohesion”例外）。
> 2. **CSS 变量更新性能优化反转**：在 *Building a Toast Component* 的简化代码中，他展示 Sonner 通过 `toastRef.current.style.setProperty("--swipe-amount", ...)` 驱动位移；但在 *Building a Drawer Component* 中，他坦承在列表超过 ~20 项时这种做法严重掉帧，因为**CSS 变量具有可继承性，修改它会触发全部子节点的样式重算**，最终改成直接修改元素的 `transform`（并在 `animation-performance` skill 中作为经典反例警告）。
> 3. **Framer Motion vs CSS/WAAPI 性能立场演进**：他在 *The Magic of Clip Path* 推崇 Framer Motion，但在 *Great Animations* 指出在 Vercel dashboard 做 active tab 时用 Framer Motion Shared Layout Animations 在页面加载主线程繁忙时掉帧，被迫切回纯 CSS；2026 年在 `emil-design-eng` 中他又补充说明从 `motion` 14.2 起 `x`/`y`/`scale` 已硬件加速，但 `layout`、`layoutId`、手势惯性和 `onUpdate` 仍跑在主线程。

### 论点 6：做东西给人“摸”而不是给人“读”——靠交互原型、真实设备调试与极致作品口碑驱动传播

- **【他说的】**
  - **Prototyping is thinking**：*Friction as a Feature*：`“Building option A and B and comparing them is often better validation than just theorizing about it. Prototyping is thinking.”`（[friction-as-a-feature](https://emilkowal.ski/ui/friction-as-a-feature)）；*prototype SKILL.md* 与 *apple-design SKILL.md*：`“an interactive demo is worth ‘a million static designs.’”`、`“Never judge UI at postage-stamp size.”`
  - **可触摸的体验与文档**：*Building an animation course*：`“It’s like touching a physical object to understand its texture. I could try and explain it to you, but you won’t understand it properly until you touch it yourself.”`（[building-an-animation-course](https://emilkowal.ski/ui/building-an-animation-course)）；*Building a Toast Component*：专门为 Sonner 做带交互示例的文档站，让人“在项目中使用前先摸到产品”。
  - **必须真机调试与隔夜复盘**：*Building a Drawer Component* & *mobile-native SKILL.md* 强调用 USB/局域网 IP 在真机用 Safari Web Inspector 调试，不能只缩窄 Chrome 窗口；*Great Animations* & *STANDARDS.md* 强调“隔天用新鲜眼睛复查”和录屏逐帧回放（Chrome DevTools Animations panel / 自研工具 Lapse）。
  - **口碑是唯一营销**：*Building an animation course*：`“If you create great things, and make sure a few people see them, word will spread... People naturally share things they like with others. I’ve built my entire career in tech on this premise.”`（[building-an-animation-course](https://emilkowal.ski/ui/building-an-animation-course)）

### 论点 7：开源与独立创作中的「去摩擦陷阱」与「公开承诺约束」

- **【他说的】**
  - **“公开预告”会杀死完成动力（`ui.land` 教训）**：他在 *Building an animation course* 中反思 2021 年 12 月预告 `ui.land` 却拖到 2023 年 1 月才上线，是因为`“just talking about it already felt rewarding enough”`；因此做 `animations.dev` 时特意在**零内容状态下直接开启付费预售**，用“已经收了钱的公开死线”倒逼交付（[building-an-animation-course](https://emilkowal.ski/ui/building-an-animation-course)，一手）。
  - **AI 时代“无摩擦”反而毁掉判断力**：在 *Friction as a Feature* 中指出，以前写代码昂贵迫使你只做值得做的东西；AI 抹除构建摩擦后，大家无脑把 A 和 B 都发出来，产出显得“空洞、没有质感（no texture）”——`“So we still need friction. It forces us to use our judgement, and it filters out the ideas that don’t deserve to be built. It’s a feature, not a bug.”`（[friction-as-a-feature](https://emilkowal.ski/ui/friction-as-a-feature)，一手）。
  - **不要一味让 AI 猜（Build a tool to build the thing）**：在 *AI for UI* 首页写道：`“When prompting feels like a casino, stop asking for another variant. Have your agent build a small tool with the controls you need, and make the thing yourself.”`（[aiforui-home](https://aiforui.dev/)，一手）。

---

## 三、他创造或高频使用的术语 / 概念词典

| 术语 / 概念 | 原文定义或用法 | 典型出处 |
| :--- | :--- | :--- |
| **Good Defaults / Opinionated** | 开箱即用就拥有正确动效、视觉与行为，大多数用户无需配置即可获得高质量体验（与 unstyled/高度可配置形成补充） | `building-a-toast-component`, `emilkowal.ski/`, `emil-design-eng` |
| **Unseen Details Compound** | 用户在意识层面察觉不到的微交互细节（如失焦暂停、伪元素补缝、指针捕获）叠加后形成整体惊艳感 | `7-practical-animation-tips`, `building-a-toast-component`, `building-a-drawer-component` |
| **Beauty as Leverage** | 软件功能过剩时代，美感与体验是被严重低估的竞争杠杆 | `building-a-toast-component`, `emil-design-eng` |
| **Taste as a Trained Instinct** | 品味非天生偏好，而是通过暴露于顶级作品、理性归因、刻意练习与反馈训练出的本能 | `developing-taste`, `emil-design-eng` |
| **Transferring Taste / Skill-ifying Taste** | 将对品味的“为什么”拆解成严格规则表、决策树、Lint/Check 写入 `SKILL.md` 与 `DESIGN.md` 传授给 AI Agent | `agents-with-taste`, `learn-taste/SKILL.md` |
| **Friction as a Feature** | 构建成本（摩擦）曾强迫创作者思考取舍；AI 消除成本后，需要主动保留判断力与验证门槛以防泛滥平庸 | `friction-as-a-feature` |
| **Purposeful Animation / Frequency of Use** | 动效必须承担空间一致性、状态指示、解释、反馈或防突兀职责；按日均触发频次决定是否动画（100+/天或键盘触发 = 0 动画） | `you-dont-need-animations`, `great-animations`, `STANDARDS.md` |
| **Perceived Performance** | 动画速度和曲线直接改变用户对系统快慢的主观判断（如更快旋转的 spinner、180ms vs 400ms、快速 `ease-out` 起步） | `you-dont-need-animations`, `7-practical-animation-tips`, `the-easing-blueprint` |
| **Interruptible Animation** | 可在运动中途随时被打断并从当前视觉位置平滑重定位（如 CSS transitions、Spring），而非从零重启的 keyframes | `building-a-toast-component`, `great-animations`, `transitions`, `apple-design` |
| **Origin-aware Animation** | 弹出层从触发元素位置（`transform-origin`）而非几何中心缩放展开（Modal 居中为例外） | `7-practical-animation-tips`, `vocabulary`, `emil-design-eng` |
| **Momentum-based Dismissal & Projection** | 不设死距离阈值，按速度（如 Sonner `> 0.11`）或 Apple 指数衰减投影公式预测落点来触发关闭/吸附 | `building-a-toast-component`, `building-a-drawer-component`, `apple-design/SKILL.md` |
| **Rubber-banding / Damping at Boundaries** | 拖过边界时不硬撞墙，而是按渐进阻尼减速回弹 | `building-a-drawer-component`, `vocabulary`, `apple-design/SKILL.md` |
| **Asymmetric Timing** | 用户做慎重决策时慢（如按住删除 `2s linear`），系统响应与松手回弹时快（`200ms ease-out`）；或入场比退场慢 ~20% | `agents-with-taste`, `emil-design-eng`, `review-animations` |
| **Custom Easing Blueprint** | CSS 内置曲线加速感偏弱，须基于强加速自定义 `cubic-bezier` 家族并按进出/位移动形/hover/匀速四分法选用 | `the-easing-blueprint`, `7-practical-animation-tips`, `STANDARDS.md` |
| **Continuity Transition / Spatial Consistency** | 同向进出、形态连贯缩放，让用户跨状态保持空间定向 | `you-dont-need-animations`, `vocabulary`, `apple-design/SKILL.md` |
| **Animating in Public / Build a Tool to Build the Thing** | 公开分享真实构建片段积累机会；当提示词变成抽卡时，让 Agent 造带滑杆/控制面板的小工具自己手动调出最佳手感 | `animating-in-public`, `aiforui-home` |
| **Cohesion（整体一致性）** | 动效节奏、曲线、命名、页面设计服从组件统一气质，可压倒通用教条（如 Sonner 用 `400ms ease` 换优雅感） | `great-animations`, `STANDARDS.md` |
| **244 Visual Vocabulary Terms** | 让人类用精准动效/交互词汇（如 `Continuity transition`, `Rubber-banding`, `Pop in`, `Text morph`）准确指令 AI | `animations.dev/vocabulary`, `aiforui-home` |

---

## 四、他推荐的书、文章、设计师/工程师、产品与灵感来源

> **客观核查说明**：在已阅读的全部个人博客长文、`ui.land/resources`、`emilkowalski/skills` 中，**Emil 极少开列传统纸质设计教科书书单**（他甚至在访谈/文章中主要是引用单本著作金句、WWDC 演讲、工程博客与真实产品）。以下清单严格来自一手文本与 `ui.land` / `pick-ui-library/SKILL.md` 实证。

### 1. 书籍与经典文献 / 演讲（一手引用出处）
- **Paul Graham —《Hackers and Painters》**（具体引用《Hackers & Painters》关于“千百个几乎听不见的声音齐唱”的隐喻）：出现于 *Building a Toast Component*、*7 Practical Animation Tips*、*emil-design-eng/SKILL.md*（[paulgraham.com/hp.html](https://paulgraham.com/hp.html)，一手）。
- **Apple WWDC 设计演讲系列**（他在 `apple-design/SKILL.md` 中明确列为翻译成 Web 原则的一手理论源头）：
  - *Designing Fluid Interfaces*（WWDC 2018）
  - *The Details of UI Typography*（WWDC 2020）
  - *Designing Audio-Haptic Experiences*
  - *Principles of Great Design*（WWDC 2026）
  - 以及 Apple Human Interface Guidelines — Sheets（iOS/iPadOS，*Building a Drawer Component* 引用）。
- **Anu Atluru —《Taste is Eating Silicon Valley》**（Working Theorys 长文，在 *Developing Taste* 与 *Building an animation course* 两次全文高亮引用）。
- **Julie Zhuo —《On taste, part 3》**（Medium 文章，*Developing Taste* 脚注引用其“建立 tastemakers 清单并向最优秀的人学习”方法）。
- **Brian Lovin —《App Dissection》**（*Developing Taste* 与 `ui.land/resources` 双重推荐，“研究优秀 App 交互细节”的范本）。
- **Ira Glass —《The Taste Gap》**（*Developing Taste* 脚注引用“眼高手低是好兆头”）。
- **Stripe Sessions 2024 —《Craft and beauty: The business value of form in function》**（*Developing Taste* 脚注引用）。
- **Josh Wootonn —《Sidebar Animation Performance》**（*Great Animations* 明确指出受该文启发做主线程卡顿对比 Demo）。
- **A11Y Project —《Understanding Vestibular Disorders》**（*Great Animations* 引用）。
- **其他一手引用的博客/教程（`ui.land/resources`）**：Jonnie Hallman（The Cushion journal / `destroytoday.com/blog`）、Josh W. Comeau（`joshwcomeau.com` & `css-for-js.dev`）、Ahmad Shadeed（`ishadeed.com/articles`）、Nanda Syahrasyad（`nan.fyi`）、Maxime Heckel（`blog.maximeheckel.com`）、Zhenghao（`zhenghao.io`）、Matt Pocock（`totaltypescript.com`）、Bruno Simon（`threejs-journey.com`）、Delba Oliveira（`delba.dev`）、Build UI（`buildui.com`）、Egghead（`egghead.io`）、JavaScript Patterns（Observer Pattern）。
- **社区二手关联但未见 Emil 一手文章直接署名的书**：部分第三方总结常把 Disney《The Illusion of Life》与他关联，但该书书名未出现在我们检索并阅读到的他本人文章原话中（他在 `vocabulary` 中确实使用了 Anticipation、Follow-through、Squash & stretch 等经典十二法则术语，Lochie Axon 访谈也涉及该主题），故按单一二手/未直接一手点名处理。

### 2. 他钦佩、采访、合作或信任的设计师与工程师
- **Paco Coursey**（Linear Webmaster / 前 Vercel）：`the-magic-of-clip-path` 点名其推文“满是宝藏”，`ui.land` 首批访谈与 `/resources` 推荐，信赖并选用其 `cmdk` 与 `next-themes`。
- **Rauno Freiberg**（Vercel Design Engineer）：`the-magic-of-clip-path` 点名滚动线动效源自其推文，`ui.land` 访谈对象。
- **Benji Taylor & Lochie Axon**（Family / 现 X Design Head）：多次盛赞 Family iOS App 是“snappy interface”与移动端抽屉的最高标杆，专门逆向复刻 Family Drawer，邀请 Lochie Axon 作为课程专家访谈对象，并在 `pick-ui-library` 推荐 Benji 的 `Liveline` 与 Lochie 的 `torph`。
- **Shu Ding（丁舒）**（Vercel / Next.js）：合著 React Wrap Balancer 博文，在 `ui.land/resources` 双重推荐其主页与技术文章，并在 `pick-ui-library` 推荐其 `Cobe`。
- **Timo Lins**（`react-hot-toast` 作者）：*Building a Toast Component* 明确致谢 Sonner 的 API 设计受其启发。
- **Guillermo Rauch**（Vercel CEO）& **Jordan Gonen**（Compound）：分别以 Twitter DM 直接招募他进入 Vercel 与 Compound。
- **SJ Zhang**（Compound Design Lead）、**Sam Selikoff**（Build UI）、**Nanda Syahrasyad**（Vercel）、**Dennis Brotzky**（Fey）、**Mariana Castilho**（poolside）、**Henry Heffernan**（Vercel）：均为 `ui.land` 访谈或 `animations.dev` 课程受访专家。
- **Morses（`@__morse`）**：*Great Animations* 点名 Spring 可视化器灵感来源。
- **Lee Robinson**（Vercel，`React2025` 视频启蒙其 React 之路）、**Rasmus Andersson**（`rsms.me` / Inter 字体与 Figma/Spotify）、**Hector Simpson**（Vercel）、**Alasdair Monk**、**Glenn Hitchcock**、**Wojtek Witkowski**、**Joe Bell**、**Maxime Heckel**、**Nev Flynn**（合作设计 `animations.dev` 黄油块 logo）、**dimi**（课程学员兼合作动画师）、**Julian Lehr**、**Guillermo Rodz**（`input-otp`）、**Maxwell Barvian**（`NumberFlow`）。

### 3. 他公开使用、推崇的开源库与商业产品标杆
- **产品与交互标杆**：**Apple**（iOS Sheet、Dynamic Island、Control Center、Apple Maps Snap Points）、**Family App**、**Raycast**（零动画高频工具典范）、**Linear**（他曾任职并主导 `linear.app/ai` 等视觉动效）、**Stripe**（Stripe Blog Tabs）、**Fey**、**Vercel**（Security 页 clip-path、v0、Dashboard）。
- **个人信任技术栈（一手源自 `pick-ui-library/SKILL.md` 及博客）**：
  - **组件原语**：**Base UI**（2026 年在 `7-practical-animation-tips`、`emil-design-eng` 与 `pick-ui-library` 中已全面替代早期使用的 Radix UI，甚至连 Drawer 也改推 **Base UI Drawer** 而非自己的 Vaul！）、Radix UI（早期 Vaul 底座）、`cmdk`、`Sonner`、`input-otp`、`Leva`。
  - **动效与视觉**：`motion`（Framer Motion 升级名）、`NumberFlow`、`torph`、`Cobe`、`Satori`、`shiki`、Ionic Framework（iOS Sheet 贝塞尔曲线出处）、`easings.co` / `easing.dev`。
  - **图表/交互/状态样式**：`Liveline`、`recharts`、`dnd kit`、`Virtuoso`、`zustand`、`clsx`、`cva`、`next-themes`。
  - **AI 工程工具**：Claude Code、Anthropic `skill-creator`、自研动画审查工具 **Lapse**。

---

## 五、和先验（`00-prior.md`）不一样的地方

> 逐条对照 `00-prior.md` 中的判断与未知项，标明【推翻】、【加深】或【新增】。

1. **【推翻】组件库推荐已发生重大更迭——2026 年他连 Drawer 都改推 Base UI Drawer，而非继续独尊 Vaul / Radix**
   - 先验认为：他是 Sonner 与 Vaul 作者，组件选型以自己生态和 Radix 为代表。
   - 一手实证：在开源 `pick-ui-library/SKILL.md` 中，他明确把 Unstyled primitives 和 Drawers / bottom sheets 的首选列为 **Base UI** 和 **Base UI Drawer**（不再把 Vaul 放在推荐表中），且在 `7-practical-animation-tips` 与 `emil-design-eng` 中已全面转向 Base UI 的 `data-instant`、`data-starting-style` 和 `--transform-origin` 规范。
2. **【推翻】不是单纯“先有想法再公开、消除一切摩擦”，而是经历过「公开预告反噬」且提出「摩擦即特性」**
   - 先验认为：他擅长公开展示（Show, don't tell）且追求顺滑无摩擦体验。
   - 一手实证：（1）2021 年他在 `ui.land` 提前发推预告导致多巴胺提前满足、项目拖延 13 个月，因此做 `animations.dev` 时反过来用“零内容提前收钱预售”的外部硬压力逼自己完稿；（2）在 `friction-as-a-feature.md` 中他明确反对 AI 时代的完全“无摩擦”，认为构建成本曾天然过滤掉垃圾想法，现在需要刻意保留判断力与验证门槛（`“It’s a feature, not a bug.”`）。
3. **【推翻】「品味」在他最新的实践里不再只是只可意会的体感，而是高度规则化、可被语言和代码 Linter 编码的工程约束**
   - 先验认为：他强调顶级体验必须靠懂品味的人在浏览器里手动反复调参。
   - 一手实证：2026 年他推出了第二门课程 `aiforui.dev` 与 `emilkowalski/skills`（GitHub 63.3k stars / 4.5M installs），核心主张就是**“There’s no magic involved. Almost every ‘taste’ decision has a logical reason”**——把品味拆成 `learn-taste`、`review-animations` 的“Before/After”审查表与阻断规则，甚至主张能写成 lint/check 的就不要只写自然语言规则；不过当提示词变成抽卡时，依然强调“让 Agent 造个带控制面板的小工具自己手动调”。
4. **【加深】“隐形与克制”背后有一套冷酷的频次分层表，以及对“通用教条”的刻意违背**
   - 先验知道：高频操作不应加动画或要极快。
   - 加深实证：他给出量化规则：**日均 100+ 次及所有键盘触发动作必须零动画**（以 Raycast 为标杆），并直接与 **Cohesion（气质一致）** 并存——为了优雅气质，他在 Sonner 违背了自己定的 `ease-out` 与 `<300ms` 原则而选用 `400ms ease`，在 Vaul 使用 `500ms`；且他反复点名 Framer Motion 在主线程忙时会掉帧（Vercel dashboard 踩坑）以及 CSS 变量因继承特性不能用于高频拖拽容器（Vaul 踩坑）。
5. **【加深】Sonner 与 Vaul 的真实起源：并非“想做开源出名”，而是工作一线痛点的副产品**
   - 加深实证：Sonner 的最初念头诞生于他早年在 **Compound** 搭建设计系统时（且 API 公开承认受 `react-hot-toast` 启发）；Vaul 则是因为 **Vercel** 当时内部已有的抽屉组件缺乏拖拽关闭和虚拟键盘输入框适配问题，才决定重写并开源以借社区反馈打磨质量。
6. **【新增】完整的早期与最新职业时间线已被一手文章证实（填补先验“不太确定的事 #1 & #2”）**
   - 一手轨迹（来自 `animating-in-public.md`、`emilkowal-home.md`、`aiforui-home.md`、`animations-dev-home.md`）：
     - **2021 年**：在某 agency 用 **Vue.js** 写应用；想转 React 但投本地公司简历直接被拒、未进代码面试，遂建 `ui-snippets.dev` 并在 Twitter 公开发作品以充当求职简历背书；因**复刻 Vercel Tab 组件**视频爆火。
     - **2021–2022 年**：被 Jordan Gonen 私信招入 **Compound**（创业公司，做 Command Menu、设计系统，萌生 Sonner 想法）；在 2021-12 预告 `ui.land`（2023-01 上线）。
     - **2022 年底–2024 年**：因持续发推获 Vercel CEO Guillermo Rauch 私信加入 **Vercel** 设计团队（负责 Next.js docs/learn、Geist、Vercel dashboard、v0 动效等），期间发布 **Sonner**（2023）、**Vaul**（2023）与 **animations.dev** 预售（2024-01，最初目标仅 1,000 名学员，截至 2026 已超 13,000 人）。
     - **2024–2025 年**：加入 **Linear** 担任 Design Engineer（参与打造 `linear.app/ai` 的 Product Intelligence 动效等）。
     - **2026 年（最新全职重心）**：`emilkowal.ski` 首页写明 *"In the past, I’ve worked at Linear and Vercel"*，当前全职/主要投入在 **AI for UI (`aiforui.dev`)** 课程（已超 4,600 学员）、**animations.dev** 持续更新（含 Lapse 动画逐帧工具、244 词表）及开源 **emilkowalski/skills** 与 **DENG** 月度通讯。
7. **【新增】他独创的一套独立教育产品商业与运营模式**
   - 每年仅开放 **4 个 10 天窗口**（含倒计时“融化的黄油块”SVG 彩蛋）+ **购买者永久免费获取全部后续重构与新章节更新** + **PPP 地区购买力折扣 & 20% 学生折扣** + **无理由随时（animations.dev）/30天（aiforui.dev）邮件退款** + **以免费开源高质量 Skills（63.3k stars）和可交互免费长文向付费课程导流**。
8. **【待第 2/3 路补充的未覆盖维度】**
   - 本次（第 1 路长文）重点在于其公开长文与规范文档，**先验“不太确定的事 #3”（社区对 Sonner / Vaul PR 积压、维护频率、a11y 缺陷、移动端兼容性及商业化精力分配的真实吐槽与负面反馈）** 在他自己的文章和官网评价墙中未见正面披露，有待第 2/3 路 GitHub Issues / 社区舆情采集交叉验证。
   - **DENG Newsletter** 往期订阅邮件正文（无公开网页存档）、**animations.dev** 与 **aiforui.dev** 的付费墙内课程视频及完整 **Vault** 资源清单、以及目前已 404 的 Vercel Blog *React Wrap Balancer* 全文未能直接抓回。
