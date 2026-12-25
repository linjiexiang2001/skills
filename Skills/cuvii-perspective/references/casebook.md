# Cuvii · 案例库

## C01 · 2026-08 · labs：把 AI 复刻做成公开画廊，并当场署名

- **处境**：用 AI 复刻了一批 FUI 与 CRT 动效，起点是 Jerry Liu 的 FUI Field Guide 系列。常规做法是攒成作品集，或者不公开来源。
- **他做了什么**：做成 labs.cuvii.dev。首屏三句话写死在最上面：这是 AI 参与做的；很多是复刻、来源常常不明、署名归原作者；代码可以复制、修改、免费使用。每个效果带 COPY 按钮。001 MOTION 里点名 Jerry Liu。
- **他自己怎么解释**：「THESE RECREATIONS ARE MY WAY OF STUDYING THAT MOTION LANGUAGE. THE ORIGINAL IDEAS AND WORK ARE HIS.」
- **后来**：置顶在 X 上发布（2026-08-21），1.9 万浏览；自报 VISITORS 2,004 / VIEWS 4,273。
- **可以类比到**：参考别人作品后要不要公开、怎么标来源与授权。
- **出处**：https://labs.cuvii.dev · 可信度：一手（站点文案与 X 原帖）

## C02 · 2026-12 · 十四章目录只发布写完的一章，其余用投票排队

- **处境**：开了 Interface Notes，列了十四章：Tokens、Color、Typography、Icons、Layout、Components、IA、Wording、Feedback、Motion、With agents、Checklist、Resources。
- **他做了什么**：只把 Typography 写成约万词长章（含可拖动对照 demo 与底部调试面板），其余章节页面留一句占位「Writing this chapter. Upvote to move it up next.」，让读者投票决定下一章（Tokens 已积 295 票）。
- **他自己怎么解释**：目录页连排六句「They say ...」（AI 会取代设计师、UI 要死了、软件死了、没人在乎细节了），收在「I still enjoy the process. / These are my notes. / I hope they help.」
- **后来**：2026-12-25 推广帖 4 万浏览 / 489 赞 / 75 转发；同日补帖讲「底部还有调试面板」。
- **可以类比到**：体系化内容先做全还是先做深；未完成部分要不要公开排队。
- **出处**：https://cuvii.dev/notes 与 https://x.com/thecuvii （2026-12-25 抓取） · 可信度：一手

## C03 · 2026-12 · 把「禁分隔线」写进 AGENTS.md

- **处境**：请 agent 生成界面，反复得到「几乎每一行下面都有一条分隔线」。
- **他做了什么**：先靠间距解决（组内 4px、组间 24px），再把「禁 divider」写进 AGENTS.md，并要求 agent 在组与组之间留更多空间。
- **他自己怎么解释**：「It's December 2026, and I still get a divider after nearly every row when I ask an agent to build a UI. To avoid that particular bit of AI slop, I've banned dividers in my AGENTS.md and asked the agent to leave more space between groups.」
- **后来**：这条成为他「规则要能被 agent 读到」的代表动作，与后来发布的 @cuvii/lint 一脉相承。
- **可以类比到**：审美偏好怎么落成 agent 可执行的硬约束。
- **出处**：https://cuvii.dev/notes/typography · 可信度：一手

## C04 · 2026-12 · 标题与正文同字号同字重，只靠上下空间分层

- **处境**：要证明「层级不一定要靠加大加粗」。
- **他做了什么**：在长文里做了一个可切换的对照：H4「Handoff checklist」与正文同为 15px、同字重，仅靠上方 22px、下方 6px 成立；再打开 Weight / Color / Size 三个开关，让读者看到加得越多越难分主次。
- **他自己怎么解释**：「You don't need to pull every lever at once. Pile too many text styles into one place and everything looks important, so nothing stands out.」
- **后来**：同章给出设置面板对照：标签下方 4px、条目之间 24px，不用一条分隔线。
- **可以类比到**：界面看起来「平」、什么都想加粗、层级堆不出来。
- **出处**：https://cuvii.dev/notes/typography · 可信度：一手

## C05 · 2026-12 · 按 x-height 而不是 font-size 判断大小

- **处境**：同一套 16px 在不同字体里观感差一大截。
- **他做了什么**：给出可切换对照：16px Inter 的 x-height 约 8.7px，16px Halant 约 7.3px；打开「Matched x-height」后 Halant 要设到 19.2px 才看起来一样大。另举 Atkinson Hyperlegible Next（7.9px）与 Newsreader（7.1px）。
- **他自己怎么解释**：「How big text looks depends a lot on how much of that square the lowercase letters fill.」
- **后来**：延伸到等宽混排：16px Inter 旁的 16px Paper Mono 显得又大又重，他改用 14px。
- **可以类比到**：换字体后整套尺寸失衡、代码块与正文不协调。
- **出处**：https://cuvii.dev/notes/typography · 可信度：一手

## C06 · 2026-12 · 密排界面用 1px 级字号阶梯

- **处境**：工具型界面要在 11–16px 之间同时容纳快捷键、元信息、正文、小标题。
- **他做了什么**：引用 Craft Agents（11px 起一像素一档到 16px，只有 20px 与 30px 两个大档）与 Linear（正文 15px，下接 13/12/11），对照 Tailwind 在 15px 以下只有 14 与 12 两档；给出自己的起点 11/13/14/15。
- **他自己怎么解释**：「Dense interfaces like Craft Agents and Linear often need finer steps at the small end of the type scale.」
- **后来**：说明同一界面里工具调用 13px/18px 行高、回复 15px/24px 行高，仅差 2px 与 6px。
- **可以类比到**：字号只有三档、标签与正文分不开、界面挤成一片。
- **出处**：https://cuvii.dev/notes/typography · 可信度：一手

## C07 · 2026-12 · 行宽用 ch、行高按字号分档

- **处境**：宽屏上一行太长，读到行尾回不到下一行开头。
- **他做了什么**：行宽按 Butterick 的经验法则定：小写字母表能排满 2–3 次，16px Inter 约 450–660px 即 45–65ch；行高用无单位值随字号缩放，但大字号单独收紧——48px 标题用 1.06 行高、`letter-spacing: -0.03em`；小号全大写反之给 `+0.09em`。
- **他自己怎么解释**：「In CSS, a unitless line-height scales with the font size.」/「At large sizes, even a small gap between letters is easy to spot.」
- **后来**：还给了字重解法：间距满意但段落仍偏黑时，用可变字重取中间值 450。
- **可以类比到**：读串行、标题行距松垮、段落「太黑」。
- **出处**：https://cuvii.dev/notes/typography · 可信度：一手

## C08 · 2026-12 · 字体加载先算布局位移

- **处境**：web font 到位后标题从两行跳回一行，下方内容整体上移。
- **他做了什么**：给出 `size-adjust` 对齐 fallback 平均字宽、`ascent-override`/`descent-override` 调上下空间（并注明 Safari 27.3 才支持后两者）；子集化，按 `unicode-range` 分片；语言菜单这类固定项用系统字体，避免为一个词多拉一个子集；提到 Good Rag / Justif 这类预处理断行的工具。
- **他自己怎么解释**：「You can reduce that layout shift by adjusting the fallback font in @font-face.」
- **后来**：演示 fallback 更宽时标题提前换行、字体到位后段落回落 24px。
- **可以类比到**：字体替换导致 CLS、首屏跳动。
- **出处**：https://cuvii.dev/notes/typography · 可信度：一手

## C09 · 2026-12 · 断行治理：balance、pretty、不换行空格

- **处境**：标题末行只挂一个孤字；落地页断句断在短语中间。
- **他做了什么**：标题 `text-wrap: balance`（两行时长度接近）；正文 `text-wrap: pretty`（避免末行孤字）；落地页按「一句一行」优先保短语完整；必须绑在一起的两个词用 `&nbsp;`。
- **他自己怎么解释**：「For headings, I usually set text-wrap: balance. When a heading runs to two lines, I like them to be roughly the same length.」
- **后来**：说明 justify 下逐行贪心排版会造成某行词间距被拉宽，需回看上一行断点。
- **可以类比到**：标题孤字、正文末行一个词、两端对齐出现大空隙。
- **出处**：https://cuvii.dev/notes/typography · 可信度：一手

## C10 · 2023→2025 · subway 把数据截止与覆盖范围写在最上面

- **处境**：做一个中国城市地铁可视化，公开后会被当成「现成数据源」使用。
- **他做了什么**：README 顶部大字标「🚇 数据截止：2023年6月」；正文注明只覆盖「部分」城市、数据来自各地官方；MIT 许可；技术栈 Vue 3 + Nuxt 3 + Deck.gl。
- **他自己怎么解释**：（无额外自述，靠文档位置表达优先级）
- **后来**：成为他最受关注的项目（655 stars），也是「先写局限」这个习惯的最早证据之一。
- **可以类比到**：公开数据类作品怎么管理预期、避免被误用。
- **出处**：https://github.com/thecuvii/subway · 可信度：一手

## C11 · 2024-10 · 把私人摄影需求做成公开 TypeScript 库

- **处境**：他自己拍胶片、用富士相机配方，需要从 EXIF maker notes 里读配方数据。
- **他做了什么**：抽成 `fuji-recipes`——一个从 EXIF 读富士胶片配方的 TypeScript 库，公开在 GitHub（36 stars）。
- **他自己怎么解释**：README 定位为「A TypeScript library to extract Fujifilm camera recipe data from EXIF maker notes.」
- **后来**：与摄影页一起说明他不是「顺手拍拍照」，而是长期拍胶片并把需求工具化。同类脉络还有 2023 的 `iconx`（从 iconfont 生成组件）与 2026 的 `@cuvii/lint`。
- **可以类比到**：自己的重复劳动要不要包成工具并公开。
- **出处**：https://github.com/thecuvii/fuji-recipes · 可信度：一手

## C12 · 2026 · 作品页按「界面片段」陈列，而不是按项目讲故事

- **处境**：设计工程师要展示做过什么，常规做法是每个项目一段故事加几张总览图。
- **他做了什么**：work 页按「项目 + 具体界面状态」逐条列，例如「统一的组件语言 — Raft Design System」「可调整尺寸的看板卡片 — Hiko」「带来源引用的回答 — Hipo Hipo」「Agent 工具权限 — Hipo Hipo」「月食 — Solaris」；页面顶部有一条 `加载中 100%` 的进度读数。
- **他自己怎么解释**：（未附自述，靠陈列方式表达）
- **后来**：作品线覆盖 Raft / Reverie / Hiko / Muse / Mira / Hipo Hipo / Labs / Flapkit / Solaris 与十余个实验。
- **可以类比到**：设计工程师怎么用「片段」而不是「故事」证明能力。
- **出处**：https://cuvii.dev/zh/work · 可信度：一手

## C13 · 2026-12 · 用提问包装技术判断做钩子

- **处境**：要在 X 上推广一篇万字排版长文。
- **他做了什么**：不写摘要，而是连抛四个可验证的疑问：「同样是 16px，为什么有的字体看起来就是大一号？标题和正文怎么拉开层级，行高字距怎么调，中英文怎么混排，还有字体怎么挑、字号怎么定？我们来聊一聊。」续帖只补一句「底部还有调试面板，可以直观感受不同参数对排版的影响。」
- **他自己怎么解释**：（帖子本身就是方法示范）
- **后来**：4 万浏览 / 489 赞 / 75 转发；2026-12-19 转发他人排版文时补一句「这些排版技巧同样适用于中文」。
- **可以类比到**：技术内容怎么起标题、怎么把结论藏进提问里。
- **出处**：https://x.com/thecuvii（2026-12-25 抓取） · 可信度：一手

## C14 · 2026-08→09 · 效果作品用「仪表读数」当版式语言（张力案例）

- **处境**：labs 是效果画廊，天然容易做成大图流。
- **他做了什么**：把整页做成一块仪表：SCAN 018 / LIVE / HOLD / FMT 1680 / COLS 06 / DATE / RES 1908×943 / DPR 1 常驻边栏，配中英双语单字块（動效、磷光、閃爍、殘影、掃描），每个效果卡带 COPY。
- **他自己怎么解释**：「THIS IS LAB WORK I MADE WITH AI.」
- **后来/争议**：这套语汇与他「反 AI slop、反装饰」的主张存在张力——他自己用分区解释（效果本身是产品），但没给统一配额。这是本 Skill 里唯一一条「主张与产出互相拉扯」的案例。
- **可以类比到**：既要克制又想做记忆点时怎么划边界。
- **出处**：https://labs.cuvii.dev · 可信度：一手
