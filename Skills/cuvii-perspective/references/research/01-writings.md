# 01 · 著作与系统写作

来源：cuvii.dev/notes（Interface Notes，2026）、cuvii.dev/zh 首页文案、labs.cuvii.dev 版面文案、GitHub 仓库 README（flapkit / solaris / lint / emberfall / subway / fuji-recipes / iconx / devfools / blurrio / screencap / me）。可信度：一手。

## Interface Notes 的结构

目录十四章：Hello、Tokens、Color、Typography、Icons、Layout、Components、IA、Wording、Feedback、Motion、With agents、Checklist、Resources。

2026-12-25 抓取时，只有 **Typography** 写完（约 1.1 万词，含可交互 demo）；其余章节页面正文只有一句占位：

> "Writing this chapter. Upvote to move it up next."

（Tokens 章页面积了 295 个 upvote。）目录页自述：

> "Design is hard. / You need taste. / You need restraint. ... They say AI will replace designers. / They say UI is dying. / ... I still enjoy the process. / These are my notes. / I hope they help."

## Typography 章的核心主张（逐条，带原文）

1. 排版承载信息，且「不读也能看出结构」：

> "Zoom out on an article until you can't read a word of it. You can still pick out the headings and tell where one section ends and the next begins."

2. 层级只有两个杠杆：样式与空间，且结构先于美观：

> "You build hierarchy with two levers: styling (size, weight, and color) and space (indentation, position, and spacing). Both serve structure first, aesthetics second."

3. 可以完全不动样式：

> "Sometimes you don't need to touch the styling at all. Headings and body text can share the same size, weight, and color. Spacing and indentation alone are enough to set them apart."

4. 具体对照：H4「Handoff checklist」与正文同为 15px、同字重，靠 **上方 22px / 下方 6px** 成立；设置面板 **标签下 4px、条目间 24px**。

5. 明确禁分隔线，并写进 AGENTS.md：

> "It's December 2026, and I still get a divider after nearly every row when I ask an agent to build a UI. To avoid that particular bit of AI slop, I've banned dividers in my AGENTS.md and asked the agent to leave more space between groups."

6. 行宽用 `ch` 定，45–65ch；宽列要加行高：

> "For comfortable reading, the lowercase alphabet should fit across the column two or three times. In 16px Inter, that works out to roughly 450px to 660px, or 45ch to 65ch in CSS."

Tailwind Typography 的 65ch 被当作区间上界引用。

7. 行高用无单位值随字号缩放；大字号要单独收紧：标题 48px 用 **1.06** 行高 + `letter-spacing: -0.03em`；小号全大写标签用 **+0.09em**。

8. 感知大小由 x-height 决定：

> "At 16px, Inter looks noticeably bigger than Halant. Its x-height is about 8.7px, compared with 7.3px for Halant."

提供 `Matched x-height` 开关，把 Halant 调到 19.2px 才对齐观感。

9. 等宽与比例字混排要降 1–2px：16px Paper Mono 与 16px Inter 并排显大，他改用 14px 代码。

10. 密排工具的字号阶梯按 1px 递进：Craft Agents 从 11px 一档一档到 16px，只有 20px 与 30px 两个大档；Linear 以 15px 为正文、下接 13/12/11px。对比 Tailwind 在 15px 以下的档位只有 14 与 12。

> "Dense interfaces like Craft Agents and Linear often need finer steps at the small end of the type scale."

他自用起点：11 / 13 / 14 / 15。

11. 字重取连续值调「排版灰度」：

> "If I'm happy with the spacing and the paragraph still looks too dark, I'll try a lighter weight. Sometimes 500 feels a touch too heavy and 400 a touch too light."

Linear preset 正文用 450。

12. 断行治理：标题 `text-wrap: balance`，正文 `text-wrap: pretty`，落地页「一句一行」，不该分开的两词用 `&nbsp;` 绑住；手工修断行用 Good Rag / Justif。

13. 选字体要看整屏而非 specimen 页，并检查易混字符（大写 I / 小写 l / 数字 1；r 与 n 连读成 moming）；代码、快捷键、版本号用等宽。

14. 字体加载先算 CLS：`size-adjust` 对齐平均字宽，`ascent-override` / `descent-override` 调上下空间（Safari 27.3 才支持）；子集化、`unicode-range` 分片；语言菜单这类固定项用系统字体避免多拉一个子集。

## 站点与 labs 的写作

- 首页：「我是 Cuvii，设计工程师。平时主要琢磨产品设计、设计系统、创意编程，也拍拍照。十岁自学 Photoshop，高中开始写代码……」英文版 "Scroll for the less serious stuff."
- labs：`THIS IS LAB WORK I MADE WITH AI.` / `MANY RECREATE A VIDEO OR AN IMAGE. SOURCES ARE OFTEN UNKNOWN. CREDIT STAYS WITH THE ORIGINAL AUTHORS.` / `COPY THE CODE. MODIFY IT. USE IT FREELY.`；001 MOTION 明写致敬 Jerry Liu 的 FUI Field Guide，称复刻是「study that motion language」。
- labs 的界面本身是一块仪表：SCAN 018 / LIVE / FMT 1680 / COLS 06 / DATE / DPR / RES 状态栏 + 中英双语字词（動效、磷光、閃爍、殘影、掃描）。

## 和先验不一样的地方

- 推翻：「特效 demo 作者」→ 唯一完成的长文是排版与结构方法论，且反分隔线、反堆样式。
- 新增：把「禁分隔线」写成 AGENTS.md 硬约束，是方法论落进 agent 流程的具体动作。
- 加深：字体工程（CLS、子集、override）与排版审美在同一章里，说明他是把排版当工程问题处理的。
