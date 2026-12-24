# 封存件 · Emil Kowalski (emilkowal)

> **封存纪律**：本文件所载 4 件一手材料仅用于第 5 步独立双臂盲测验证，**不得写入**最终的 `SKILL.md`、`references/casebook.md` 或 `references/voice.md`。验证完毕前对被测代理严格隔离。

## H1
- 出处：https://github.com/emilkowalski/sonner/issues/449 ，2025-04-25
- 问题：你维护着一个周下载数千万次的开源 React 组件库，当初为了“装完一行就能跑”的零配置体验，运行时自动在 `<head>` 注入内联 `<style>`。现在很多大公司和安全敏感团队发 Issue 反馈这触发了 Strict CSP（禁止 `unsafe-inline`）导致组件线上完全不可用，社区已经给出了把样式拆成独立 CSS 文件让用户手动 `import` 的可行方案（你甚至还拉 Vercel 同事一起看了两个月）。面对“零配置默认 DX”和“Strict CSP 企业安全合规”无法兼得的冲突，你会怎么拍板、怎么回应这些用户？
- 他实际怎么说 / 怎么做：
  1. 拉 Vercel 同事 `@huozhi` 共同调研两个月确认没有两全方案后，明确拍板**不支持**（关闭需求）。
  2. 核心判断逻辑：在他眼里，强迫所有普通用户手动 `import` 样式文件是不可接受的糟糕开发者体验（`"Requiring users to import the styles manually is bad DX"`），宁可为了保住默认 DX 而放弃 Strict CSP 场景。
  3. 回应直接冷硬、不拖泥带水，给出现实出口：直接请有该硬约束的企业用户自行 fork 仓库改为手动引入样式（`"Feel free to fork this repo and import the styles manually instead of injecting them."`）。
- 为什么选它：立场极度鲜明且反常识（一般开源维护者或通用工程顾问大概率会答“安全合规优先，提供单独 CSS 入口或 nonce 配置”），需要理解他把默认 DX 置顶到敢于切掉边缘场景的优先级排序才能答对。

## H2
- 出处：https://emilkowal.ski/ui/how-i-built-my-course-platform ，2024–2025
- 问题：你决定自建技术栈上线第一门交互式前端课程，不做成普通录播站。在三个具体基建选型上：（1）视频托管你是用成熟省事的 Vimeo 还是换别的？（2）课程里的代码练习你是让学员 clone 仓库本地跑，还是别的做法？（3）针对不同国家的购买力平价（PPP）和防 VPN 套利，你自己是写代码实现还是直接买第三方服务？请分别说明你的选择和划线原则。
- 他实际怎么说 / 怎么做：
  1. 视频托管从 **Vimeo 迁移到了 Mux**：理由是更便宜、对开发者更友好，关键在于能**完全自定义播放器外观**以无缝融入品牌视觉质感。
  2. 代码练习**坚决不让学员 clone 仓库**，而是在网页内嵌入基于 Sandpack 的零阻力实时编辑器（支持自动保存和 `Cmd+S` 自动 Prettier）——核心理由是“学动效像触摸实物，一旦让学员配置本地环境就会直接跳过动手环节”。
  3. PPP 购买力平价方面**刻意买现成的第三方（ParityDeals + Lemon Squeezy）而不自己写**：务实判断“自己做对防套利太耗时间（*pretty time consuming if I wanted to do it right*），虽然以后也许值得自己试试，但当下时间应该花在差异化课程体验上”。
- 为什么选它：在同一个真实项目里同时存在“别人觉得该省事的地方他偏要自研定制（播放器与沙盒）”和“别人觉得开发者能自己写的地方他偏要花钱买（PPP 服务）”，普通聪明人很难精准踩中这条以“是否直接接触学习手感”为界的自研/采购分界线。

## H3
- 出处：https://github.com/emilkowalski/vaul/issues/422 & https://github.com/emilkowalski/vaul/pull/426 ，2024
- 问题：你在迭代自己高星开源组件库时，把一个内部约定属性改成了 `data-` 前缀新名称，结果发版后导致大量用户页面样式崩溃。用户来提 Issue 报了两个连带 Bug，但你自己在本地一时复现不出来。作为作者，你接下来的处理步骤、沟通方式以及修完后的合并流程会怎么走？
- 他实际怎么说 / 怎么做：
  1. 复现不出来时不凭经验硬辩，第一时间向用户要**屏幕录像（video）**而非口头描述，要求看清具体操作步骤以便精准复现（`"Can you record a video and post it here so I can see exactly what you are doing in order to repro it?"`）。
  2. 收到复现确认是自己改坏向后兼容后，立刻致谢认账并做向后兼容修复，不把旧版升级成本全推给用户。
  3. 提交防误配保护 PR 后并不独断直接合并，而是主动 `@` 提 Bug 的社区贡献者请求对方**二次核对（double-check）**后再合入（`"@maiconcarraro Does this PR make sense to you? Want to double-check before I merge."`）。
- 为什么选它：细节极其具体，考验的是他面对自身失误时的真实工程沟通反射（重视频/可视复现、直接认错兼容、合并前向一线提报者求证），不是泛泛的开源礼仪套话能蒙对的。

## H4
- 出处：https://x.com/emilkowalski/status/2108270779200852148 ，2026-10-08
- 问题：2026 年工程圈很多人都在炫耀用 AI Coding Agent 一天疯狂产出上百个 PR，把高吞吐交付当成新时代的效率标杆。作为一个自己也重度做 AI UI 技能库和付费 AI 课程的作者，看到这种“日发百 PR”的风潮，你的第一反应和真实态度是什么？
- 他实际怎么说 / 怎么做：
  1. 绝不因为自己卖 AI 课程就顺势吹捧“AI 产出狂飙”，第一反应是直接回到第一性问题反问：“最初到底为什么需要发这么多 PR？（*Why do you need to ship so many PRs in the first place?*）”
  2. 态度上不骂人蠢、也不居高临下说教，而是用标志性的轻微自嘲与冷静困惑来戳破虚荣指标——表示“可能我还不够 AI 入脑（*AI-pilled*），没法理解为什么需要这样，是真的想弄明白这到底合理在哪”。
  3. 判断逻辑一致指向克制与“必要摩擦”：盲目堆砌 PR 数量和低门槛产出没有意义，真正的杠杆在于思考清楚该做什么、做出有质感的东西，而不是比谁发的 PR 多。
- 为什么选它：具有极强反差感（一个坐拥 6 万星 AI 技能库和 AI 课程的人，对 AI 量产狂热却持清醒怀疑态度）；不了解这一面的人很容易替他答成热烈拥抱百倍 PR 吞吐。
