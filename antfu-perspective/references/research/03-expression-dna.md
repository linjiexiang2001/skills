# 第 3 路调研：Anthony Fu (antfu) 的「表达 DNA 与日常风格」

> 调研范围：个人站点 `antfu/antfu.me`（87 篇博客/演讲稿全量词频统计与中英双语精读）、`antfu/talks` 幻灯片与逐字稿、Bluesky `@antfu.me`（2025–2026 公开时间线）、GitHub 核心仓库 README 与真实 Issue/PR 评论。  
> 已存档原文样本见：[expression/ 样本目录](../sources/expression/)。

---

## 一、全盘画像与平台表达分工

Anthony Fu 的公开表达并非单一面孔，而是按**语言与平台场景**精确分层的：

1. **个人站点 `antfu.me` & 演讲稿（长文/方法论主场）**
   - 自述定位极简且带双关趣味：`Hey! I'm Anthony Fu, a fanatical open sourceror and design engineer.`（将 *open source* 与 *sorcerer* 合成 **"open sourceror"**）。
   - 博客共收录 87 篇正文，其中 **80 篇英文、7 篇中文（`*-zh.md` / `binfe-2020-zh.md`）**。重要方法论长文（如《Yak Shaving》《Why I don't use Prettier》《Mental Health in Open Source》《Reimagine Atomic CSS》《Why Reproductions are Required》）几乎都配有中文版或双语互链。
   - 来源：https://github.com/antfu/antfu.me/blob/main/pages/index.md ｜ `[可信度：高｜一手主页源码]`
2. **X/Twitter 三语账号分流 & Bluesky 主力碎片流**
   - 个人主页明确把 X/Twitter 拆分为三个语言账号：`@antfu7`（英语主号）、`@antfuzh`（中文小号「一个托尼」）、`@antfujp`（日本語），同时将 Mastodon、Threads、YouTube、哔哩哔哩等标注为 `Inactive`（不活跃），主社交动态自 2025 年起高频集中于 Bluesky `@antfu.me`。
   - 来源：https://github.com/antfu/antfu.me/blob/main/pages/index.md 、https://bsky.app/profile/antfu.me ｜ `[可信度：高｜一手主页与公开时间线]`
3. **GitHub 仓库（README / Issues / PRs）**
   - 工程文档高度结构化、克制、重边界；Issue/PR 回复以**短句直给**为主，很少长篇说教，遇到共性问题会直接写一篇博客以后贴链接引用（例如 `Why Reproductions are Required`、`Why I don't use Prettier`）。

---

## 二、高频用词、核心术语与自创/重构概念

基于 `antfu/antfu.me` 80 篇英文文章的全量词频扫描，结合演讲稿与 Bluesky 原文，他的概念词库可分为三类：

### 1. 工程与设计哲学高频词（词频实测）
- **`ecosystem`（83 次） / `composable`（29 次） / `on-demand`（42 次） / `progressive`（18 次） / `DX`（32 次，含 `developer experience`） / `out-of-box`（11 次）**
  - 他习惯把几乎所有工具创新都收束到「按需」「渐进」「可组合」「生态协同」四个坐标轴上。
- **自述代码风格三词**（2025-03-16 Bluesky）：
  > "I picked minimal, portable, and agnostic. Minimal is stylistic; portable means tree-shaking, flexible, adoptable to different scenarios; Agnostic is to run in any runtime"
  - 中文要点：用「极简（风格层面）、可移植（可摇树/灵活）、运行时无关（随处可跑）」三词概括自己的全部代码审美。
  - 来源：https://bsky.app/profile/antfu.me/post/3lki3ezcxts2v ｜ `[可信度：高｜一手 Bluesky 原文]`

### 2. 标志性自创 / 再定义概念
| 概念 / 术语 | 来源与出处 | 原文核心定义（附中文要点） |
| :--- | :--- | :--- |
| **Open Sourceror** | `antfu.me` 主页 & `giving-talks.md`<br>https://antfu.me | `"a fanatical open sourceror and design engineer"`<br>自造双关词（开源 + 魔法师），体现他对“用代码变出顺滑体验”的浪漫认同。 `[可信度：高]` |
| **Yak Shaving（正名化重构）** | 《About Yak Shaving》(2021-05)<br>https://antfu.me/posts/about-yak-shaving | `"Yak Shaving usually refers to something negative... But I kinda think it's also an important source of motivation for many things... The most important part of making Yak Shaving great is to just be good enough"`<br>把贬义的“剪牦牛毛/走神”重塑为“解决自身真实痛点的开源发动机”，但强调“点到为止”。 `[可信度：高]` |
| **Magic（40 次）** | 《Shiki Magic Move》(2024-03)<br>https://antfu.me/posts/shiki-magic-move<br>《Mental Health in OSS》(2024-03) | 既指顺滑零摩擦的 DX（`Shiki Magic Move`、`magicast`），也把社区协作称为背后真正的魔法（`"the awesome community behind the scenes is the 'magic' that makes it possible"`）；2025 年亦用 `"fight back magic with magic"` 自嘲用 LLM 反制 AI 垃圾 PR。 `[可信度：高]` |
| **Set Intersections（集合交集理论）** | ViteConf 2023 演讲《The Set Theory》<br>https://github.com/antfu/talks/blob/main/2023-10-05/src/slides.md | `"only a Vue developer who is working on an i18n app that happend to choice VS Code as their editor, would ever try this extension... This is a phenomenon I call it the 'Set Intersections'."`<br>用集合论交集解释窄受众瓶颈，并由此推导出 `unplugin` 与通用化架构（`"breaking the set circles"`）。 `[可信度：高]` |
| **unplugin** | `unjs/unplugin` README & 博客(68 次)<br>https://github.com/unjs/unplugin | `"Unified plugin system for build tools."`<br>由他开创并命名（unified + plugin），把“打破集合交集”具象化为一套插件适配 Vite/Rollup/Webpack/esbuild 等全部打包器。 `[可信度：高]` |
| **Progressive Paths（渐进式路径）** | Vue Amsterdam 2024 演讲<br>https://github.com/antfu/talks/blob/main/2024-02-29/src/slides.md | `"To provide the progressive paths, is to enable users the capability of 'Divide and Conquer' towards the goals they have"`；在破坏性变更上主张 `"Allow Coexistence / Provide 'middle stages' for migration"`。<br>把“渐进式”精确定义为允许新旧并存的“中间态分治”。 `[可信度：高]` |
| **Stylistic** | `@stylistic/eslint-plugin` / 《Stylistic QR Code》<br>https://github.com/antfu/eslint-config | 在他语境中指“与逻辑/功能解耦、纯粹关注代码或视觉形态且可精细调教的风格层”，直接催生 ESLint Stylistic 拆分运动。 `[可信度：高]` |
| **Epoch SemVer** | 《Epoch Semantic Versioning》(2025-01)<br>https://antfu.me/posts/epoch-semver | `"I am proposing a new versioning scheme called 🗿 Epoch Semantic Versioning... {EPOCH * 1000 + MAJOR}.MINOR.PATCH"`<br>为解决人类对版本号的对数感知偏差，在 SemVer 第一个数字中用千位编码纪元（`EPOCH`）。 `[可信度：高]` |
| **Notification-driven Development & Reply and forget** | GitHub Maintainer Summit 2023<br>https://antfu.me/posts/manage-github-notifications-2023 | `"I figured out a methodology, I'd call it 'Notification-driven Development'."` / `"I will also do Reply and forget."`<br>以通知收件箱为唯一待办驱动，回复后立刻归档遗忘以降低心理负担。 `[可信度：高]` |
| **Builder → Sculptor** | Bluesky (2026-06-26)<br>https://bsky.app/profile/antfu.me/post/3mp62qi4tx226 | `"my role has shifted from 'builder' to 'sculptor', which is a completely different job."`<br>精炼比喻 AI 时代开发者从“亲手砌砖的建造者”变成“修剪冗余与把关品味的雕塑家”。 `[可信度：高]` |

---

## 三、句式习惯、确定性校准与「自我推翻」方式

### 1. 确定性程度：**外柔内刚的「双层确定性」**
Anthony Fu 的语言呈现鲜明的**“立场谦逊 + 原则强硬”**双层结构：

- **认知与个人偏好层：大量软化词（Hedges），留足余地**
  - 在 80 篇英文文章中，他高频使用：`actually`（64 次）、`maybe`（35 次）、`I think`（12 次）、`definitely`（10 次）、`honestly`（8 次）、`kinda`（8 次）、`I guess`（7 次）、`IMO`（7 次）、`frankly`（3 次）。
  - 典型句式：
    - `"I know my opinions must be heavily biased."`（《Mental Health in Open Source》，先自承有偏见）
    - `"This post is only trying to explain my personal experience and opinions. Of course, you can have different views and don't need to agree with me at all."`（《Why I don't use Prettier》，把结论限定在个人经验）
    - `"Preference is the preference, there is no reallly why."`（[`antfu/eslint-config#211`](https://github.com/antfu/eslint-config/pull/211#issuecomment-1621525567)，2023-07-05，不把审美强行包装成客观真理）
    - `"5. I don't think parsing two times can be faster (maybe I am wrong)"`（2020-07-03 推文 `1279149212974776320`，技术判断后面随手挂一个 `(maybe I am wrong)`）
  - 来源：https://antfu.me/posts/mental-health-oss 、https://antfu.me/posts/why-not-prettier 、https://github.com/antfu/eslint-config/pull/211#issuecomment-1621525567 ｜ `[可信度：高｜一手文章与 GitHub 原文]`

- **品质标准与项目边界层：极度果断、不留模糊空间**
  - 一旦涉及他认可的“品质红线”或维护范围，语气瞬间变得斩钉截铁：
    - `"To my personal standards, having high-quality software in Open Source is an unbendable standard that I would never compromise."`（《Mental Health in Open Source》——**绝对不会妥协的底线**）
    - `"Unfortunately, in its current state, **it's not faster, and it loses a lot of features like Vue/Svelte/JSON/YAML support**, so I can't proudly ship it or recommend it yet."`（[`antfu/eslint-config#767`](https://github.com/antfu/eslint-config/issues/767#issuecomment-6458945402)，2026-10-28——标志性判词：**“我还无法自豪地交付它”**）
    - `"Vibe coding PRs - STOP please..."`（2025-11-10 Bluesky，https://bsky.app/profile/antfu.me/post/3m5atspappk2x）

### 2. 推翻自己时的独特话术：「公开认账 + 归因环境变化 + 顺手给迁移工具」
他从不掩饰自己观点的演变，且多次公开推翻自己曾强推过的标志性实践：
- **推翻「双格式打包」转向 Pure ESM**（2025-02-05《Move on to ESM-only》）：
  > "Three years ago, I wrote a post about shipping ESM & CJS in a single package... Back then, I didn't fully agree with aggressively shipping ESM-only... Over time, as tools and the ecosystem have evolved, my perspective has gradually shifted towards more and more on adopting ESM-only."
  - 中文要点：不否定三年前的自己，而是归因于工具链（`Vite`、`Vitest`、`require(ESM)`）成熟带来的上下文迁移。
  - 来源：https://antfu.me/posts/move-on-to-esm-only ｜ `[可信度：高｜一手文章]`
- **推翻「v0.x.x 零主版本号」**（2025-01-07《Epoch Semantic Versioning》）：
  > "I have to admit that sticking to **zero-major versioning isn't the best practice.** ... In reality, I've been wasting a valuable part of the versioning scheme due to my peculiar insistence."
  - 中文要点：直接自嘲那是自己“古怪的执念（peculiar insistence）”。
  - 来源：https://antfu.me/posts/epoch-semver ｜ `[可信度：高｜一手文章]`
- **推翻自己发明的「Auto Imports」与「UnoCSS Attributify Mode」**（2026-11-17 Bluesky）：
  > "I originally came up with the idea of auto imports, which landed as Nuxt default
  >
  > I can no longer recommend them. With agents, syntax sugars are no longer valuable enough to trade for explicitness.
  >
  > I would personally suggest disabling auto imports, here is the tool: github.com/antfu/nuxt-e...
  >
  > [REPLY] Similarly, if you are using UnoCSS attributify mode, I would also suggest you migrate it over to normal class styles"
  - 中文要点：先认领源头（“这主意本来就是我提出来的”），再用清晰的价值权衡（AI Agent 时代显式性高于语法糖）推翻旧推荐，并立刻附上迁移工具。
  - 来源：https://bsky.app/profile/antfu.me/post/3n2hubda7hc2k 、https://bsky.app/profile/antfu.me/post/3n2hue2ej222k ｜ `[可信度：高｜一手 Bluesky 原文]`

---

## 四、中、英、日多语切换与语感特征

Anthony Fu 具备罕见的三语技术表达能力，且每种语言携带不同的人格温度：

1. **英文：主战场、结构严谨但带非母语者的朴素亲和感**
   - 他的英文写作不追求华丽修辞，常出现口语化短句与真实的小语法痕迹（例如 `Wait don't worries`、`happend`、`phoilshpy`、`I ain't any more special`），反而增强了“真人工程师手敲感”。
   - 高频收尾词：`Cheers, and happy hacking!`、`Thanks for reading :)`、`Hope this could make myself clear`。
2. **中文：接地气网络黑话 + 英文技术词嵌底 + 谦逊自称**
   - 在自己撰写的中文博客与 GitHub 回复中，他从不生硬翻译技术概念，而是**直接保留英文术语**：如在《开源的心理建设》中自然嵌入 `burnout`、`root cause`、`workaround`、`star`、`issue`、`pull request`、`Anyway`（`Anyway，恭喜进入正循环！`）。
   - 同时大量使用极具网感的口语词：用 **「省流」** 对应英文版的 `TL;DR`，用 **「手撸 JSON」** 对应 `write JSON with bare hands`，用 **「流水账了这么多」** 对应 `After all of this harangue`，以及「催更」「点到为止」「还挺烦的」。
   - 在 GitHub 遇到中文提问时（如 [`made-in-common/ni#72`](https://github.com/made-in-common/ni/issues/72#issuecomment-1085416776)），他直接用最省字的北京/大陆日常口语追问：`为啥会需要这个啊？在npmrc里配？`、`可能是 pnpm 版本不同，考虑直接在 CI 用 pnpm 指令？ni 主要服务于开发环境`。
   - 来源：https://antfu.me/posts/mental-health-oss-zh 、https://antfu.me/posts/about-yak-shaving-zh 、https://github.com/made-in-common/ni/issues/72 ｜ `[可信度：高｜一手原文]`
3. **日语：2025 年移居东京后的日常融入与混合技术备注**
   - 2025 年 4 月 8 日他在 Bluesky 宣布移居东京（`"Excited to share with you that I have moved to Tokyo! おはよう、東京！🌸"`），之后在社区回复中常切换为日语（`"行きたい！でももうすぐ売り切れそう？！めっちゃ人気だね。"`）。
   - 在 Vue Fes Japan 2025（`2025-10-25`）的 Slidev 演讲备注中，甚至直接写出**日英技术混杂的逐字稿**：`"Vite DevTools の Scope はかなり大きくなって、予想より少し時間がかかっています。"`。
   - 来源：https://bsky.app/profile/antfu.me/post/3lmcms4ae5s2a 、https://github.com/antfu/talks/blob/main/2025-10-25/src/slides.md ｜ `[可信度：高｜一手 Bluesky 与演讲稿源码]`

---

## 五、幽默方式与情绪纹理

Anthony Fu 的幽默**极少攻击他人，几乎全部指向自己、工具缺陷或极客共同痛点**：

1. **删除线自嘲体（`~~...~~`）**
   - `Shiki Magic Move` 博客自曝拖延症：`my ~~productive~~ procrastination kicked in and I decided to give it another try to ~~escape from my slides~~.`（为了逃避写 PPT 而高效摸鱼写出一个新库）。
   - `ni` README 第一行直接用删除线加星号爆粗开场：`~~*npm i in a yarn project, again? F\*\*k!*~~`。
   - 来源：https://antfu.me/posts/shiki-magic-move 、https://github.com/antfu-collective/ni/blob/main/README.md ｜ `[可信度：高]`
2. **Emoji 人格演变：从 `:P` 到反讽天使 `😇`**
   - 2021–2024 年博客与老推特极爱用 ASCII 调皮表情 **`:P`**（英文博客中出现 13 次）与 **`:)`**。
   - 2025–2026 年在 Bluesky 上，**`😇`** 成为他最具辨识度的冷幽默/无奈吐槽符号：
     - 吐槽 npm 体验：`"That's npm, sadly. The UX is so half-baked - as always 😇"`（https://bsky.app/profile/antfu.me/post/3lzmvtre5js26）
     - 自嘲挖坑太多：`"I made way too many projects it seems 😇"`（https://bsky.app/profile/antfu.me/post/3ljq56hg3ls2h）
     - 吐槽 Slack 无引用回复：`"I don't understand why Slack doesn't have the quote-and-reply feature 😇"`（https://bsky.app/profile/antfu.me/post/3loza3btu4c2y）
     - 被 AI Bot 刷 PR 逼到头疼：`"Any ways to stop this? 😇"`（https://bsky.app/profile/antfu.me/post/3m72vgwptbc2k）
   - 他还善用 `™` 玩产品梗（`It just works™`）和假装生气的玩笑（`"How could you just reveal four of my only seven avatars?! 😡😡😡"`，https://bsky.app/profile/antfu.me/post/3lp2afsl7bk2z）。
3. **生活化比喻（极客冷类比）**
   - 回击“不该这样用 pnpm catalogs”的批评时（2025-04-29 Bluesky）：
     > "Hammer is not designed for open walnut, but could be a nice tool to do that when you don't have a better tool around."
     - 中文要点：锤子不是为了砸核桃设计的，但手头没有更好的工具时它很好用。
     - 来源：https://bsky.app/profile/antfu.me/post/3lnwclah6qc2g ｜ `[可信度：高]`
   - 解释自己为何同时能写代码又爱线下社交（2025-02-15 Bluesky）：
     > "I feel like I have two batteries in me. When I code, it charges the social battery. And when I do social, it charges my coding battery."
     - 来源：https://bsky.app/profile/antfu.me/post/3liaez4gxik2r ｜ `[可信度：高]`

---

## 六、回应争议、PR 拒绝与社区质疑的真实模式

### 模式 1：常规拒绝 PR / 关闭需求——固定「温和三段式」
面对大多数“不合适但不含恶意”的需求或 PR，他极少长篇争论，而是按固定结构快速处理：
1. **起手致谢/认可**：`"Thanks for bringing this up."` / `"thanks a lot for the contribution."`
2. **用定位与原则划清边界**（不贬低对方，只陈述“非本仓库职责/哲学不符”）：
   - [`eslint-config#387`](https://github.com/antfu/eslint-config/issues/387#issuecomment-2312208429)：`"However, this is a bit too niche as a style preference, and this repo might not be the best place to discuss it... Either way, I consider this out-of-scope."`
   - [`unocss#2748`](https://github.com/unocss/unocss/issues/2748#issuecomment-1902572595)：`"Just note that tw-merge is a runtime library that ships roughly 7.2KB minified JS to the client side - Which is against UnoCSS's philosophy."`
   - [`ni#19`](https://github.com/made-in-common/ni/pull/19#issuecomment-832392248)：`"But sorry I don't actually like CI tools printing updating messages randomly. ni is essentially a command aliasing tools..."`
   - [`ni#170`](https://github.com/made-in-common/ni/pull/170#issuecomment-1804651081)：`"Thanks for bringing this up, but sorry we no longer accept adding new commands."`
   - [`vueuse#4570`](https://github.com/vueuse/vueuse/pull/4570#issuecomment-2652575844)：`"I think this does not belong to VueUse... Since this information does not need reactiveness and does not need to be coupled with Vue."`
3. **给出自助出口或退场台阶**：`"feel free to fork it"`、`"you can always write your own presets"`、`"If there is nonexisting config..."`、`"hope my explanations make sense to you."`。

### 模式 2：正面回击「性能质疑 / 工具站队」——反问 + 价值排序
在 [`antfu/eslint-config#465`](https://github.com/antfu/eslint-config/issues/465) 中，用户抱怨 *"I love this config but Eslint is slow"* 并推崇 Biome，Anthony 先直接反问相关性，随后用清晰的价值取舍定调：
> "How's related to this project? Feel free to use tools that make sense to you. ESLint is never slow to me as it's not speed-sensitive and usually runs per-file on save."
> "...So I would say, please go ahead us Biome if you only ever need those popular rules. As for me, as a poweruser, extensibility and customizability value way much more than a few milliseconds saving on a development-only tool."
- 中文要点：不陷入速度口水战，直接指出「可扩展性与定制能力」对他这种重度用户远比几毫秒更有价值，并礼貌请对方自由选用 Biome。
- 来源：https://github.com/antfu/eslint-config/issues/465#issuecomment-2090378783 & `#issuecomment-2091210149` ｜ `[可信度：高]`

### 模式 3：罕见的正面情绪冲突与迅速自省（Windi CSS vs Tailwind JIT, 2021-03）
他极少与人公开撕破脸，最著名的一次例外是 2021 年 3 月 15 日 Tailwind 发布 JIT 引擎时未提及 Windi CSS：
- **爆发期（2021-03-15~18）**：他在推特罕见使用全大写强调与硬刚声明：
  - `"Congrats Tailwind, and thanks for NOT mentioning Windi CSS at all for your new ideas."`（https://twitter.com/antfu7/status/1371533878800748545）
  - `"I will not use any products from Tailwind Labs anymore."`（https://antfu.me/posts/windicss-and-tailwind-jit）
- **自省道歉期（2021-03-27）**：仅 12 天后，他发表《Reflection of Speaking in Public》，虽仍坚持原则（`"Not saying I think what Tailwind does is acceptable to me... Giving proper credit... is the least thing we can do"`），但把公开闹剧的主要责任全部揽回自己，列出四条反思清单并郑重道歉：
  - `"My sincere apologies to Adam, the Tailwind team, the Windi team, and everybody involved with this drama."`
  - `"hope you could understand and forgive this naive and immature boy."`
- 来源：https://antfu.me/posts/windicss-and-tailwind-jit 、https://antfu.me/posts/reflection-of-speaking-in-public ｜ `[可信度：高]`
- 后续（2024 年 3 月 Shiki 与 Shikiji 分叉事件）可见他明显吸取了这次教训：主动与 Shiki 作者 Pine 通电话达成共识，把实验性重写平滑合并回 `shiki v1.0`，并在博客中主动避免“社区分裂”。（来源：https://nuxt.com/blog/shiki-v1 ｜ `[可信度：高]`）

### 模式 4：2025–2026 新困境——对「AI Bot / Vibe Coding PR」的态度分化
面对真人新手，他一贯秉持 `"friendly and welcoming"`；但面对批量的 AI 机器人垃圾 PR 时，他出现了罕见的直接拒斥与疲惫感：
- `"My first advice to junior contributors is to STOP using vibe coding for PRs. OSS is always about people more than about code. We don't need more code generated by LLM, we need more people who care."`（2025-11-10，https://bsky.app/profile/antfu.me/post/3m5bkgg2fxs2x）
- `"I certainly don't want to act rudely or terribly to any human contributors and make the environment worse, but I also don't want to waste my time being nice and supportive to AI bots."`（2025-12-05，https://bsky.app/profile/antfu.me/post/3m77pqikn422l）
- 他甚至承认自己“真的愿意”帮人类新手，但痛苦在于 AI 伪装让人分不清对面是不是人——这恰恰印证他**温和礼貌的底色建立在“真实的人际尊重”之上**，而非无条件的机械客套。

---

## 和先验不一样的地方

对比 [00-prior.md](./00-prior.md) 的基准认知，本路调研发现如下关键修正与增量：

1. **【推翻】从“零配置/自动导入信仰者”转向“为了 Agent 显式性主动废除自己发明的 Auto Imports”**
   - 先验认为他是 `unplugin-*` 自动导入与魔法糖的坚定布道者；但 2026 年 11 月他在 Bluesky 公开宣布**不再推荐自己发明的 auto imports 与 UnoCSS attributify mode**（`"I can no longer recommend them. With agents, syntax sugars are no longer valuable enough to trade for explicitness."`），并顺手写了禁用工具。他在 2025 年初也公开自我推翻了多年来坚持的 `v0.x.x` 零主版本号做法。
2. **【推翻】反抗“一个人顶一支团队的开源超人”神化，真实表达常带自我暴露与脆弱感**
   - 先验印象几乎只有“高产、优雅、全能大神”；而他自己在《Mental Health in Open Source》（2024）中明确拆解了这种幻觉，坦承自己内向、极度怯场、学生时代英语不好、讨厌也不擅长写长文、曾接近 burnout，强调打破速度-规模-品质铁三角靠的是向社区“借来的帮助”。
3. **【加深】“温和但极度主观（Opinionated）”的自我认知与 README 边界防御机制**
   - 先验只知道他推崇无分号/单引号/ESLint 风格；实测发现他在表达上非常坦然承认“我就是一个很主观的人”（`"I am a very opinionated person"`），通过“致谢肯定 → 阐明哲学红线 → 鼓励 Fork/覆盖”的三段式把个人审美与公共责任清晰切分，甚至为此专门造了一个配置项叫 `lessOpinionated: true`。
4. **【加深】“极度温和”与“品质/边界红线上的绝不妥协”共存**
   - 他的温和只给“提出合理需求或尝试贡献的真人”；面对不符合项目定位的 PR、缺少复现的 Issue、未达自身品质标准的功能（`"I can't proudly ship it yet"`）以及 AI 刷屏 PR，他的用词会骤然变得极其简短、干脆甚至强硬。
5. **【新增】英、中、日三语分流与中文写作文风的强“网感+英嵌”特征**
   - 先验未涉及他的语言切换习惯。调研显示他在 X 上分账号运营英/中/日三语，2025 年移居东京后在 Bluesky 与 Vue Fes Japan 演讲稿中自然融入日语；而其中文表达习惯在保留英文核心技术词（`root cause`、`burnout`、`workaround`）的同时，大量混用接地气的中文网络口语（`省流`、`手撸`、`催更`、`为啥会需要这个啊`）。
6. **【新增】自创/重构概念词谱与 `~~删除线自嘲~~` + `😇` 反讽微幽默**
   - 除了先验提到的 `unplugin` / `stylistic` / `progressive`，他还系统性地创造了 `open sourceror`、`Set Intersections`、`Progressive Paths`（Allow Coexistence）、`Epoch SemVer`、`Notification-driven Development` / `Reply and forget`、`Builder → Sculptor` 等概念；日常微幽默则高度依赖删除线自嘲、`:P` 颜文字与 2025 年后高频出现的反讽式天使微笑 `😇`。
7. **【新增】2021 年“硬刚后火速自省”与 2025–2026 年“Builder → Sculptor”的新时代情绪张力**
   - 他并非毫无脾气（2021 年曾因 Windi CSS 事件公开与 Tailwind Labs 决裂，但 12 天后诚恳致歉），且在 2025–2026 年经历了从“痛恨并拒绝 vibe coding PR”到“受朋友赞助尝试后接受自己转型为 Sculptor”的剧烈心态演化，这一演变在他的 Bluesky 碎片表达中留下极为鲜活的轨迹。
