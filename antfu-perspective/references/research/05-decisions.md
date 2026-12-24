# 第 5 路深度调研：Anthony Fu (antfu) 的重大决策与实际行动

> 调研范围：聚焦可核验的过去时行动、历史处境、备选方案、实际结果、前后改口/失败/交接记录及一手原话。
> 来源约束：全部采用一手博客/代码仓库/官方公告/公开播客文字稿，不含知乎、微信公众号、百度百科、百度知道。
> 事实分层约定：每条均明确标注 **「他做的 / 他说的 / 别人说他的 / 我推断的」** 与来源可信度。

---

## 一、职业与开源路径选择（6 件）

### 1. 毕业旅行记账 App 失败，却以“Yak Shaving”切入开源（2019–2020）

- **时间**：2019 年 5 月 – 2020 年中
- **当时处境与可选项**：2015 年 9 月至 2019 年 6 月他在台湾淡江大学（Tamkang University）攻读计算机科学学士，2019 年 9 月起进入国立政治大学（NCCU）攻读计算机科学硕士。大四与同学赴菲律宾毕业旅行后，因台币、美元、菲律宾比索多币种换算复杂，众人想做一个旅行 AA 记账 App；同时需借助学校外语系同学做多语言翻译，且恰逢 Vue 3 Composition API RFC 推出。可选项：（A）手工编辑 JSON 并只按传统 Vue 2 Options API 把 App 先做完；（B）停下业务去造辅助工具。
- **他做的**：
  1. 联系 `think2011/vscode-vue-i18n` 原作者获得 Fork 许可，于 2019 年 5 月创建 `i18n-ally`，把只支持 `vue-i18n` 的小插件扩展为可视化多框架国际化扩展。
  2. 在 App 尝试 Vue 2 的 `@vue/composition-api` 插件时，受 `react-use` 与 `u3u/vue-hooks` 启发，抽出通用组合式函数发布 **VueUse**。
  3. 与此同时，2020 年 6 月至 9 月他在上海字节跳动（产品研发与工程架构部）担任前端开发实习生（此前还曾任 Foremost Groups 技术顾问至 2020 年 6 月）。
- **结果**：原定要做的毕业旅行记账 App **彻底失败/未做成**；但两个“不务正业”造出的工具（`i18n-ally` 与 `VueUse`）成了他开源生涯的基石。*(注：他早期个人简历记录了 2019 年 9 月入学政大硕士，但公开一手材料中未见关于硕士是否毕业或正式退学的明确文字说明，此处不作臆测。)*
- **他说的**（原文）：
  > *"In the end, our App didn't work out, but I gained a lot of valuable experience solving problems and working on open source projects along the way."*
  > *"The difference is that the four years I was thinking about how to make something that other people wanted, but later I was solving the actual problems that I encountered."*
- **我推断的**：这次“主项目流产、副产物爆红”直接定型了他日后“以解决自身痛点（Yak Shaving）驱动工具立项”的行动模式。
- **来源与可信度**：
  - [About Yak Shaving — antfu.me](https://antfu.me/posts/about-yak-shaving)（可信度：**高**，本人一手长文）
  - [Enjoy the Vue #62 Transcript](https://enjoythevue.io/episodes/62)（可信度：**高**，播客文字稿）
  - [antfu/i18n-ally GitHub Repo](https://github.com/antfu/i18n-ally)（可信度：**高**，仓库创建时间 `2019-05-05`）

---

### 2. 在 `vuejs/composition-api#343` 主动请缨接管维护并进入 Vue 核心团队（2020-05–07）

- **时间**：2020 年 5 月 – 7 月
- **当时处境与可选项**：`VueUse` 为兼顾 Vue 2 与 Vue 3，底层依赖 `@vue/composition-api`（Vue 2 的 Composition API 移植插件）。但 Vue 3 处于 Alpha/Beta 快速迭代期，`@vue/composition-api` 长期无人响应维护、API 规格出现偏差，他提交的 PR 搁置数周乃至数月无人合并。可选项：（A）放弃 Vue 2 支持或私下 Fork 维护；（B）直接向官方仓库申请接管维护权。
- **他做的**：
  1. **2020 年 5 月 31 日**，在 `vuejs/composition-api#343` 开启标题为 *“Volunteer to help maintaining this project”* 的 Issue，列举自己过往贡献并 `@yyx990803`（尤雨溪）等人主动请缨接管维护。
  2. 为彻底解决双版本库作者维护两套分支的痛苦，**2020 年 7 月 1 日**发布 **`vue-demi`**，利用 npm `postinstall` 钩子自动检测用户环境的 Vue 版本并重定向导出，使单一代码库可同时支持 Vue 2 和 Vue 3。
- **结果**：尤雨溪在 Issue 提交不到两小时后回复 *“This is great, thank you @antfu! I've sent an invite.”*，Anthony Fu 由此正式加入 Vue 核心团队；`vue-demi` 随后被 `Pinia` 等生态核心库采用（直到 2023 年底 Vue 2 EOL 后才逐步功成身退）。
- **他说的**（原文）：
  > *"My pull request didn't get merged... I was angry at first. Then I think that there is open source, there's no one's duty to do this. I think, maybe I can try this, so I create an issue and saying that I'm volunteer to maintain this project."*
- **别人说他的**（尤雨溪原话）：
  > *"This is great, thank you @antfu! I've sent an invite."*
- **我推断的**：`VueUse` 并非他“接手”他人项目（系他本人从零创立）；**他真正意义上“主动接管”的第一个关键基础设施是 `@vue/composition-api`**，且这种“上游停摆→先提 PR→再发 Issue 请缨接管”的策略后来又在 `Shiki` 上重演。
- **来源与可信度**：
  - [vuejs/composition-api#343](https://github.com/vuejs/composition-api/issues/343)（可信度：**高**，GitHub 一手 Issue 与评论）
  - [Make Libraries Working with Vue 2 and 3 — antfu.me](https://antfu.me/posts/make-libraries-working-with-vue-2-and-3)（可信度：**高**，本人博文）
  - [Enjoy the Vue #62 Transcript](https://enjoythevue.io/episodes/62)（可信度：**高**）

---

### 3. 靠 GitHub Sponsors 转入全职开源，半年后加入 NuxtLabs（2021-02 & 2021-09）

- **时间**：2021 年 2 月 & 2021 年 9 月
- **当时处境与可选项**：结束字节跳动实习后，他在中国大陆过了约一年半的“数字游民”生活。2021 年初因 `i18n-ally`、`VueUse`、`Vitesse`、`vite-plugin-windicss` 等走红，社区赞助开始覆盖基本生活。可选项：（A）进入传统互联网公司担任常规前端工程师；（B）仅靠个人赞助独立维生；（C）加入以开源为核心业务的团队。
- **他做的**：
  1. **2021 年 2 月**，公开宣布通过社区赞助开启全职开源开发与维护。
  2. **2021 年 9 月**，接受 Nuxt 作者 Sébastien Chopin（`@Atinux`）邀请，正式全职加入法国开源公司 **NuxtLabs**，首项工作便是研发打通 Vite / Webpack / Rollup / Nuxt 的统一插件层 **`unplugin`**，并全面推动 Vite 集成进 Nuxt 3（与 Pooya Parsa 协作开发开发期 SSR 方案 `vite-node`）。
- **结果**：从“靠赞助勉强独立”过渡到“企业全薪支持全职开源”，随后一年内连续高密度孵化出 Slidev、UnoCSS、Vitest。
- **他说的**（原文）：
  > *"The creator of Nuxt, Sebastian, reach me out and say, 'Yeah, I see your work is looking great. What do you think to join Nuxt, to work on Nuxt?' ... Basically after joining Nuxt, I'm still doing quite similar to what I used to do, which is now I get paid, which is really great to work on things I enjoy."*
- **来源与可信度**：
  - [About Yak Shaving — antfu.me](https://antfu.me/posts/about-yak-shaving)（可信度：**高**，引用 2021-02 推特公告 `1362676666221268995`）
  - [Journey with Icons Continues — antfu.me](https://antfu.me/posts/journey-with-icons-continues)（可信度：**高**，2021-09-10 提及刚加入 NuxtLabs）
  - [PodRocket: Vitest and VueUse](https://podrocket.logrocket.com/vitest-and-vueuse)（可信度：**高**，访谈文字稿）

---

### 4. 从中国数字游民移居巴黎，两年后再移居东京（2022-12 & 2025-03）

- **时间**：2022 年 12 月 & 2025 年 3–4 月
- **当时处境与可选项**：在中国做了 1.5 年数字游民后，虽然每天醒在不同城市很新鲜，但高频辞别与反复适应新环境带来明显消耗；2022 年末疫情趋缓、NuxtLabs 在法国，提供了长期定居欧洲的机会。两年后的 2025 年初，他又想趁年轻实现 2018 年访日时埋下的“在日本生活”目标。可选项：继续留在欧洲深耕技术大会社交圈，或克服跨时区与语言重新搬家。
- **他做的**：
  1. **2022 年 12 月**，在 NuxtLabs 协助下正式移居巴黎，于 2023 年 2 月在 Vue Amsterdam 完成人生首次线下公开演讲。
  2. **2025 年 3 月**，再次在 NuxtLabs 支持下从巴黎移居日本东京（曾短暂在岐阜与东京之间），并报名兼职日语学校重回学生身份，定期参加 `v-tokyo`、`PHP x Tokyo` 等线下 Meetup。
- **结果**：欧洲两年深刻改变了他从高中延续下来的“亚洲式高压内卷”作息（开始在周末强迫自己停工休息）；但同时，他也公开承认离开巴黎的很大现实原因之一是法语太难学不进去。
- **他说的**（原文）：
  > *"Before coming to France, I was a digital nomad for 1.5 years in China... You got to get familiar with the new environment every day, and meet new friends but also need to say goodbye very soon."*
  > *"我是一个非常卷的人...开始做开源之后其实我也是非常想要去追求成功的...可能会做到半夜凌晨几点或者做到天亮都有可能。去了欧洲之后呢会觉得说好像的确每天过好自己的生活其实也很重要，所以我后来就是开始说周末给自己放假..."*
  > *"最不想（留在法国的理由）的话可能是法语吧...我觉得他的语法真的是太糟糕了。"*
- **来源与可信度**：
  - [Bonjour Paris! — antfu.me](https://antfu.me/posts/bonjour-paris)（可信度：**高**，2022-12-10）
  - [Hello Tokyo! — antfu.me](https://antfu.me/posts/hello-tokyo)（可信度：**高**，2025-04-08）
  - [AsyncTalk EP45 文字稿](https://asynctalk.com/posts/ep45)（可信度：**高**，2025-05-19）

---

### 5. 发起 Anthony Fu Collective，建立 100% 赞助转发机制（2024-04）

- **时间**：2024 年 4 月 20 日起（持续更新至 2026 年 8 月）
- **当时处境与可选项**：前端高曝光作者与框架容易拿到赞助，而大量隐身底层的依赖作者得不到资金支持（他引用 `xz/liblzma` 安全事件说明风险）。GitHub Sponsors 长期未实现社区呼声最高的“赞助转发”功能；若靠他个人提现后再转赞助他人，他在法国适用约 **41%** 税率，经过两次个人所得税扣减，下游维护者最终只能拿到原金额的 **34.81%**，且有数月延迟。可选项：（A）只口头呼吁大家去赞助上游；（B）自掏税后收入小额转发；（C）另设独立公共基金绕过个人双重征税。
- **他做的**：
  1. 2024 年 4 月 20 日在 Open Source Collective 宿主下创立个人基金 **Anthony Fu Collective**（`opencollective.com/antfu`，10% 平台手续费，同宿主内部转发零手续费）。
  2. 明确划清双平台用途：GitHub Sponsors 支持他个人工作，Open Collective **个人一分不取**（仅极少数域名/托管报销），100% 按月公开分配给底层依赖与开源协作者。
  3. 在活页报告中持续公示每一笔拨款（2024–2026 年已资助 `pnpm`、`Iconify`、`esm.sh`、`e18e`、`MSW`、`ESLint`、`typescript-eslint`、`unified`、`SVGO`、`CSSTree`、`libvips`、Steven Levithan、Hiroki Osame/`tsx`、Johnson Chu/Volar、以及 UnoCSS/Slidev/VueUse/Vite DevTools/`npmx.dev` 核心协作者等）。
- **他说的**（原文——含罕见的自我解剖）：
  > *"The main difference is that I won't take the funds for myself... All the funds will be redistributed to the dependencies and contributors."*
  > *"To be completely honest and transparent, yes, I couldn't say I am not doing this 100% selflessly... I do undeniably have vanity and ego due to my human nature, and I am not ashamed to admit it. I do care about my reputation and influence to some extent."*
- **来源与可信度**：
  - [Initiative on Sponsorship Forwarding — antfu.me](https://antfu.me/posts/sponsorship-forwarding)（可信度：**高**，2024-04-20）
  - [Ecosystem Sponsorship Forwarding — antfu.me](https://antfu.me/posts/ecosystem-sponsorship-forwarding)（可信度：**高**，living post 更新至 2026-08-25）

---

### 6. 随 NuxtLabs 整体并入 Vercel（2025-07）

- **时间**：2025 年 7 月 8 日
- **当时处境与可选项**：NuxtLabs 长期作为独立商业公司雇佣并供养 Nuxt、Nitro 与多位全职开源核心维护者（含 Sébastien Chopin、Daniel Roe、Pooya Parsa、Anthony Fu），面临商业化产品（Nuxt Studio / Nuxt UI Pro / NuxtHub）与全职开源投入之间的资金平衡压力。
- **他做的**：随 NuxtLabs 核心开源团队整体加入 **Vercel**，将其个人主页首行签名更新为 `Working at Vercel / Nuxt`，继续全职投入 Nuxt、Vite DevTools 与 Vue/Vite 开源生态工具研发。
- **结果**：Nuxt 与 Nitro 保持 MIT 开源与独立治理，原本付费的 Nuxt Studio MDC、Nuxt UI Pro 与 NuxtHub Admin 随后转为免费开源；Anthony Fu 个人在继续保留东京远程工作自由度的同时，获得了更大规模的基础设施资源背书。
- **别人说他的**（Vercel CEO Guillermo Rauch 官方公告）：
  > *"Led by Sebastien Chopin, original creator of Nuxt, NuxtLabs has funded and employed many of the team behind Nuxt and Nitro, including Daniel Roe, Pooya Parsa, and Anthony Fu."*
- **来源与可信度**：
  - [NuxtLabs joins Vercel — vercel.com](https://vercel.com/blog/nuxtlabs-joins-vercel)（可信度：**高**，2025-07-08 官方公告）
  - [antfu.me 首页源码 `pages/index.md`](https://github.com/antfu/antfu.me/blob/main/pages/index.md)（可信度：**高**）

---

## 二、技术路线与产品决策（7 件）

### 7. 从力挺 WindiCSS、抵制 Tailwind Labs 到 7 个月后自研 UnoCSS（2021-03 → 2021-10）

- **时间**：2021 年 3 月（Windi 争议）→ 2021 年 9–10 月（自研 UnoCSS）
- **当时处境与可选项**：
  - *第一阶段（2021 初）*：Vitesse 模板默认用 Tailwind CSS，但在 Vite 下生成数 MB CSS 严重拖慢启动和 HMR。他发现 `@voorjaar` 从零重写的按需原子化库 Windi CSS 后，为其写出 `vite-plugin-windicss`，提速 20–100 倍，并加入 Windi 核心团队。2021 年 3 月 Tailwind Labs 推出官方 JIT 引擎时未提及或致谢 Windi CSS（而此前 Adam Wathan 曾致电 Anthony 询问 Windi 原理），Anthony 于 3 月 15–18 日公开发文批评并表态 **“不再使用 Tailwind Labs 任何产品”**。
  - *第二阶段（2021 年 10 月）*：尽管他当时承诺会继续深耕 Windi CSS，但在高频使用中反复遇到两个根架构痛点：（1）为了兼容 Tailwind，Windi 被迫沿用复杂的 Tailwind 插件配置 API 与自定义 AST 解析器，写一条自定义 rule 的代码比生成的 CSS 还长；（2）全局 Preflight 样式重置在混用其他 UI 库或组件库时频繁冲突。可选项：继续等 Windi CSS v4 重构，或推翻历史包袱自己重写底层引擎。
- **他做的**：
  1. 2021 年 9 月底（国庆假期期间）创建 `unocss/unocss`（`2021-09-30`），10 月 26 日发表《Reimagine Atomic CSS》。
  2. 做出三项激进减法：**不做预设框架，只做零核心工具类的纯引擎**；**砍掉 AST 解析与独立文件系统监听**，改为直接字符串拼接+激进缓存，并复用 Vite `transform` 钩子单遍扫描模块图；**默认移除 Preflight**，允许用不到 100 行代码通过 Preset 实现 Attributify Mode 与纯 CSS 图标（`@unocss/preset-icons`）。
- **结果与前后态度变化**：基准测试中 UnoCSS 比 Windi CSS（v3.1.9）和 Tailwind JIT（v3.0-alpha.1）快约 **200 倍**。尽管他在 2021 年 10 月曾表态“无意替代 Windi CSS 或 Tailwind，不建议老项目全量迁移”，但实际上 UnoCSS 迅速成为 Windi CSS 的事实替代者；2023 年春 Windi CSS 团队因人手不足宣布 **Sunset（停止新功能开发）**，并官方推荐新项目迁移到 UnoCSS 或 Tailwind。
- **他说的**（原文）：
  > *"all I know is that I will not use any products from Tailwind Labs anymore."*（2021-03）
  > *"The code to generate the CSS is even longer than the outcome... UnoCSS is an engine instead of a framework because there are no core utilities... It's not designed to be a replacement of Windi CSS or Tailwind (consider waiting for Windi CSS v4)."*（2021-10）
- **来源与可信度**：
  - [Windi CSS and Tailwind JIT — antfu.me](https://antfu.me/posts/windicss-and-tailwind-jit)（可信度：**高**，2021-03-18）
  - [Reimagine Atomic CSS — antfu.me](https://antfu.me/posts/reimagine-atomic-css)（可信度：**高**，2021-10-26）
  - [Windi CSS is Sunsetting — windicss.org](https://windicss.org/posts/sunsetting.html)（可信度：**高**）

---

### 8. 为逃避做 PPT 而立项 Slidev，随后主动切入“会议驱动的维护模式”（2021-04 → 2022）

- **时间**：2021 年 4 月立项，2022 年初明确收缩为维护模式
- **当时处境与可选项**：2021 年频受邀做 Vue 3 演讲，用 Keynote/PowerPoint/Google Slides 贴代码和高亮时只能截图或靠半透明遮罩块手动挪动位置（改一行代码就得重做全部遮罩）；Reveal.js 充斥繁琐 HTML，Marp 无法嵌入可交互 Vue 组件。可选项：继续用 Keynote 硬拼，或基于刚熟手的 Vite + Vue 3 造一套开发者幻灯片工具。
- **他做的**：2021 年 4 月做出 **Slidev**，以 Markdown 写内容、UnoCSS 写样式、复用 Vite HMR WebSocket 实现演讲者视图与手机远程控制，并内建浏览器端分屏/人像同框录制（甚至是因为逃避写演讲稿本身而顺手给 Slidev 加功能）。
- **结果与节奏控制**：Slidev 成为开发者社区最受欢迎的演示工具之一（近 5 万 Star）；但早在 2022 年 2 月 JS Party 访谈中，他便清醒地拒绝继续无限堆功能，主动把它转入**维护模式**，日常迭代逐步交由 `@KermanX`、`@tonai` 等团队成员负责。
- **他说的**（原文）：
  > *"This project comes from my - kind of like excuse to escaping from preparing slides... So when I'm tired to prepare notes, I will go back to the code of the Slidev tool, adding more features to it..."*
  > *"Basically, in current stage I would think it will be into maintenance mode, I think. Basically, you'll see me back to working on it when I'm starting to prepare another talk."*
- **来源与可信度**：
  - [JS Party #214 Transcript — Changelog](https://changelog.com/jsparty/214)（可信度：**高**，2022-02-17 录制）
  - [Mental Health in Open Source — antfu.me](https://antfu.me/posts/mental-health-oss)（可信度：**高**）

---

### 9. 4 小时写出 Vitest 原型，采取“先对 Sponsors 私有内测再开源”（2021-12）

- **时间**：2021 年 12 月 – 2022 年初
- **当时处境与可选项**：Vite 核心团队双周会议讨论“如何向 Vite 用户推荐单元测试工具”时陷入僵局：Jest 缺少原生 ESM 与异步转换支持，强行配合 Vite 必须维护两套配置与插件链；Cypress 等 E2E 工具又太重、拖慢 CI。此时 Anthony 刚在帮 Nuxt 3 解决开发期 SSR 时做出 `vite-node`（通过 Vite 转译模块后直接在 Node 中求值）。可选项：（A）硬着头皮给 Jest 写兼容层；（B）用 Mocha + 拼装库凑合；（C）基于 `vite-node` 从头打造 Vite 原生测试运行器。
- **他做的**：
  1. 当 Patak 在会议记录里写下 `Vitest?` 后，Anthony 散会后立即在 npm 抢注了当时仍空闲的 `vitest` 包名，**消失 3–4 小时**，基于 `vite-node` + `jest-snapshot` + `chai` + 自写 `jestcompat`（仅五六个兼容函数）跑通了第一个原型，并用 `VueUse` 测试集做 dogfooding 验证。
  2. **关键产品策略**：原型跑通后他**没有立即公开开源**，而是先放在私有仓库中**仅向 GitHub Sponsors 开放早期访问**（Simultaneous Sponsor-early-access / closed beta），同时拉入 Svelte、Solid 等多框架维护者提前测通跨框架兼容性；打磨数月、组建起 6 人团队（含 Vladimir Sheremet、Patak 等）后才正式开源，且长期挂出醒目的“Experimental / 不建议存量迁移”警示条。
- **结果**：Vitest 迅速成为现代前端与 Vite 生态的事实标准单元测试工具，并在后续针对 JSDOM/HappyDOM 仿真不准的痛点推出了基于 Playwright 的 **Vitest Browser Mode**；日常核心维护逐步交棒给 `@sheremet-va` 与 `@AriPerkkio`。
- **他说的**（原文）：
  > *"So we kind of think, 'Okay, maybe we can open it up for our sponsor to have an early access to our codebase.' ... I would like to keep it experimental because for some features breaking changes I would like to make it more well-designed."*
- **别人说他的**（Patak 在 JS Party #214）：
  > *"So yeah, the team meeting ends, Anthony disappears for 3-4 hours, and then gets back saying, 'Hey, I have a proof of concept'... doing some very Anthony thing there."*
- **来源与可信度**：
  - [JS Party #214 Transcript — Changelog](https://changelog.com/jsparty/214)（可信度：**高**）
  - [PodRocket: Vitest and VueUse](https://podrocket.logrocket.com/vitest-and-vueuse)（可信度：**高**）
  - [Why Vitest — vitest.dev](https://vitest.dev/guide/why)（可信度：**高**）

---

### 10. 公开反 Prettier，并在上游“断供”时抢救发起 ESLint Stylistic + 推 Flat Config（2022-10 → 2024-04）

- **时间**：2022 年 10 月 – 2024 年 4 月
- **当时处境与可选项**：
  - 2022 年他写《Why I don't use Prettier》，指出 Prettier 强制按 `printWidth` 折行/合并行会破坏代码原意和 Git Diff 可读性，且与 ESLint 混用繁琐，因此力推只用 `@antfu/eslint-config` 一把梭完成检查与格式化。
  - **突发危机（2023 年秋）**：ESLint 核心团队（`eslint/eslint#17522`）及 `typescript-eslint` 宣布自 ESLint v8.53.0 起**正式废弃全部代码风格/格式化规则**，并在 v9 中彻底移除，官方转而建议用户去用 Prettier 或 dprint。可选项：（A）认输迁回 Prettier/dprint；（B）停留在旧版 ESLint；（C）自己拉团队把所有被废弃规则接过来继续维护。
- **他做的**：
  1. **2023 年 9 月**抢先发起社区组织 **`eslint-stylistic`**（`2023-09-12` 建仓），把 ESLint 核心与 `typescript-eslint` 即将废弃的样式规则全部迁移打包为独立插件 `@stylistic/eslint-plugin`。
  2. 彻底重构 `@antfu/eslint-config`，全面切向 ESLint v9 **Flat Config**，连带造出 `eslint-flat-config-utils`、`eslint-typegen`、`eslint-config-flat-gitignore` 等一串基建，并于 2024 年 3–4 月做出 `eslint-flat-config-viewer`（后被 ESLint 官方吸纳为 `@eslint/config-inspector`）。
- **争议与自我纠偏**：由于 `@antfu/eslint-config` 强推“无分号、单引号、排序导入”等极强个人偏好，且频繁跟随作者习惯升级规则，在社区引发了不少关于“个人配置被当团队标准导致升级破坏”的批评；他在项目 README 顶部专门加上醒目警告，明确要求用户“每次更新必须检查变更”或直接 Fork。
- **他说的**（原文）：
  > *"You can't disable it completely... the 'all or nothing' choice loses the point of using Prettier in the first place."*（2022-10）
  > *"However, please keep in mind that this is still a personal config with a lot of opinions... If you are using this config directly, I suggest you review the changes every time you update."*（`@antfu/eslint-config` README）
- **来源与可信度**：
  - [Why I don't use Prettier — antfu.me](https://antfu.me/posts/why-not-prettier)（可信度：**高**）
  - [Why? — ESLint Stylistic](https://eslint.style/guide/why)（可信度：**高**）
  - [Introducing ESLint Config Inspector — eslint.org](https://eslint.org/blog/2024/04/eslint-config-inspector/)（可信度：**高**）
  - [antfu/eslint-config README](https://github.com/antfu/eslint-config)（可信度：**高**）

---

### 11. Pure ESM 立场重大转向：从反对激进 ESM-only 到全面转向 ESM-only（2021-11 → 2025-02）

- **时间**：2021 年 11 月（主张双格式）→ 2025 年 2 月（转向 ESM-only）
- **当时处境与前后对比**：
  - **2021 年 11 月**：当时 Sindre Sorhus 正激进将 `find-up`、`execa` 等上千个底层包改为 Pure ESM，引发大量 CJS 项目 `ERR_REQUIRE_ESM` 报错和社区反弹。Anthony Fu 当时站在实用主义一边，发表《Ship ESM & CJS in one Package》**公开表示不完全赞同激进的 ESM-only**，认为生态未就绪，主张用 `tsup`/`unbuild` 同时打包 CJS 与 ESM 双格式过渡。
  - **2025 年 2 月**：三年后上层工具链（Vite、Vitest、ESLint v9 原生支持 `eslint.config.mjs`、`jiti`、`tsx`）已从“自上而下”铺平道路，更关键的是 Node.js v20/v22 由 Joyee Cheung 推动原生落地了同步 **`require(esm)`**（解决了“异步传染 / Red Functions”死结）；而维持 CJS/ESM 双格式带来的 `.d.mts`/`.d.cts` 类型地狱、双包单例 hazard 与 `node_modules` 体积翻倍已成为最大负担。
- **他做的**：2025 年 2 月 5 日发表《Move on to ESM-only》，**正式宣布自己改变观点并开始将名下维护的包逐步迁往 ESM-only**，新包一律强制 ESM-only；同时为帮助开发者与库作者排查哪层依赖卡在 CJS，开发并推出了可视化依赖分析器 **`node-modules-inspector`**（替代了他几天后归档的 `are-we-esm`）。面对部分依赖旧版工具链/CJS 用户的迁移阻力，他的应对方式不是无限期回退 CJS，而是推动 `e18e` 社区现代化替换并靠可视化检查器透明化卡点。
- **他说的**（原文——直接承认立场转变）：
  > *"Three years ago, I wrote a post about shipping ESM & CJS in a single package, advocating for dual CJS/ESM formats... Back then, I didn't fully agree with aggressively shipping ESM-only, as I considered the ecosystem wasn't ready... Over time, as tools and the ecosystem have evolved, my perspective has gradually shifted towards more and more on adopting ESM-only."*
- **来源与可信度**：
  - [Ship ESM & CJS in one Package — antfu.me](https://antfu.me/posts/publish-esm-and-cjs)（可信度：**高**，2021-11-29）
  - [Move on to ESM-only — antfu.me](https://antfu.me/posts/move-on-to-esm-only)（可信度：**高**，2025-02-05）

---

### 12. 借 Twitter 迁徙潮联合立项 Elk（兼作 Nuxt 3 实战压测，但本人后续淡出使用）（2022-11）

- **时间**：2022 年 11 月起
- **当时处境与可选项**：2022 年 10–11 月 Twitter 易主引发大量技术人迁往 Mastodon，但 Mastodon 官方网页端体验陈旧。可选项：忍受原生客户端，或趁机用 Nuxt 3 从零打造一个现代 PWA 客户端并兼作框架真实负载测试。
- **他做的**：2022 年 11 月 14 日联合 Daniel Roe、Kevin Deng (`sxzz`)、Patak 等发起 **`elk-zone/elk`**（`elk.zone`），集成 Nuxt 3、VueUse、UnoCSS、Pinia、Shiki、vite-plugin-pwa 与 Volta 路线图看板，快速聚合数百名贡献者。
- **结果与反差**：Elk 成为 Fediverse 标杆级 Web 客户端（6000+ Star）并实质性反哺了 Nuxt 3 与 PWA 生态；但有趣的是，**Anthony 本人后来在个人主页 `antfu.me` 的源码中，把 Mastodon（`elk.zone/m.webtoo.ls/@antfu`）和 Threads、YouTube、Bilibili、知乎、微博一起注释归入了 `Inactive on`（不再活跃）列表**。
- **来源与可信度**：
  - [elk-zone/elk GitHub Repo & README](https://github.com/elk-zone/elk)（可信度：**高**，建仓 `2022-11-14`）
  - [antfu.me 首页源码 `pages/index.md`](https://github.com/antfu/antfu.me/blob/main/pages/index.md)（可信度：**高**）

---

### 13. 从 Nuxt DevTools 到联合 VoidZero 推出跨框架 Vite DevTools / Devframe（2023-03 → 2025-04）

- **时间**：2023 年 3 月（Nuxt DevTools）→ 2025 年 4–10 月（Vite DevTools & Devframe）
- **当时处境与可选项**：Nuxt 3 大量基于约定的黑盒能力（自动导入、文件路由、虚拟文件）在降低样板代码的同时显著降低了可调试透明度；2025 年 Vite 团队全力推进 Rust 化底层（Rolldown + Oxc），急需一套跨 React/Vue/Svelte 等所有框架的统一构建可视化与调试工具。
- **他做的**：
  1. 2023 年 2–3 月先推出直接悬浮注入开发应用页面中的 **Nuxt DevTools**，集成路由测试、模块耗时、自动导入追踪、甚至内嵌 VS Code Server。
  2. 2025 年 4 月 3 日，VoidZero 与 NuxtLabs 宣布合作，由 Anthony Fu **以兼职方式领衔研发框架无关的 Vite DevTools**（`vitejs/devtools`，整合他早年的 `vite-plugin-inspect` 与 Rolldown 构建元数据），并抽离出底层通用协议/UI 基座 **Devframe**（`devframes/devframe`），于 2025 年 10 月 ViteConf 正式亮相。
- **他说的**（原文）：
  > *"For every new feature and convention we introduce, we are adding a bit more abstraction to the framework... however there is one problem: the lack of transparency."*
- **别人说他的**（尤雨溪 VoidZero 公告）：
  > *"As part of this collaboration, Anthony Fu — who previously created Nuxt DevTools and vite-plugin-inspect - will be working part-time on Vite DevTools."*
- **来源与可信度**：
  - [Introducing Nuxt DevTools — nuxt.com](https://nuxt.com/blog/introducing-nuxt-devtools)（可信度：**高**，2023-03-27）
  - [VoidZero and NuxtLabs join forces on Vite Devtools — voidzero.dev](https://voidzero.dev/posts/voidzero-nuxtlabs-vite-devtools)（可信度：**高**，2025-04-03）
  - [Vite DevTools Documentation](https://devtools.vite.dev/)（可信度：**高**）

---

## 三、接手、失败、改口、归档与节奏调整（5 件）

### 14. Fork Shiki 写出 Shikiji 破局边缘计算限制，随后主动合并回 Shiki v1.0（2023–2024）

- **时间**：2023 年下半年 → 2024 年 1–3 月
- **当时处境与可选项**：为让 Nuxt Content 跑在 Cloudflare Workers 等边缘运行时，他发现原版 `shiki` 强依赖 Node `fs` 读取 JSON、底层 `vscode-oniguruma` 存在 CJS 封装和悬空 Promise 导致 Workers 请求卡死；而原主导者 Pine Wu 正忙于其他事务，Shiki 迭代停滞。可选项：（A）强行在 Shiki 主仓提破坏性重写 PR；（B）Fork 一个新包彻底分裂社区；（C）先在 Fork 实验跑通再谈合流。
- **他做的**：先开独立 Fork **`shikiji`** 重写为纯 ESM + HAST 语法树架构并做兼容层 `shikiji-compat`，验证 Nuxt Content、VitePress、Astro 全部迁移可行后，**主动约 Pine Wu 通话沟通**，达成一致不分裂社区，于 2024 年 1 月归档 `shikiji` 并通过 PR #557 将其完整合并回官方 **`shiki` v1.0**（顺手连同 Orta 重构了 `Twoslash` 并联手 Pooya 推出 `unwasm`）。
- **他说的**（原文）：
  > *"While we were happy to use Shikiji to solve the problems we had, we certainly didn't want to see the community split by two different versions of Shiki. After a call with Pine, we made the consensus to merge the two projects into one."*
- **来源与可信度**：
  - [The Evolution of Shiki v1.0 — nuxt.com](https://nuxt.com/blog/shiki-v1)（可信度：**高**，2024-03-11）

---

### 15. 将成名作 `i18n-ally` 移交 Lokalise，五年后因上游停滞再造跨框架继任者 `x18n`（2020–2021 → 2026）

- **时间**：2020–2021 年移交 → 2026 年前后另起炉灶
- **当时处境与可选项**：大学时期的首个爆款项目 `i18n-ally` 随着支持 20+ 框架维护负担越来越重，而他已将全部注意力转向 Vue/Vite/Nuxt。可选项：任由项目停更、交给个人维护者，或转交给本地化商业公司团队维护。
- **他做的**：2020–2021 年将 `i18n-ally` 仓库与 VS Code 插件正式移交给商业本地化平台 **Lokalise**（扩展变更为 `lokalise.i18n-ally`，原 `antfu.i18n-ally` 标为弃用）。
- **现实后果与再行动**：移交商业公司后，项目并未实现永久高效维护——后期更新节奏明显放缓甚至落后于新框架生态（迫使社区衍生出 `i18n-ally-next` 等 Fork）。2026 年前后 Anthony 再次亲自出手，基于新基建 Devframe 构建框架无关、原生支持 CLI / LSP / 浏览器 UI / MCP Agent 的精神续作 **`x18n`**（`x18n-dev/x18n`）。
- **来源与可信度**：
  - [lokalise/i18n-ally README](https://github.com/lokalise/i18n-ally)（可信度：**高**）
  - [x18n-dev/x18n README](https://github.com/x18n-dev/x18n)（可信度：**高**）

---

### 16. 面对能力极限与“急躁焦虑”，关闭通知、退网减负并交棒核心项目（2023–2025）

- **时间**：2023 年 5 月 – 2025 年
- **当时处境与问题**：2021 年单年连续抛出 Slidev、UnoCSS、Vitest 三个重磅项目，长期超负荷运转。到 2023–2024 年间，大量跨仓库上下文切换、自己“既不擅长也不喜欢写长文和文档”（写一篇博客耗费整整一周碎片时间）、以及习惯快节奏反馈所养出的“急躁心”（impatience），让他感到“快喘不过气”。
- **他做的**（具体减压与交棒动作）：
  1. **切断被动打扰**：2023 年起彻底关闭 GitHub 邮件和手机端推送，只每日定时主动清零收件箱（推行 `Inbox-Zero` 与 `Reply and forget` 原则，并编写 `refined-github-notifications` 脚本自动屏蔽机器人和无关通知）。
  2. **2024 年 3 月 16 日发表《Mental Health in Open Source》**：公开承认自己的产能（Capacity）遇到天花板，不再强迫自己维持原有的高速交付节奏（Velocity），把降低预期和“放慢速度”作为对冲倦怠的方法。
  3. **收缩社交平台露出**：根据其个人主页源码，陆续停更/淡出 Mastodon、Threads、YouTube、哔哩哔哩、知乎、微博等多个账号。
  4. **核心项目实质性交棒**：公开将一批成名作的一线主导权交给团队核心成员——由 `@zyyv` (Chris) 主导 **UnoCSS**，由 `@KermanX` 主力推进 **Slidev**，由 `@sxzz` 维护 **unplugin**，由 `@sheremet-va` 与 `@AriPerkkio` 主导 **Vitest**，由 `@okxiaoliang4` / `@wheatjs` 等维持 **VueUse**；自己只聚焦前端工具链新基建（如 Vite DevTools / Devframe）。
- **他说的**（原文）：
  > *"Within 2021 alone, I came up with Slidev (April 2021), UnoCSS (October 2021) and Vitest (December 2021) -- Everything went almost too smoothly that I barely realized the capacity of having larger scope will have a certain limit... But somehow, there seems to be something, something makes me hard to breathe."*
  > *"What I am trying to say is that, I am not working alone, and I can't do all of these alone. I have borrowed so much help from the community and the teams... I have to understand and accept that I can not always keep the same velocity and I don't have to push myself too hard."*
- **来源与可信度**：
  - [Mental Health in Open Source — antfu.me](https://antfu.me/posts/mental-health-oss)（可信度：**高**，2024-03-16）
  - [How I Manage GitHub Notifications — antfu.me](https://antfu.me/posts/manage-github-notifications-2023)（可信度：**高**，2023-05-17）
  - [Ecosystem Sponsorship Forwarding — antfu.me](https://antfu.me/posts/ecosystem-sponsorship-forwarding)（可信度：**高**，内含各项目实际负责人记录）

---

### 17. 两次尝试学习 Rust 均告放弃，并公开表达对 React Server Components 边界的保留（2025-05）

- **时间**：2025 年 5 月（公开访谈回顾）
- **当时处境与可选项**：2024–2025 年 Vite 生态全面转向 Rust（Rolldown、Oxc、Rspack），身处核心圈层的他是否要亲自转向 Rust 写底层？同时 React 社区大力推广 React Server Components（RSC）。
- **他做的与表态**：在明确自己试学两次 Rust 均因类型与概念复杂度受挫后，**果断选择放弃学习 Rust**，在团队中仍坚持只用 TypeScript/JavaScript 主攻上层工具链、插件系统与可视化 DevTools，把 Rust 底层完全交给 Rolldown/Oxc 团队协作。此外，对 RSC 也公开保持审慎态度，认为它虽然解决了首屏瀑布流，但会诱导前端跳过后端 API 抽象并在社区造成过重的适配压力。
- **他说的**（原文）：
  > *"Rust 给我感觉就听起来就很像法语...我觉得他的概念实在太多了我甚至写不好一个类型...因为我学过尝试学过两次吧，那没学会我其实算是放弃了。"*
  > *"（React Server Component）它会让你偷懒，但它偷懒的方向并不一定帮你...导致很多做 React 组件或者做 React 库的人其实他们不得不去兼容他这个东西...其实给了社区不少压力吧。"*
- **来源与可信度**：
  - [AsyncTalk EP45 文字稿](https://asynctalk.com/posts/ep45)（可信度：**高**，2025-05-19）

---

### 18. 通过“40+ 归档仓库”执行高淘汰率试错策略（2020–2026）

- **时间**：贯穿 2020–2026 年
- **当时处境与机制**：他高产的另一面是大量试验品迅速夭折、被取代或被上游吸收后即刻归档。GitHub API 公开数据显示他个人账号下有 **40 余个已归档（`archived: true`）仓库**。
- **他做的**：
  - **主动让位给更好方案后归档**：如 `oniguruma-to-js`（归档于 `2024-11-15`，因正则专家 Steven Levithan 写出了更完善的 `oniguruma-to-es`，Anthony 直接停用自己版本并将基金资助颁给对方）；`are-we-esm`（归档于 `2025-02-12`，让位于功能更全的 `node-modules-inspector`）；`purge-icons`（归档于 `2023-11-18`，被 `unplugin-icons` 与 UnoCSS 纯 CSS 图标替代）。
  - **被官方吸纳或上游方案流产后归档**：如 `vite-plugin-glob`（进入 Vite 原生 `import.meta.glob`）、`eslint-flat-config-viewer`（并入 `@eslint/config-inspector`）、`vue-reuse-template`（并入 VueUse）、`vite-starter-ref-sugar`（伴随 Vue Reactivity Transform RFC 废弃而停更）、`github-doorcat`（标注 `[WIP]` 未完成即归档）、`nip`（2026-05 归档）。
- **他说的**（原文）：
  > *"因为我并没有抱着太高期望...如果社区反馈不好就算了，就当做没有这个项目了，但你至少在你的范畴里面解决了自己的问题。"*
  > *"because I don't have high expectations of them, there is no such concept of 'failure' to me."*
- **来源与可信度**：
  - [GitHub API `users/antfu/repos` 归档记录](https://github.com/antfu?tab=repositories)（可信度：**高**）
  - [AsyncTalk EP45 文字稿](https://asynctalk.com/posts/ep45) & [Mental Health in Open Source](https://antfu.me/posts/mental-health-oss)（可信度：**高**）

---

## 和先验不一样的地方

对照 [00-prior.md](00-prior.md) 逐条核验：

1. **【推翻】“一个人能顶一支团队的开源超人”印象 → 实为重度依赖团队接棒，且曾明确陷入过载与焦虑**：
   - 先验认为他是单枪匹马的“高产超人”；事实证明他 2021 年连开 3 个大坑后已触及能力上限，在 2024 年 3 月公开坦言“喘不过气”并自曝受“急躁症”反噬、厌恶且不擅长写文档。他能维持生态运转的关键决策不是超人精力，而是**主动交接/去中心化放权**（UnoCSS 交 `@zyyv`、Slidev 交 `@KermanX`、unplugin 交 `@sxzz`、Vitest 交 `@sheremet-va`/`@AriPerkkio`、i18n-ally 交 Lokalise）+ 关闭 GitHub 推送 + 停更多个中英文社交账号。
2. **【推翻】先验对“VueUse 接手”与一贯技术立场的误判 → 自研 vs 真正接手、以及明确的多次“前后改口/路线反转”**：
   - `VueUse` 并非“接手”项目，而是他毕业旅行记账 App 失败后的自研副产物；他真正“毛遂自荐接手”的是 `@vue/composition-api`（2020-05）和合并重写的 `Shiki v1.0`（2024-03）。
   - 先验以为他的技术主张一以贯之，但实证抓到两次清晰反转：（a）**ESM 立场反转**——2021 年 11 月公开反对 Sindre Sorhus 激进推行 Pure ESM，2025 年 2 月公开承认自己改口，全面转向 ESM-only；（b）**CSS 立场推进**——2021 年 3 月誓言死磕支持 Windi CSS，仅 7 个月后因无法忍受其兼容 Tailwind 带来的架构债务而自研 UnoCSS，客观上加速了 Windi CSS 于 2023 年日落。
3. **【推翻】全栈无短板印象 → 两次学 Rust 放弃与 40+ 归档淘汰仓库**：
   - 尽管身处 Vite/Rolldown 全面 Rust 化阵营，他在 2025 年坦承试学两次 Rust 均因概念过于繁复而放弃；同时高产背后伴随极高的“低预期试错淘汰率”（40+ 已归档仓库，包括最初的毕业旅行 App 失败、半途而废的 `github-doorcat`、跟错方向而废弃的 `vite-starter-ref-sugar` 等）。
4. **【新增】补全先验“不太确定的早期教育、职业跳槽与 2025–2026 最新动向”**：
   - **早期教育与工业经历**：淡江大学 CS 学士（2015–2019）→ 政大资科所（2019-09 起）→ Foremost Groups 顾问 & 字节跳动上海前端实习（2020.06–09）→ 大陆数字游民 1.5 年 → 2021-02 靠 GitHub Sponsors 全职开源 → 2021-09 加入法国 NuxtLabs → 2022-12 移居巴黎 → 2025-03 移居东京 → 2025-07 随 NuxtLabs 并入 **Vercel**（`Working at Vercel / Nuxt`）。
   - **2025–2026 新动作**：2025-04 联合 VoidZero 兼职主导跨框架 **Vite DevTools / Devframe**；2026 年在 `i18n-ally` 移交 Lokalise 更新停滞后另起炉灶推出 **`x18n`**。
5. **【加深】“注重生态与开源可持续性”不止于理念，而是具体到税制算账与组织护城河的实操行动**：
   - 先验仅笼统概括他关注审美与 DX；实证显示其行动具备极强的现实算计与工程兜底能力——例如为避开法国约 41% 个人所得税导致的跨人转发双重损失（到手仅剩 34.81%），专门在 Open Collective 建个人 100% 转发基金；当 ESLint 官方废弃样式规则威胁到他“不用 Prettier”的路线时，直接拉起 `ESLint Stylistic` 接管整套规则；当 `Vitest` 刚写完 4 小时原型时，特意先采用“Sponsors 私有内测”控住前期反馈质量再开源。
