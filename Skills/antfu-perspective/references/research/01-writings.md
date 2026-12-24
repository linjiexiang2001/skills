# Anthony Fu（antfu）著作与长文深度调研底稿（第 1 路）

> 调研范围：聚焦 `antfu.me/posts`、外部官方技术博客（`nuxt.com`、`eslint.org`、`devfra.me`）、核心项目设计文档（UnoCSS / Vitest / ESLint Stylistic）以及 `antfu/talks`、`antfu/skills`、`antfu/design`、`antfu/contribute`、`antfu/nuxt-explicit-imports`、`antfu/eslint-plugin-slop`、`antfu/yak-shaving-map` 等 GitHub 一手仓库原文。
> 严守事实边界：未使用任何知乎、微信公众号、百度百科、百度知道内容；所有英文引语均核对自本地已存档的一手原文，未核实原文绝不加引号。

---

## 一、来源总览与可信度统计

本次共归档 **57 份一手源文件**（已全部保存至 `../sources/writings/`，覆盖 `antfu.me/posts`、主站核心页、Nuxt/ESLint 官方博客、GitHub 核心项目文档/Skill 及 Slidev 演讲原稿），全部为 **一手来源（占比 100%）**：

| 类别 | 存档数 | 代表来源（完整 URL） | 可信度 |
|---|---:|---|---|
| `antfu.me/posts` 长文与随笔 | 25 份 | `https://antfu.me/posts/<slug>`（源码 `https://github.com/antfu/antfu.me/tree/main/pages/posts`） | 一手 |
| `antfu.me` 主站核心页面 | 4 份 | `https://antfu.me/`、`https://antfu.me/bookmarks`、`https://antfu.me/use`、`https://antfu.me/talks` | 一手 |
| 外部官方博客署名长文 | 6 份 | `https://nuxt.com/blog/shiki-v1`、`https://nuxt.com/blog/devtools-v4`、`https://eslint.org/blog/2024/04/eslint-config-inspector/` 等 | 一手 |
| GitHub 核心项目文档 / Skill / 规范 | 16 份 | `unocss/unocss`、`vitest-dev/vitest`、`eslint-stylistic/eslint-stylistic`、`antfu/skills`、`antfu/design`、`antfu/contribute`、`antfu/nuxt-explicit-imports`、`antfu/eslint-plugin-slop`、`antfu/yak-shaving-map`、`antfu/eslint-config` | 一手 |
| 演讲 Slidev 原稿与摘要 | 6 份 | `https://github.com/antfu/talks/tree/main/2023-10-05`、`2024-02-29`、`2025-09-18` | 一手 |

---

## 二、代表性长文与技术著作精要（按主题与时间轴）

### 1. 工程与设计哲学奠基期（2020–2023）

1. **《import { reactive } from 'vue'》（滨江前端沙龙，2020-09-26）**
   - 出处：`https://antfu.me/posts/binfe-2020-zh`（存档：`binfe-2020-zh.md`）[一手]
   - **[他说的 / 他做的]**：早期以 `@vue/composition-api` 维护者与 Vite 团队 Code Review 成员身份，用 Excel 单元格公式类比响应式系统，并将 composable 明确定义为「**逻辑的组件**」，同时展示 `vue-demi`、`reactivue`（在 React hooks 中跑 Vue Composition API）、`@vue-reactivity/scope`、`@vue-reactivity/fs` 等跨边界实验。

2. **《Rewrite in Vite》（2021-01-31）**
   - 出处：`https://antfu.me/posts/rewrite-in-vite`（存档：`rewrite-in-vite.md`）[一手]
   - **[他做的]**：将个人网站从 Gridsome (Vue 2) 迁移至自建 Vitesse (Vue 3 + Vite)。在此过程中顺手「yak shaving」产出了 `vite-plugin-components`、`vite-plugin-pwa`、`vite-plugin-purge-icons`、`vite-plugin-vue-markdown`、`vite-ssg`、`prism-theme-vars` 及 Vitesse 模板本身。
   - **[他说的]**：谈及采用 Tailwind CSS 替代缺失的 Vue 3 UI 组件库时表示：
     > "As I got more control over styling things, it makes me think more about the design rather than just applying the default theme of the components library I use."
     （中文要点：拥有细粒度样式控制权，促使他真正去思考设计，而非套用组件库默认主题。）

3. **《Reflection of Speaking in Public》（2021-03-27）**
   - 出处：`https://antfu.me/posts/reflection-of-speaking-in-public`（存档：`reflection-of-speaking-in-public.md`）[一手]
   - **[他说的 / 他做的]**：在 Tailwind CSS 推出 JIT 引擎并引发 Windi CSS 社区风波后，发表公开道歉与自省文章。
   - **[关键原文]**：
     > "I was not aware of how the expression of myself could have so much effect on others."
     > "I believe there isn't something called 'original ideas' - we are all learning and inspiring from others. Giving proper credit to where the inspirations come from is the least thing we can do to make open source a better place and encourage more people to share their ideas/code in the public space."
     > "My sincere apologies to Adam, the Tailwind team, the Windi team, and everybody involved with this drama."
     （中文要点：反思自己未事先与 Adam Wathan、Tailwind 团队及 Windi 团队沟通即情绪化公开发声，并指出不存在绝对的「原创点子」，开源最重要的是恰当致谢灵感来源。）

4. **《Composable Vue》（VueDay 2021，2021-04-28）**
   - 出处：`https://antfu.me/posts/composable-vue-vueday-2021`（存档：`composable-vue-vueday-2021.md`）[一手]
   - **[他说的]**：系统提出 VueUse 的设计模式：
     - **Think as "Connections"**：`setup()` 只运行一次，用于建立输入与输出的响应式连接（类似电子表格公式）；
     - **Ref vs Reactive**：建议优先用 `ref`（"go with `ref` whenever you can"），因其 `.value` 让响应式追踪与触发具有显式边界（`explicit awareness`）；
     - **MaybeRef + `ref()` / `unref()` 幂等归一化**：参数接 `MaybeRef<T>`，内部用 `ref(arg)` 转引用或 `unref(arg)` 取值，免去繁琐条件判断；
     - **Object of Refs**：返回由 `ref` 组成的对象以支持 ES6 解构且不丢响应式，需要对象语义时由调用方包一层 `reactive()`；
     - **Async to "Sync"**：先把空 `shallowRef` 返回建立连接，请求完成后再回填（如 `useFetch`）；
     - **Side-effects Self Cleanup** 与 **`effectScope` RFC**：将副作用回收绑定至作用域。

5. **《About Yak Shaving》（2021-05-19）**
   - 出处：`https://antfu.me/posts/about-yak-shaving`（存档：`about-yak-shaving.md`）[一手]
   - **[他说的]**：详细披露自己进入开源的真实起点：大学毕业与朋友去菲律宾旅游后想做多币种AA记账 App（`BreadSplit`）→ 为请外语系同学翻译而 fork `think2011/vscode-vue-i18n` 做出 `i18n Ally` → 试用 Vue 3 RFC 抽离出 `VueUse` → 为兼顾 Vue 2/3 做出 `vue-demi` → 因 `@vue/composition-api` PR 无人回应而自荐接手维护并进入 Vue 团队。最终最初的记账 App 反而没做成（"In the end, our App didn't work out"），但沿途的 Yak Shaving 成就了他的全职开源生涯。
   - **[关键原文]**：
     > "The difference is that the four years I was thinking about how to make something that other people wanted, but later I was solving **the actual problems that I encountered**."
     > "The most important part of making Yak Shaving great is to **just be good enough** -- do not have too much expectation, if the idea is verified feasible, make it just good enough; if the idea does now work, don't be discouraged, just throw it away..."
     （中文要点：大学四年空想「别人想要什么」一无所成，转为「解决自己真实遇到的问题」并坚持「Just be good enough（先够用即可）」，行不通就果断丢掉，才进入正向循环。）

6. **《Journey with Icons》（2020-08-16）& 《Journey with Icons Continues》（2021-09-10）**
   - 出处：`https://antfu.me/posts/journey-with-icons`、`https://antfu.me/posts/journey-with-icons-continues`（存档：`journey-with-icons.md`、`journey-with-icons-continues.md`）[一手]
   - **[他做的 / 他说的]**：因身处中国访问海外图标站延迟高达 30 秒，做出本地检索器 `Icônes`、VS Code 预览插件 `Iconify IntelliSense`、静态扫描工具 `PurgeIcons`，进而受 Vite 按需编译与虚拟模块启发写出 `vite-plugin-icons` → 抽象为跨构建工具层 `unjs/unplugin` → `unplugin-icons` → 进一步消除导入样板代码做出 `unplugin-vue-components` 与 `unplugin-auto-import`（当时极力推崇自动导入："no more imports and repeats... Isn't it perfect?!"）。

7. **《Reimagine Atomic CSS》（2021-10-26）与 UnoCSS 官方哲学**
   - 出处：`https://antfu.me/posts/reimagine-atomic-css`、`https://unocss.dev/guide/why`（存档：`reimagine-atomic-css.md`、`repo-unocss-philosophy.md`）[一手]
   - **[他说的 / 他做的]**：
     - 提出 **Engine vs Framework** 的区分：UnoCSS 是**没有内置核心工具类的引擎**（"UnoCSS is an **engine** instead of a **framework** because there are **no core utilities**"），所有能力通过 presets 提供；
     - 认为理想工具应「隐形」且可类推（"the best ideally atomic CSS should be invisible. Once learned, it should be intuitive and analogous to know the others"）；
     - 架构取舍：**No Parsing, No AST**（不用 PostCSS AST 或自定义 AST，靠字符串拼接 + 激进缓存）+ **Single Pass**（直接复用 Vite `transform` 钩子的模块图扫描，不做重复文件 IO 和 fs watcher）；
     - 放弃 Preflight，实现纯 CSS 图标（`< 100` 行代码）与 Attributify Mode（`< 100` 行代码）。

8. **《Why Reproductions are Required》（2022-05-30）**
   - 出处：`https://antfu.me/posts/why-reproductions-are-required`（存档：`why-reproductions-are-required.md`）[一手]
   - **[他说的]**：用 MIT 协议 "AS IS" 条款与用户/维护者严重失衡的比例解释为何直接关闭无复现 issue：
     > "In my opinion, **asking for minimal reproduction is asking for equity of the effort spent**."
     > "**The best reproductions are the reproductions never sent**"
     > "**The best reproductions are pull requests that add failing test cases**."
     （中文要点：要求最小复现是在维护者与用户之间追求「投入精力的对等」；最好的复现是「在试图复现时自己解决了而根本没发出去的复现」，其次是直接提交包含失败测试用例的 PR。）

9. **《Why I don't use Prettier》（2022-10-01）与 ESLint Stylistic**
   - 出处：`https://antfu.me/posts/why-not-prettier`、`https://eslint.style/guide/why`（存档：`why-not-prettier.md`、`repo-eslint-stylistic-why.md`）[一手]
   - **[他说的 / 他做的]**：澄清标题有一定标题党成分（自己在文档和 Playground 中也用 Prettier），但拒绝在源码中使用 Prettier，核心原因是 Prettier 的 "read-and-reprint" 机制强制按 `printWidth` 自动折行/展开，会抹掉作者有意为之的视觉排版并制造大量 Git diff 噪音，且此行为无法关闭（`prettier#3468`）。因此他在 ESLint 团队弃用格式规则后发起 **ESLint Stylistic**（`@stylistic/eslint-plugin`）与 `@antfu/eslint-config`，用 ESLint AST + auto-fix 兼顾校验、排版保留与全量定制。

10. **《Development Experience with Nuxt》（Vue Amsterdam，2023-02-09）**
    - 出处：`https://antfu.me/posts/nuxt-dx-2023`（存档：`nuxt-dx-2023.md`）[一手]
    - **[他说的 / 他做的]**：指出框架 DX 的四大支柱是 Responsiveness、Built-in best practices、Conventions、Ecosystem，并直指**约定与抽象带来的核心副作用——Transparency（不透明性）**（"The abstraction is indeed a great thing to hide some implementation complexity from the users, but it sometimes could also create some extra burden for users to understand. And the conventions could sometimes lead to implicitness..."），以此引出 `vite-plugin-inspect` 与 `Nuxt DevTools`（把隐式自动导入、路由、hooks、模块关系可视化）。

11. **《How I Manage GitHub Notifications》（GitHub Maintainer Summit，2023-05-17）**
    - 出处：`https://antfu.me/posts/manage-github-notifications-2023`（存档：`manage-github-notifications-2023.md`）[一手]
    - **[他说的 / 他做的]**：提出 **Notification-driven Development（通知驱动开发）**、**Seek for notifications, don't let them seek for you**（关掉邮件与推送，每天主动按仓库分组清收件箱到 **Inbox-Zero**）、**Reply and forget**（回复即 dismiss），并用 `.github` 仓库集中管理模板、自写油猴脚本 `antfu/refined-github-notifications` 自动过滤 bot 通知与着色分级。

---

### 2. 成熟方法论、心理建设与结构性转向（2023–2025）

12. **《Anthony's Roads to Open Source - The Set Theory》（ViteConf，2023-10-05）**
    - 出处：`https://antfu.me/posts/roads-to-oss-set-theory-viteconf-2023`（讲稿：`https://github.com/antfu/talks/blob/main/2023-10-05/src/slides.md`，存档：`talk-2023-10-05-slides.md`）[一手]
    - **[他说的]**：提出开源项目演进的「集合论」双策略：
      - **Set Intersection（集合交集：破圈扩大交集）**：以自己首个项目 `vscode-vue-i18n-ally` 为例——同时受限于 VS Code ∩ Vue ∩ i18n 三个集合交集，重构剥离 Vue 耦合改名 `i18n Ally` 后，Star 数在一个月内翻倍；类比 Vite 剥离 Vue 插件成为通用前端工具链；
      - **Set Union（集合并集：保留专精体验，抽离通用底座）**：特定框架（如 Nuxt）为极佳 DX 必须保持「specific」，但可将通用底座（`Nitro`、`unplugin`、`unjs`、`vite-node` → `Vitest`）抽离成共享生态反哺自身。

13. **《Anthony's Roads to Open Source - The Progressive Path》（Vue Amsterdam，2024-02-29）**
    - 出处：`https://antfu.me/posts/roads-to-oss-progressive-vueams-2024`（讲稿：`https://github.com/antfu/talks/blob/main/2024-02-29/src/slides.md`，存档：`talk-2024-02-29-slides.md`）[一手]
    - **[他说的]**：定义好工具的衡量公式：**Cost of Learning + Cost of Adoption 必须远小于 Cost of Doing Oneself**。拆解使用工具的四项成本（Discovering / Learning / Price / Adoption），提出「渐进式（Progressive）」即「搭楼梯（Stairs）」，以实现用户的 **Divide and Conquer（分而治之）**：
      1. Progressive on Onboarding（一两句话讲清用途，如单文件启动 `index.html` / `app.vue`）；
      2. Progressive on Integrations（支持 CDN → Web Components → SPA → SSG → SSR → Vapor 共存）；
      3. Progressive on Features（最小起步，按需开启）；
      4. Progressive on Breaking Changes（核心哲学：**Allow Coexistence**，通过 Forward Compatibility 如 `future` flags / `@vue/composition-api` / Nuxt Bridge 与 Backward Compatibility 弃用警告提供「中间过渡阶段」）。

14. **《The Evolution of Shiki v1.0》（Nuxt Blog，2024-03-11）& 《The Magic in Shiki Magic Move》（2024-03-04）**
    - 出处：`https://nuxt.com/blog/shiki-v1`、`https://antfu.me/posts/shiki-magic-move`（存档：`external-nuxt-21.shiki-v1.md`、`shiki-magic-move.md`）[一手]
    - **[他做的 / 他说的]**：为让 Nuxt Content 跑在 Cloudflare Workers 边缘节点，先发起重写实验 `Shikiji`（去 `fs`、转纯 ESM、手改 `vscode-oniguruma` WASM 绑定消除悬空 Promise、改用 `hast` 抽象语法树解锁 Transformers 插件架构、用内联 CSS 变量解决双主题），随后拒绝社区分裂，与原作者 Pine Wu 协商合并回 Shiki v1.0（一次性关闭约 95% 的积压 issue）。

15. **《Mental Health in Open Source》（2024-03-16）**
    - 出处：`https://antfu.me/posts/mental-health-oss`（存档：`mental-health-oss.md`）[一手]
    - **[他说的]**：极为坦诚的个人心理日记，揭示出公众完美印象背后的另一面：
      - **自认内向且不擅长写作**："I am quite introverted, I am not good at chatting or making conversations. I was terrible on my English exams back in school, and wasn't confident at all to speak in English. I got stage fright even just in front of my classmates."；谈及文档与博客时直言："For example, _writing_. I am not good at writing, and I don't honestly enjoy it."；
      - **期望陷阱与降低预期**：发现人对 Star/下载量是边际递减的对数适应（"Getting 100 more stars when you have 1000 does not sound as impressive as when you have nothing"），于是主动「不计较得失（not overly concerned about gains and losses）」，因为不抱过高预期，就不再害怕所谓「失败」；
      - **修正版项目管理铁三角（Velocity / Scope / Quality）**：公开表示 **Quality 是不可妥协的底线**（"having high-quality software in Open Source is an unbendable standard that I would never compromise"），2021 一年内连发 Slidev、UnoCSS、Vitest 看似同时兼顾了速度、质量与大范围，实则是靠「**向社区借力（borrowed so much help）**」；
      - **容量墙（Capacity）与不轻易归因 Burnout**：2024 年感到喘不过气（"something makes me hard to breathe"），认为简单贴上 "burnout" 标签放弃责任是逃避（"easy way out"），真正根因是习惯了快速正反馈导致急躁、超出自身精力上限，决定主动放慢 Velocity 节奏。

16. **《Initiative on Sponsorship Forwarding》（2024-04-20）& 《Ecosystem Sponsorship Forwarding》（2026-08-25 更新）**
    - 出处：`https://antfu.me/posts/sponsorship-forwarding`、`https://antfu.me/posts/ecosystem-sponsorship-forwarding`（存档：`sponsorship-forwarding.md`、`ecosystem-sponsorship-forwarding.md`）[一手]
    - **[他做的 / 他说的]**：指出开源资助严重失衡——显性前端工具拿走绝大多数赞助，底层依赖（如 `CSSTree`、`Iconify`、`SVGO`、`markdown-it`、`pnpm`、`unified`、`e18e`）无人问津；以自己在法国约 **41% 税率**为例算账：GitHub Sponsors 二次转捐会因双重个税只剩 `(1 - 41%)² = 34.81%`。因此设立 **Anthony Fu Open Collective**，承诺**一分不留给个人**（"I won't take the funds for myself"），全额转发给上游依赖与隐形贡献者；并坦承自己并非 100% 无私（"I do undeniably have vanity and ego due to my human nature... The beauty of open source lies in its non-zero-sum nature"）。2024–2026 年持续公开数十笔转发账单（含 `e18e`、`esm.sh`、`npmx.dev` 贡献者、`oxc-inspector`、`alien-signals`、`Valibot` 等）。

17. **《Epoch Semantic Versioning》（2025-01-07）**
    - 出处：`https://antfu.me/posts/epoch-semver`（存档：`epoch-semver.md`）[一手]
    - **[他说的 / 自我否定]**：公开反思自己多年来将 UnoCSS（`v0.65.3`）、Slidev（`v0.50.0`）等生产级工具长期卡在 `v0.x.x` 的习惯：
      > "I have to admit that sticking to **zero-major versioning isn't the best practice.** ... In reality, I've been wasting a valuable part of the versioning scheme due to my peculiar insistence. Thus, here, I am proposing to change."
      提出兼容现有 npm SemVer 工具链的 `{EPOCH * 1000 + MAJOR}.MINOR.PATCH` 方案（借用 Debian 的 Epoch 概念），让架构里程碑（EPOCH）与常规小破坏性变更（MAJOR）解耦。

18. **《Move on to ESM-only》（2025-02-05，对比 2021-11-29《Ship ESM & CJS in one Package》）**
    - 出处：`https://antfu.me/posts/move-on-to-esm-only`、`https://antfu.me/posts/publish-esm-and-cjs`（存档：`move-on-to-esm-only.md`、`publish-esm-and-cjs.md`）[一手]
    - **[他说的 / 立场转变]**：2021 年明确不赞同 Sindre Sorhus 激进推行 Pure ESM（认为底层自下而上推行会导致生态撕裂），主张双格式打包（`tsup` / `unbuild`）；2025 年宣布立场转向：因 Vite 系元框架 **top-down（自上而下）** 铺平道路、ESLint v9 Flat Config 原生支持 ESM、以及 Node.js v20/v22 无标志支持 **`require(ESM)`**（实现 **middle-out** 兼容），双格式维护的类型体操与体积翻倍已得不偿失，正式倡导新包与迁移包全面转向 ESM-only，并写出可视化工具 `node-modules-inspector` 追踪依赖树的 ESM 覆盖率。

19. **《Async, Sync, in Between》（2025-03-03）**
    - 出处：`https://antfu.me/posts/async-sync-in-between`（存档：`async-sync-in-between.md`）[一手]
    - **[他做的 / 他说的]**：探讨经典「函数染色问题（Function Coloring）」的双向传染（异步传染调用方、同步传染下游依赖），与 `@sxzz`（Kevin Deng）受 `gensync` 启发共创 `quansync` 与编译期宏 `unplugin-quansync`，用 JavaScript Generator (`function*` / `yield*`) 将同一套无色逻辑按调用方需求「坍缩（collapse）」为同步或异步。

20. **《Categorize Your Dependencies》（2025-04-28）**
    - 出处：`https://antfu.me/posts/categorize-deps`（存档：`categorize-deps.md`）[一手]
    - **[他说的 / 他做的]**：指出 `dependencies` 与 `devDependencies` 本质上只为 npm 库发布而设计，却被现代构建工具与应用过载成「客户端预构建 vs 外部化」等混乱语义。倡导利用 **pnpm Named Catalogs** 按真实职责分类依赖（如 `prod` / `inlined` / `dev` / `frontend` / `test`），并为此配套开发 `PNPM Catalog Lens` VS Code 插件、`taze` 支持、`eslint-plugin-pnpm`、`pnpm-workspace-yaml`、`nip` CLI 与 `node-modules-inspector` 标签集成——典型「围绕一个理念造出整条工具链」。

21. **《Hello Tokyo!》（2025-04-08，对比《Bonjour Paris!》2022-12-10）**
    - 出处：`https://antfu.me/posts/hello-tokyo`、`https://antfu.me/posts/bonjour-paris`（存档：`hello-tokyo.md`、`bonjour-paris.md`）[一手]
    - **[他做的]**：2021–2022 年在国内做了 1.5 年数字游民后，于 2022 年 12 月借助 NuxtLabs 支持移居巴黎；2025 年 3–4 月进一步移居日本东京（进入语言学校半脱产学日语），同时在 NuxtLabs 被 Vercel 收购（2025 年）后转入 Vercel / Nuxt 体系全职推进 Vite DevTools 与 Devframe。

22. **《Make Tools People Love》（SquiggleConf，2025-09-18）**
    - 出处：`https://github.com/antfu/talks/blob/main/2025-09-18/src/slides.md`（存档：`talk-2025-09-18-slides.md`）[一手]
    - **[他说的]**：凝练出个人开源方法论的 5 条核心法则：
      1. **I Don't Know（试错与验证）**：做出的废弃失败项目远多于成功项目（"I actually have way more tools that were discontinued or didn't work out"）；
      2. **Solve Your Own Problems（吃自己的狗粮）**：Your Strength ∩ Your Passion ∩ Community Needs；
      3. **Progressive!（渐进降低摩擦）**；
      4. **Extensible（一切软件都应提供插件系统）**：区分 **Scripts（一次性代码）** vs **Software（"Software is logic that adapts"）**，并提出 **Make Core Feature Plugins**（把核心功能也写成插件，同时扮演 API 设计者与消费者）；
      5. **Work with the Community**；最终总结为一句：**"To Make Tools that People Love is to Put Love into the Tools We Make."**

---

### 3. AI 时代的工具链、Agent 规范与最新转向（2026）

23. **《Pluggable, Extensible, and Playful DevTools》（2026-09-16）& 《Nuxt DevTools v4》（2026-10-28）**
    - 出处：`https://antfu.me/posts/pluggable-extensible-playful-devtools`（跨发于 `https://devfra.me/posts/pluggable-extensible-playful-devtools`）、`https://nuxt.com/blog/devtools-v4`（存档：`pluggable-extensible-playful-devtools.md`、`external-nuxt-49.devtools-v4.md`）[一手]
    - **[他做的 / 他说的]**：
      - 加入 Vercel 后主导 **Vite DevTools**，并进一步抽出框架无关的 DevTools 底座 **Devframe**（自称 "unplugin for devtools"），以 Web Standard `Request → Response` handler 作为最小可移植边界，一份 `defineDevframe()` 定义可同时适配 Vite DevTools、Nuxt DevTools v4、Next.js DevTools 原型、独立 CLI、静态报告与 **MCP Server**；
      - 提出 **Visual and Agentic** 双界面理念：可视化 UI 用于人类探索与总览，MCP/Agent 接口（结合 Vercel `json-render` 约束组件目录）用于 Agent 检索精准上下文并生成「**用完即弃的一次性可视化 Devframe**」（"Not every useful DevTool needs to become a permanent product or a published package. Some might exist only long enough to answer one question."）；
      - 在 `pluggable-extensible-playful-devtools.md` 中明确写出："When I joined Vercel and started working on Vite DevTools..." 与 "Finally, thanks to Vercel for supporting these projects..."。

24. **`antfu/skills`、`antfu/design`、`antfu/contribute`、`antfu/eslint-plugin-slop`、`antfu/nuxt-explicit-imports`（2026 年核心仓库文档）**
    - 出处：
      - `https://github.com/antfu/skills/blob/main/README.md`、`AGENTS.md` 与 7 份手写 Skill（存档：`repo-skills-README.md`、`repo-skills-AGENTS.md`、`repo-skill-antfu.md`、`repo-skill-antfu-app.md`、`repo-skill-antfu-lib.md`、`repo-skill-antfu-simplify.md`、`repo-skill-antfu-review.md`、`repo-skill-antfu-issue-triage.md`、`repo-skill-antfu-create-pr.md`、`repo-skill-antfu-upgrade-deps.md`、`repo-skill-antfu-query.md`，详见补采底稿 `07-antfu-skills-workflows.md`）[一手]
      - `https://github.com/antfu/design/blob/main/README.md` 与 `skills/antfu-design/references/best-practices.md`（存档：`repo-design-README.md`、`repo-skill-antfu-design.md`、`repo-skill-antfu-design-best.md`）[一手]
      - `https://github.com/antfu/contribute/blob/main/README.md`（存档：`repo-contribute-README.md`）[一手]
      - `https://github.com/antfu/eslint-plugin-slop/blob/main/README.md`（存档：`repo-eslint-plugin-slop-README.md`）[一手]
      - `https://github.com/antfu/nuxt-explicit-imports/blob/main/README.md`（存档：`repo-nuxt-explicit-imports-README.md`）[一手]
    - **[他说的 / 他做的]**：
      - **AI 时代的设计决策与护栏哲学（`@antfu/design` README）**：
        > "The way I see programming is a series of design decisions, back then when we building by hand, we make decisions and re-verify every second... Now with agents, we are still making decisions, but only the high-level ones up front, we no longer have the time to feel and verify every small decision... The different is that LLM are not a human like tool authors who have their consistent taste and preferences you can trust with. To work with such uncertainty, we have to build tools around for it to build constraints and guardrails, provide good feedback loops, and make it easy to verify the output."
      - **开源贡献中的 AI 铁律（`antfu/contribute`）**：1) **Never let an LLM speak for you**（禁用 AI 写 issue/PR 描述）；2) **Never let an LLM think for you**（不理解就不许提交，纯 vibe-coded PR 将被直接关闭）；
      - **代码反 Slop 工具化（`eslint-plugin-slop` + `antislop: true`）**：专门针对 AI 坏味道写 ESLint 规则——禁用全角破折号 `no-em-dash`（`U+2014`）、禁止低复用平凡包装函数 `no-trivial-functions`、限制冗长废话注释 `max-comment-length`、禁用 AI 套话词 `no-jargon`（如 `utilizes`、`delving`）、`no-trivial-type-aliases`、`no-static-only-class` 等，且默认只增量检查最近 5 个 commit 改动范围；
      - **Skill 与 AGENTS.md 的权衡**：认为 Skill 的核心价值在于 **shareable** 和 **on-demand**，坦承当前 `AGENTS.md`（全量前置加载）在遵守率上优于按需拉取的 Skills（后者存在漏触发假阴性）；
      - **工程栈与风格逆转**：新项目一律建议关闭 Nuxt/Nitro 自动导入、改用显式 `import`（并禁用非预设路径别名），鼓励使用 `tsdown` + Pure ESM + `tsnapi` API 快照 + `tsdown-stale-guard` + `knip` + npm Trusted Publishing (OIDC)，UI 上改推 **Class over attributify**、语义 Token（`bg-base` / `color-muted`）与 `shallowRef` 优先。

---

## 三、高频复现的核心论点、自创术语与理念来源

### A. 反复出现 3 次以上的核心原则与自创术语

| 术语 / 核心论点 | 出现来源（≥3处） | 核心含义（一手原文界定） |
|---|---|---|
| **Yak Shaving（积极化重构）** | `about-yak-shaving.md`、`rewrite-in-vite.md`、`yak-shaving-map`、2024/2025 多次演讲 | 把原本贬义的「做 A 事被 B/C/D 支线打断」转化为开源创意引擎，核心约束是 **Just be good enough**（只做到解决当前痛点为止，及时回归主线）。 |
| **On-demand（按需哲学）** | `reimagine-atomic-css.md`、`journey-with-icons-continues.md`、`vite-on-demand-dx`、`repo-skills-README.md` | 翻转「预生成再裁剪」的顺序，只扫描/编译/加载实际使用的部分——从按需 CSS（UnoCSS）、按需图标（unplugin-icons）、按需组件、一路延伸到按需加载的 Agent Skills。 |
| **Progressive / Allow Coexistence** | `roads-to-oss-progressive`、`epoch-semver.md`、`async-sync-in-between.md`、`external-nuxt-49.devtools-v4.md` | 渐进式即「搭楼梯」（Divide and Conquer），尤其在 Breaking Changes 上坚持提供「中间过渡阶段（middle stages）」，通过 forward/backward compatibility 允许新旧共存。 |
| **Make Implicit State Visible / Transparency** | `nuxt-dx-2023.md`、`external-eslint-config-inspector.md`、`move-on-to-esm-only.md`、`pluggable-extensible-playful-devtools.md` | 抽象和约定必然伴随隐式黑盒，他反复用可视化 Inspector 打破黑盒：`vite-plugin-inspect` → `UnoCSS Inspector` → `Nuxt DevTools` → `ESLint Config Inspector` → `Node Modules Inspector` → `Devframe`。 |
| **Set Theory（Intersection & Union）** | `talk-2023-10-05-slides.md`、`journey-with-icons-continues.md`、`pluggable-extensible-playful-devtools.md`、`external-nuxt-49.devtools-v4.md` | 破除窄交集（如 `vue-i18n-ally` → `i18n Ally`）、抽离通用内核形成生态并集（`unplugin`、`Nitro`、`Devframe`），同时保留上层专精体验（Nuxt）。 |
| **Solve Your Own Problems / Dogfooding** | `about-yak-shaving.md`、`talk-2025-09-18-slides.md`、`external-nuxt-21.shiki-v1.md`、`reimagine-atomic-css.md` | 先当自己产品的第一号用户；把核心功能也实现为插件（Make Core Feature Plugins）以倒逼插件 API 足够强壮。 |
| **Guardrails & Feedback Loops for Agents** | `repo-design-README.md`、`repo-eslint-plugin-slop-README.md`、`repo-skill-antfu.md`、`repo-nuxt-explicit-imports-README.md` | 面对 LLM 随机性与审美缺失，人类只保留高层设计决策，通过显式语法、语义 Token、反 Slop ESLint、API 快照（`tsnapi`）和 Eval 实测给 Agent 套上护栏。 |

### B. 他明确推荐或引用的书、文章、工具与人物灵感来源

| 推荐/灵感对象 | 来源文章（含 URL） | 他的评价/受启发点 |
|---|---|---|
| **Sindre Sorhus, TJ Holowaychuk, Luke Edwards, Egoist, Hiroki Osame (`privatenumber`)** | `about-yak-shaving.md`、`move-on-to-esm-only.md` | 誉为 "awesome Yak Shaving masters"；受 Egoist (`tsup`)、Hiroki (`tsx`)、Sindre (pure ESM, `find-up`) 影响极深。 |
| **Evan You (`yyx990803`)** | `mental-health-oss.md`、`talk-2023-10-05-slides.md`、`talk-2024-02-29-slides.md` | "whom I learned a lot about OSS and decision-making from"；借鉴 Vite 从 Vue 专有抽离为插件化通用底座的做法。 |
| **Rich Harris — *Please include a repro*** | `why-reproductions-are-required.md` (`https://gist.github.com/Rich-Harris/88c5fc2ac6dc941b22e7996af05d70ff`) | 直接整节引用移植 Rich Harris 的最小复现指南并推荐其视频讲解。 |
| **Bob Nystrom — *What Color is Your Function?* (Red Functions)** | `publish-esm-and-cjs.md`、`async-sync-in-between.md` (`https://journal.stuffwithstuff.com/2015/02/01/what-color-is-your-function/`) | 引用「函数颜色理论」解释 CJS/ESM 异步传染及 `quansync` 的设计动机；`quansync` 还直接借鉴 Logan Smyth 的 `gensync`。 |
| **Dominik Dorfmeister (`TkDodo`) — *React Query API Design* / Tom Preston-Werner — *Major Version Numbers are Not Sacred* / RomVer & Debian Epoch** | `epoch-semver.md` | 引用 "Breaking Changes !== Marketing Event" 与 SemVer 作者反思，结合 Debian Epoch 命名创造 Epoch SemVer。 |
| **Artem Zakharchenko — *The Dark Side of Open Source* / Rob Mensching 开源维护者文章 / Nicholas C. Zakas — *Sponsoring dependencies*** | `mental-health-oss.md`、`sponsorship-forwarding.md` | 深度共鸣开源阴暗面与 xz 事件后的维护者可持续性讨论，并直接启发其赞助转发基金。 |
| **David Khourshid — *Animating Layouts with the FLIP Technique* / Paul Lewis (Aerotwist)** | `shiki-magic-move.md` | 用 FLIP 技术和 Vue `<TransitionGroup>` 强制回流技巧实现代码 Token 级 Magic Move 动画。 |
| **Comark Content (handler-first model) / Vercel `json-render` / Standard Schema (`valibot`)** | `pluggable-extensible-playful-devtools.md`、`external-nuxt-49.devtools-v4.md` | Devframe 的 Web Standard Handler 架构受 Comark 启发，Agent UI 生成采用 Vercel `json-render` 与 Standard Schema。 |
| **dmmulroy (`anti-slop`) / Coderrob (`zero-tolerance`) / jantimon (`no-comment-slop`) / Daniel Roe (`using-ai-in-open-source`)** | `repo-eslint-plugin-slop-README.md`、`repo-contribute-README.md` | 2026 年反 AI Slop 规则集与开源 AI 贡献准则的直接灵感来源。 |
| **设计/开发高频推荐工具集** | `page-use.md`、`page-bookmarks.md` | 硬件/软件：Ricoh GR IIIx、Input Mono 字体、Raycast、Brave（因 Manifest V3 弃 Chrome）、Refined GitHub；书签：NIPPON COLORS、Scale/Wheel、Bundle Phobia、Regex 101、Hemingway Editor、Magic of CSS、1-Line Layouts、Easings.net。 |

---

## 四、不同时期观点变化与内在张力（直接并列，不调和）

1. **双格式兼容（2021） vs 全面拥抱 ESM-only（2025）**
   - **2021-11**（`publish-esm-and-cjs.md`）：公开反对 Sindre Sorhus 激进推行 Pure ESM，认为生态未就绪，自上而下强推会导致碎片化，主张用 `tsup` / `unbuild` 同步输出 CJS+ESM 双格式。
   - **2025-02**（`move-on-to-esm-only.md`）& **2026**（`repo-skill-antfu-lib.md`）：明确声明 "my perspective has gradually shifted towards more and more on adopting ESM-only"，指出维护双格式导致类型体操、包体积翻倍和单例分裂，主张**所有新包默认 Pure ESM**（以 `tsdown` 取代 `unbuild`/`tsup`）。

2. **死守 `v0.x.x` 零主版本（2021–2024） vs 坦承错误并提出 Epoch SemVer（2025）**
   - **2024 及以前**：将 UnoCSS（至 `v0.65.3`）、Slidev（至 `v0.50.0`）等百万级下载量生产工具长期保持在 `v0.x.x`，自称是在「滥用」SemVer 对 `0.x` 的特殊规则以降低大版本升级恐慌。
   - **2025-01**（`epoch-semver.md`）：公开认错——"sticking to zero-major versioning isn't the best practice... I've been wasting a valuable part of the versioning scheme due to my peculiar insistence"，提出 4 段编码方案 `Epoch SemVer`。

3. **自动导入的头号布道者（2021–2023） vs 显式导入的坚决主张者（2026）**
   - **2021–2023**（`journey-with-icons-continues.md`、`nuxt-dx-2023.md`）：亲自打造 `unplugin-vue-components` 与 `unplugin-auto-import` 并在 Nuxt 3 大力推广，盛赞消灭重复 `import` 极大提升 DX。
   - **2026**（`repo-skill-antfu-app.md`、`repo-nuxt-explicit-imports-README.md`）：在个人 Skill 中要求**新 Nuxt/Nitro 项目全面关闭自动导入**，强调 "Favor explicit, traceable code over implicit 'magic'"；同时开发 `nuxt-explicit-imports` 迁移工具。
   - **未调和的实证张力**：他在 `nuxt-explicit-imports` 中亲自跑了 **1,080 次跨 6 种 AI Agent 配置的对照实验**，诚实披露：**AI Agent 在启用自动导入时反而表现略好**（4/6 组消耗更少 token、仅 6 次报错 vs 显式导入 117 次报错）；尽管实验结果不支持「显式导入更省 Agent token」，他仍以「人类可读性、工具链与依赖图清晰度」为由坚持显式导入偏好。

4. **Attributify 属性化模式发明者（2021） vs 「Class 优于 Attributify」（2026）**
   - **2021-10**（`reimagine-atomic-css.md`）：盛赞并手写 `<100` 行实现 UnoCSS 的 Attributify 与无值属性模式（`<div m-2 rounded text-teal-400 />`），`antfu.me` 自身源码也大量采用。
   - **2026-06**（`repo-skill-antfu-design-best.md`）：在 `@antfu/design` 最佳实践中明确列出 **Class over attributify**（要求写成 `class="..."`），理由是 class 可 `grep` 检索、可被 UnoCSS ESLint 自动排序且风格统一。

5. **极速高产「打破铁三角」（2021–2023） vs 公开承认写作厌恶与容量枯竭（2024）**
   - **外界印象与早期节奏**：2021 一年内发布 Slidev、UnoCSS、Vitest，以写长文和英文演讲著称。
   - **2024-03**（`mental-health-oss.md`）：承认自己性格内向、学校英语成绩差、上台前极度紧张，**且「不擅长也不太喜欢写作」**（"I am not good at writing, and I don't honestly enjoy it"），2024 年因多项目并行与期望过高遭遇精力容量上限，开始刻意放慢交付速度。

---

## 和先验不一样的地方

对比先验快照 [`00-prior.md`](00-prior.md)，本次一手长文与架构文档调研带来以下关键增量：

1. **`推翻`「能自动化就绝不让用户手写 / 自动导入拥趸」的刻板印象**：先验第 1 条将其概括为无条件推崇 `unplugin-*` 自动导入。一手资料显示，2026 年他已在自己的个人规范与 `antfu/skills` 中**明确逆转该默认实践**——主张显式胜于魔法（"Favor explicit, traceable code over implicit 'magic'"），要求新项目关闭 Nuxt/Nitro 自动导入并推出 `nuxt-explicit-imports`，同时在 UI 层从 2021 年力推的 Attributify 模式转为「Class over attributify」。
2. **`推翻`「先验中纯粹正面的超人形象 & 不确定是否经历过争议或 Burnout 边缘」**：先验对他的印象是「高产、从容、无负面争议的开源超人」。一手文章揭示他：a）在 2021 年因 Tailwind JIT vs Windi CSS 公开炮轰引发社区剧烈风波并写下长文道歉（`reflection-of-speaking-in-public.md`）；b）**自承内向、不擅长且不喜欢写作**；c）2024 年在《Mental Health in Open Source》中坦白逼近容量极限（"makes me hard to breathe"），靠主动降速与降低个人预期自救。
3. **`新增` 2025–2026 职业去向与核心主线（Vercel + 东京 + Devframe + AI Agent 工程化）**：解除了先验「不确定近一两年去向」的盲区——他在 2022 年底移居巴黎，2025 年 3–4 月移居东京并入读日语学校，随着 NuxtLabs 被收购进入 **Vercel**（主页明确标注 `Working at Vercel / Nuxt`），2025–2026 年主导 **Vite DevTools** 与框架无关底座 **Devframe**（"unplugin for devtools"，兼具 Visual + MCP Agentic 双界面），并集中产出 `skills`、`skills-npm`、`@antfu/design`、`eslint-plugin-slop`、`nuxt-explicit-imports`、`pulls.review` 等一整套 **AI Agent 时代的护栏工具链**。
4. **`新增` 他本人的实证严谨度与反直觉诚实**：面对「显式导入 vs 自动导入谁更适合 AI Coding Agent」这一争议，他没有拍脑袋站队，而是构建了包含 6 组模型/框架、1,080 次运行的 Eval 基准测试，并把「自动导入其实对 Agent 略微更友好」的逆偏好结论直接挂在 `nuxt-explicit-imports` README 顶部的 `WARNING` 里。
5. **`加深`「小积木搭生态 + 造整条工具链」的底层机制（Yak Shaving → Set Theory → Progressive Path → Transparency）**：先验只看到他「做了很多小工具」，一手讲稿与文章揭示了背后的完整方法论闭环：用 **Yak Shaving（且只做到 good enough）** 启动问题 → 用 **集合论（Set Intersection 破圈 + Set Union 抽通用底座）** 规划边界 → 用 **渐进路径（Allow Coexistence 中间态）** 降低迁移阻力 → 遇到隐式复杂性必造 **Inspector 可视化工具** 恢复透明性；甚至连他自己的个人赞助机制（**Sponsorship Forwarding**，因法国 41% 税率损耗改建全额转捐基金）与依赖管理（**pnpm Named Catalogs** 全套工具链）都遵循同一套系统化工程思维。
6. **`加深` 对其「反 Prettier」与「零主版本」立场的精确边界**：他并非盲目反对 Prettier（在文档和 Playground 中长期使用 Prettier），反对的仅是不可关闭的 `printWidth` 强制折行带来的 diff 噪音与审美丧失，由此催生 ESLint Stylistic；同时他已在 2025 年初亲口否定了自己长期坚持的 `v0.x.x` 习惯，提出 **Epoch SemVer**。
