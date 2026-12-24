# 第 2 路调研：长对话、播客与访谈（Anthony Fu / antfu）

> **调研范围与存档说明**：本底稿聚焦 Anthony Fu 在 2021–2026 年间的中英文技术播客、直播结对编程（Pair Programming）与社群线上 Q&A 访谈。所有已获取的 9 份完整逐字稿（8 份英文 + 1 份中文，外加 1 份中文社群问答实录上下篇）及 5 份播客官方 Shownotes / RSS 档案，已清洗存档至 `../sources/transcripts/`。
>
> **YouTube 字幕获取说明**：实测 `yt-dlp` 访问 YouTube 时触发站方人机校验门禁（`ERROR: [youtube] ...: Sign in to confirm you're not a bot`），未绕过门禁，已严格按要求改用播客官网逐字稿、官方 RSS Feed、独立播客站文字稿与社群文字实录，未引用任何知乎、微信公众号或百度系来源。

---

## 一、核心一手与官方存档来源清单（共 16 个已核验来源）

| 编号 | 节目 / 访谈 | 时间 | 语言 | 类型与可信度 | 来源 URL | 本地存档文件 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| S1 | AsyncTalk EP45：Vite, Vitest, Vue, 法国经历与 React 大战 | 2025-05-18 | 中文 | 完整逐字稿（**一手**） | https://asynctalk.com/posts/ep45 | `asynctalk_ep45_2025-05.txt` |
| S2 | PodRocket：Moving to ESM from CJS with Anthony Fu | 2025-03-20 | 英文 | 完整逐字稿（**一手**） | https://podrocket.logrocket.com/moving-to-esm-from-cjs-anthony-fu | `podrocket_2025-03_moving_to_esm.txt` |
| S3 | Screaming in the Cloud #563：Slide Into The Future Of Presentations | 2024-05-28 | 英文 | 完整逐字稿（**一手**） | https://www.lastweekinaws.com/podcast/screaming-in-the-cloud/slide-into-the-future-of-presentations-with-anthony-fu/ | `screaming_in_the_cloud_2024-05_slidev.txt` |
| S4 | PodRocket：Developer Experience with Nuxt | 2023-03-22 | 英文 | 完整逐字稿（**一手**） | https://podrocket.logrocket.com/dev-experience-in-nuxt | `podrocket_2023-03_nuxt_dx.txt` |
| S5 | Learn With Jason S6E5：Fast Unit Testing With Vitest | 2023-02-02 | 英文 | 直播结对逐字稿（**一手**） | https://www.learnwithjason.dev/fast-unit-testing-with-vitest | `learn_with_jason_2023-02_vitest.txt` |
| S6 | PodRocket：Vitest and VueUse with Anthony Fu | 2022-09-09 | 英文 | 完整逐字稿（**一手**） | https://podrocket.logrocket.com/vitest-and-vueuse | `podrocket_2022-09_vitest_vueuse.txt` |
| S7 | devtools.fm #25：Vue, Vite, Vitest, UnoCSS | 2022-03-04 | 英文 | 完整逐字稿（**一手**） | https://devtools.fm/episode/25 | `devtools_fm_25_2022-03.txt` |
| S8 | JS Party #214：Vitest && Slidev（与 Patak 同台） | 2022-02-17 | 英文 | 完整逐字稿（**一手**） | https://changelog.com/jsparty/214 | `jsparty_214_2022-02_vitest_slidev.txt` |
| S9 | Enjoy the Vue #62：Shaving Yaks with Anthony Fu | 2021-05-24 | 英文 | 完整逐字稿（**一手**） | https://enjoythevue.io/episodes/62 | `enjoy_the_vue_62_2021-05.txt` |
| S10 | Vue Shenzhen Meetup：Anthony Fu 访谈（上） | 2021-10-28（发于 11 月） | 中文 | 直播 Q&A 文字实录（**一手**，思否/掘金双站互证） | https://segmentfault.com/a/1190000041036194 / https://juejin.cn/post/7033592410194051102 | `sf_vuesz.txt` / `juejin_p1.txt` |
| S11 | Vue Shenzhen Meetup：Anthony Fu 访谈（下） | 2021-10-28（发于 11 月） | 中文 | 直播 Q&A 文字实录（**一手**） | https://juejin.cn/post/7035961620912144415 | `juejin_p2.txt` |
| S12 | 《尖不想寫扣 No Coding Today》全集 RSS（S0E0–S1E21） | 2025-02 ~ 2026-08 | 中文 | 自办播客官方 RSS 元数据（**一手**共同主持发布） | https://feeds.soundon.fm/podcasts/e32aaa79-16d6-45a5-accf-1b9c4b6b4aae.xml | `nocoding_today_2025-2026_soundon.txt` |
| S13 | Web Worker No.73：Anthony Fu Fund 与前端江湖 | 2025-04-03 | 中文 | 播客官方 Shownotes（**单一二手**，节目时间轴索引） | https://www.xiaoyuzhoufm.com/episode/67ed46f0f9578163d6a247ac | `webworker_73_2025-04_shownotes.txt` |
| S14 | 代码之外 Beyond Code Ep.14：Anthony Fu 的成功密码 | 2025-02-19 | 中文 | 播客官方 Shownotes（**单一二手**，节目时间轴与简介） | https://beyondcodefm.com/67b41df8606e5c594031b4e8 | `beyondcode_ep14_2025-02.txt` |
| S15 | Web Worker No.38：聊技术开源、共建协作和前端思考 | 2023-10-20 | 中文 | 播客官方 Shownotes（**单一二手**，节目时间轴与提问清单） | https://www.xiaoyuzhoufm.com/episode/65300c4cf1ab630915425843 | `webworker_38_2023-10_shownotes.txt` |
| S16 | funnyCoder #4：Anthony Fu 的开源人生 | 2022-03-07 | 中文 | 直播访谈官方大纲（**单一二手**） | https://juejin.cn/post/7072218780679536670 | `funnycoder_juejin_shownotes.txt` |

*(注：另有 `antfu.me/podcasts` 总目录页 https://antfu.me/podcasts 核验了以上播客的官方收录；本底稿仅对已阅读到完整对话或官方文字的材料作事实引用。)*

---

## 二、即兴回答的真实思维过程（4 大核心维度）

### 1. 被追问时他怎么答

- **【他说的｜一手｜S1 `asynctalk.com/posts/ep45`】先叠甲限定自身边界，再做结构化“成本—收益 / 取舍”拆解**：
  - 当 React 背景的主播追问“作为 Vue 维护者怎么看 React Server Components (RSC)”时，他没有直接站在框架阵营立场批判，而是先明确划定自己的经验盲区：
    > 「首先我觉得我可能要声明一下，就是说这个东西我不是行家……我可能会说错话大家见谅，首先我的背景是我基本上就是做开源项目，所以其实我并没有特别多接触大型商业就是公司的项目的这么一个经验。」
  - 随后他从开发者心智与生态外溢成本切入追问：（1）担心 RSC 鼓励前端直接在组件里 query DB、跳过 RESTful/GraphQL API 抽象，导致以后扩展 iOS 端时抽离困难（“它会让你偷懒，但它偷懒的方向并不一定帮你”）；（2）认为 RSC 把限制从“技术层面”转移到了“管理层面”，对开发者要求大幅提高；（3）强调他真正担心的是生态负外部性——开源组件库作者被迫兼容 RSC 心智模型，“可能这个东西对于社区大部分的开源的维护者来说他也许是没有用的”。
- **【他说的｜一手｜S1 `asynctalk.com/posts/ep45`】面对直球挑衅“我学不会 Vue”时的拆解与反手共情**：
  - 主播在节目后半段直言“我觉得我学不会 Vue”，理由是 Vue 有 `v-for`/`v-if` DSL 且难以推导、双向绑定数据流难 debug。
  - Anthony 没有急着推销 Vue，而是先共情并把“优越感”拆成“信息差与认知偏差（bias）”：
    > 「实话说我觉得就是说并没有说 Vue 比 React 好特别多，就是说他们本质上……都是在解决这个渲染的问题的嘛……你要说有什么东西是 React 做不到 Vue 做得到的话，没有。」
  - 接着才做技术反驳，指出“JSX 也是一个非常大的 DSL，只是它把自己假装成一个正常的语言”，并列举 React 中 `useEffect`、`useMemo`、`useCallback`、`useLayoutEffect`、`use` 等概念同样有记忆负担，且 Hooks 规则（如不能在条件语句里调用）改变了普通 JavaScript 的心智模型；随后把“双向绑定难排查谁改了状态”顺势归结到**工具链与底层机制**（框架作者正在推进的 `Signals` 提案与 DevTools 堆栈追踪），用工程视角化解圣战。
- **【他说的｜一手｜S2 `podrocket.logrocket.com/moving-to-esm-from-cjs-anthony-fu` & S6】被问“该怎么选/该不该切”时拒绝一刀切，永远回到“Trade-off + 上游前提条件”**：
  - 在 PodRocket 2025 被问及“既然维护 dual format（双格式）这么痛，是不是所有库都该立刻 ESM-only / 重写？”时，他没有直接喊口号，而是拆出三条具体判断依据：前端浏览器库受益于静态分析与 tree-shaking，而纯 Node IO 库在 CJS 下也能跑；真正促使他在 2025 年立场转向激进推进 ESM-only 的并非意识形态，而是**具体的版本时间节点**——Node.js 20/22 落地了 `require(esm)` 且 Node 18 在两个月后 EOL，使得“所有 LTS 版本都能在 CJS 里同步 require 无异步依赖的 ESM”。
- **【他说的｜一手｜S4 `podrocket.logrocket.com/dev-experience-in-nuxt`】被追问极简抽象的副作用时，直面“透明度（Transparency）”悖论**：
  - 当讨论 Nuxt 3 自动导入与文件路由时，他主动指出过度约定会让工具变得“不透明”：
    > "Once you have a lot of things like this, it can make it hard to understand why look like this or what to learn in order to use some features... Once something goes wrong it's hard to say where it goes wrong. It makes the tools not transparent as you see, it's too complex. You cannot understand what it's doing underneath."
  - 并由此顺推他的解法：不是退回手写样板代码，而是用 Nuxt DevTools（及后来的 Vite DevTools）把内存中不可见的自动导入注册表、模块依赖图和源码行跳转直接可视化暴露出来。

---

### 2. 即兴打的比方

| 即兴比喻 | 出现语境与所指对象 | 原话出处 | 来源与可信度 |
| :--- | :--- | :--- | :--- |
| **Rust 像法语** | 被问“你觉得 Rust 是个好语言吗”时，用自己在法国学法语的痛苦即兴类比 Rust 的学习曲线 | 「Rust 给我感觉听起来就很像法语……我觉得他的概念实在太多了，我甚至写不好一个类型……我学过、尝试学过两次吧，那没学会，我其实算是放弃了。」（此前他刚吐槽法语动词变位、阴阳性、过去时信息像冗余 token 贯穿全句） | 一手（S1 `asynctalk.com/posts/ep45`） |
| **写文档/留流量 vs 打工写绩效** | 被主播调侃他说的“为了收割成就感不得不在发布前写文档”普通打工人用不上时，顺着主播的比喻接梗 | 主播：“你需要留住你的用户，我需要留住我的老板……给自己找一个老板。” Anthony：「我觉得是不得不的哈哈哈……开源附带了非常多东西……所以说它并不纯粹。」 | 一手（S1 `asynctalk.com/posts/ep45`） |
| **把退休想做的事分散到每一天** | 对比亚洲“先卷存钱退休再享受”和法国人的工作观 | 「我可能会说我要赚到多少钱我再来退休我再去做想做的事情，那我觉得可能他们会比较像是说我把我退休之后想做的事情分散到每一天，我每一天开心其实就是一直都开心了。」 | 一手（S1 `asynctalk.com/posts/ep45`） |
| **给耗牛剃一半毛（Shave half the yak）** | 讨论如何在“折腾辅助工具（Yak shaving）”和完成正事之间止损 | 当主持人说“You'd shave half the yak?”时，Anthony 接话："Yeah. Just shave the base and the community improve it."（只把底座剃出来满足自己当前需要，别过度工程化，剩下的交给社区完善） | 一手（S9 `enjoythevue.io/episodes/62`） |
| **自己是一人分饰多角的第 7 号分身（Multiplicity）** | 观众问“为什么能这么高产，是不是 `antfu7` 账号后面有十几个开发者在提交代码？” | "For me, I'm the number seven of the Anthony, so maybe next time you are seeing the other one."（随后认真解释其实是靠团队分权与对组合探索的兴趣） | 一手（S8 `changelog.com/jsparty/214`） |
| **开源并不帮你过海关，但能把六年级字母认不全的人送上世界舞台** | 谈在新加坡偶遇与做开源对人生路径的改变 | 节目官方简介转述其原话脉络：「如 Anthony 在节目中所提到的，做开源本身并不会帮你通过海关，但却可以让你从六年级还认不全 26 个字母的学生变成如今站在世界舞台的明星。」 | 单一二手（S14 `beyondcodefm.com/67b41df8606e5c594031b4e8`） |
| **“带货”式开源资助转发（Sponsorship Forwarding）** | 解释为何做 Anthony Fu Fund 并每月写通讯汇报资金去向 | 官方 Shownotes 概括其思路为用“带货”逻辑给底层隐藏依赖分发赞助；他在 Screaming in the Cloud 则用英文称之为 "sponsorship forwarding"（把顶层工具收到的赞助穿透转发给背后默默无闻的依赖树）。 | 一手+单一二手互证（S3 `lastweekinaws.com` / S13 `xiaoyuzhoufm.com`） |

---

### 3. 当场改口 / 承认不懂或出错的瞬间

1. **【他说的 & 他做的｜一手｜S5 `learnwithjason.dev/fast-unit-testing-with-vitest`】Vitest 作者亲口承认“做 Vitest 前对测试一无所知”，并在直播写代码时当场忘 API**：
   - 在与 Jason Lengstorf 结对演示 Vitest 时，Jason 问他如何平衡单元测试、集成测试和端到端测试，Anthony 立刻先打预防针：
     > "Okay. So I think I need to have a note beforehand. I'm not an expert in testing. I know nothing about testing before I started working on Vitest. Even though I build the tools doesn't mean I'm really good at using it, you know."
   - 紧接着在直播写异步抛错测试时，他当场忘了 Vitest 的 `.rejects.toThrowError` 具体怎么写，连续试错并自承记不清了："Probably just reject. I can't remember. Without to... And dot, I guess. Oh, what's that? I can't remember. To have error, something like that... Probably to throw."
   - **我推断的**：这说明他造工具往往是**从构建流水线/工程痛点（Vite 缺测试跑道）和“自己想偷懒用快照”切入**，而不是先成为该领域的方法论权威才动工。

2. **【他说的｜一手｜S3 `lastweekinaws.com`】被非前端老炮质问文档盲区时，当场认错“是我的错（my fault）”**：
   - 主持人 Corey Quinn（云经济学家、非前端开发者）在节目里吐槽 Slidev 文档里的 `globalTop` 和 `globalBottom` 让人彻底摸不着头脑——“top 到底指屏幕 Y 轴最上方，还是指 Z 轴图层最前面？”
   - Anthony 没有辩解“前端都懂”，而是当场承认自己掉进了“知识的诅咒”：
     > "Yeah, I never thought about it that way. Yeah, it's a Z index... Yeah, it's not dumb at all, but I mean, yeah, I think it's my fault... I think I'm probably very biased in a way. When we're trying to explain something, I already have the context that I'm aware of these things happening, but I don't always know when the listener has their context... and I sometimes would ignore them."

3. **【他说的｜一手｜S1 `asynctalk.com/posts/ep45`】承认自己对 Rust 学了两次还是放弃，且对 Rspack/后端生态不熟**：
   - 聊到 Rust 工具链时，他主动说自己对 Rspack 只能按对 Webpack 的理解去猜，紧接着被问“Rust 是不是好语言”时回答：“不知道，不了解……我学过、尝试学过两次吧，那没学会，我其实算是放弃了。”

4. **【他说的｜一手｜S7 `devtools.fm/episode/25`】当场拒绝扮演“Web 未来预言家”**：
   - 主持人抛出宏大收尾问题“What do you think is the future of the web?”，他没有顺势宏大叙事，而是直接坦白：“Oh, okay. That's a really bold question. Yeah, I actually didn't really think about it. I kind of like what it is now.”

5. **【他说的｜一手｜S1 `asynctalk.com/posts/ep45`】被主持人纠正“React 渲染机制”后立刻收住**：
   - 在解释 Signals 细粒度更新时，Anthony 说 React 每次 `setState` 都会整个组件重新渲染，主持人提示“不一定，现在版本（React Compiler 等）不一定”，他马上接：“不一定没事，这也很有趣。”在聊 TC39 Signals 提案目前到底是 Stage 1 还是 Stage 0 时，他也立刻自纠“不不不，Stage 1 还是 0 还是零，就是反正是最低的最低的标准”。

6. **【他说的｜一手｜S5 vs S2】2023 年到 2025 年关于“ESM-only”的公开立场反转（跨时间改口）**：
   - **2023-02（S5 Learn With Jason）**：明确反对库作者只发 ESM-only——"So if you ship something like ESM only, that basically means that you refuse the user to use your packages if they are still stuck on CJS. They no longer get the update, your bug fix, something like that." 此时他主张发 ESM + CJS 双格式（dual package）。
   - **2025-03（S2 PodRocket）**：因 Node.js 20/22 普遍合入 `require(esm)` 且 Node 18 即将 EOL，他主动发文并上播客力推库作者转向 ESM-only，并坦承写那篇博客时“actually a little bit hesitant... I know this is going to be very controversial”。

---

### 4. 拒绝做或明确否决的东西

1. **【他说的 & 他做的｜一手｜S9 `enjoythevue.io/episodes/62`】拒绝写 To-Do List / 想法备忘录**：
   - 当其他主播分享如何用笔记本或软件记录灵感时，Anthony 明确否定这种做法对自己的有效性：
     > "For me, I'm not enjoying writing down, or maybe the to-do list is not very good. It's not very working good for me. I would rather to do it right now... When you write down things that it becomes that 10 meaningless letters, and you will never get back there to it, to the exciting moments you want to do this... if you really want to do things, you would remember that if you forgot it, you may not really want to do the things that much."
2. **【他说的｜一手｜S1 `asynctalk.com/posts/ep45`】明确否决“为了迎合大模型而专门改造框架或设计 LLM 专属框架”**：
   - 主播认为 Vue/UnoCSS 应多针对 AI/LLM 优化文档或语法以免被 React+Tailwind 甩开。Anthony 直接否决：“我们的努力不是针对大语言模型优化的努力，而是对市场份额的努力。”并强调好的 API 应该符合人类直觉到“不需要太多文档”，如果靠专门喂给 AI 的套路去设计，人类用户都不用它，迎合 AI 更无意义。
3. **【他说的｜一手｜S3 `lastweekinaws.com` & S10 `segmentfault.com`】拒绝将开源个人工具直接商业化（闭源/付费版），拒绝把非通用需求塞进 Core**：
   - 在 Screaming in the Cloud 谈为何不做 Slidev 商业版：宁可放弃商业化来省下“管理与商业事务的精力”（"I kind of save a lot of energy to kind of doing the management or like doing the stuff of commercial stuff"），通过 MIT 免费换取社区免费 PR。
   - 面对自己不用、不确定的特性 PR/需求：先拒绝直接合入 Core，要求对方先做插件验证，成熟后再决定是否回并 Core；对于只服务于提 PR 者本人特定场景的“取巧方案”，直接关掉或不合（S10：“可能就是不想解决，可能关掉或者什么之类的”）。
4. **【他说的｜一手｜S8 `changelog.com/jsparty/214`】当场婉拒“多约演讲”的玩笑**：
   - 主持人打趣说“既然你只有在准备演讲逃避写 PPT 时才给 Slidev 加功能，那大家应该排满你的大会演讲邀请”，Anthony 立刻笑着拒绝：“No, no. Thank you. Please don't.”
5. **【他说的｜一手｜S4 & S6 `podrocket.logrocket.com`】否决全局注入（Global API）的早期黑魔法，否决为了避免迁移痛而强迫自己接手旧 Webpack 遗产**：
   - 他早期做过 `vue-global-api` 把 `ref`/`computed` 挂到全局，但在访谈中亲口将其定性为“which is a bad pattern”，因此才演化出按需静态分析注入 `import` 的 `unplugin-auto-import`。
   - 被问及老项目从 Webpack 迁 Vite 的痛点时，他坦承自己很幸运：“I don't got a Webpack project to migrate to Vite. So yeah, probably I just starting new projects using Vite.”
6. **【他说的｜一手｜S1 `asynctalk.com/posts/ep45`】明确表态“抗拒用 React 写桌面工具”，但承认用户体验好时会忍住**：
   - 推荐 Mac 启动器 Raycast 时顺嘴补刀：“Raycast 是 React 做的，其实我是挺抗拒的……但它的确做得挺好，就是以用户体验来说做得挺好，但我可能会比较诟病它的开发者体验。”

---

## 三、关键补充事实（个人背景、真实动力与协作方式）

- **动机真相：“懒”+“逃避正事”+“被逼出来的功利”**：
  - **【他说的｜一手｜S6 & S8】** 多次自称 `a really lazy guy`：`ni` 是因为懒得记包管理器命令，`unplugin-auto-import` 是因为懒得重复写 `import { ref }`，Vitest 极力做快照（`toMatchSnapshot` / `toMatchInlineSnapshot`）是因为“懒得手写期望输出”，Slidev 干脆是“逃避准备演讲稿和手调 PPT 对齐的产物”（S8: "excuse to escaping from preparing slides"；S3: "escaping away from preparing it"）。
  - **【他说的｜一手｜S1】** 尽管外向印象很强，他自承在 MBTI/性格上是“非常 I（内向）的人，上台在很多人面前其实会怯场”，且“其实也不喜欢写文档”。之所以做演讲和写文档，是出于“蛮功利的”现实计算——代码写完后要想收割（harvest）社区认可与成就感，就必须在发布推特前把第一印象（文档、Logo）垫好，避免流量进来后留不住人。
- **他人眼中的真实工作方式（Core Team 成员证言）**：
  - **【别人说他的｜一手（他人）｜S8 `changelog.com/jsparty/214`】** Vite 核心成员 Matias "Patak" Capeletto 当场回忆 Vitest 诞生夜：团队周会笔记里 Patak 刚随手写下 `Vitest?`，Anthony 在旁边聊天窗问了句“谁写的 Vitest？”，发现 npm 包名没人占立刻抢注，散会后直接“失踪三四小时”，回来就丢出一个能跑测试的 POC（"Anthony disappears for 3-4 hours, and then gets back saying, 'Hey, I have a proof of concept'... doing some very Anthony thing there"）。
  - **【别人说他的｜一手（他人）｜S8 `changelog.com/jsparty/214`】** Patak 之所以会加入 Vue/Vite 核心团队，起初也是因为给 VueUse 提贡献时被 Anthony 极快的社区响应速度震撼（"he was kind of amazing in how he managed open source and contributions"）。
- **早年试错与生活轨迹的完整脉络**：
  - **【他说的｜一手｜S7 & S10 & S14】** 高中受类 Quora 问答社区（指知乎早期高赞回答，原话仅出现在英文转录缺词处）启发，误以为“在 GitHub 上做热门开源项目就能当简历”，于是大学四年（台湾淡江大学，见 S14）一直在“猜什么项目会火”，结果整整四年全军覆没；直到毕业后那个暑假，才为了解决自己做国际化时的真实痛点做出 `i18n-ally`，意外收获首批 300 stars（S7: "I kind of spent like four years in my college to like, figure out what's the project that will be successful. Then I failed it"）。而加入 Vue 团队的导火索甚至带有一点“生气”（S9 `enjoythevue.io`）：他给 `@vue/composition-api` 提 PR 几个月的没人理，“I was a bit of angry about this, I guess”，冷静后才发 issue 自荐接手维护。
  - **【他说的｜一手｜S1 & S12】** 毕业后先靠 GitHub Sponsors 勉强维持生活全职开源 4–5 个月（S10），随后远程加入法国公司 NuxtLabs（期间在法国居住近两年，S1），后于 2025–2026 年间移居日本东京（S12 `nocoding_today` S1E9《關於搬去日本的那些事》、S1E20《住在東京之後》），并在自办播客里跟踪讨论 NuxtLabs 被 Vercel 收购（S12 S1E14）及 2026 年面对 AI Coding 焦虑“萌生退休生活念头”等近况（S12 S1E21，2026-08-24）。
- **精力管理真相：多项目并行不是“超人精力”，而是“防无聊切换 + 每日清零 + 放权”**：
  - **【他说的｜一手｜S7 & S10】** 一方面靠“每天过一遍当日新 issue/PR，不让工作翻倍堆积，处理不完的直接关掉或只做尽力而为”（S10）；另一方面靠多项目之间横向跳转来对抗倦怠（S7: "if you've got bored with one single project that you can jump to another and to like, change to refresh your mind"），对做一半不感兴趣或 POC 没成型的项目也坦然丢弃（S7: "those projects just get abandoned, but I'm pretty fine with it"）。项目起势后则迅速下放维护和发版权限给活跃贡献者（如 Vitest 很快交给 6 人团队推进，S8 & S10）。

---

## 四、和先验不一样的地方

1. **【推翻】先验以为他偏“技术全能型造轮子机器（含底层 Rust/工具链全栈）”，实则他明确尝试学了两次 Rust 后选择放弃**
   - 先验推测他近两年主力维护 Vite DevTools / Rolldown 相关生态，理应驾驭底层系统语言；但他在 2025 年 5 月 `AsyncTalk EP45` 中亲口坦言自己只写过两三个小项目，因觉得 Rust 像法语一样语法与概念过于繁杂、“甚至写不好一个类型”，学了两次没学会便“其实算是放弃了”。他的核心战力始终集中在 TypeScript / JavaScript 与构建层编排上，而非 Rust 内核开发。
2. **【推翻】先验以为他是“天然外向、享受布道与公开构建的开源布道师”，实则他自认极度内向怯场、讨厌写文档，完全靠“功利性成就感驱动”硬逼自己出舒适圈**
   - 先验将写博客、演讲和高频英文互动归因于性格外向与分享欲；但他在 `AsyncTalk EP45` 明确说“我其实自己本身是一个非常 I 的人……上台在很多人面前我其实会怯场”、“我其实也不喜欢写文档”，推动他在发布前补文档、做宣传的，是“蛮功利的”流量留存意识与收割认可感（harvest）的心理机制——“我觉得是不得不的”。
3. **【推翻】先验以为他是一个“有条理的工程规划者”，实则他拒绝写 To-Do List、极度依赖即兴脉冲与“逃避正事（Yak Shaving）”来驱动创造**
   - `Enjoy the Vue #62` 与 `JS Party #214` 共同表明，他不仅讨厌列待办清单（认为记下来就会变成没有感情的字符、失去当时动手的激情，忘了说明本来就不够想做），而且像 Slidev 这样的代表作竟诞生于“逃避准备演讲稿的拖延症”，甚至连他入行后最自豪的大量工具都诞生于“一边在多项目间防无聊跳转、一边顺手给耗牛剃一半毛，跑不通就坦然弃坑”的脉冲式探索（`devtools.fm #25` 自称 *phrenetic open sourceror*）。
4. **【新增】“零大型商业项目背景”与“先造工具后学领域知识”的诚实局限**
   - 先验几乎没有覆盖他的工程盲区。实际上，他在 `AsyncTalk EP45` 坦承自己几乎没有大型商业公司业务项目经验，在 `Learn With Jason` 更直言做 Vitest 前“对测试一无所知”（甚至直播忘掉 `toThrowError` API），在 `Screaming in the Cloud` 也当场承认写文档时经常陷入“知识的诅咒”。他的强项是高频、轻包袱的 DX 与工具链抽象，而不是复杂企业级业务架构。
5. **【新增】对 ESM-only 的立场曾随 Node.js 运行时演进而发生 180 度公开反转**
   - 先验只笼统记得他“推崇 ESM 迁移”。对照 2023 年 2 月（`Learn With Jason`：认为只发 ESM 等于抛弃 CJS 老用户，坚决推荐双格式）与 2025 年 3 月（`PodRocket`：借助 Node 20/22 的 `require(esm)` 与 Node 18 EOL 窗口期力推 ESM-only），可见他的技术立场并非教条洁癖，而是高度依赖生态基础设施成熟度的务实切换。
6. **【加深】“懒惰”与“视觉对齐洁癖”的精确含义，以及去商业化换取心智自由的边界**
   - 先验知道他推崇 DX First 与视觉美感；长对话揭示了更具体的内核：所谓 DX First 在他口中往往直接等于“我太懒了，不想重复打字、不想配东西、不想写测试期望值（所以迷恋 snapshot）”；所谓审美则体现为看到文本没对齐会感到身体发痒（"feel very itchy when... two text is not aligned"）；而拒绝把 Slidev 等项目商业化，并非纯粹道德高尚，而是为了省下商业管理精力、用免费换社区 PR 帮自己分担维护（S3）。
7. **【新增】2025–2026 最新生活与工作变迁：移居日本东京、Vercel 收购 NuxtLabs 背景与对 AI Coding 的务实祛魅**
   - 补齐先验“2025–2026 不确定项”：通过《尖不想寫扣》2025–2026 全集 RSS 与 `AsyncTalk EP45` 确认，他在法国生活近两年后已于 2025 年移居日本东京，在播客中正面回应了 NuxtLabs 被 Vercel 收购事件（S1E14），并在 2025–2026 年的 AI/Vibe Coding 浪潮中保持冷静反思——既用 Copilot（并自嘲养成了“打半句停下来等几秒补全”的坏习惯，S3），又坚决反对为 LLM 改框架设计（S1），同时在 2026 年 1 月与 8 月持续探讨“Vibe Coding 不能什么都交给它”以及 AI 带来的职业焦虑与“萌生退休生活念头”（S12）。
