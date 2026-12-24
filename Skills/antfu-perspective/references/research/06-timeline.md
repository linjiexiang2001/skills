# Anthony Fu（antfu）完整时间线与近 12 个月最新动态调研报告（第 6 路）

> **核实截止日期：2026-12-07**  
> **调研范围**：早年求学与成长、开源起步与核心团队履历、思想与工程兴趣的阶段转折，以及 **2024 年底—2026 年 12 月**最新一手动态（居所、雇主/Vercel/VoidZero 合作、Vite DevTools / Devframe / Rolldown / Oxc / pnpm / ESLint / AI Coding / Skills / MCP）。  
> **来源纪律**：严守不使用知乎、微信公众号、百度百科、百度知道；每条核心事实均附来源 URL 及可信度评级（`一手` / `二手` / `存疑`）；无法从一手源核实确切年份或细节者明确标示，绝不臆测。

---

## 一、关键时间节点摘要（速查总表）

| 时间 | 关键事件 / 里程碑 | 阶段主题 | 主要来源 URL & 可信度 |
|---|---|---|---|
| 早年（具体年份未公开） | 中国大陆完成小学至高中教育；自述小学六年级还认不全 26 个英文字母 | 成长起点 | `https://beyondcodefm.com/67b41df8606e5c594031b4e8`（`一手`播客目录）；AsyncTalk Ep.45 本地逐字稿（`一手`） |
| **2015-02** | 注册 GitHub 账号 `@antfu`（`2015-02-28`）；年底发布首个高星小工具 `live-draw`（`2015-12-20`） | 萌芽与练手 | `https://api.github.com/users/antfu`（`一手`）；`https://github.com/antfu/live-draw`（`一手`） |
| **2015-09 — 2019-06** | 就读台湾新北**淡江大学（Tamkang University）**计算机科学学士；获学术一等奖学金（2016-11）、毕业专题奖（2018-06）；大四毕业旅行后萌生分账 App（`BreadSplit`）想法 | 科班本科 + 摄影爱好 | `https://gist.github.com/antfu/ceb04ede6daf195eaf51e32b6aef5d4e`（`一手`）；`https://antfu.me/posts/about-yak-shaving-zh`（`一手`） |
| **2016-07 — 2020-06** | 早期实习与兼职：杭州 Fastfish 实习（2016-07–09，C#.NET）、温州 Lemonapt（2017-07–2019-03，Node/Vue）、台北 Foremost Groups 远程技术顾问（2019-10–2020-06） | 早期工程实战 | `https://gist.github.com/antfu/ceb04ede6daf195eaf51e32b6aef5d4e` 历史版本（`一手`） |
| **2019-05 — 2019-12** | 因分账 App 多语言需求 Fork 做出 **i18n Ally**（`2019-05-05`）；进入台北**国立政治大学（NCCU）**攻读 CS 硕士（HCI 方向，`2019-09`）；年底创立 **VueUse**（`2019-12-14`） | Yak Shaving 引爆开源 | `https://github.com/lokalise/i18n-ally`（`一手`）；`https://github.com/vueuse/vueuse`（`一手`）；`resume.json` 2020 版（`一手`） |
| **2020-02 — 2020-09** | 受邀微软 Ignite Tour Taipei 分享（2020-02）；上海**字节跳动**前端开发实习（2020-06–09）；创立 `type-challenges`（2020-07-23）与 `VueDemi`；毛遂自荐接手 `@vue/composition-api` 并加入 **Vue 核心团队**与 **Vite 核心团队**（2020-09 前） | 跨入核心圈 | `https://antfu.me/posts/binfe-2020-zh`（`一手`）；`resume.json`（`一手`）；`https://github.com/type-challenges/type-challenges`（`一手`） |
| **2021-02 — 2021-04** | 宣布依靠 GitHub Sponsors **全职做开源**（2021-02）；Windi CSS 与 Tailwind JIT 争议后发文致歉反思（2021-03-27）；推出 **Slidev**（2021-04-24） | 全职开源与高速产出 | `https://antfu.me/posts/about-yak-shaving-zh`（`一手`）；`https://antfu.me/posts/reflection-of-speaking-in-public`（`一手`）；`https://github.com/slidevjs/slidev`（`一手`） |
| **2021-06 — 2022-11** | **未完成政治大学硕士学业（辍学转全职开源，精确月份存疑）**；国内数字游民约 1.5 年；**2021-09** 正式全职加入 **NuxtLabs**；接连产出 `unplugin`（2021-07）、`UnoCSS`（2021-09）、`Nuxt DevTools`（2021-10 立项）、`Vitest`（2021-12）与 `Elk`（2022-11） | 生态工具爆发期 | `https://beyondcodefm.com/67b41df8606e5c594031b4e8`（`一手`）；`resume.json`（`一手`）；`https://antfu.me/posts/bonjour-paris`（`一手`） |
| **2022-12 — 2024-11** | **移居巴黎**（2022-12）；完成首次线下大会演讲（2023-02 Vue Amsterdam）；发布 Nuxt DevTools v1（2023-11）、ESLint Stylistic（2023-09）；**2024-03** 发表《开源的心理建设》直面过载；**2024-04** 发起 **Sponsorship Forwarding** 与 ESLint Config Inspector | 巴黎定居、心态校准与资金反哺 | `https://antfu.me/posts/bonjour-paris`（`一手`）；`https://antfu.me/posts/mental-health-oss-zh`（`一手`）；`https://antfu.me/posts/sponsorship-forwarding`（`一手`） |
| **2025-01 — 2025-04** | 连发《Epoch SemVer》《Move on to ESM-only》（推翻双格式旧立场）《Async, Sync, in Between》《Categorize Your Dependencies》；推出 `nuxt-mcp-dev`（2025-03）；**移居日本东京**（2025-03/04）；**VoidZero 与 NuxtLabs 宣布合作共建 Vite DevTools**（2025-04-02，兼职牵头） | 东京新篇、ESM-only 与 Vite DevTools | `https://antfu.me/posts/hello-tokyo`（`一手`）；`https://voidzero.dev/posts/announcing-vite-devtools`（`一手`）；`https://github.com/vitejs/devtools`（`一手`） |
| **2025-07 — 2025-10** | **Vercel 收购 NuxtLabs（2025-07-08）**，随核心团队加入 Vercel；推出 `open-packages-on-npm`（2025-09）；ViteConf Amsterdam 2025 发布 **Vite DevTools**（2025-10-09） | 并入 Vercel 与工具链聚拢 | `https://vercel.com/blog/nuxtlabs-joins-vercel`（`一手`）；`https://github.com/antfu/talks`（`一手`） |
| **2026-01 — 2026-12** | 宣布**暂别大会演讲**；居住地资料更新为**日本岐阜**；密集构建 AI Agent 生态基础设施（`antfu/skills`、`skills-npm`、`ghfs`、`dev-container`、`pulls.review`）；推出通用 **Devframe**（2026-05/09）并重构 **Nuxt DevTools v4**（2026-10）；发布 **`eslint-plugin-slop`**、**`x18n`**（接替 `i18n-ally`）与 **`nuxt-explicit-imports`**（显式导入转向） | AI 时代的显式规范、Devframe 统一与演讲休整 | `https://antfu.me/giving-talks`（`一手`）；`https://antfu.me/posts/pluggable-extensible-playful-devtools`（`一手`）；`https://github.com/antfu/skills`（`一手`）；`https://github.com/x18n-dev/x18n`（`一手`） |

---

## 二、分阶段成长轨迹与思想转折详述

### 第一阶段：早年求学与技术起点（2015–2019）
- **成长与中学背景**：公开资料中他从未披露具体籍贯或出生省市（**存疑 / 未公开**），但在 2025 年 5 月《AsyncTalk》第 45 期播客中明确提及自己「**在中国读到高中**」（本地存档 `asynctalk_ep45_2025-05.txt`，`一手`）；在 2025 年 2 月《代码之外 Beyond Code》第 14 集自述「**六年级还认不全 26 个字母**」（`https://beyondcodefm.com/67b41df8606e5c594031b4e8`，`一手`）。
- **科班 CS 本科 + 摄影社团熏陶**：2015 年 9 月—2019 年 6 月，他在台湾新北**淡江大学（Tamkang University）**攻读计算机科学（资讯工程）学士学位，2016 年 11 月获学业第一名一等奖学金，2018 年 6 月与 10 月分获淡江大学毕业专题竞赛杰作奖与亚东技术学院 Idea Maker 竞赛杰作奖（`https://gist.github.com/antfu/ceb04ede6daf195eaf51e32b6aef5d4e`，`一手`）。在校期间加入了摄影社，奠定了日后对视觉构图与光影的长期兴趣（《Bonjour Paris!》，`https://antfu.me/posts/bonjour-paris`，`一手`；《代码之外》Ep.14，`一手`）。
- **「设计师还是开发者出身」核实**：并非平面或交互设计科班出身，而是**正统 CS 科班 + 早期全栈/后端（C#.NET/ASP.NET、Node.js）实习开发者**出身（2016 杭州 Fastfish 实习、2017–2019 温州 Lemonapt 开发，见 `resume.json` 初版，`一手`）。他的设计能力源于摄影审美、硕士期间接触人机交互（HCI）研究，以及个人做开源工具时因缺少现成资源而「被迫自己画 Logo、做网站、调交互」（《AsyncTalk》Ep.45 逐字稿；《Rewrite in Vite》`https://antfu.me/posts/rewrite-in-vite`，`一手`）。目前他将自己的身份定义为 **“open sourceror and design engineer”**（`https://antfu.me/`，`一手`）。

### 第二阶段：Yak Shaving 引爆与进入核心团队（2019–2020）
- **转折契机（从空想 100 Stars 到解决真实痛点）**：他在《关于 Yak Shaving》（`https://antfu.me/posts/about-yak-shaving-zh`，`2021-05-19`，`一手`）中回忆，大学四年空想「做大家都需要的开源项目」却连 100 Stars 都没拿到；直到大四菲律宾毕业旅行后因记账分账痛苦而开发 `BreadSplit`，在解决自身实际痛点的过程中顺手（Yak Shaving）Fork `think2011/vscode-vue-i18n` 做出 **`i18n-ally`**（`2019-05-05`），并在两个月内收获人生首个 1,000 Stars。
- **VueUse / VueDemi 与进入 Vue / Vite 核心圈**：开发 App 后期适逢 Vue 3 Composition API RFC，他借鉴 `react-use` 抽出 **`VueUse`**（`2019-12-14`），随后发明 **`VueDemi`** 解决 Vue 2/3 双版本库同构；由于 `@vue/composition-api` 仓库 PR 久未合并，他在 Issue 中毛遂自荐参与维护，以此契机加入 **Vue Core Team**，并在 2020 年 9 月前加入 **Vite Core Team** 参与 Code Review（`https://antfu.me/posts/binfe-2020-zh`，`2020-09-26`，`一手`）。
- **硕士学业与「辍学」转折核实**：2019 年 9 月他进入台北**国立政治大学（National Chengchi University）**攻读 CS 硕士（HCI 方向，见 2020 年版 `resume.json`，`一手`），期间兼任 Foremost Groups 技术顾问（2019-10–2020-06），并于 **2020 年 6–9 月在上海字节跳动**产品研发与工程架构部担任前端实习生（负责低代码平台市场与 Playground）。《代码之外 Beyond Code》第 14 集章节明确列出「为什么决定辍学」（`00:50:00` 段落，`https://beyondcodefm.com/67b41df8606e5c594031b4e8`，`一手`），且他在 2022 年 8 月修订 `resume.json` 时删去了政治大学硕士学历条目，仅保留淡江大学学士学位（`一手`）。据此可交叉确认：**他于政大硕士在读期间选择辍学转向全职开源与职业发展**（具体办理退学/休学的确切月份未见书面披露，**存疑**）。

### 第三阶段：全职开源、工具矩阵大爆发与 NuxtLabs（2021–2022）
- **两条支撑全职的路径**：
  1. **2021 年 2 月**：凭借 GitHub Sponsors 宣布开启全职开源维护（见 `about-yak-shaving-zh.md` 所引推文，`一手`），同时在 2020 年底将 `i18n-ally` 的后续维护权移交给 **Lokalise**（`https://github.com/lokalise/i18n-ally`，`一手`）。
  2. **2021 年 9 月**：正式全职加入 **NuxtLabs**（`resume.json`，`一手`），主导将 Vite 深度集成进 Nuxt 3，并孵化了通用插件抽象层 **`unplugin`**（2021-07）。
- **2021 年高产大爆发与风波反思**：
  - 2021 年单年内接连推出 **Slidev**（4 月）、**unplugin**（7 月）、**UnoCSS**（9 月底/10 月）、**Nuxt DevTools**（10 月立项）与 **Vitest**（12 月）。
  - 2021 年 3 月因 Windi CSS 与 Tailwind JIT 公开争论引发社区风波，他随即发表《Reflection of Speaking in Public》（`https://antfu.me/posts/reflection-of-speaking-in-public`，`2021-03-27`，`一手`）诚恳道歉，明确提出「不存在绝对原创的点子，最重要的是恰当致谢灵感来源」，这是他公开沟通风格走向克制温和的重要分水岭。
- **生活状态**：从 2021 年中到 2022 年底，他在中国国内过了约 1.5 年「数字游民」生活（`https://antfu.me/posts/bonjour-paris`，`一手`）。

### 第四阶段：移居巴黎、工程规范收敛与心理校准（2022-12 — 2024）
- **移居巴黎与线下登场**：2022 年 12 月移居梦想城市法国巴黎（《Bonjour Paris!》，`2022-12-10`，`一手`）；2023 年 2 月在 Vue Amsterdam 完成人生首次线下大会演讲（`https://github.com/antfu/talks`，`一手`）。期间推出去中心化社交客户端 **Elk**（2022-11 起）、发布 **Nuxt DevTools v1.0**（2023-11），并于 2023 年 9 月联合发起 **ESLint Stylistic**，推动 ESLint 接管格式化并淘汰 Prettier。
- **速度与规模的反思（2024）**：2024 年 3 月发表《开源的心理建设》（`https://antfu.me/posts/mental-health-oss-zh`，`一手`），剖析自己在「速度—规模—品质」铁三角下长期追逐高产反馈、自我期望过高导致的内在焦虑与潜在倦怠，明确决定**放慢节奏、投入中长期精细打磨**。
- **生态反哺倡议**：2024 年 4 月发表《Initiative on Sponsorship Forwarding》（`https://antfu.me/posts/sponsorship-forwarding`，`一手`），创立 **Anthony Fu Fund**（Open Collective），将自己收获的赞助二次分发给默默无闻的下游依赖作者。

---

## 三、最近 12–24 个月关键动态（2024 年底—2026 年 12 月）

> 核实截止日期：**2026-12-07**。所有仓库日期与博客发布日期均通过 GitHub API 与原始页面源码直接核实。

### 1. 居所迁徙：巴黎 → 东京 → 岐阜
- **移居日本东京（2025-03 / 2025-04）**：2025 年 4 月 8 日发表双语长文《Hello Tokyo! / おはよう、東京！》（`https://antfu.me/posts/hello-tokyo`，`一手`），记录自己在 2025 年 3 月中旬离开居住两年的巴黎、搬到东京（恰逢三月罕见大雪与樱花季），并入读日语学校兼参加 `v-tokyo` 等本地聚会。
- **最新所在地标注为日本岐阜（2025 末—2026）**：截至 2026 年 12 月，他的 GitHub 个人资料（`https://github.com/antfu`）以及部分团队档案的 `location` 已更新为 **`Gifu, Japan`（日本岐阜）**（`一手`），但 `antfu.me/giving-talks` 页面仍保留 `Tokyo, Japan`。具体何时以及为何从东京迁往岐阜未见公开博文说明（**迁移细节未公开**）。

### 2. 组织角色与雇主变化：VoidZero 合作 & NuxtLabs 并入 Vercel（极重要核实）
- **2025-04-02｜VoidZero × NuxtLabs 合作共建 Vite DevTools**：VoidZero 与 NuxtLabs 联合宣布打造跨框架通用的 **Vite DevTools**，Anthony Fu 以**兼职（part-time）**身份牵头开发（`https://voidzero.dev/posts/announcing-vite-devtools`，`一手`），核心仓库 `https://github.com/vitejs/devtools` 建于 `2025-04-10`。
- **2025-07-08｜Vercel 收购 NuxtLabs，Anthony Fu 加入 Vercel**：Vercel 官方博客发布 *NuxtLabs joins Vercel*（`https://vercel.com/blog/nuxtlabs-joins-vercel`，`datePublished: 2025-07-08`，`一手`），明确列出 **Anthony Fu** 与 Sébastien Chopin、Daniel Roe、Pooya Parsa 等 Nuxt 核心团队成员一并加入 **Vercel**。
  - **事实纠偏**：部分 2025–2026 年第三方检索聚合文章误称其「就职于 VoidZero」；根据其本人主页 `https://antfu.me/`（`Working at Vercel / Nuxt`）、GitHub 资料（`@vercel | @nuxt`）以及 2026 年 9 月博文《Pluggable, Extensible, and Playful DevTools》自述（*"When I joined Vercel and started working on Vite DevTools..."*），**他的全职雇主身份是 Vercel（负责 Nuxt 与通用前端工具链），与 VoidZero 属于跨公司开源合作关系**（`一手`）。

### 3. 主力技术项目演进（2025–2026）
1. **Vite DevTools → Devframe → Nuxt DevTools v4（全生态通用 DevTools 统一）**
   - **2025-07 至 2025-10**：先后在深圳 VueConf China、阿姆斯特丹 ViteConf 2025（`2025-10-09`）、东京 VueFes 2025 正式演示 **Vite DevTools**（`https://github.com/antfu/talks`，`一手`），并配套写出树状分析可视化库 `nanovis`（`2025-03-13`）。
   - **2026-05 至 2026-09**：创立 **`devframes/devframe`**（`2026-05-07`），并于 2026 年 9 月 16 日发表长文《Pluggable, Extensible, and Playful DevTools》（`https://antfu.me/posts/pluggable-extensible-playful-devtools`，`一手`），将 DevTools 抽象为类似 `unplugin` 的「**一次定义、多端挂载**」通用标准（可运行于 Vite、Nuxt、Next.js、独立 CLI、静态报告乃至 AI Agent MCP 服务）。
   - **2026-10-28**：在 Nuxt 官方博客发表《Nuxt DevTools v4》（`https://nuxt.com/blog/devtools-v4`，存档于本地 `external-nuxt-49.devtools-v4.md`，`一手`），宣布基于 **Devframe + Vite DevTools** 完全重写 Nuxt DevTools v4，使 Vitest、Rolldown、Oxlint 与 Vue DevTools 生态直接互通。
2. **Rolldown / Oxc / tsdown 与 pnpm 工程链全面升级**
   - **Rolldown & Oxc 立场**：在 2025 年 5 月《AsyncTalk》Ep.45（`一手`）中系统解释 Vite 为何需要 **Rolldown**（基于 **Oxc**）：旨在以 Rust 单一底层同时替代开发时的 esbuild/SWC 与构建时的 Rollup，彻底消除 dev/prod 行为不一致。2025–2026 年他自己的新项目脚手架（`antfu/skills/skills/antfu/SKILL.md` 2026-09-30 版，`一手`）已将 **`tsdown`**（基于 Rolldown + Oxc 的库打包器）列为标准构建命令（`"build": "tsdown"`）。
   - **pnpm Catalogs 与 OIDC 发包**：在《Categorize Your Dependencies》（`2025-04-28`，`https://antfu.me/posts/categorize-deps`，`一手`）及 2026 年 `SKILL.md` 中大力推广 **pnpm 命名 Catalog**（`prod` / `inlined` / `dev` / `frontend`），并于 `2025-09-23` 推出 `open-packages-on-npm` 推动 **npm Trusted Publishing (OIDC)** 免密钥发包。
   - **`@antfu/eslint-config` 与《Move on to ESM-only》**：
     - **2025-02-05**：发表《Move on to ESM-only》（`https://antfu.me/posts/move-on-to-esm-only`，`一手`），**推翻自己 2021 年「双格式兼容」旧立场**，认为 Vite 与 Node.js `require(esm)` 等生态已成熟，倡导全面迈向纯 ESM。
     - **2026-09 至 2026-10**：`@antfu/eslint-config` 迭代至 **v10.0.0**（`2026-10-23`，GitHub Releases，`一手`），正式加入 **`antislop: true`** 开关与 `pnpm: true` Catalog 校验规则。
3. **2026 年 i18n 工具重启与新实验**
   - **`x18n`（`2026-10-15`）**：发布 `https://github.com/x18n-dev/x18n`（截至 2026-12-07 已获 766 Stars，`一手`），明确将其定位为 `i18n-ally` 的精神继任者——用一套跨框架核心引擎同时驱动 CLI、LSP、VS Code、Zed、Vite/Nuxt DevTools 与 AI Agent。
   - **跨界趣味与端侧实验（2026-10 至 2026-11）**：推出日语自动振假名字体 **`Furifont`**（`2026-10-12`）、端侧 WebGPU 图标词预测 **`gpu-icons-search`**（`2026-11-20`）以及端侧景深视差组件 **`img-auto-parallax`**（`2026-11-30`，一周内收获 932 Stars，`一手`）。

### 4. AI Coding / Agent / Skills / MCP 态度演变与新表态（2025 初 → 2026 末）
这是近 24 个月他变化最剧烈也最具观察价值的维度：
- **2025 年初的谨慎观察期**：2025 年 4 月《Web Worker》第 73 期中对 AI 写代码与 MCP 仍持保留甚至吐槽态度（「AI 写代码靠不靠谱？我选择手动优雅」「MCP 理想很丰满，现实很骨感」，`https://www.xiaoyuzhoufm.com/episode/67ed46f0f9578163d6a247ac`，`一手`）；同年 3 月尝试 `nuxt-mcp-dev`（`2025-03-11`）和 `shiki-stream`（`2025-02-17`）。
- **2026 年的深度拥抱、规范化与「反魔改」转向**：
  1. **构建 Agent Skills 基础设施**：2026 年 1 月底连续上线 **`antfu/skills`**（`2026-01-28`，6,120+ Stars）、`skills-cli`、`skills-npm`（后并入 `vercel-labs/skills` 的 `skills sync`），9 月推出 **`@antfu/skills`**（`skills-pack`），把自己的代码结构、PR 评审（`antfu-review`）、消融精简（`antfu-simplify`）、提问对齐（`antfu-query`）与依赖升级（`antfu-upgrade-deps`）固化为可被 Coding Agent 同步读取的 `SKILL.md`；并开发 **`ghfs`**（`2026-03`）、**`intentracker`**（`2026-04`）、**`pulls.review`**（`2026-09`）与安全沙盒 **`dev-container`**（`2026-10`）。同时他在《Pluggable, Extensible, and Playful DevTools》（2026-09）中坦承：**LLM 极大地加快了他探索和验证 Devframe 架构设计的速度**（`一手`）。
  2. **推出 `eslint-plugin-slop` 防御 AI 垃圾代码（2026-09-02）**：针对 AI 编程带来的套路化冗余代码、长破折号（em-dash）与显式 `any` 等特征推出专用 ESLint 插件，并在个人规范中强制要求开启 `antislop: true`（`https://github.com/antfu/eslint-plugin-slop`，`一手`）。
  3. **重大哲学转向——从「隐式自动导入」回归「显式导入」（2026-09 — 2026-11）**：在 `antfu/skills/skills/antfu/SKILL.md`（`2026.09.30`）与 `antfu/nuxt-explicit-imports`（`2026-11-16`）中，他明确主张 **“Favor explicit, traceable code over implicit 'magic'”**，建议新建 Nuxt/Nitro 项目关闭 auto-imports（`autoImport: false` / `components.dirs: []`），让人类与 Agent 无需运行工具链即可直接追踪每个符号来源；但他也极其诚实地在 `nuxt-explicit-imports` README 中注明：在其小型基准评估里，Coding Agent 使用 auto-imports 反而略微节省 token 且出错率相近，需进一步真实场景验证（`https://github.com/antfu/nuxt-explicit-imports`，`一手`）。

### 5. 社区公共动作：演讲休整与资金转发
- **2026 年暂停公开演讲**：在 2025 年高密度完成 7 场演讲后，他在 `https://antfu.me/giving-talks` 挂出明确提示：`I am currently taking a break on giving talks.`（`一手`），`antfu/talks` 仓库演讲记录亦停留在 `2025-10-25`。
- **Ecosystem Sponsorship Forwarding 持续运行**：2026 年 8 月 25 日发布持续更新清单 `https://antfu.me/posts/ecosystem-sponsorship-forwarding`（`一手`），记录 2025–2026 年通过 Anthony Fu Fund 向数十位基础设施贡献者（如 `oxc-inspector`、`npmx.dev`、`e18e`、`Vite DevTools`、`Slidev`、`ESLint Stylistic`、`alien-signals` 等）转发赞助的具体金额与缘由。

---

## 和先验不一样的地方

1. **推翻** — **以为他只是「一直顺风顺水、产出不停的开源超人」，但实际存在公开危机反思与主动降速休整**：
   - 2021 年 3 月因 Windi CSS / Tailwind JIT 公开争论引发社区风波并专门发文致歉（《Reflection of Speaking in Public》）；
   - 2024 年 3 月发表《开源的心理建设》坦承「速度—规模—品质」铁三角压力与潜在倦怠，主动放缓步调；
   - 2026 年在 `antfu.me/giving-talks` 正式宣布**暂停线下技术大会演讲**，把精力收拢回深度编码与基础设施重构。
2. **推翻** — **以为他始终是「隐式魔法 / 自动导入（unplugin-auto-import）」与「ESM/CJS 双格式」的坚定代言人，但 2025–2026 年发生两次显性原则反转**：
   - **模块格式**：从 2021 年主张双格式兼容（`Ship ESM & CJS in one Package`）转为 2025 年 2 月发文正式推动全面迁移 **ESM-only**；
   - **显式性 vs 隐式魔法**：2026 年 9–11 月在 `antfu/skills` 与 `nuxt-explicit-imports` 中明确转向 **“Favor explicit, traceable code over implicit 'magic'”**，建议新 Nuxt 项目关闭自动导入并禁用默认新增路径别名，以提升人类与 AI Agent 的代码可追踪性（同时实测坦承小样本 eval 尚不足以证明显式导入对 Agent 绝对更优）。
3. **加深** — **早期「是否有设计背景」的模糊认知被完全坐实**：
   - 先验仅猜测「可能有设计背景」；一手简历史与播客证实他**并非科班设计师**，而是大陆高中后赴台读**淡江大学 CS 本科（2015–2019）**、入读**政大 CS 硕士（HCI 方向，后辍学全职开源）**、且做过 C#.NET / Node.js / 字节跳动低代码前端实习的工程师；其强审美来自摄影爱好、HCI 研究以及做开源时「被迫兼任产品设计师」的自学打磨。
4. **加深** — **精确厘清了 NuxtLabs / Vercel / VoidZero 的三角关系，排除了二手传闻混淆**：
   - 先验不确定他当前公司与赞助结构；一手事实核实为：**2021-09 加入 NuxtLabs → 2025-04-02 与 VoidZero 合作兼职牵头 Vite DevTools → 2025-07-08 随 NuxtLabs 被 Vercel 收购而全职加入 Vercel**（`Working at Vercel / Nuxt`），并非 VoidZero 雇员。
5. **新增** — **补全此前完全不在先验中的早年履历与地理迁徙链条**：
   - 早年实习（Fastfish 杭州、Lemonapt 温州、Foremost 台北、字节跳动上海低代码团队）与政大硕士辍学经历；
   - 完整的跨国迁徙轨迹：**台湾求学（2015–2020/21）→ 中国数字游民 1.5 年（~2021-06–2022-12）→ 巴黎（2022-12–2025-03）→ 东京（2025-03/04）→ 当前 GitHub 标注为日本岐阜（Gifu, Japan）**。
6. **新增** — **补全 2025–2026 年 AI Coding 与新一代工具链的全景矩阵**：
   - 从 2025 年初对 AI 写代码/MCP 持审慎吐槽态度，跃迁为 2026 年全面构建 Agent 生态基础设施（`antfu/skills`、`skills-npm`、`ghfs`、`intentracker`、`pulls.review`、`dev-container`），并同时用 **`eslint-plugin-slop`** 对冲 AI 垃圾代码；
   - 工具链上从 Vite DevTools 进一步抽象出跨框架、跨宿主、面向 Agent 的 **`Devframe`**（驱动 Nuxt DevTools v4），用 **`x18n`** 重启接替早年代表作 `i18n-ally`，并以 **`tsdown`**（Rolldown + Oxc）+ **pnpm Catalogs** + **npm OIDC** 刷新现代 JS 库开发标配。
