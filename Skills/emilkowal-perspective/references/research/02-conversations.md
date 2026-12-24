# 第 2 路调研：长对话、访谈与即兴表达特征（产品品味与独立/开源成长路径）

> **核心事实先说在前面**：经过对主流英文与波兰语技术/设计播客、YouTube 视频、Hacker News、Product Hunt 及 GitHub 的系统性核验，**Emil Kowalski 几乎不走传统播客嘉宾巡回、真人出镜专访或大会演讲路线**。他唯一确认的外部视频嘉宾出声是 2026 年 10 月 Enrico Tartarotti 的专题片 *The Ridiculous Engineering Of Animations*（非出镜口述片段）；其余大量“即兴回应与真实思考碰撞”发生在 **GitHub Issues / PRs 的无脚本维护对话**，以及他个人站 `emilkowal.ski` 上自剖失误与幕后的长篇复盘中。

---

## 一、长对话与访谈全网排查与一手存档清单

### 1. 已定位并存档的一手材料（共 3 份存档文件）

1. **外部视频嘉宾出声（唯一确认的外部长视频嘉宾参与）**
   - **项目**：Enrico Tartarotti — *The Ridiculous Engineering Of Animations*（YouTube，2026 年 10 月，时长 `18:36`）
   - **链接**：https://www.youtube.com/watch?v=z3Lo5QT7nME
   - **可信度**：一手（本人原始口述录音在 YouTube 播出，由 `search_web` 从该视频索引提取出逐字原话；**抓取限制**：本地执行 `yt-dlp` 与 Python 抓取均遭遇 YouTube `Sign in to confirm you’re not a bot.` 拦截，未能下载完整 `.vtt` 字幕文件）。
   - **存档**：[2026-10_enrico-tartarotti-ridiculous-engineering-of-animations.md](../sources/interviews/2026-10_enrico-tartarotti-ridiculous-engineering-of-animations.md)
   - **特征**：【别人说他的 / 二手交叉印证】按 `search_web` 对该视频的说明，他因个人偏好不在镜头前露面，仅以语音/画外口述专家的身份拆解动画物理感与可打断性。

2. **GitHub 维护者无脚本实时对话（2023–2026）**
   - **来源**：通过 GitHub REST API 直接拉取 `emilkowalski/sonner`、`emilkowalski/vaul`、`emilkowalski/skills` 的 Issue / PR 评论与 Commit（仅 `sonner` 和 `vaul` 他本人参与评论的 Issue 就分别有 332 个和 228 个）。
   - **可信度**：一手（无提纲、面对真实开发者质疑与 Bug 追问的即兴答复）。
   - **存档**：[2023-2026_github-maintainer-dialogues.md](../sources/interviews/2023-2026_github-maintainer-dialogues.md)

3. **个人网站第一人称幕后复盘长文（补充一手自述）**
   - **来源**：直接抓取 `https://emilkowal.ski/ui/animating-in-public`、`building-an-animation-course`、`how-i-built-my-course-platform`、`developing-taste`、`friction-as-a-feature`、`agents-with-taste`、`building-a-toast-component`、`building-a-drawer-component`。
   - **可信度**：一手（严格标注为第一人称复盘散文，不冒充外部访谈）。
   - **存档**：[2024-2026_emilkowal-ski-retrospectives-and-behind-the-scenes.md](../sources/interviews/2024-2026_emilkowal-ski-retrospectives-and-behind-the-scenes.md)

### 2. 已逐一核实排除的误传/伪线索（反幻觉核查）

- **Dive Club (`dive.club`)**（【我核验的 / 一手网站源码】）：搜索引擎摘要曾误称他做客过 Dive Club；但直接抓取 `https://www.dive.club/sitemap.xml`（677 条 URL）与 `https://www.dive.club/episodes`（5.5 MB 页面源码），均 **0 匹配**（仅有一位同名近音的 Emily Campbell，以及 Kyle Zantos 在节目里谈及借鉴 Emil 的 `skills`）。
- **Syntax.fm**（【我核验的 / 一手网站源码】）：直接检索 `https://syntax.fm/sitemap.xml` 为 **0 匹配**；Ep. #1058（https://syntax.fm/show/1058/can-we-still-be-proud-of-what-we-build ）仅是主持人提及并推荐 `emilkowalski/skills`。
- **devtools.fm / PodRocket / Przeprogramowani**（【我核验的 / 一手网站源码 & 检索】）：直接抓取 `https://www.devtools.fm/episodes` 与 `https://podrocket.logrocket.com/` 均为 **0 匹配**；波兰本土主流 IT 播客也无其做客记录。
- **Armchair Safari e13: Emil's slick animations**（https://www.youtube.com/watch?v=ofoVCws7gFs ，13:25）：【二手交叉印证】实为设计师 Jesper Bylund 主持的“坐在扶手椅上看他人设计作品”单人点评节目（第 13 期），并非 Emil 受访。同样被 YouTube 人机验证拦截无法抓字幕。
- **Hacker News 问答**（【我核验的 / 一手 API】）：通过 Algolia HN API 核实账号 `emilkowalski`（karma = 2）仅发过 3 条链接贴（`Show HN: Sonner`、`Show HN: Vaul`、`Agents with Taste`），在 *Purposeful animations*（134 条评论）、*Developing Taste*（51 条评论）等热帖下均 **0 评论参与**。
- **KontainerKonf 演讲者 Emil Kowalski**：同名不同人（云原生/后端工程管理者）。

> **元发现（【他做的】+【我推断的】）**：Emil Kowalski 自己个人 YouTube 频道 `@emilkowalski_` 也没有公开长视频，课程 `animations.dev` 反而是**他去采访别人**（采访了 Family 的 Lochie Axon、Fey 的 Dennis Brotzky、poolside 的 `mrncst`、Vercel 的 Henry Heffernan，以及邀请 Josh Puckett 做客座课程）。他把“对外表达”高度集中在**可交互网页 Demo、X/Twitter 短视频、结构化文章与代码级 `SKILL.md`**，刻意回避了耗费精力且不可控的播客闲聊与会议舞台演讲。

---

## 二、被追问时他怎么拆解和回答

从他在外部视频口述、GitHub Issue 连环追问及课程反馈里的应对来看，他拆解问题有四套非常稳定的反应模式：

1. **先用“最小可复现”或“场景定位”把抽象抱怨收敛成具体问题，不接泛泛的指责**
   - 【他做的 / 一手】在 `vaul#294`（https://github.com/emilkowalski/vaul/issues/294 ）、`vaul#161`、`vaul#422`、`sonner#5` 中，面对用户抱怨“移动端输入法遮挡”、“升级样式坏了”、“className 不生效”，他第一反应几乎永远是先反问边界或要复现沙盒：
     - `sonner#5`: `"Are the classnames in the html and just overriden by library css or are they not there at all?"`
     - `vaul#422`: `"I'm unable to reproduce both of the bugs. Can you record a video and post it here so I can see exactly what you are doing in order to repro it?"`
     - `sonner#449`: `"The solution here would be moving into a stylesheet instead of injecting the styles into the head, am I understanding it correctly?"`

2. **当用户的工程诉求与“默认体验/DX”冲突时，先试探折中，确认不可兼得后毫不犹豫地划边界拒绝**
   - 【他说的 / 一手】在 `sonner#449`（https://github.com/emilkowalski/sonner/issues/449 ）中，面对企业级应用严格 CSP 策略不兼容自动注入 `<style>` 的硬需求，他拉来 Vercel 同事 `@huozhi` 一起研究两个月后，给出极干脆的拒绝：
     > "We've looked into it with @huozhi, but decided not to support it. Requiring users to import the styles manually is bad DX and there doesn't seem to be a good solution that would support both. Feel free to fork this repo and import the styles manually instead of injecting them."
   - 【我推断的】他宁愿让少数严格 CSP 用户去 fork 仓库，也不愿为了兼容性牺牲 99% 普通用户“装完即用、不用手动引入 CSS”的零摩擦开发体验。

3. **拆解动画手感问题时，永远从“用户此刻在物理空间/时间流里的控制权”切入，而不是先讲 CSS/JS 属性**
   - 【他说的 / 一手】在 `z3Lo5QT7nME`（https://www.youtube.com/watch?v=z3Lo5QT7nME ）被问到为什么 iOS 动画不拖沓时，他不讲帧率，先拆解“中途可打断/重定目标（retarget）”给人的心理控制感：
     > "one of the things that contributes to those animations not feeling sluggish is that you have the ability to interrupt them midway. if you swipe something down on iOS you you can still like swipe it up if it's not at the bottom like if it doesn't if it didn't disappear. like all of the things that animate on iOS you can like retarget as they are animating. you have the full control of the UI at all times."
   - 【他说的 / 一手】同样在《Building a toast component》（https://emilkowal.ski/ui/building-a-toast-component ）中，他解释为什么最初用 CSS keyframes 写 Sonner 后来改成 CSS transitions：keyframes 不可打断，连续弹出新 toast 时旧 toast 会瞬移跳位；transitions 才支持中途重定目标。

4. **用“结构化的硬规则 + 可触摸反例”把模糊的“品味”拆成可执行动作**
   - 【他说的 / 一手】在 *Agents with Taste*（https://emilkowal.ski/ui/agents-with-taste ）和 *Developing Taste*（https://emilkowal.ski/ui/developing-taste ）中，他反对把好坏停留在“直觉”，强调必须先说出 **Why**，再把判断压成严格决策树（例如 Easing Decision Flowchart）或对比反例（bad vs good side-by-side）。

---

## 三、他即兴打的比方、类比

1. **【口述即兴 · 一手】用“汽车加速到极速再减速”类比 UI 缓动曲线**
   - 出自 Enrico Tartarotti 视频 `z3Lo5QT7nME`（约 `11:15`）：
     > "and then gets to its top speed and and ends or like starts fast then slows down in the middle because it reaches its top speed and and then it needs to decelerate again like this feels much better because that's how a car sort of moves you kind of want to mimic that to some extent."
   - 注：他在即兴口语里连用了多个 `"like"` 和 `"sort of"`，把抽象的贝塞尔速度曲线直接映射成驾驶汽车的体感。

2. **【文章类比 · 一手】`scale(0)` 违背物理直觉，像“泄了气的气球依然有可见轮廓”**
   - 出自 *Agents with Taste*（https://emilkowal.ski/ui/agents-with-taste ）：
     > "Just like a balloon, even when deflated it has a visible shape, it never disappears completely."
   - 用来解释为什么弹窗/菜单入场不能从 `scale(0)` 凭空冒出，而要从 `scale(0.95)` 等较高初始缩放值起步。

3. **【文章类比 · 一手】学习动画就像“亲手触摸实物以理解质地（texture）”**
   - 出自 *Building an animation course*（https://emilkowal.ski/ui/building-an-animation-course ）：
     > "It’s like touching a physical object to understand its texture. I could try and explain it to you, but you won’t understand it properly until you touch it yourself."
   - 这是他坚决自己从零开发带交互式 Demo 和内置 Sandpack 编辑器的课程平台、拒绝用现成视频课程平台的核心理由。

4. **【引用并化用的比喻 · 一手】用 Paul Graham 的“上千个微弱声音齐唱”解释不可见细节的复利**
   - 出自 *Building a toast component*（https://emilkowal.ski/ui/building-a-toast-component ）：引用 Paul Graham《黑客与画家》原文 `"All those unseen details combine to produce something that’s just stunning, like a thousand barely audible voices all singing in tune."` 来概括标签页失焦暂停倒计时（`useIsDocumentHidden`）、用 `:after` 伪元素填补 toast 间隙防 hover 闪烁、pointer capture 等琐碎细节的叠加效应。

5. **【文章类比 · 一手】“买第一辆车时只在乎它比马快，商品化后才开始在乎轮廓和颜色”**
   - 出自 *Developing Taste*（https://emilkowal.ski/ui/developing-taste ）：用汽车取代马匹的早期历史，类比 AI 时代“软件能跑通已成标配，品味与细节才是唯一差异化”。

6. **【课程比喻 · 一手】把“丝滑动画（buttery smooth）”具象成“会随截止时间一小时一小时融化的黄油块”**
   - 出自 *Building an animation course*（https://emilkowal.ski/ui/building-an-animation-course ）：因为人们常把好动画形容为 `"buttery smooth"`，他与设计师 Nev Flynn 把 `animations.dev` 的 Logo 做成一块黄油，并埋了一个 SVG 路径动画彩蛋——越接近报名截止，Logo 里的黄油每小时融化多一点。

---

## 四、当场改口、犹豫、承认自己也不确定或做错的地方

这一部分高度还原了他人设光环背后的真实毛边与自我修正过程：

1. **【口述实时自我修正 · 一手】说话时会一边想一边推翻刚说出口的表述**
   - 在 `z3Lo5QT7nME` 口述片段 1 中，他刚说出 `"and then gets to its top speed and and ends"`，话音未落立刻改口 `"or like starts fast then slows down in the middle..."`；在片段 2 解释 iOS 上拉取消关闭时，也是连着修正前提条件：`"if it's not at the bottom like if it doesn't if it didn't disappear"`。这种“边讲边校准条件边界”的口癖，和他在代码里极其严谨地抠边缘情况如出一辙。

2. **【公开承认自己犯过尴尬错误 · 一手】提前预告 `ui.land` 导致拖延症爆发，一年多后才上线**
   - 出自 *Building an animation course*（https://emilkowal.ski/ui/building-an-animation-course ）：
     > "A mistake I made previously with a project called ui.land was teasing that I was working on it. That made me less motivated to finish it, because just talking about it already felt rewarding enough."
     > "This teaser was posted in December of 2021, but the project launched in January 2023. I know, embarassing."
   - 他坦承自己 2021 年 12 月发推预告 `ui.land` 后，因为“光靠聊一聊就已经得到了足够多巴胺奖赏”，直接失去了把项目做完的动力，拖到 2023 年 1 月才上线。

3. **【技术盲区当场追问用户 · 一手】做 Sonner 时并不知道 CSS `:where()` 零权重技巧**
   - 在 `sonner#5`（https://github.com/emilkowalski/sonner/issues/5 ）中，2023-03-01 他原本只让用户用内联 `style` 或 `!important` 去覆盖默认样式；有社区用户提议用 `:where` 把默认样式权重降为 0，他当场回复 `"Could you elaborate?"` 请用户解释，之后也坦承默认写法对 Tailwind 用户并不理想（`"That's not ideal when you are using Sonner with tailwind for example"`）。

4. **【开源维护失误与放权/求确认 · 一手】Vaul `0.9.3` 改坏向后兼容，修完后向提 Bug 的人二次确认**
   - 在 `vaul#422`（https://github.com/emilkowalski/vaul/issues/422 ）中，他自己把属性从 `vaul-drawer-wrapper` 改成 `data-vaul-drawer-wrapper` 导致大面积样式失效。收到详细复现后立刻致谢并做兼容修复，提交防误配保护 PR `#426` 时甚至谨慎地反问贡献者：`"@maiconcarraro Does this PR make sense to you? Want to double-check before I merge."`
   - 另在 *Building a drawer component*（https://emilkowal.ski/ui/building-a-drawer-component ）里，他也毫不掩饰自己早期在性能上的失败：`"Not losing frames while dragging is a good start, but I already failed there."`——因为误用可继承的 CSS 变量 `--swipe-amount` 触发全子树重算，超过 20 个列表项就掉帧，耗时数小时才定位到改为直接写 `transform`。

5. **【靠直觉拍板而非严谨流程 · 一手】搁置无障碍 PR 4 个月，最终靠“我猜没多少人用”合并**
   - 在 `sonner#436`（https://github.com/emilkowalski/sonner/pull/436 ）中，关于屏幕阅读器的重要修复 PR 拖到贡献者失望放弃；4 个月后他合并时直言：`"Thanks, merged. My guess is that not a lot of people use important, so it's ok to merge."`——既暴露了单人维护者的精力瓶颈，也说明他做弃用决策有时依赖个人经验猜测而非量化调研。

6. **【犹豫、停更与自我推翻 · 一手】把 Vaul 标为 `unmaintained`，一年后在自家 Skill 里“弃 Vaul 推 Base UI”**
   - 2025-10-03 提交 `3e97aac`（https://github.com/emilkowalski/vaul/commit/3e97aac6a38e4481bade71d7233ed6002e80f9b0 ），直白摊牌：`"This repo is unmaintained. I might come back to it at some point, but not in the near future. This was and always will be a hobby project and I simply don't have the time or will to work on it right now."`
   - 期间曾有社区关键修复（如解决 `modal={false}` 焦点陷阱的 PR `#580` 于 2025-07-25 合入），但直到 2026-05 仍未发布 npm 新版本（最新仍卡在 2024-12-14 的 `v1.1.2`）。2025-12-23 他在 `vaul#630` 一度询问愿意接手的人 `@zechdc` 发邮件联系自己，但无下文；最终在 2026-11-29 的 `emilkowalski/skills` PR `#55`（https://github.com/emilkowalski/skills/pull/55 ）中彻底把自家推荐位切走：`"The skills still sent drawers and bottom sheets to Vaul. Base UI now ships its own Drawer, with swipe-to-dismiss, snap points and nested drawers, so that's the pick now."`

7. **【坦承不完美与技术妥协 · 一手】承认自己做不到、也还没想清楚的地方**
   - Vaul 输入框弹出软键盘时改用 `visualViewport` 会有轻微延迟：`"It’s not ideal, but I found that this approach works best."`（*Building a drawer component*）
   - Vaul Safari 主题栏颜色随抽屉渐变同步的实验方案，因掉帧时跟不上遮罩过渡而暂未上线：`"This isn’t available in Vaul yet, as it doesn’t match the overlay transition when some frames are dropped."`（*Building a drawer component*）
   - `vaul#294` 承认无法兼容任意 DOM 结构：`"It's difficult to ensure that Vaul would work with any structure."`
   - *How I built my course platform* 承认自建 Sandpack 代码编辑器并不完美：`"It's not perfect, there are still a few bugs and features on my list"`；以及关于购买力平价（PPP）为什么先买现成 ParityDeals 而不是自己写：`"Why didn't I build it myself? It seemed like it could be pretty time consuming if I wanted to do it right... But it might be easier to build than I think and I might give it a try in the future."`
   - *Friction as a Feature* 中对 AI 降摩擦的矛盾态度：一面肯定 `"Prototyping is thinking"`（快速做 A/B 对比比空想好），一面立刻刹车提醒如果失去摩擦力过滤，结果就是 `"empty, like there’s no texture to it"`。

---

## 五、个人成长、求职/离职、课程制作与开源维护幕后细节

1. **入行与求职时间线（【他说的 / 一手】+【二手交叉印证】）**
   - **2021 年**：在一家外包/代理机构（agency）用 **Vue.js** 做应用，但极度想转做 React。毫无 React 职场经验，靠看 Lee Robinson 的 *React 2025*（`MxR5I5_hOKk`）等视频自学，做出第一个公开项目 `ui-snippets.dev`（早期也发过 `CSSeffectsSnippets` 上 Product Hunt，【二手交叉印证】）。
   - **关键受挫**：投了一家本地 React 公司，**连代码面试都没进就被直接拒了**（`"I got rejected. It sucked, especially since I didn’t even make it to a coding interview."`）。他因此判断简历不够强，决定把作品发在 Twitter 上，原本只是想以后投简历时附上 Twitter 主页当作品集。
   - **命运转折点**：早期几条推文没人看，直到发了一条**复刻 Vercel Tab 组件**的视频。推文爆火后，VC 投资的创业公司 **Compound**（`compoundplanning.com`）的 Jordan Gonen（`@jrdngonen`）直接发 DM 联系他。通过面试后，他拿到了第一份正式 React/Design Engineer 工作，在那里做了 Command Menu 和 Compound 设计系统——**Sonner 的最初灵感就诞生在 Compound 设计系统里**。
   - **2022 年底加入 Vercel**：在 Compound 期间持续公开分享作品，收到 Vercel CEO **Guillermo Rauch** 的 DM，于 2022 年底加入 Vercel 设计团队任 Design Engineer，参与过 Next.js 文档与新版学习教程（learn experience）、**Geist** 设计系统、Vercel Dashboard 和黑客松项目；也是在 Vercel 期间建立了足够的技能自信，先后做出并开源了 **Sonner** 和 **Vaul**（Vaul 起源于 Vercel 内部已在用抽屉组件但缺乏拖拽关闭且输入框有 bug）。
   - **Linear 时期与转向全职独立（2024–2026）**：随后曾加入 **Linear** 负责产品与营销页面的视觉/交互实现（见 `emilkowal.ski` 首页及 `caocan.me` 交叉记录）。最晚至 2025–2026 年，他已从全职大厂岗位离开，转为**全职独立创作者/教育者（兼少量早期天使投资）**：先后运营动画课程 **animations.dev**（`2024-09` 正式上线，截至 2026 年学员超 `13,000+`）与 AI UI 课程 **aiforui.dev**（截至 2026-12 已有 `4,600+` 设计师和工程师学习，并配套开源了高星项目 `emilkowalski/skills` 与动画逐帧审阅工具 **Lapse**）。

2. **《Animations on the Web》课程制作的反直觉幕后（【他说的 / 一手】）**
   - **用“零内容预售”制造不可逃避的外部死线**：吸取 `ui.land` 提前发预告导致拖延一年多的教训，他在 **2024 年 1 月 16 日**内容为零时直接开启 `animations.dev` 预售——既然已经收了学生的钱，就只能硬着头皮按期交货（历时约 9 个月，于 2024 年 9 月正式发布）。最初目标只是 `1,000` 名学生，到 2026 年 1 月已突破 `10,000+`（官网最新显示 `13,000+`）。
   - **“反高频刷屏”的克制营销观**：他极度排斥每天发 3 条推广推文的卖课套路（`"Me posting 3 times a day about it would feel cheap and tasteless"`），改用“Drop 分期开放招生（每次关闭数月、老学员永久免费更新）”+ 极致的礼物式开箱体验（“Motion Passport”定制欢迎卡、贴纸、定制键帽、由学员 `dimi` 协作完成的首页 Hero 动画）来驱动自来水口碑（如 Ryan Florence 买课贴下面全网自发安利）。
   - **自建平台的技术栈与妥协**：Next.js App Router + Tailwind CSS + Radix Colors（Sand 色系）+ Supabase（每节课末尾挂反馈表，甚至专门又写了一个小 Next.js 页面只为了在手机上比 Supabase 后台更舒服地看学生反馈）+ Lemon Squeezy 鉴权 + Loops 自定义魔法链接邮件 + Mux（从 Vimeo 迁出，更便宜且可高度定制播放器）+ ParityDeals（PPP 购买力平价）+ Sandpack（内置实时编辑器，`Cmd+S` 自动跑 Prettier）。字体选用 Inter 与 Commit Mono，视觉受 Josh Comeau 课程、Sam Selikoff 的 `buildui.com` 以及好友 Mariana 协作启发。

3. **开源维护的现实幕后（【他做的 / 一手】）**
   - **命名刻意放弃 SEO 换取辨识度**：Sonner 是他在法语里查到的词（意为“响铃/鸣响”），他明确意识到这牺牲了“可搜索性和语义直观性”（`"While I’m sacrificing discoverability and clarity, it feels elegant to me"`），但能从一众 `react-toast` 中跳出来。
   - **冷酷的精力分层**：Sonner 靠“极简无 Context 观察者模式 API + 堆叠动效 + 精美默认外观”跑出周下载量 `40,000,000+`（被 Cursor、X、OpenAI 采用）后，虽偶有延迟（如 `sonner#436`、`sonner#763`），他仍会回来发版维护（2026-08 发布 `v2.0.8`）；而底层高度依赖 Radix Dialog 与移动端复杂原生视口/触摸兼容的 **Vaul**，他最终坦诚那只是“hobby project”，明确放弃维护并在自家 `skills` 里推荐竞品 Base UI Drawer。

---

## 六、和先验不一样的地方（对比 `00-prior.md`）

1. **【推翻】先验里以为他常通过公开演讲、播客访谈或“Show, don't tell”全平台发声，甚至可能做过很多采访**
   - **事实纠偏**：他**几乎不参加任何外部播客或会议演讲**（`Dive Club`、`Syntax`、`devtools.fm`、`PodRocket` 均未做客，甚至在 HN 热帖评论区也保持 0 回复），也很少真人出镜，唯一外部视频嘉宾出声是 Enrico Tartarotti 纪录片里的画外音片段。他极度克制曝光渠道，几乎所有思考沉淀在个人博客、课程平台（`animations.dev` / `aiforui.dev`）和可执行的 `SKILL.md` 中。
2. **【推翻】先验不确定 Vaul 维护现状与社区吐槽，直觉以为 Sonner 和 Vaul 都是他持续打磨的门面代表作**
   - **事实纠偏**：**Vaul 已于 2025 年 10 月被他本人正式标为 `unmaintained`（“一直只是业余项目，现在既没时间也没意愿”）**，社区合并的焦点陷阱修复 PR `#580` 甚至至今未发到 npm；2026 年 11 月他更在自己的 `emilkowalski/skills` 中把推荐方案从 Vaul 切换为 **Base UI Drawer**。Sonner 则虽仍有维护（2026-08 发 `v2.0.8`），但在 strict CSP（`sonner#449`）上直接拒绝支持（让用户自己 fork），且部分无障碍 PR 曾积压数月。
3. **【加深】先验知道他来自波兰、去过 Vercel，不确定加入 Vercel 前与之后的时间线细节**
   - **事实补全**：补全了完整闭环——2021 年做 Vue 外包 → 自学 React 投本地公司连面试都没进被拒 → 发 Vercel Tab 复刻推文出圈 → 先加入 **Compound**（做 Command Menu 和设计系统，并孕育出 Sonner）→ 2022 年底由 Guillermo Rauch DM 加入 **Vercel**（做 Next.js docs/learn、Geist、Dashboard，并开源 Sonner 与 Vaul）→ 后续加入 **Linear** 负责产品与营销视觉层 → 2024–2026 年转为**全职独立课程创业者与天使投资人**。
4. **【新增】“零内容预售倒逼自己交货”与针对 AI 时代的第二曲线（`aiforui.dev` + `Lapse` + `Friction as a Feature`）**
   - **增量认知**：他并非只靠完美主义驱动，反而非常了解自己的拖延弱点（`ui.land` 预告后拖延 13 个月才发布），因此刻意使用“还没写内容先开预售”的外部契约压力逼自己完成 `animations.dev`。同时在 2025–2026 年，他迅速把“不可言说的品味”工程化为开源 `emilkowalski/skills`（5.6 万+ stars）、动画帧审阅工具 `Lapse` 和第二门课程 `aiforui.dev`（已达 4,600+ 学员），并提出“摩擦力是特性而非缺陷”的反 vibe-coding 观点。
5. **【新增】即兴表达中的“先问复现边界、善用物理常识类比、承认直觉拍板与技术盲区”**
   - **增量认知**：剥离博客的精致排版后，他在真实对话/Issue 里的语言非常直接甚至略带草根务实感——口述时用“汽车加减速”“没消失的气球”解释物理曲线并当场自我修正；Issue 里不知道 `:where` 伪类会直接问 `"Could you elaborate?"`，改坏兼容会请社区用户帮忙 double-check，合 PR 会说 `"My guess is..."`，拒绝 CSP 时则直接让不满意的人去 fork。
