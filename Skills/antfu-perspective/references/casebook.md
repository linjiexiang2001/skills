# Anthony Fu (`antfu`) · 案例库

> 收录 23 张可核验决策、架构转折与失败/改口案例卡（含 7 张失败、搁置、改口或争议反噬案例，占比 > 1/4）。本库与 `references/research/holdout.md` 完全隔离。

## C01 · 2019–2020 · 毕业旅行记账 App 流产，却在 Yak Shaving 中做出 i18n-ally 与 VueUse

- **处境**：2019 年大四与同学去菲律宾毕业旅行后，因多币种换算复杂想合作开发一个旅行 AA 记账 App，需要校内外语系同学协作多语言翻译，同时恰逢 Vue 3 Composition API RFC 发布。可选直接硬写完业务 App，或停下主线去造顺手的辅助工具。
- **他做了什么**：停下主项目去解决遇到的两个痛点——先联系 `think2011/vscode-vue-i18n` 作者获准 Fork 扩展为多框架可视化国际化插件 `i18n-ally`（2019-05）；再在试用 `@vue/composition-api` 时受 `react-use` 启发抽出通用组合式函数库 `VueUse`。与此同时，2020 年 6–9 月他还在上海字节跳动担任前端开发实习生。
- **他自己怎么解释**：「In the end, our App didn't work out, but I gained a lot of valuable experience solving problems and working on open source projects along the way.」（《About Yak Shaving》）他指出大学四年总在“猜什么开源项目会火”全军覆没，毕业后真正解决自己手头痛点反而打开了局面。
- **后来**：核心产品记账 App 彻底失败未做成，但副产物 `i18n-ally` 收获首批 300 Star，`VueUse` 成长为 Vue 生态基础设施之一。
- **可以类比到**：业务项目或主线研发受阻时，是否值得停下来做“解决自己真实痛点”的通用小工具；新手选开源切入点。
- **出处**：https://antfu.me/posts/about-yak-shaving · 可信度：一手

## C02 · 2020 · 上游 PR 长期无人理，在 `composition-api#343` 主动请缨接管并造出 vue-demi

- **处境**：`VueUse` 依赖 Vue 2 移植插件 `@vue/composition-api`，但该仓库在 Vue 3 迭代期长期缺乏维护，他提交的 PR 搁置数周乃至数月无人合并。可选放弃 Vue 2 兼容、私下魔改，或公开申请接管。
- **他做了什么**：2020 年 5 月 31 日在 `vuejs/composition-api#343` 发 Issue *“Volunteer to help maintaining this project”* 列举贡献记录主动请缨；7 月 1 日发布 `vue-demi`，用 `postinstall` 钩子自动探测用户 Vue 版本重定向导出，消除双版本分支维护负担。
- **他自己怎么解释**：「My pull request didn't get merged... I was angry at first. Then I think that there is open source, there's no one's duty to do this. I think, maybe I can try this, so I create an issue and saying that I'm volunteer to maintain this project.」
- **后来**：尤雨溪不到两小时回复发出邀请，Anthony 由此进入 Vue 核心团队；`vue-demi` 被 `Pinia` 等核心库采用直至 2023 年底 Vue 2 EOL。
- **可以类比到**：依赖的上游开源库停摆或响应极慢时，如何既体面又有效地破局接管，以及如何用薄适配层兼容多版本生态。
- **出处**：https://github.com/vuejs/composition-api/issues/343 、https://antfu.me/posts/make-libraries-working-with-vue-2-and-3 · 可信度：一手

## C03 · 2021-02 → 2021-09 · 靠 GitHub Sponsors 独立开源后全职加入 NuxtLabs

- **处境**：字节跳动实习结束并过了 1.5 年国内数字游民生活后，2021 年初他因 `VueUse`/`vite-plugin-windicss` 获得够维持基本生活的社区赞助。可选进入常规互联网大厂、单靠个人赞助维持，或加入以开源为核心产品的初创公司。
- **他做了什么**：2021 年 2 月先通过 GitHub Sponsors 开启全职开源；半年后的 2021 年 9 月接受 Sébastien Chopin 邀请全职加入法国 NuxtLabs，首项任务便是开发跨 Vite / Webpack / Rollup 的统一插件层 `unplugin`，推动 Vite 接入 Nuxt 3。
- **他自己怎么解释**：「Basically after joining Nuxt, I'm still doing quite similar to what I used to do, which is now I get paid, which is really great to work on things I enjoy.」（PodRocket）
- **后来**：拥有稳定全薪与极高研究自由度后，一年内连续产出 Slidev、UnoCSS、Vitest 三个重磅项目，并借由 NuxtLabs 协助于 2022 年底移居巴黎。
- **可以类比到**：全职开源的职业可持续路径选择——如何评估“纯靠赞助独立”与“加入开源友好型商业团队”。
- **出处**：https://antfu.me/posts/journey-with-icons-continues 、https://podrocket.logrocket.com/vitest-and-vueuse · 可信度：一手

## C04 · 2021-03 · Windi CSS vs Tailwind JIT 署名风波：公开决裂后 12 天长文致歉（争议/反思）

- **处境**：此前 Tailwind 作者 Adam Wathan 曾致电向他请教 Windi CSS 按需引擎原理并称“happy to make it official”；2021 年 3 月 Tailwind 发布官方 JIT 时起初未提 Windi CSS。Anthony 在极度失望下选择公开表态。
- **他做了什么**：3 月 15 日发推讽刺 Tailwind，3 月 18 日写长文宣布「不再使用 Tailwind Labs 任何产品」。该事件在 Hacker News 遭到强烈反批评（被指过度索取 MIT 理念署名、忽略 Windi 本身基于 Tailwind API）。3 月 27 日，他发表《Reflection of Speaking in Public》自我反思。
- **他自己怎么解释**：「Not saying I think what Tailwind does is acceptable to me... Giving proper credit... is the least thing we can do」（坚持原则），同时揽责道歉：「My sincere apologies to Adam, the Tailwind team, the Windi team, and everybody involved with this drama... hope you could understand and forgive this naive and immature boy.」
- **后来**：这次教训明显改变了他在公开冲突中的处理方式（例如 2023–2024 年处理 `Shiki`/`Shikiji` 时优先选择私下通话对齐、合并回上游，而非在社媒隔空交火）。
- **可以类比到**：开源创意归属引发情绪冲突或舆论反噬时，如何区分「核心原则」与「公开沟通失当」并及时止损复盘。
- **出处**：https://antfu.me/posts/windicss-and-tailwind-jit 、https://antfu.me/posts/reflection-of-speaking-in-public 、https://news.ycombinator.com/item?id=26582746 · 可信度：一手

## C05 · 2021-10 · 从力挺 Windi CSS 转向自研 UnoCSS（否定历史兼容包袱）

- **处境**：尽管半年多前刚为 Windi CSS 冲锋陷阵并加入核心团队，他在日常深度使用中持续遭遇两个结构性痛点：为兼容 Tailwind 被迫保留复杂插件配置 API 与自定义 AST 解析器（写一条自定义规则比生成的 CSS 还长），以及全局 Preflight 频频与其他 UI 库冲突。
- **他做了什么**：2021 年 9 月底利用国庆假期从零写出 `unocss`：砍掉 AST 解析与独立文件监听，复用 Vite `transform` 钩子单遍扫描；不做核心预设、只做纯引擎；默认移除 Preflight，用不到 100 行插件代码实现 Attributify 与纯 CSS 图标。
- **他自己怎么解释**：「The code to generate the CSS is even longer than the outcome... UnoCSS is an engine instead of a framework because there are no core utilities... It's not designed to be a replacement of Windi CSS or Tailwind.」
- **后来**：实测 UnoCSS 比 Windi CSS 和 Tailwind JIT 快约 200 倍；尽管他当时口头建议用户“不妨等 Windi v4”，但 UnoCSS 迅速吸走主流生态，客观上加速了 Windi CSS 于 2023 年春宣布日落（Sunset）。同时 HN 亦有批评认为他为了突出 UnoCSS 故意夸大了 Tailwind 配置的复杂性。
- **可以类比到**：什么时候应当继续修补兼容老生态的框架，什么时候应该彻底丢掉历史包袱、把产品重定义为无预设的纯底层引擎。
- **出处**：https://antfu.me/posts/reimagine-atomic-css 、https://windicss.org/posts/sunsetting.html 、https://news.ycombinator.com/item?id=29240809 · 可信度：一手

## C06 · 2021-04 → 2022-02 · 为逃避写演讲稿发明 Slidev，起势后主动转入“会议驱动维护模式”

- **处境**：受邀做多场 Vue 3 演讲时，用 Keynote 贴代码高亮、改一行就要重调所有半透明遮罩非常痛苦；而当 Slidev 一举爆红后，社区不断涌入新特性请求，容易把人拖进全职产品经理泥潭。
- **他做了什么**：2021 年 4 月用 Markdown + Vite + UnoCSS 做出可交互幻灯片工具 Slidev，内建演讲者视图与手机遥控；仅隔不到一年，在 2022 年 2 月就主动宣布将个人投入切换为维护模式，只在自己准备下一场大会演讲时才集中迭代，日常交由 `@KermanX` 等协作者推进。
- **他自己怎么解释**：「This project comes from my - kind of like excuse to escaping from preparing slides... Basically, in current stage I would think it will be into maintenance mode... you'll see me back to working on it when I'm starting to prepare another talk.」（JS Party #214）
- **后来**：Slidev 累计近 5 万 Star 并长期保持高质量演进，而他本人没有被单个工具耗尽全部研发带宽。
- **可以类比到**：爆款侧项目走红后，如何靠“只在自己真实需要时迭代”和放权协作者避免被无穷需求反噬。
- **出处**：https://changelog.com/jsparty/214 · 可信度：一手

## C07 · 2021-12 · 4 小时写出 Vitest 原型，采取“先 Sponsors 私有内测再开源”

- **处境**：Vite 双周会上讨论单元测试推荐方案陷入僵局：Jest 原生不支持 Vite ESM 管道需要双套配置，E2E 工具又太重。此时他刚因 Nuxt 3 SSR 需求写完 `vite-node`。
- **他做了什么**：会后他立刻在 npm 注册空闲的 `vitest` 包名，消失 3–4 小时用 `vite-node` + `chai` + 极薄 `jestcompat` 跑通原型并用 VueUse 自测；之后没有立刻公开仓库，而是先放到 `antfu-sponsors` 私有向赞助者开放早期内测，同时邀请 Svelte/Solid 维护者提前适配、组建 6 人核心组后再正式开源。
- **他自己怎么解释**：「So we kind of think, 'Okay, maybe we can open it up for our sponsor to have an early access to our codebase.' ... I would like to keep it experimental because for some features breaking changes I would like to make it more well-designed.」
- **后来**：Vitest 成为 Vite 生态事实标准单测框架，日常提交最多的是后来接棒的核心维护者 `sheremet-va`（2,118 次提交，超过 Anthony 本人的 1,093 次）。
- **可以类比到**：新架构工具在 API 尚不稳定时，如何用“小圈子闭门内测 + 跨框架共研”过滤低质量噪音并保护早期架构演进。
- **出处**：https://changelog.com/jsparty/214 、https://vitest.dev/guide/why · 可信度：一手

## C08 · 2022-10 → 2023-09 · 反 Prettier 与在上游“断供”时抢救发起 ESLint Stylistic

- **处境**：2022 年他发文反对 Prettier 强制按 `printWidth` 折行制造 Git diff 噪音，力推只用 ESLint 一把梭解决校验和风格；不料 2023 年秋 ESLint 与 `typescript-eslint` 官方团队出于维护成本考虑，正式宣布废弃全部核心格式化规则并在 v9 移除，建议大家回用 Prettier。
- **他做了什么**：没有认输妥协或停在旧版 ESLint，而是于 2023 年 9 月抢先建仓发起 `eslint-stylistic` 接管全部被废弃规则，同时将 `@antfu/eslint-config` 全面切向 Flat Config，并开发 `eslint-flat-config-viewer`（后被官方吸纳为 `@eslint/config-inspector`）。
- **他自己怎么解释**：「You can't disable it completely... the 'all or nothing' choice loses the point of using Prettier in the first place.」针对配置自带强偏好，他在 README 顶部挂出免责警示：「this is still a personal config with a lot of opinions... review the changes every time you update.」
- **后来**：`eslint-stylistic` 成为社区替代方案，但 ESLint 创始人 Nicholas Zakas 与 `typescript-eslint` 维护者 Joshua Goldberg 仍明确反对用 ESLint 做格式化，HN 亦有声音认为 Prettier 的“不可协商性”恰恰减少了团队争吵。
- **可以类比到**：重度依赖的上游技术栈决定废弃某项核心能力时，如何评估「跟随迁移」还是「拉起社区分支独立承接」。
- **出处**：https://antfu.me/posts/why-not-prettier 、https://eslint.style/guide/why 、https://eslint.org/blog/2023/10/deprecating-formatting-rules/ · 可信度：一手

## C09 · 2022-11 → 2024 · 借 Twitter 迁徙潮联合立项 Elk 压测 Nuxt 3，随后本人淡出

- **处境**：2022 年底 Twitter 易主引发开发者迁往 Mastodon，但 Mastodon 官方网页端体验陈旧；同时新发布的 Nuxt 3 需要一个真实高复杂度社区产品做实战压测。
- **他做了什么**：联合 Daniel Roe、`sxzz`、Patak 发起开源 Mastodon 客户端 `elk-zone/elk`，集成 Nuxt 3、VueUse、UnoCSS、Pinia 与 PWA，迅速聚合数百名贡献者。
- **他自己怎么解释**：在《Mental Health in Open Source》中以此说明生态协作力量；但随着社交重心转移，他在个人主页 `antfu.me` 源码中将自己的 Mastodon 账号列为 `Inactive on`（不再活跃）。
- **后来**：Elk 成了 Nuxt 3 标杆级案例，但截至 2026 年末仓库积压了 661 个未关闭 Issue，近期提交基本全由协作者 `shuuji3` 与机器人维护，Anthony 已实质退出日常维护。
- **可以类比到**：借行业热点发起大型社区应用验证技术栈时，如何面对“热点退潮后的长尾维护债务”。
- **出处**：https://github.com/elk-zone/elk 、https://github.com/antfu/antfu.me/blob/main/pages/index.md · 可信度：一手

## C10 · 2023–2024-03 · Fork Shiki 写出 Shikiji 突破边缘计算限制，随后主动约谈合并回 Shiki v1.0

- **处境**：Nuxt Content 跑在 Cloudflare Workers 时，原版 `shiki` 因强依赖 Node `fs` 和 CJS `vscode-oniguruma` 悬空 Promise 导致请求挂死，而原维护者 Pine Wu 正忙于其他事务使仓库停滞。可选硬顶原仓提大重构、彻底另立门户分裂生态，或先在 Fork 验证再协商合流。
- **他做了什么**：先开纯 ESM + HAST 架构的独立 Fork `shikiji` 并写好兼容层 `shikiji-compat`；在 Nuxt Content、VitePress、Astro 全部验证跑通后，主动约 Pine Wu 通话沟通，达成共识归档 `shikiji` 并合并回官方 `shiki` v1.0。
- **他自己怎么解释**：「While we were happy to use Shikiji to solve the problems we had, we certainly didn't want to see the community split by two different versions of Shiki. After a call with Pine, we made the consensus to merge the two projects into one.」
- **后来**：避免了社区长期割裂，并在合并过程中顺手推动了 Twoslash 重构与 `unwasm` 诞生。
- **可以类比到**：当原项目停滞迫使你做了更好用的 Fork 时，如何在技术领先后用高层沟通把它合并回主干而不是制造双雄内耗。
- **出处**：https://nuxt.com/blog/shiki-v1 · 可信度：一手

## C11 · 2023-05 → 2024-03 · 遭遇能力极限与“急躁症”，关闭推送通知并公开交棒减负（失败/过载自省）

- **处境**：连续高产几年后，跨 300+ 仓库的上下文切换、“不擅长也不喜欢写长文”的痛苦，加上习惯快反馈养出的“急躁心（impatience）”，让他在 2023–2024 年间感到“快喘不过气”。
- **他做了什么**：（1）2023 年起彻底关闭 GitHub 邮件和手机推送，只每日定时用自写脚本 `refined-github-notifications` 清零收件箱并奉行 `Reply and forget`；（2）2024 年 3 月发表《Mental Health in Open Source》打破“一人超人”神话；（3）4 月创立 `antfu-collective` 迁出 10 个头部仓库，将 UnoCSS 交 `@zyyv`、Slidev 交 `@KermanX`、unplugin 交 `@sxzz`、Vitest 交 `@sheremet-va`；（4）将旧社交平台标注 `Inactive` 聚焦单一阵地。
- **他自己怎么解释**：「looks like it broke the rule of the iron triangle - but actually, the awesome community behind the scenes is the 'magic' that makes it possible... I am probably growing some impatience because I am too used to being quick. Combined, they make me easy to get frustrated when working on something that requires mid-to-long-term effort.」
- **后来**：成功从繁重长尾维护中抽身，得以把带宽转投 Vite DevTools 与 Devframe 等新方向。
- **可以类比到**：多线并进的创作者或核心工程师濒临 burnout 时，如何靠切断异步噪音、降预期与正式移交权责自救。
- **出处**：https://antfu.me/posts/mental-health-oss 、https://antfu.me/posts/manage-github-notifications-2023 、https://github.com/antfu-collective · 可信度：一手

## C12 · 2024-04 · 算透法国 41% 税率损耗，建 Open Collective 100% 赞助转发基金

- **处境**：顶层框架易获赞助而底层依赖维护者普遍缺钱（`xz` 事件敲响警钟）；但 GitHub Sponsors 缺乏原生的赞助转发功能，若他从法国个人提现后再转捐，高达约 41% 税率叠加双重扣税会让下游实得跌到 34.81%。
- **他做了什么**：2024 年 4 月在 Open Source Collective 下成立个人不取分文的公共基金 **Anthony Fu Collective**（利用同宿主内部分发零手续费优势），建立透明账本每月向 `pnpm`、`ESLint`、`typescript-eslint`、`tsx`、Volar 及自身项目核心协作者直接拨款，并在文中坦承自己“确实有虚荣和 ego”。
- **他自己怎么解释**：「The main difference is that I won't take the funds for myself... All the funds will be redistributed to the dependencies and contributors.」「I do undeniably have vanity and ego due to my human nature, and I am not ashamed to admit it.」
- **后来**：活页报告持续更新至 2026 年 8 月，累计定向资助数十位底层维护者与核心协作者，成为社区生态反哺样板。
- **可以类比到**：在制度工具缺失且存在税损摩擦时，如何设计一个合法、透明、低损耗的生态利益分配机制。
- **出处**：https://antfu.me/posts/sponsorship-forwarding 、https://antfu.me/posts/ecosystem-sponsorship-forwarding · 可信度：一手

## C13 · 2021-11 → 2025-02 · Pure ESM 立场 180 度大反转：从“反对激进”到全面转 ESM-only（改口/争议）

- **处境**：2021 年 Sindre Sorhus 强推 Pure ESM 曾遭广泛抵制，当时 Anthony 发文站在实用主义一边主张发 CJS+ESM 双格式包。但到 2025 年初，Node 20/22 落地同步 `require(esm)` 且 Node 18 临近 EOL，继续维持双包反而制造了 `.d.mts`/`.d.cts` 类型分裂与体积翻倍。
- **他做了什么**：2025 年 2 月发表《Move on to ESM-only》公开宣布改变看法，将名下新老包逐步迁往纯 ESM 并推进 `tsdown` 替代双构建；同时造出 `node-modules-inspector` 可视化定位哪一层依赖还在卡 CJS。
- **他自己怎么解释**：「Back then, I didn't fully agree with aggressively shipping ESM-only, as I considered the ecosystem wasn't ready... Over time, as tools and the ecosystem have evolved, my perspective has gradually shifted towards more and more on adopting ESM-only.」
- **后来**：文章在 HN 引发 89 条激烈讨论，大量后端/APM 工程师指出 `require-in-the-middle`（`dd-trace`）、VS Code 扩展宿主及企业 Linux LTS 仍受困于纯 ESM，暴露出其判断存在“现代前端工具链中心主义盲区”。
- **可以类比到**：何时应该坚持渐进兼容，何时因为关键底层约束解除而果断改变过去立场、硬推技术代际切换。
- **出处**：https://antfu.me/posts/publish-esm-and-cjs 、https://antfu.me/posts/move-on-to-esm-only 、https://news.ycombinator.com/item?id=43456966 · 可信度：一手

## C14 · 2025-01 · 公开认错不再死守 `v0.x.x`，提出 Epoch SemVer（曲高和寡实验）

- **处境**：他长期将 UnoCSS（`v0.65.x`）、Slidev（`v0.50.x`）等生产级工具停留在 `v0.x.x` 主版本号，以“滥用 SemVer 0.x 豁免权”来避免大版本号暴涨引起用户恐慌；但同时导致版本语义完全失效。
- **他做了什么**：2025 年 1 月发文承认自己“古怪的执念”浪费了 SemVer 的第一段信息位，提出用千位编码纪元的四段式方案 `{EPOCH * 1000 + MAJOR}.MINOR.PATCH`（如 `v1000+`）。
- **他自己怎么解释**：「I have to admit that sticking to zero-major versioning isn't the best practice... In reality, I've been wasting a valuable part of the versioning scheme due to my peculiar insistence.」
- **后来**：尽管自我反思极具诚意，但该提案在社区反响冷清（HN 仅获 5 分、0 评论），工程界普遍认为将主观“时代感”编码进机器解析整数位破坏直觉。
- **可以类比到**：长期坚持某个版本管理或工程规范“黑技巧”终于遇到瓶颈时，如何诚实推翻自己并检验新方案是否被社区接受。
- **出处**：https://antfu.me/posts/epoch-semver 、https://news.ycombinator.com/item?id=42643955 · 可信度：一手

## C15 · 2025-03 → 2025-07 · 因“法语语法崩溃”移居东京，随后随 NuxtLabs 并入 Vercel

- **处境**：在巴黎居住近两年改善了高压内卷作息（周末开始强制休息），但一直难以攻克法语语法且心怀年轻时赴日生活愿景；同时 NuxtLabs 面临开源全职研发与商业化变现的长期资金压力。
- **他做了什么**：2025 年 3 月在 NuxtLabs 支持下移居日本东京并入读兼职日语学校；4 月以兼职身份牵头 VoidZero 与 NuxtLabs 合作的 Vite DevTools；7 月 8 日随 NuxtLabs 核心团队整体并入 Vercel，将主页更新为 `Working at Vercel / Nuxt`。
- **他自己怎么解释**：谈离开法国：「最不想（留在法国的理由）的话可能是法语吧……我觉得他的语法真的是太糟糕了。」（AsyncTalk EP45）
- **后来**：并入 Vercel 让 Nuxt Studio/UI Pro 等转为免费开源，但也引起 HN 强烈批评，担忧继 Next.js 与 Svelte 之后 Vercel 正形成对全栈 Web 框架的商业控制（HN `44499860`）。
- **可以类比到**：独立开源团队并入大型商业云平台时，如何在获取资源兜底与应对社区“独立性丧失”质疑之间自处。
- **出处**：https://antfu.me/posts/hello-tokyo 、https://vercel.com/blog/nuxtlabs-joins-vercel 、https://news.ycombinator.com/item?id=44499860 · 可信度：一手

## C16 · 2025-05 · 两次尝试学习 Rust 均告放弃，明确守住 TS 上层工具链边界（能力边界实例）

- **处境**：2024–2025 年前端基建全面刮起 Rust 重写潮（Rolldown、Oxc、Rspack），身处 Vite 核心圈并兼任 Vite DevTools 负责人的他面临“是否该亲自掌握 Rust 写底层”的抉择。
- **他做了什么**：先后两次尝试系统学习 Rust 均在复杂类型与借用概念上受挫后，果断决定放弃学习 Rust，在团队协作中彻底把自己锁定在 TypeScript/JS 上层工具链、插件接口与可视化前端（Devframe），把底层解析和打包交给 Rolldown/Oxc 专家团队。
- **他自己怎么解释**：「Rust 给我感觉就听起来就很像法语……我觉得他的概念实在太多了我甚至写不好一个类型……因为我学过尝试学过两次吧，那没学会我其实算是放弃了。」（AsyncTalk EP45）
- **后来**：分工明确后反而效率极高，与 Rolldown/VoidZero 团队在 Vite DevTools 中实现了前后端分离的高效对接。
- **可以类比到**：行业热点转向底层新语言时，资深工程师如何识别个人天赋/兴趣边界、放弃全能焦虑而做精准的架构分工。
- **出处**：https://asynctalk.com/posts/ep45 · 可信度：一手

## C17 · 2025-06 → 2026-10 · `@antfu/eslint-config` 激进精简翻车（#720）与 Oxlint 迁移叫停（#767）（失误与克制）

- **处境**：他极度厌恶冗余重依赖与过慢节点工具链：2025 年 6 月嫌 `eslint-plugin-import-x` 过重且带二进制依赖而将其踢出 `@antfu/eslint-config`；2025–2026 年又探索把配置迁向号称极速的 Rust 工具 Oxlint。
- **他做了什么**：（1）在 v4.14.0 删掉 `import-x` 并用自写 `import-dedupe` 顶替 `import/no-duplicates`，结果用户指出规则语义不等价导致多行重复导入自动修复直接失效（`#720`），后由社区协作者拆出 `eslint-plugin-import-lite` 紧急补回；（2）而在 Oxlint 集成 PR（`#871` / `#767`）中，实测发现目前版本会丢失 Vue/Svelte/JSON/YAML 支持且并不更快，果断决定暂缓发布。
- **他自己怎么解释**：「Unfortunately, in its current state, it's not faster, and it loses a lot of features like Vue/Svelte/JSON/YAML support, so I can't proudly ship it or recommend it yet.」（`#767`）
- **后来**：前者印证了“激进瘦身砍依赖容易误伤边界语义”；后者展示了“不达自身红线宁可按下暂停键也不追速度噱头”的守门意识。
- **可以类比到**：追求配置极简与工具链迁移提速时，如何防范语义功能暗中丢失，以及未达交付标准时敢于叫停上线。
- **出处**：https://github.com/antfu/eslint-config/issues/720 、https://github.com/antfu/eslint-config/issues/767 · 可信度：一手

## C18 · 2025-11 → 2026-06 · 痛斥 Vibe Coding 垃圾 PR 后，转向构建 Agent 护栏并自称转型为 Sculptor

- **处境**：2025 年底起 GitHub 仓库遭批量低质 AI 刷屏 PR 冲击；最初他极其反感大模型直接介入框架设计或开源协作，但在 2026 年受朋友引导深入实战 AI Coding Agent 后，体会到开发范式的实质迁移。
- **他做了什么**：（1）公开严词叫停低质 AI PR（"Vibe coding PRs - STOP please"），制定《`antfu/contribute`》强制要求披露 AI 使用并在 `eslint-plugin-slop` 中用静态规则拦截大模型废话注释与冗余模式；（2）亲自发布 `skills`、`skills-npm`、`@antfu/design` 与 `pulls.review`，并在 2026 年 6 月开始尝试让 Agent 跑起全自动实验循环、自己退居审核和雕琢。
- **他自己怎么解释**：「OSS is always about people more than about code. We don't need more code generated by LLM, we need more people who care.」（2025-11）半年后转向反思角色变化：「my role has shifted from 'builder' to 'sculptor', which is a completely different job.」（2026-06 Bluesky）
- **后来**：把“AI 时代人类如何保住品味与代码健康度”推进为 2026 年下半年的核心基础设施工程主线。
- **可以类比到**：面对颠覆工作流的新技术冲击时，如何先划清协作伦理红线、再亲身实测并重构自己在系统中的定位。
- **出处**：https://bsky.app/profile/antfu.me/post/3m5bkgg2fxs2x 、https://bsky.app/profile/antfu.me/post/3mp62qi4tx226 、https://github.com/antfu/eslint-plugin-slop · 可信度：一手

## C19 · 2026-05 → 2026-10 · 将 Nuxt DevTools 抽象为跨框架、双界面的通用底座 Devframe

- **处境**：先做 `vite-plugin-inspect`，再做 `Nuxt DevTools`，2025 年又从头做 `Vite DevTools`，每次都要重写一遍 RPC、面板容器、UI 挂载、终端与路由注入；同时 2026 年 AI Agent 需要不经过视觉 UI 就能读取的调试通道。
- **他做了什么**：从 Vite DevTools 中进一步下沉抽象出与构建工具、前端框架彻底解耦的中间件底座 **Devframe**（他比喻为 *"unplugin for devtools"*），采用 Web Standard Request/Response 风格定义 Handler，让同一套调试能力自动同时长出 **Web Visual UI** 和 **MCP / CLI Agent 接口**，并随 Nuxt DevTools v4 落地「按需一次性可视化工具」构想。
- **他自己怎么解释**：「For every new feature and convention we introduce, we are adding a bit more abstraction... however there is one problem: the lack of transparency.」（Nuxt DevTools 发布词）以及用 Handler 模型兼顾人类视觉与 Agent 可操作性。
- **后来**：Devframe 不仅支撑起 Vite DevTools 与 Nuxt DevTools v4，也立刻成为他后续新工具 `x18n` 的通用面板底座。
- **可以类比到**：多次在不同框架里重复写同类型工具（比如调试器或管理面板）时，如何抽出一次编写、人机双接口通用的底层协议。
- **出处**：https://antfu.me/posts/pluggable-extensible-playful-devtools 、https://nuxt.com/blog/devtools-v4 · 可信度：一手

## C20 · 2020–2021 → 2026-10 · 移交成名作 `i18n-ally` 后上游停滞，五年后另造跨框架继任者 `x18n`

- **处境**：成名作 `i18n-ally` 支持 20+ 框架后维护负担过重，他在 2020–2021 年将其移交给了本地化商业平台 Lokalise 接管；但数年后商业团队更新放缓、跟不上新框架与 AI 时代多端工具流，社区甚至被迫自己分叉。
- **他做了什么**：2026 年 10 月亲自出手另起炉灶，基于新基建 Devframe 打造框架无关的新一代本地化工具链 **`x18n`**，原生同时支持 CLI、LSP、浏览器面板与 MCP Agent 联动。
- **他自己怎么解释**：「I'm launching x18n, a modern, framework-agnostic successor to i18n-ally!」（2026-10 Bluesky 公告）
- **后来**：完成了早年成名工具在“去 VS Code 单一绑定 + AI/CLI/Web 融合”新底座上的完整代际重写。
- **可以类比到**：当年移交出去的早期项目因新维护方停滞而失去生命力时，如何带着全新一代抽象能力重做继任者而非陷回旧泥潭。
- **出处**：https://github.com/lokalise/i18n-ally 、https://github.com/x18n-dev/x18n · 可信度：一手

## C21 · 2026-06 & 2026-11 · 公开宣布「Class over attributify」与 2026 实验工程的精度局限（Furifont ~80% 争议）

- **处境**：早期在 UnoCSS 中，他本人极力推广过省去 `class="..."` 的 Attributify 无值属性语法；此外在 2026 年他仍保持高频创意小实验（如利用 OpenType 字体连字自动给日语汉字加假名注音的 `Furifont`）。
- **他做了什么**：（1）2026 年 6 月在 `@antfu/design` 与随后动态中明确转向要求 **Class over attributify**，理由是标准 `class` 字符串易于 `grep` 搜索、可被 ESLint 插件稳定排序、且更利于 AI Agent 稳定生成；（2）在 `Furifont` 上靠字体连字黑科技跑出 HN 409 分爆款，但也坦承技术原理局限。
- **他自己怎么解释**：「if you are using UnoCSS attributify mode, I would also suggest you migrate it over to normal class styles」（2026-11 Bluesky）而针对 `Furifont`，日语开发者实测新闻文本准确率仅约 80%，甚至官方 Demo 都存在「行われる」读音误标，被评价为“绝妙的黑科技 abuse 但不应该拿来真正学日语”。
- **后来**：一方面体现了他敢于推翻自己最得意的“炫酷语法糖”，另一方面也印证了他创意小实验有时存在「工程巧思大于真实场景鲁棒性」的边界。
- **可以类比到**：审美/语法糖创新遇到可检索性、团队工具链与 AI 时代一致性要求时，什么时候必须果断收回语法糖；以及如何看待“80 分黑科技原型”与“严肃生产工具”的界限。
- **出处**：https://bsky.app/profile/antfu.me/post/3n2hue2ej222k 、https://news.ycombinator.com/item?id=50100994 、https://github.com/antfu/design · 可信度：一手

## C22 · 2026-10 · 发布 `antfu-simplify`：用「消融实验」把雕塑家（Sculptor）落地成代码精简工法

- **处境**：AI Coding 普及后，Agent 与贡献者提交的 PR 常混入“假想未来”的配置项、一次性封装函数、防不可能状态的空值检查与顺手重构。此前他自称角色已从 `builder` 转为 `sculptor`，但单靠审美直觉口头提修改意见难以复用到日常 PR 与 Agent 执行中。
- **他做了什么**：2026 年 10 月 31 日在 `antfu/skills` 中手写 `antfu-simplify`，把代码修剪流程改造成可重复执行的**消融实验（Ablation Study）**：先用一句话定死本次 PR 的目标作为唯一准绳，盘点 diff 新增的每个部件（函数、封装层、参数、选项、类型、守卫分支、新文件、依赖、注释、测试），逐一尝试删除或内联，每删一批就跑测试、类型检查与 Lint 验证；只有删掉会真破坏行为或可达边界的部件才算“挣得留下的资格”，无关的顺手修改一律回滚。同时明确不走极端短小路线——必须保留真实边界鲁棒性，并将针对单次报错写死的特判泛化为通用规则。
- **他自己怎么解释**：「The method is an ablation study: remove each piece, check whether anything that matters breaks, and keep only what earns its place.」「Right-sized abstraction: the third repetition of something gets extracted; the first and second usually do not. A good abstraction removes more code than it adds.」「The target is neither fewest lines nor most layers, it is the fewest concepts a reader must hold.」
- **后来**：`antfu-simplify` 随即被接入 `antfu-review` 的 PR 审查流水线，成为他 2026 年“雕塑家”理念最具操作性的工程样本。但这套强减法高度依赖高覆盖率的本地校验兜底——他本人也专门在硬规则里加了保险丝：若某段改动缺乏测试覆盖，删前必须显式推演影响或予以保留，避免在复杂业务仓里误删隐式防御逻辑。
- **可以类比到**：审查冗长 PR diff、收敛 AI 生成代码的过度设计，或团队争论“一段逻辑该内联还是抽抽象层”时的可执行判断标准。
- **出处**：https://github.com/antfu/skills/blob/main/skills/antfu-simplify/SKILL.md · 可信度：一手

## C23 · 2026-11 → 2026-12 · 用 `antfu-review` / `issue-triage` / `upgrade-deps` / `create-pr` 划定 AI 参与开源维护的人机红线

- **处境**：2025 年底痛斥 Vibe Coding 垃圾 PR 后，现实难题并未消失——单靠纯手工处理海量仓库的 PR 队列、积压 Issue 与大版本依赖升级依旧容易过载；但如果把 GitHub 写权限全放给 Agent，又会冒出误关善意贡献、评论区冒充维护者制造冲突、忽略供应链投毒或静默引入破坏性升级等风险。
- **他做了什么**：2026 年 11–12 月在 `antfu/skills` 连续手写并定型一整套人机分权工作流：（1）**`antfu-review`（2026-12-04）**：检出或批准首次贡献者 CI 前先只读扫描 `.github/workflows`、生命周期脚本、lockfile 篡改与 prompt injection；检出一律放进临时 `git worktree`；对明确 bug、缺测、lint 错误与保行为精简可直接用 Conventional Commits 补推修复（严禁 force-push），但**严禁自动 merge、严禁在 GitHub 公开质疑或拒关善意 PR**，涉及扩大维护面（新配置/公有 API）一律私下汇总问人，确认就绪只贴 `bot:reviewed` 标签；（2）**`antfu-issue-triage`（2026-12-04）**：确认前纯只读，按已修/重复/垃圾/需求热度与 `low hanging fruit` 生成编号动作表，支持用稳定 `TASKxx` 编码与 `Triage digest` Issue 跨次断点续跑；（3）**对外透明与克制规范**：所有代理评论首行统一标明 ``🤖 *by agent on behalf of `@<username>`:*``（加反引号防 ping 自己）并禁用长破折号，关垃圾 PR 时把判定理由留在本地终端而不发到 GitHub 评论区；（4）**`antfu-upgrade-deps`（2026-11-27）**与**`antfu-create-pr`（2026-12-04）**：用 `taze` 区分内部 `devDependencies`（直接升）与影响下游的 user-facing major（先问人再升，且 `peerDependencies` 只拓宽区间保留旧主版本），PR 正文按变更类型强制贴实证并披露 `User prompts` 与人类审阅状态；另配 `antfu-query` 约定「查事实归 Agent，做决策归用户」，并在 `AGENTS.md` 以 Git SHA 增量 diff 维护按需文档 Skill。
- **他自己怎么解释**：「Maintainers decide; the agent investigates.」（`antfu-issue-triage`）「New config options, public APIs, exports, flags, hooks, or runtime dependencies are permanent commitments. Be strict: reject unnecessary surface expansion unless clearly justified and well-generalized.」（`antfu-review`）「The bar: after the PR, the project's consumers see no change unless the user approved it. ... Widen peer ranges; keep the old majors in them.」（`antfu-upgrade-deps`）「A description conveys belief, not proof.」（`antfu-create-pr`）
- **后来**：这套工作流与 `skills-npm` 配合，让开源维护者在守住社区信任与最终拍板权的前提下，系统性外包了重复调查、冲突合并与依赖迁移苦活；但其前提是仓库本身具备规范的 `ci` 门禁、测试与清晰标签体系，在测试薄弱或流程混乱的仓里直接套用会明显抬高误操作风险。
- **可以类比到**：开源维护者或研发团队引入 AI Agent 辅助 Code Review、Issue 清理、依赖大版本升级与提交 PR 时，如何划清自动化边界、安全闸门与下游兼容契约。
- **出处**：https://github.com/antfu/skills/blob/main/skills/antfu-review/SKILL.md 、https://github.com/antfu/skills/blob/main/skills/antfu-issue-triage/SKILL.md 、https://github.com/antfu/skills/blob/main/skills/antfu-upgrade-deps/SKILL.md 、https://github.com/antfu/skills/blob/main/skills/antfu-create-pr/SKILL.md 、https://github.com/antfu/skills/blob/main/skills/antfu-query/SKILL.md 、https://github.com/antfu/skills/blob/main/AGENTS.md · 可信度：一手
