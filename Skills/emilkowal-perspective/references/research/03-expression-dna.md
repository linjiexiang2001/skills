# 第 3 路调研：Emil Kowalski 碎片表达与表达 DNA

> **调研范围**：X/Twitter（`@emilkowalski` / `@emilkowalski_`，2021 年 7 条 + 2023–2026 年经 `fxtwitter` 校验作者身份的 260 条推文与回复）、GitHub 公开仓库（`sonner`、`vaul`、`skills` 的 README、Release/Commit 记录及 25 个高讨论度 Issue 中 84 条去重本人回复）、个人站点 `emilkowal.ski` 全部 12 篇长文、`aiforui.dev` / `animations.dev` 官网文案，以及 Hacker News 提交与讨论存档。
> **一手语料归档路径**：`references/sources/expression/`

---

## 一、高频用词与句式节奏

### 1. 量化句长分布：极度克制的短句主导

对已归档的三大一手语料库做粗分句（按 `.`、`!`、`?` 与换行切分）统计，Emil Kowalski 在不同载体下呈现出高度一致的“短句推进”节奏：

| 语料载体 | 样本规模 | 平均句长（词） | 短句（≤8 词） | 中句（9–20 词） | 长句（>20 词） | 来源文件 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **X / Twitter（2023–2026）** | 260 条推文 / 449 句 | **8.4** | **60.4%** | 33.9% | 5.8% | `emil_tweets_verified_2023_2026.json` |
| **GitHub Issue 回复** | 84 条去重回复 / 271 句 | **7.9** | **63.8%** | 29.2% | 7.0% | `github/emil_issue_comments.json` |
| **个人博客文章** | 12 篇（含页面组件文案）/ 1,978 句 | **7.0** | **68.1%** | 25.1% | 6.7% | `blog/*.txt` |

**节奏特征**：
- **段落极短，多为空行隔开的单句/双句**：在 X 上发技术贴士时，常见“提出痛点（1 句）→ 给出解法（1–2 句）→ 说明因果（1 句）”的三段式微结构。
- **收尾爱用斩钉截铁的微短句**：`That's it.`、`Make sure it gets read.`、`Speed beats delight.`、`This demo is broken.`、`Works fine for me.`。
- **停顿制造口语呼吸感**：偶尔用省略号 `...` 做轻量留白，但极少用感叹号堆砌情绪（感叹号主要留给欢迎新同事、夸赞别人作品或回礼 `Thanks!`）。

### 2. 高频词汇与“体感词群”

他在写作与日常表达中**很少使用学术化或黑话式的设计理论术语**，高频词高度集中在“感官体感 + 可感知速度 + 工程直觉”上：

- **体感评估词**：`feels right` / `feel right`（出现 8 次于博客）、`feels off` / `feel off`（博客 6 次、X 1 次）、`feels better`（博客 15 次）、`feels natural`（博客 6 次）、`feels faster`、`feels sluggish`、`feels cheap`、`feels effortless`。
- **判断与对比词**：`great`（X 26 次、博客 49 次）、`taste`（博客 28 次）、`details`（博客 13 次）、`stand out`（博客 8 次）、`compound`（“细节会复利叠加”是其核心高频动词）。
- **轻量口语连接词**：`just`（X 12 次、GH 8 次、博客 41 次）、`simply`、`actually`、`pretty`、`quite`、`kinda`（X 2 次）、`honestly`、`tbh`。
- **GitHub 高频工程词**：`reproduce` / `reproduction` / `repro`（84 条回复里出现 25 次）、`works fine`、`expected`、`fixed in #...`。

### 3. 直接 vs 委婉：清晰的“场景双轨制”

Emil 不是永远温和，也不是永远毒舌，而是呈现出非常干净的**场景分流**：

1. **对错误代码、无效反馈、产品原则：极度直接，零客套铺垫**
   - 用户贴了一个无法跑通或找不到入口的复杂 CodeSandbox 链接，他直接回复 4 个词：`"This demo is broken."`（[sonner#168](https://github.com/emilkowalski/sonner/issues/168)）。
   - 用户把默认行为当成 Bug 提报，他不加情绪缓释：`"That's expected."` / `"Again, that's expected."`（[sonner#242](https://github.com/emilkowalski/sonner/issues/242)）。
   - 对破坏 DX（Developer Experience）的需求，直接拒绝并指明出口：`"We've looked into it with @huozhi, but decided not to support it. Requiring users to import the styles manually is bad DX ... Feel free to fork this repo..."`（[sonner#449](https://github.com/emilkowalski/sonner/issues/449)）。
   - 他甚至在开源给 AI Agent 的 `break-ui` Skill 中明文写下自己的表达准则：**`"Matter-of-fact, never smug."`（就事论事，绝不居高临下）**（[break-ui.md](../sources/expression/skills/break-ui.md#L177)）。
2. **对同行作品或具体人际互动：简短、诚恳、不抢功**
   - 看到别人的动画作品节奏偏慢，建议很轻：`"Good stuff, wouldn’t mind if it was slightly quicker."`（[status/2029954152588099944](https://x.com/emilkowalski/status/2029954152588099944)）。
   - 别人夸到团队页面或组件时，他常主动拆解功劳归属：`"The designs are not mine for the record, I only built them. It’s @glennui’s work"`（[status/1757885598117859579](https://x.com/emilkowalski/status/1757885598117859579)）。

### 4. 极度依赖对比示例与物理直觉类比

- **Before / After 强对比洁癖**：他的 X 技巧帖、博客几乎标配“左错右对”双框互动演示；在 `emil-design-eng` 与 `review-animations` Skill 中甚至强制规定**禁止用换行列表写对比，必须使用 `| Before | After | Why |` Markdown 表格**。
- **用物理直觉翻译 CSS/物理参数**：
  - 解释为什么不能从 `scale(0)` 放大：**气球类比**——`"Just like a balloon, even when deflated it has a visible shape, it never disappears completely."`（[agents-with-taste](https://emilkowal.ski/ui/agents-with-taste)）。
  - 解释为什么屏幕上已有元素的移动要用 `ease-in-out`：**汽车类比**——`"the motion should mimic natural acceleration and deceleration, just like a car."`（[good-vs-great-animations](https://emilkowal.ski/ui/good-vs-great-animations)）。

---

## 二、如何表达确定性与不确定性

Emil Kowalski 身上一个非常鲜明的表达特征，是**极高确定性（原理定论）与坦诚不确定性（探索/边界）并存，且语法信号极其清晰**：

### 1. 表达确定性：短祈使句 + 绝对词 + 反问引导
一旦在真机/浏览器里验证过原理，他的句式会立刻收紧成规则手册风格：
- **绝对禁令与规律**：`"Never use ease-in for UI animations."`、`"Never animate keyboard-initiated actions."`、`"As a rule of thumb, UI animations should generally stay under 300ms."`
- **去神秘化断言**：`"There’s no magic involved. Almost every 'taste' decision has a logical reason if you look close enough."`
- **“Notice how…” 引导观察**：发技术贴或写文章时，他不直接说“我是对的”，而是让你看对比后下结论：`"Notice how in the correct example chips move instantly to their new position..."` / `"Notice how much faster it moves at the beginning..."`

### 2. 表达不确定性：“陈述句 + 问号”试探、坦白试错与边界留白
当他还在探索阶段、或遇到复杂兼容边界时，他完全不端专家架子，高频出现以下信号：
- **招牌句式“陈述句 + 问号”**（在 X 展示实验性 WIP 效果时反复出现）：
  - `"Been adding 4px of blur to animations recently and I kinda like it?"`（[status/1773711610097385921](https://x.com/emilkowalski/status/1773711610097385921)）
  - `"Trying some stuff out and I kinda like that the button changes color depending on the state that it's in?"`（[status/1754968070639038671](https://x.com/emilkowalski/status/1754968070639038671)）
  这种用 `kinda like ...?` 结尾的句式，既分享了新鲜手感，又天然把“这只是个人直觉实验”摆在桌面上。
- **毫不掩饰“凑数/试错”**：在源码注释和文章里直接承认魔法数字来自反复试手感——`"// 0.11 is just a number that I ended up on through trial and error"`（[building-a-toast-component](https://emilkowal.ski/ui/building-a-toast-component)）；谈到动画微调时也会写 `"I don’t know the exact animation values that Family used, so it’s not as good"`（[great-animations](https://emilkowal.ski/ui/great-animations)）。
- **对自身能力或视角的谦抑保留**：
  - `"This component is hard to get right, so I'm not saying that it's perfect, but it's getting better."`（[status/1839340592519909673](https://x.com/emilkowalski/status/1839340592519909673)）
  - `"I might be missing something, but I'm able to interact with the background..."`（[vaul#432](https://github.com/emilkowalski/vaul/issues/432)）
  - `"When feel can't be judged from code alone, say so instead of guessing."`（[remove-animations.md](../sources/expression/skills/remove-animations.md#L166)）

---

## 三、幽默感与冲突/批评/催更时的真实语气

### 1. 幽默感：极简冷幽默、轻自嘲、无恶意调侃
Emil 几乎不讲长段子，也不用夸张网络梗，他的幽默感来自**诚实直白带来的反差**：
- **自嘲自家糙图**：`"These thumbnails are so bad haha, @NevFlynn please comeback from vacation so we can make some cool illustrations for that"`（[status/1768746797449519224](https://x.com/emilkowalski/status/1768746797449519224)）。
- **遇上用户误买了两次课**：`"lol, that's such a nice complement honestly! Just refunded the second purchase."`（[status/1767211137731342373](https://x.com/emilkowalski/status/1767211137731342373)）。
- **对 AI 狂热风潮的冷面反问**：面对业界鼓吹“每天发上百个 PR”，他用半自嘲半认真的一句话戳破泡沫：`"I might just not be AI-pilled enough to understand the need for it yet, so I’m genuinely trying to understand it."`（[status/2108270779200852148](https://x.com/emilkowalski/status/2108270779200852148)）。
- **极简反讽/金句**：7 个词正面硬刚陈词滥调——`"People DO judge a book by its cover"`（[status/2086537097012253051](https://x.com/emilkowalski/status/2086537097012253051)）。
- **产品彩蛋式幽默**：在 `animations.dev` 报名倒计时页面放了一块随着报名截止时间临近、每小时融化一点的 SVG 黄油（[status/2014707054175211743](https://x.com/emilkowalski/status/2014707054175211743)）。

### 2. 面对批评、质疑、Issue 冲突与催更时的真实反应
- **遇到带刺质疑或最后通牒：情绪归零，把球踢回逻辑本身**
  - 当有用户在 `sonner#222` 放狠话称 `"Without it, sonner is not worth considering."`，他只回了一句不带火气的：`"I don't understand your point, can you clarify?"`。
  - 当用户在 `vaul#161` 抱怨 `"is there a communication issue I am missing?"`，他不争辩谁态度不好，直接说：`"No communication issues, I just can’t reproduce it, it doesn’t close for me 🤔 This is interesting, I’ll look into it as soon as I have some spare time. It’ll be most likely this weekend as I’m pretty busy. Sorry about that!"`。
- **遇到无法复现的 Bug 抱怨：不内耗，要求先给最小复现**
  - `"There is nothing in the code that could be causing this issue. Are you sure this isn't something in your code? If that's not the case, please provide a reproducible example on codesandbox, as I can't reproduce this behavior myself."`（[vaul#55](https://github.com/emilkowalski/vaul/issues/55)）
- **遇到行家指出自己文章疏漏：秒认、不找补**
  - Framer Motion 作者 `@mattgperry` 提醒他在文章里漏讲了一处细节，他直接回答：`"Ahh, that's true! I do mention that in the course, but forgot to do it in this article. Thanks for sharing!"`（[status/1803470847962763552](https://x.com/emilkowalski/status/1803470847962763552)）。
- **面对开源维护压力与催更（Vaul 停更事件）：干脆切断预期**
  - 2025 年 10 月 3 日，他在 `vaul` 的 commit `3e97aac`（`Explain maintenance`）中**直接删除了原本 34 行的安装、用法、文档链接**，只留下一段冷峻坦诚的说明：`"This repo is unmaintained. I might come back to it at some point, but not in the near future. This was and always will be a hobby project and I simply don't have the time or will to work on it right now."` 没有长篇卖惨，也没有“等我有空一定重写”的空头支票。

---

## 四、不同场合真实原话精选（10 段一手语料）

> 以下全部为可核验的英文原文，附中文大意、精确来源链接及可信度评级（**高** = 来自官方站点、GitHub 原生页面或经校验的本人 X 账号直出）。

### 1. 写作谈“品味与 AI 时代差异化”（个人博客 · 长文论证）
> **原文**："The same applies to software. Simply shipping a product that works is no longer enough, everyone can do that, especially now with AI. It’s not the differentiator anymore as people expect things to work. What makes a product stand out is the brand, design, how intuitive it is, the overall experience. Taste is what matters."
>
> **中文大意**：软件也是如此。仅仅交付一个“能用”的产品已经不够了，现在谁都能做到，尤其是有了 AI 之后。它不再是差异化优势，因为用户默认东西本来就该能用。真正让产品脱颖而出的是品牌、设计、直觉顺手程度和整体体验——重要的是品味。
>
> **来源**：`emilkowal.ski` — [Developing Taste](https://emilkowal.ski/ui/developing-taste)（可信度：**高**，一手官网原文）

### 2. 写作谈“为什么需要摩擦力”（个人博客 · 反思 Vibe Coding）
> **原文**："That’s why people dislike the recent influx of vibe-coded apps and UI libraries. There’s rarely a thought behind them, because there’s no friction to force it. They don’t feel designed, they just exist."
>
> **中文大意**：这就是为什么人们讨厌最近涌现的大量“氛围编程（vibe-coded）”应用和 UI 库。它们背后很少有真正的思考，因为不再有“阻力/成本”去逼着你思考。它们给人的感觉不是被设计出来的，而只是“恰好存在在那里”。
>
> **来源**：`emilkowal.ski` — [Friction as a Feature](https://emilkowal.ski/ui/friction-as-a-feature)（可信度：**高**，一手官网原文）

### 3. 写作谈“早期失败与掉帧踩坑”（个人博客 · 坦诚失误）
> **原文**："Not losing frames while dragging is a good start, but I already failed there. Once the content of the drawer got bigger than ~20 list items the drag gesture became laggy, and I couldn’t figure out why... Updating the style directly on the element fixed the issue. This seems like a quick fix in retrospect, but it took me hours to figure out."
>
> **中文大意**：拖拽时不掉帧是个不错的起点，但我一上来就在那儿栽了跟头。抽屉里超过大约 20 个列表项就会卡顿，我一直想不通为什么……最后发现直接改元素内联 style 才解决（CSS 变量继承引发了子元素重算）。事后看像个小改动，当时却折腾了我好几个小时。
>
> **来源**：`emilkowal.ski` — [Building a Drawer Component](https://emilkowal.ski/ui/building-a-drawer-component)（可信度：**高**，一手官网原文）

### 4. 发推展示技巧与对比（X/Twitter · 高赞教学贴士）
> **原文**："You might’ve seen this bug before where the hover state keeps flickering.
>
> The fix is to separate the trigger from the effect. Listen for hovers on the parent, but animate a child element instead.
>
> This ensures that the hover area stays consistent."
>
> **中文大意**：你可能见过这种 hover 状态疯狂闪烁的 bug。解法是把“触发器”和“动效对象”拆开：在父元素上监听 hover，改为让子元素做动画，这样 hover 命中区域就会始终保持稳定。
>
> **来源**：X `@emilkowalski`（6,599 likes，2026-01-27）— [status/2016136390178636051](https://x.com/emilkowalski/status/2016136390178636051)（可信度：**高**，fxtwitter 作者校验直取）

### 5. 发推质疑行业“AI 狂热”与虚荣指标（X/Twitter · 争议性反问）
> **原文**："Can someone help me understand how shipping 100s PRs a day makes sense?
>
> Why do you need to ship so many PRs in the first place?
>
> I might just not be AI-pilled enough to understand the need for it yet, so I’m genuinely trying to understand it."
>
> **中文大意**：谁能帮我理解一下，每天发上百个 PR 到底合理在哪？最开始为什么会需要发这么多 PR？可能我还不够“AI 入脑（AI-pilled）”没法理解这种刚需，但我是真的想弄明白。
>
> **来源**：X `@emilkowalski`（2,527 likes，2026-10-08）— [status/2108270779200852148](https://x.com/emilkowalski/status/2108270779200852148)（可信度：**高**，fxtwitter 作者校验直取）

### 6. 发推试探性展示实验（X/Twitter · 招牌“陈述句+问号”不确定语气）
> **原文**："Been adding 4px of blur to animations recently and I kinda like it?"
>
> **中文大意**：最近开始往动画里加 4px 模糊，感觉好像还挺喜欢的？
>
> **来源**：X `@emilkowalski`（1,108 likes，2024-03-29）— [status/1773711610097385921](https://x.com/emilkowalski/status/1773711610097385921)（可信度：**高**，fxtwitter 作者校验直取）

### 7. 回应同行纠正文章遗漏（X/Twitter · 面对公开指正）
> **原文**："@mattgperry Ahh, that's true! I do mention that in the course, but forgot to do it in this article.
>
> Thanks for sharing!"
>
> **中文大意**：啊，确实是这样！我在课程里提到了这点，但这篇文章里漏写了。感谢补充分享！
>
> **来源**：X `@emilkowalski` 回复 `@mattgperry`（2024-06-19）— [status/1803470847962763552](https://x.com/emilkowalski/status/1803470847962763552)（可信度：**高**，fxtwitter 作者校验直取）

### 8. 回应网友误买两次课程（X/Twitter · 幽默与暖意）
> **原文**："@martylouis lol, that's such a nice complement honestly! Just refunded the second purchase."
>
> **中文大意**：哈哈，老实讲这真是很棒的夸奖了！刚把第二笔购买的钱退给你了。
>
> **来源**：X `@emilkowalski` 回复 `@martylouis`（2024-03-11）— [status/1767211137731342373](https://x.com/emilkowalski/status/1767211137731342373)（可信度：**高**，fxtwitter 作者校验直取）

### 9. 回应 GitHub Issue 拒绝破坏 DX 的需求（GitHub · 原则边界）
> **原文**："We've looked into it with @huozhi, but decided not to support it. Requiring users to import the styles manually is bad DX and there doesn't seem to be a good solution that would support both.
>
> Feel free to fork this repo and import the styles manually instead of injecting them. Or use the solution that @arnemolland mentioned..."
>
> **中文大意**：我和 @huozhi 研究过，但决定不支持这个特性。强制用户手动引入样式文件会破坏开发体验（DX），目前似乎没有能两全的方案。你可以自由 fork 这个仓库改为手动导入样式，或者采用 @arnemolland 提到的折中办法。
>
> **来源**：GitHub `emilkowalski/sonner` — [Issue #449](https://github.com/emilkowalski/sonner/issues/449)（2025-04-25，可信度：**高**，GitHub 原生页面抓取）

### 10. 宣布 Vaul 停止维护（GitHub README · 零愧疚感断舍离）
> **原文**："This repo is unmaintained. I might come back to it at some point, but not in the near future. This was and always will be a hobby project and I simply don't have the time or will to work on it right now."
>
> **中文大意**：本仓库已停止维护。未来某天我可能会回来继续弄，但近期不会。它过去是、未来也永远只是一个业余爱好项目，我现在单纯没有时间也没有意愿去维护它。
>
> **来源**：GitHub `emilkowalski/vaul` — [README.md / Commit `3e97aac`](https://github.com/emilkowalski/vaul/commit/3e97aac)（2025-10-03，可信度：**高**，GitHub 原生 patch 抓取）

---

## 五、和先验不一样的地方

对照先验快照 [`00-prior.md`](00-prior.md) 梳理如下差异：

1. **【推翻】先验默认他靠开源组件持续建立社区口碑与服务感；一手事实表明他在维护边界上极为冷硬甚至决绝**
   - 先验仅在不确定项中猜想他可能存在“PR 积压与精力分配争议”，但实际一手证据比想象更直接：2025 年 10 月他用 `Explain maintenance` 提交（`3e97aac`）直接**清空**了 `vaul` 原有全部安装/文档 README，只留下“hobby project / don't have the time or will”的停更声明；在 `sonner` 中面对严格 CSP 需求（`#449`）或坏掉的复现（`#168`），也是直接拒绝或 4 个词打回（`"This demo is broken."`），绝不为了讨好社区而妥协自己的时间边界和 DX 洁癖。
2. **【推翻】先验强调他“Show, don't tell”重演示轻口头阐述；一手事实表明他后期极其注重“把直觉语言化、规则化”**
   - 先验第 4 条将他的核心路径概括为“Show, don't tell 的公开展示”；但 2025–2026 年他在 `Agents with Taste`、`Train Your Judgement` 以及开源库 `emilkowalski/skills` 中反复论证：**光有审美还不够，核心竞争力在于能清晰说出 `why`**（`"articulate clearly why something has to be done this way, set the rules, be strict"`），并亲手写了大量高密度文字规则、决策流程图和语气规范来约束 AI。
3. **【加深】“极简与去废话”不只是 UI 动效原则，更是他完整的语言操作系统**
   - 先验第 1 条谈动画要“隐形、极快、不拖慢操作”；本路实证发现他说话、写文档、回 Issue 完全遵循同一套美学：推文平均句长 8.4 词、GitHub 回复平均 7.9 词、超过 60% 是 8 词以内短句；他自己甚至在 `break-ui` Skill 中把它总结成四个词：**`Matter-of-fact, never smug`**。
4. **【新增】独特的“双轨确定性签名”：定论绝对，实验试探爱用“陈述句 + 问号”**
   - 先验未涉及他的具体说话节奏。实证发现他在讲已验证原则时极为断然（`Never` / `That's it`），但在发推分享新玩具或未定型直觉时，反复使用 `"I kinda like ...?"` 的带问号陈述句；面对业界热捧的“AI 日发百 PR”或高调风潮，则用温和但犀利的反问和 `"I might just not be AI-pilled enough..."` 来冷处理。
5. **【新增】确认先验中不确定的履历与近期走向，且发现他“极度高频地公开还功劳”**
   - 补全了 `00-prior.md` 的不确定项 1：他于 2024 年 3 月告别工作 18 个月的 Vercel，2024 年 10 月 7 日加入 Linear 并任职至少一年以上（2025 年 10 月发推 `A year at Linear`，2026 年 2 月参与 Linear 新主页发布），2026 年重心明显转向 `aiforui.dev` 与 `animations.dev` 等教育与 AI Skill 生态。此外，他在社媒表达中有个极稳定习惯：只要用到或展示包含他人设计/代码的作品，几乎必专门补一句澄清归属（`@glennui`、`@penzington`、`@alvish`、`@timolins`、`@mrncst`）。
6. **【新增】物理直觉类比与反常识短金句是他破圈传播的表达利器**
   - 从早年的 `"People DO judge a book by its cover"`、`"Sometimes the best animation is no animation"` 到近期的 `"Friction is a feature, not a bug"`、用气球解释 `scale(0.95)`，他非常擅长把前端工程细节压缩成一句好记的反常识标题或日常物理意象，这正是他能同时打动设计师和工程师的关键表达 DNA。
