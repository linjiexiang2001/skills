# 05 · 决策记录与行动

每条都是「有岔路、他选了其中一条」的过去时叙事。来源：仓库 README、Notes 正文、X 原帖、站点文案，均为一手交付文档；动机只采信文档里写出来的部分。

## D1 · 2026-08 · labs：把 AI 复刻做成公开画廊

- **处境**：他用 AI 复刻了一批 FUI / CRT 动效（Jerry Liu 的 FUI Field Guide 系列是起点）。常规做法是攒成作品集，或干脆不公开来源。
- **他做了什么**：做成 labs.cuvii.dev，首屏三句话交代「这是 AI 做的 / 很多是复刻、来源常不明、署名归原作者 / 代码随便复制修改使用」；每个效果带 COPY 按钮；001 MOTION 点名 Jerry Liu。
- **他自己怎么解释**：「THESE RECREATIONS ARE MY WAY OF STUDYING THAT MOTION LANGUAGE.」
- **可以类比到**：把学习性产出公开时，来源与授权怎么处理。

## D2 · 2026-12 · Interface Notes：只发布写完的一章，其余用 upvote 排队

- **处境**：列了十四章的界面设计方法论目录。
- **他做了什么**：只把 Typography 写成万字长章（含可拖动对照 demo 与调试面板），其余页面留 "Writing this chapter. Upvote to move it up next."，让读者投票决定顺序（Tokens 已积 295 票）。
- **他自己怎么解释**：目录页 "I still enjoy the process. / These are my notes. / I hope they help."
- **代价**：目录像完整体系，实际只有一章有内容——公开的结构性缺口。
- **可以类比到**：体系化内容该先做全还是先做深；未完成部分要不要公开排队。

## D3 · 2026-12 · Typography 章：把「禁分隔线」写成 AGENTS.md 硬约束

- **处境**：请 agent 生成界面，反复得到「几乎每一行下面都有一条分隔线」的结果。
- **他做了什么**：在 Typography 章里把它写成案例，并说已在 AGENTS.md 里禁掉 divider，改成让 agent 在组与组之间留更多空间。
- **他自己怎么解释**：「To avoid that particular bit of AI slop, I've banned dividers in my AGENTS.md and asked the agent to leave more space between groups.」
- **可以类比到**：审美偏好怎么转成 agent 能执行的规则。

## D4 · 2026-09 · flapkit：动效引擎按 import 路径分家

- **处境**：翻页字符牌需要同时支持 CSS 动画与 Canvas 渲染；常规做法是给组件一个 `renderer` 运行时开关。
- **他做了什么**：改成 `flapkit/motion/css/*` 与 `flapkit/motion/canvas/*` 两条显式入口，由入口提供 renderer；README 明写 CSS 入口不依赖 Canvas renderer、纯 CSS 使用者可 tree-shake，旧的运行时 switch 只留兼容。
- **代价**：入口不再接受 `renderer` 选项，老用法要迁移。
- **可以类比到**：可选实现怎么定包体边界。

## D5 · 2026-09 · solaris：每个天体一个入口，纹理不进包

- **处境**：14 个天体场景的 React shader 组件库，纹理贴图体积大。
- **他做了什么**：每个天体一个 subpath 入口；纹理文件不进 npm 包，由使用者托管或给 CORS 地址；默认开离屏暂停、WebGL 上下文恢复、reduced-motion。
- **他自己怎么解释**：「Per-component entry points so applications only import the effects they use.」/「Texture files are not included in the package.」
- **可以类比到**：视觉资产重的组件怎么控首屏成本与失败恢复。

## D6 · 2026-11→12 · @cuvii/lint：规则做成 preset，并托管 AGENTS.md 段落

- **处境**：给 agent 写的规则留在对话里会丢。
- **他做了什么**：发布 lint 包，`init` 读 package.json、workspace catalog、tsconfig，识别框架后写配置，并更新 AGENTS.md 中由它托管的一段；规则取向很硬（禁 any、禁类型断言、禁 `../`、a11y、React Compiler）。
- **可以类比到**：怎么让工程共识在多 agent 仓库里不衰减。

## D7 · 2026-09 · emberfall：AI 生成美术，但把局限写进 README

- **处境**：单人做一场 Boss 战，美术用 AI 生成姿势序列帧。
- **他做了什么**：固定 60Hz 模拟 + 插值、hitstop 冻结双方动作并对齐伤害帧端点；语言切换不重开战斗、清输入、取消蓄力；README 直说「不等同于商业独立游戏的逐帧人工精修」「不是美术质量认证」「真实硬件手柄、iOS Safari、低端手机尚未实机验证」。
- **可以类比到**：用 AI 补产能时，怎么在交付物里标注成色与未验证范围。

## D8 · 2023-05→2025-11 · subway：把「数据截止」写在最上面

- **处境**：中国城市地铁可视化，655 stars，GitHub 上最受关注项目。
- **他做了什么**：README 顶部大字标数据截止时间，说明只覆盖「部分城市」，MIT 许可。
- **可以类比到**：公开数据类作品怎么管理预期。

## 言行对照（不调和，只记录）

- 他主张 restraint、禁分隔线、反 AI slop（D3），自己也大量产出 CRT / 磷光 / 扫描线 / 翻页牌这类高装饰语汇（D1、D4）。两者靠**分区**共存：装饰集中在 labs 与 Flapkit/Solaris 这类「以效果本身为产品」的地方，方法论章则主张克制。他没有给出统一的配额公式。
- 他做体系（十四章目录、Raft 设计系统），但体系只落了一章（D2）。
