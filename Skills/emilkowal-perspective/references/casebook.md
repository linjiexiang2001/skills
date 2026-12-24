# Emil Kowalski (emilkowal) · 案例库

> 收录 22 张可核验的真实案例卡（含 9 张失败、踩坑、自我推翻与社区批评案例，已与封存件严格隔离）。运行时针对具体抉择先查对索引，引用真实处境与代价。

---

## C01 · 2021 · 波兰 Vue 外包被拒，靠复刻 Vercel Tabs 视频破局

- **处境**：2021 年初在波兰一家外包机构写 Vue.js，极度想转做 React 但毫无商业 React 经验。业余看了 *React2025* 教程并上线 `ui-snippets.dev` 后投递本地 React 公司，可选项是继续硬投传统简历或改换展示路径。
- **他做了什么**：在连代码面试都没进就被本地公司拒绝后，决定把学着写的 UI 动效和组件直接录成短视频发在 Twitter，本来只打算以后把 Twitter 主页链接附在简历里证明热忱；几条冷门推文后，发出了一段复刻 Vercel Tab 组件动效的视频。
- **他自己怎么解释**：「I got rejected. It sucked, especially since I didn’t even make it to a coding interview... I posted a video where I recreated Vercel’s tab component, and it changed everything.」—— 《Animating in Public》（`emilkowal.ski/ui/animating-in-public`）
- **后来**：推文瞬间爆火，引来多名创始人与工程师私信，因此拿到第一份 VC 创业公司全职工作（Compound），开启了随后的职业连锁反应。
- **可以类比到**：无显赫履历、投简历石沉大海时如何用最小公开作品代替一纸简历破局。
- **出处**：https://emilkowal.ski/ui/animating-in-public · 可信度：一手

## C02 · 2021-12 → 2023-01 · [失败/教训] `ui.land` 提前画饼透支成就感，拖延 13 个月

- **处境**：2021 年底筹备设计师与工程师资源库 `ui.land`，此时产品尚未成型。面对“先发预告造势还是做完再说”的选择。
- **他做了什么**：2021-12-15 在 Twitter 发出 `"ui.land - Coming soon"` 预告，结果上线一拖再拖，直到 2023 年 1 月才真正发布。
- **他自己怎么解释**：「A mistake I made previously with a project called ui.land was teasing that I was working on it. That made me less motivated to finish it, because just talking about it already felt rewarding enough... I know, embarassing.」—— 《Building an animation course》
- **后来**：彻底放弃“先画饼预告”的习惯，直接反向催生出日后 `animations.dev` 的“零内容先开付费预售”策略；而 `ui.land` 在他 2026 年新版精简主页上也已被拿掉展示位。
- **可以类比到**：独立开发或长周期项目为什么会因为“嘴上获得夸奖”而烂尾，以及如何警惕虚假成就感。
- **出处**：https://emilkowal.ski/ui/building-an-animation-course · 可信度：一手

## C03 · 2021 末 – 2022 · 加入 Compound 负责设计系统，孕育 Sonner 雏形

- **处境**：凭借 Vercel Tab 爆火推文拿到 Compound 创始人之一 Jordan Gonen 的面试机会，首次进入 VC 支持的创业公司用 React 工作。
- **他做了什么**：在 Compound 参与构建 Command Menu 与公司设计系统（并在 2022-05-11 写下最早的《Toast》技术文章），同时坚持不懈地在 Twitter 公开分享自己写的交互原型。
- **他自己怎么解释**：「I got to work with React, the framework I wanted to work with. I got better at it and worked on tons of interesting projects like the Command Menu or Compound’s design system (that’s how the idea for Sonner was initially born).」—— 《Animating in Public》
- **后来**：不仅攒出了 Sonner 的业务痛点与最初构想，持续的公开分享又直接引来了 Vercel CEO 的私信。
- **可以类比到**：怎么把日常业务里做设计系统的需求，沉淀成日后能独立抽出来的通用开源组件。
- **出处**：https://emilkowal.ski/ui/animating-in-public & Wayback `20220512` · 可信度：一手

## C04 · 2022-08/09 · 受 Guillermo Rauch 私信加入 Vercel 设计团队

- **处境**：在 Compound 工作大半年后，持续发布的公开交互动画视频吸引了 Vercel CEO Guillermo Rauch 的注意与私信邀约。
- **他做了什么**：2022 年 8–9 月间加入 Vercel 担任 Design Engineer，深度参与 Next.js 文档与新版 Learn 互动体验、Geist 设计系统、Vercel Dashboard 以及 v0 动效与黑客松项目。
- **他自己怎么解释**：「While at Compound, I kept sharing my work. After a while I got a message from Guillermo, the CEO of Vercel. That led me to join Vercel as a design engineer on the design team in late 2022.」—— 《Animating in Public》
- **后来**：Vercel 的工程审美标准给了他充足信心，促使他在职期间先后开源了 Sonner 和 Vaul 两大代表作。
- **可以类比到**：入职顶流研发团队后，如何借工作环境建立品味标杆并将业务积累转化为开源影响力。
- **出处**：https://emilkowal.ski/ui/animating-in-public & https://emilkowal.ski/ui/great-animations · 可信度：一手

## C05 · 2023 · [技术翻车] Vercel Dashboard 用 Framer Motion Shared Layout 掉帧，被迫重构回纯 CSS

- **处境**：在 Vercel Dashboard 开发 Active Tab 切换动效时，他最初选用了熟悉的 Framer Motion Shared Layout Animations（`layoutId`），这在独立 Demo 页面里跑得极其丝滑。
- **他做了什么**：合入真实 Vercel Dashboard 后在页面刚加载、主线程繁忙时实测掉帧严重，他没有硬留炫技实现，果断弃用 Shared Layout 并切回依赖 GPU 合成层的纯 CSS 动画方案。
- **他自己怎么解释**：「The animation worked well in isolation, but when tested in the actual dashboard during page load, it dropped frames because the main thread was busy.」—— 《Great Animations》
- **后来**：这次真实线上翻车成了他日后所有动效教学与 `animation-performance` Skill 的核心警钟——区分“孤立 Demo 流畅”与“繁忙页面主线程抗压”。
- **可以类比到**：技术选型时什么时候该舍弃抽象优雅的 JS 动画库，退回更糙但跑在合成层的原生 CSS。
- **出处**：https://emilkowal.ski/ui/great-animations · 可信度：一手

## C06 · 2023-02 · 明知 Toast 市场已红海仍建 Sonner，用法语词牺牲 SEO 换格调

- **处境**：2023 年 React 生态已有 `react-hot-toast`、`react-toastify` 等绝对霸主。如果再写一个叫 `react-smooth-toast` 的库，几乎立刻淹没在同类名字里。
- **他做了什么**：刻意拒用功能型命名，去查与“通知/响铃”有关的法语词，选定意为“响铃”的 **Sonner**（`/sɔ.ne/`），明知搜索不直观依然坚持使用。
- **他自己怎么解释**：「My thinking was that naming things based on their function feels cheap... While I’m sacrificing discoverability and clarity, it feels elegant to me. It’s also a name that feels different, which is important if I want it to stand out.」—— 《Building a Toast Component》
- **后来**：Sonner 搭配优雅的视觉官网和极简 API 成为高端前端圈审美象征，后来周下载量突破 4,000 万次。
- **可以类比到**：在拥挤成熟的工具赛道里，怎么通过命名质感与第一印象建立差异化识别度。
- **出处**：https://emilkowal.ski/ui/building-a-toast-component · 可信度：一手

## C07 · 2023-02 · Sonner 放弃 `@keyframes` 改用 CSS `transition` 与观察者模式

- **处境**：为了在红海里做出第一个开源的“平滑堆叠 Toast”效果，他先写了 CSS `@keyframes`，同时又要让用户无需包裹 React Context Provider 就能随处弹出通知。
- **他做了什么**：发现连续触发通知时 keyframes 不可打断导致旧卡片生硬跳位，立即改用可中途重定目标的 CSS `transition` 配合 `useEffect` 挂载态；状态管理借鉴 `react-hot-toast` 灵感，放弃 Context 改用轻量观察者模式直接暴露 `toast()` / `toast.promise`。
- **他自己怎么解释**：「As you add more toasts, the older ones jump into their new position instead of smoothly transitioning. That’s one downside of keyframes: you can’t smoothly change the end position while the animation is running.」—— 《Building a Toast Component》
- **后来**：那段演示“丝滑堆叠 + `toast.promise` 一行搞定三态”的视频引爆了 X 社区（包括 Theo 自发大赞），成了核心增长引擎。
- **可以类比到**：交互设计中的“可打断性”工程选型，以及如何靠去 Context 化把开发者接入门槛降到零。
- **出处**：https://emilkowal.ski/ui/building-a-toast-component · 可信度：一手

## C08 · 2023-02 · Sonner 堆出“隐形细节复利”：失焦暂停、`:after` 补缝与 `0.11` 试错阈值

- **处境**：核心堆叠动效做出来后，普通库往往就宣布完工了，但在真实浏览器和拖拽手势里依然存在微妙断裂感。
- **他做了什么**：补齐三处极不起眼的边缘细节——切走浏览器标签页时用 `useIsDocumentHidden` 暂停消失倒计时；用 `:after` 伪元素填满卡片间距防止悬停展开闪断；加入按速度（`velocity > 0.11`）而非固定距离的甩动关闭判断。
- **他自己怎么解释**：「// 0.11 is just a number that I ended up on through trial and error」与「The less details users notice, the better.」—— 《Building a Toast Component》
- **后来**：用户虽然说不出用了什么钩子或伪元素，但普遍评价“比同类组件手感好很多”，印证了他反复引用的“上千微弱声音齐唱”。
- **可以类比到**：为什么很多产品功能一模一样，但一个显得粗糙、一个显得“对味”。
- **出处**：https://emilkowal.ski/ui/building-a-toast-component · 可信度：一手

## C09 · 2023-03 → 2024 · [盲区/批评] 不熟悉 `:where()` 零权重技巧，且 Tailwind 样式覆写长期遭吐槽

- **处境**：Sonner 早期的默认样式权重设计让 Tailwind CSS 用户很难直接用类名覆盖样式，只能写内联 `style` 或 `!important`。2023-03-01 有用户在 `sonner#5` 提出改用 CSS `:where()` 降低选择器权重。
- **他做了什么**：在 `sonner#5` 当场追问提议者 `"Could you elaborate?"`，坦承自己原本并不知道这个 CSS 技巧与对 Tailwind 的不便（`"That's not ideal when you are using Sonner with tailwind for example"`）；后续推出了 `unstyled` 与样式类槽位，但围绕 Tailwind 覆盖优先级的讨论在 `shadcn-ui/ui#3579` 仍积累了 37 条评论。
- **他自己怎么解释**：「Could you elaborate?」—— `github.com/emilkowalski/sonner/issues/5`
- **后来**：说明他的技术长板在于体感交互和常见 React/CSS 工程，面对纯 CSS 选择器底层特性或深度生态集成需求时也会盲区暴露，需要社区补课。
- **可以类比到**：设计工程师面对自身 CSS 工程盲区及第三方框架（如 Tailwind）优先级冲突时的真实反应。
- **出处**：https://github.com/emilkowalski/sonner/issues/5 & https://github.com/shadcn-ui/ui/issues/3579 · 可信度：一手

## C10 · 2023-07 · 不满 Vercel 内部抽屉缺拖拽与键盘适配，从零写并开源 Vaul

- **处境**：2023 年在 Vercel 期间，团队原本已有现成移动端抽屉组件，但它不支持下拉跟手拖拽关闭，在手机点开输入框弹出软键盘时还会把弹窗顶坏。
- **他做了什么**：决定从零重写一个，并选择**直接开源（Vaul）**而不是仅作内部组件，底层架在 Radix Dialog 原语上复用焦点管理，用 `visualViewport` 测算软键盘高度、加顶部上拉渐进阻尼（rubber-banding）与多指触控保护。
- **他自己怎么解释**：「Open-sourcing meant that more people will use it, which will result in more feedback, ultimately making the component better. It also feels rewarding to see people use stuff you’ve built.」—— 《Building a Drawer Component》
- **后来**：收获 8.8k+ GitHub Stars，成为仿照 iOS 原生 Sheet 手感的 Web 标杆；但也埋下了单人业余维护难以扛住移动端海量设备边缘状况的伏笔。
- **可以类比到**：业务痛点开源化的双刃剑——靠社区反馈快速打磨体验，但也会接住无限膨胀的跨端兼容包袱。
- **出处**：https://emilkowal.ski/ui/building-a-drawer-component · 可信度：一手

## C11 · 2023-07 · [性能翻车] Vaul 误用可继承 CSS 变量，超过 20 项列表拖拽卡成 PPT

- **处境**：在 Vaul 中写拖拽跟手位移时，为了“代码优雅且不触发 React re-render”，他把每帧拖出的像素值写入了根容器的 CSS 自定义属性 `--swipe-amount`。
- **他做了什么**：抽屉内容少时一切正常，一旦列表超过约 20 项就严重掉帧；他耗时数小时逐层排查，才意识到 **CSS 变量默认继承**，改动它会触发所有子元素样式重算，于是果断放弃 CSS 变量方案，改成直接在节点上写 `style.transform`。
- **他自己怎么解释**：「Not losing frames while dragging is a good start, but I already failed there... Since CSS Variables are inheritable, changing them will cause style recalculation for all children... This seems like a quick fix in retrospect, but it took me hours to figure out.」—— 《Building a Drawer Component》
- **后来**：这段踩坑直接写进了 2026 年的 `animation-performance` Skill 中，作为警告 AI Agent 别在大型容器上用 CSS 变量做高频动画的头号反例。
- **可以类比到**：看起来优雅的 CSS 变量抽象在高频动画性能边界上的隐蔽陷阱。
- **出处**：https://emilkowal.ski/ui/building-a-drawer-component · 可信度：一手

## C12 · 2023-07 · [舍弃/妥协] Vaul 尝试动态插值同步 Safari 顶栏颜色，因掉帧未上线

- **处境**：为了让移动端全屏打开 Vaul 时，Safari 浏览器顶部状态栏颜色能随着背后遮罩变暗平滑同步变色，他专门写了颜色混合与 50 阶贝塞尔插值算法每 10ms 更新 `meta[name="theme-color"]`。
- **他做了什么**：把整套算法实现并跑通后，在真机实测发现只要画面有一点掉帧，JS 定时器与 CSS 500ms 过渡就会不同步，导致顶栏闪跳露馅——于是理性选择**不把该实验塞进正式版 Vaul**，只把思路写进博客分享给读者。
- **他自己怎么解释**：「This isn’t available in Vaul yet, as it doesn’t match the overlay transition when some frames are dropped. I wanted to share this idea with you nonetheless.」—— 《Building a Drawer Component》
- **后来**：宁缺毋滥，没有为了炫一个“只有高端机不掉帧时才好看”的噱头去污染正式库。
- **可以类比到**：做极致细节时什么时候应该果断止损，不把在真机掉帧时会露丑的实验特性硬塞进生产版。
- **出处**：https://emilkowal.ski/ui/building-a-drawer-component · 可信度：一手

## C13 · 2023-12 · 零公关被 `shadcn/ui` 主动纳入默认底座，引爆数千万周下载

- **处境**：2023 年底 `shadcn/ui` 正在迅速统一 React/Next.js 前端组件生态，而当时 Sonner 和 Vaul 还只是两个独立小众开源库。
- **他做了什么**：他既没有向 `shadcn` 发起商务请求也没有游说 PR，只是在自己官网和社媒把默认体验与交互示例做到极致；2023 年 12 月 `shadcn/ui` 主动将 Drawer（基于 Vaul）和 Sonner 收编进官方默认推荐。
- **他自己怎么解释**：「I never asked shadcn to add Sonner or Vaul to shadcn/ui, he did it because he liked those libraries, that's my guess at least.」—— 《Building an animation course》
- **后来**：生态滚雪球爆发，Sonner 与 Vaul 合计冲上超 9,000 万次 npm 周下载（单 Sonner 即超 4,000 万次），直接确立了他的行业背书地位。
- **可以类比到**：开源作者不需要靠 BD 刷脸求集成，把单一小组件体验拉到断层第一自然会被生态枢纽选中。
- **出处**：https://emilkowal.ski/ui/building-an-animation-course · 可信度：一手

## C14 · 2024-01-16 → 2024-09 · 吸取拖延教训“零内容开付费预售”，`animations.dev` 破 1.3 万学员

- **处境**：吸取了 `ui.land` 预告后拖延 13 个月的惨痛教训，2024 年初他想做一门全面自研交互平台（而非干巴巴视频站）的动画课，工作量极重且在当时主要靠手写。
- **他做了什么**：2024-01-16 在**课程内容完全为零**的状态下，直接在 Twitter 发布预售收款链接，故意给自己套上“既然收了学生钱就必须交货”的硬死线；9 个月后于 2024-09 交付上线。
- **他自己怎么解释**：「What helped me the most though, is deliberately offering a presale for the course when I had zero content for it. That way I had to work on it. I set a public deadline and had to stick to it because people had already paid for it.」—— 《Building an animation course》
- **后来**：最初目标只是“有生之年攒够 1,000 名学员”，实际一发即爆，截至 2026 年底累计突破 13,000+ 名学员，涵括 OpenAI、Anthropic、Apple、Stripe 等团队采购。
- **可以类比到**：完美主义者启动超大型创作项目时，如何用反向契约机制对抗拖延症。
- **出处**：https://emilkowal.ski/ui/building-an-animation-course · 可信度：一手

## C15 · 2024-03 – 2024-08 · 离开 Vercel 短暂就职 Clerk，现版个人简历已略去这段经历

- **处境**：在 Vercel 工作约一年半并做出 Sonner 与 Vaul 后，于 2024 年 3 月后不久转岗另一家开发者工具公司。
- **他做了什么**：在 2024 年 4 月至 8 月期间担任 **Clerk** 的 Design Engineer（当时其个人主页写着 *"Today I work as a design engineer at Clerk"*）；但这段履历仅持续约 4–5 个月，他在 2024 年 9 月前后转去 Linear，而 2026 年新版个人主页和 `aiforui.dev` 的简介中，均仅保留了 Linear 和 Vercel，略去了 Clerk 这段短暂任职。
- **他自己怎么解释**：他未曾公开撰文解释为何离开 Clerk 及为何新版简介略去该段；仅在 2024 年中期的个人主页存档写过 *"Today I work as a design engineer at Clerk"*，2026 年主页简写为 *"In the past, I’ve worked at Linear and Vercel"*。
- **后来**：这印证了他在公共叙事上高度“裁剪与聚焦”的习惯——只把最代表水准的头部标杆写进短简介，不保留零散过渡经历。
- **可以类比到**：个人品牌表达里“做减法裁剪履历”的现实操作，也提醒读者警惕官网简史并不等于完整年表。
- **出处**：Wayback 快照（`20240421`–`20240805` 归档于 `emilkowal.ski`）& `dimi.me` · 可信度：一手网站历史快照

## C16 · 2024-09 – 2026-10 · 加入 Linear 负责产品与营销表面，系统贯彻“高频零动画”

- **处境**：2024 年 9–10 月进入以极高交互工艺闻名的 Linear，担任 Design Engineer（后归属 Web team），负责如 `linear.app/ai` 的 Product Intelligence 交互说明动效等表面体验。
- **他做了什么**：没有在团队里泛滥炫技动画，反而从高频效率工具实战中提炼出最强硬的减法准则——凡是日均使用 100 次以上或键盘快捷键触发的操作坚决零动画（推崇 Raycast 模式），把动效留给首次引导与产品叙事解释。
- **他自己怎么解释**：「The goal is not to animate for animation’s sake, it’s to build great user interfaces... Sometimes this requires animations, but sometimes the best animation is no animation.」—— 《You Don't Need Animations》
- **后来**：2025–2026 年与 `shadcn` 共鸣出“设计工程 80% 是在决定什么不该动”的行业共识；但该篇博文在 HN 也遭到批评（指责缺乏实证研究、将 B2C 愉悦感强加给 B2B 工具）。
- **可以类比到**：资深设计工程师在成熟生产力产品里如何克制“手痒”，把动效刀刃用在解释复杂状态而非拖慢日常操作上。
- **出处**：https://emilkowal.ski/ui/you-dont-need-animations & HN `45139088` · 可信度：一手 + 社区反馈

## C17 · 2024–2026 · [严重批评/盲区] Sonner 爆出 WAI-ARIA 违规，被 GitHub Primer 路线与 HN 反驳

- **处境**：Sonner 爆火的同时，企业级用户与无障碍测试工具开始用 WCAG 标准严审它：动态挂载 `<li>` 设 `role="status"`（`#306`）导致读屏器漏播及多语言硬编码；关闭按钮 SVG 缺标签（`#713`）；且博客《Building a Toast Component》全文未提无障碍。
- **他做了什么**：贡献者 `tricinel` 在 2024-03 提交修复 PR 后等了半年多仍未获合并权限只能使用 fork；另一关键无障碍 PR `#436` 被搁置 4 个月后他才以 `"My guess is that not a lot of people use important, so it's ok to merge."` 凭感觉合并；而他在《Building a Toast Component》文章与 Sonner 官方文档中始终把精力放在动效和 DX 上。
- **他自己怎么解释**：「Thanks, merged. My guess is that not a lot of people use important, so it's ok to merge.」—— `github.com/emilkowalski/sonner/pull/436`
- **后来**：在 HN 热议（`item?id=46135145`）中，评论员直接祭出 GitHub Primer 设计系统官方全面弃用 Toast 模式的规范予以反驳，指出堆叠 Toast 在复杂通知场景本身就是 UX 反模式，且开启 `prefers-reduced-motion` 后仍存在闪烁。
- **可以类比到**：过度追求视觉优雅和零配置轻巧 DX，往往会在无障碍合规、读屏器语义与大型企业 UX 规范上付出沉重暗伤。
- **出处**：https://github.com/emilkowalski/sonner/issues/306 & `#713` & `pull/436` & https://news.ycombinator.com/item?id=46135145 · 可信度：一手

## C18 · 2024–2026 · [缺陷/批评] Vaul 深陷 iOS Safari 键盘顶飞与触摸锁死，照搬官方例仍报错

- **处境**：Vaul 主打“仿 iOS 原生抽屉”，却在真实 iOS Safari 生态遇到大量跨版本兼容性地狱——键盘顶飞抽屉或底部大白块（`#294`, `#615`, `#619`）、底部 Tab Bar 滚动卡死（`#374`）、触屏微滑 1–2px 吞掉按钮 `onClick`（`#652`）。
- **他做了什么**：2024-04-06 在 `#294` 回应用户，要求严格套用指定的嵌套 HTML 结构才能正常重排输入框，并坦承各机型移动键盘行为差异极难保证全部兼容；然而哪怕完全照搬官方示例（`#615`, `#619`），2025 年在真机 iOS 17+ 仍会复现错位与键盘遮挡，后来问题更彻底无人处理。
- **他自己怎么解释**：「Please ensure that you have [this] html structure... It's difficult to ensure that Vaul would work with any structure. The keyboard problem on mobile devices is hard to solve due to many differences between devices.」—— `github.com/emilkowalski/vaul/issues/294`
- **后来**：开发者被迫自写 UA 判断或放弃使用，证明高度绑定固定 DOM 结构的 Web 手势模拟器一旦脱离作者本人维护就会变成极其脆弱的脆弱层。
- **可以类比到**：在 Web 上硬模拟移动端原生复杂物理手势与软键盘视口的长期维护成本陷阱。
- **出处**：https://github.com/emilkowalski/vaul/issues/294 & `#615` & `#619` & `#652` · 可信度：一手

## C19 · 2024-12 – 2025-10 · [断腕与反噬] Vaul 停止发版并删空 README，引发 `shadcn/ui` 弃用迁移

- **处境**：截至 2024 年底 Vaul 已有近 400 条历史 Issue，PR `#424` 甚至误伤 `modal={false}` 导致线上焦点死锁和栈溢出死循环（`#497`）。社区在 2025 年合入了修复 PR `#580`，但作者迟迟不切 npm 新版。
- **他做了什么**：2024-12-14 发完 `v1.1.2` 后不再发版；2025-10-03 提交 `3e97aac`（`Explain maintenance`），**直接删光 README 里的安装和用法文档（-34 行）**，宣布仓库 `unmaintained`、它过去现在永远只是业余项目、自己没时间也没意愿维护（尽管后来 `animations.dev` 官网背书里依然保留着 Vaul 和 Sonner 合计 9,000 万周下载量的宣传数字）。
- **他自己怎么解释**：「This repo is unmaintained. I might come back to it at some point, but not in the near future. This was and always will be a hobby project and I simply don't have the time or will to work on it right now.」—— `github.com/emilkowalski/vaul/commit/3e97aac`
- **后来**：`shadcn-ui/ui` 社区（`#8982`）直言 Vaul 已成“abandonware”，并响应 Issue `#9623` 于 2026 年初正式将 `<Drawer />` 迁移切换为 **Base UI** 实现；仍在跑的线上团队被迫 `pnpm patch vaul@1.1.2` 救急。
- **可以类比到**：当个人开源“玩具”意外变成全行业基础设施后，作者边界声明与社区契约预期之间的剧烈撕裂。
- **出处**：https://github.com/emilkowalski/vaul/commit/3e97aac & `vaul#497` & https://github.com/shadcn-ui/ui/issues/9623 · 可信度：一手

## C20 · 2025-07 – 2026-11 · 拒绝高频刷屏营销，靠“Drops + 熔化黄油 + 盲测迭代”跑通教育飞轮

- **处境**：`animations.dev` 上线后持续爆发，面对如何维持长期口碑和转化新学员的选择：是每天发推促销常年开放，还是刻意控频？
- **他做了什么**：他极排斥每天发 3 条营销推文（视为廉价且没品味），坚持**一年仅开 4 次每次 10 天的限时 Drop**，关窗期只收 Waitlist 并送两节免费课；把“丝滑黄油”Logo 做成每临近关窗就逐小时融化一点的 SVG 彩蛋，迎新做专属“Motion Passport”，且承诺老学员永久免费获更（如 2025-10 全重写 Theory、2026-04 上线 25+ 组《Train your judgement》左右盲测）。
- **他自己怎么解释**：「Me posting 3 times a day about it would feel cheap and tasteless.」与「It’s not a snapshot in time, but rather a living entity that evolves.」—— 《Building an animation course》
- **后来**：形成极强的口碑自来水效应（如 Ryan Florence 买课贴下数十条学员自发背书），但也因“限时稀缺营销 + $199 高价”在 Reddit/Peerlist 收到“花钱学不做动画的悖论与高溢价信息套利”的质疑。
- **可以类比到**：高客单价专业教育产品如何用产品化仪式感、克制开窗节奏和持续免费增补，替代惹人厌的疲劳式信息流买量。
- **出处**：https://emilkowal.ski/ui/building-an-animation-course & https://animations.dev/changelog · 可信度：一手

## C21 · 2026-03 – 2026-12 · 离职 Linear 转向全职独立：`emilkowalski/skills` + `aiforui.dev` + Lapse

- **处境**：2025–2026 年 AI Coding Agent 爆发，但写出来的界面普遍千篇一律且充满劣质动画（*slop*）。同时他自己的影响力和教育事业体量已经远超单职收入。
- **他做了什么**：2026-03-16 创建开源仓库 `emilkowalski/skills` 将设计判断写成严格 Markdown 规则（年底飙升至 63.3k Stars，体量反超 Sonner + Vaul 总和）；2026 年 7 月起试水并陆续开放第二门高客单价课 **《AI for UI》（`aiforui.dev`，\$399/席）**，配套 32 个完整 Skills、244 词视觉词典及自研动画审片工具 **Lapse**；2026 年 10 月下旬正式离职 Linear，12 月起全职主攻 `AI for UI`（已达 4,600+ 学员）。
- **他自己怎么解释**：「When prompting feels like a casino, stop asking for another variant. Have your agent build a small tool with the controls you need, and make the thing yourself.」—— `aiforui.dev`；「There’s no magic involved. Almost every 'taste' decision has a logical reason」—— 《Agents with Taste》
- **后来**：完成“免费 6 万星开源 Skills 漏斗 → 高客单价系统工作流课程与工具”的商业跃迁；但开源 Skills 也引发了“加速 Vercel-core/Linear-slop 全网同质化”与“规则开源反噬课程护城河”的外部争议。
- **可以类比到**：个人工匠如何在 AI 时代不与模型拼写代码速度，而是把“领域判断力与词表”打包成开源漏斗与高价生产力基建。
- **出处**：https://emilkowal.ski/ & https://aiforui.dev/ & https://github.com/emilkowalski/skills · 可信度：一手

## C22 · 2026-11-29 · [自我推翻/进化] 在 `pick-ui-library` 中亲手用 Base UI 替换自己成名的 Vaul

- **处境**：2026 年初 Base UI 推出官方原生 Drawer，支持跟手滑动、Snap points 和嵌套抽屉；而他自己开源并带火的 Vaul 已经停更一年多，依然卡在 `v1.1.2` 和诸多移动端 Bug 中。
- **他做了什么**：在自己的开源规范仓库 `emilkowalski/skills`（PR `#55`）中，制定 `pick-ui-library` 选型规范以“防止 AI 安装被遗弃的包（abandoned package）”，并将 Drawer / Bottom Sheet 的唯一推荐位从自家代表作 **Vaul** 直接改成了 **Base UI Drawer**（同时 blogs/skills 里也全面迁往 Base UI 的 `data-instant` 与 `data-starting-style`）。
- **他自己怎么解释**：「The skills still sent drawers and bottom sheets to Vaul. Base UI now ships its own Drawer, with swipe-to-dismiss, snap points and nested drawers, so that's the pick now.」—— `github.com/emilkowalski/skills/pull/55`
- **后来**：没有因为面子或成名作情结死守旧库，而是用“最新工程现实”亲手淘汰了自己当年的代表作。
- **可以类比到**：当市场和底层基础设施已经进化到超越你昔日代表作时，如何放下创作者执念果断切换推荐栈。
- **出处**：https://github.com/emilkowalski/skills/pull/55 & https://github.com/emilkowalski/skills/blob/main/skills/pick-ui-library/SKILL.md · 可信度：一手
