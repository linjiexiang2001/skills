# 03 · 碎片表达、社交媒体风格与声音 DNA（枯白啃设计 / Kubai087）

> 调研日期：2026-12-25。材料来自：36 条 X 原帖全文（oEmbed + 浏览器直读，见 `references/sources/vibedesign-x-index.md` 与 `sources/x-oembed/`）、抖音 15 条作品发布文案与评论区作者回复（`sources/douyin-15-works-verified.md`）、GitHub Issues 作者回复。

## 1. 账号定位与自我叙述
- **抖音简介全文**（从主页 SSR `desc` 字段提取，一手）：
  > 图标设计师 / Design Engineer / 98% 极客 / 品牌营销
  > 日更《999 个小技巧，让你 Vibe 的产品更有质感》
  > 全网同名：🍠 枯白啃设计/ ✖枯白 Kubai
  > 正在制作：
  > 📂Kubai Icons（5000+开源动态图标库，2K+🌟）
  > 🦋Lumno （浏览器聚焦搜索&新标签页，3K+周活）
  - URL：https://www.douyin.com/user/MS4wLjABAAAAY6n-fNMbIQlTQAyFIpcANJ0foSc5OD1jkw63JGsXSfk （uid `91946347160`，IP 属地广东；GitHub 资料写 `location: Beijing/Shenzhen`，个人官网 ICP 备案在北京）。
- **X 简介**（https://x.com/Kubai087 ，2026-12-25 直读）：
  > `I design app icons & build design-engineering things`
  > 置顶自我介绍开头：「最近来了很多新朋友，如果你也对图标、设计、产品感兴趣，欢迎关注，一起交流！我是枯白 👋 是一名图标设计师，业余给开发者和团队做 App 图标，P1 是我的部分作品 ⬇️ 是一名产品设计师，每天分享 Vibe Design……」（X 置顶，2026-11-04）
- **GitHub 简介**：`I design App icons | Product Designer`（https://github.com/kubai087 ）。

## 2. X 原帖文案的标题演化与句式结构（时间顺序）
从 36 条 X 原帖（2026-10-25 至 2026-12-23）可以看到明显的标题与表达演化：
- **10 月 25 日—11 月初（001–012 期）**：主标题多为「栏目前缀 + ✨ 编号 + 中文比喻/口语命名」：
  - 001：「新栏目《999 个小技巧，让你 Vibe 的产品更有质感》✨ 001 富有点击手感的拟物按钮」「Prompt 如下，可以直接抄 ⬇️」
  - 004：「让圆角变得规整与连续的焚决！」（抖音标题保留了网感词「焚决」，X 标题较正式：「使用递进式圆角数值 + 连续曲率圆角（超椭圆）」）
  - 006：「Vibe 出来的产品，最容易撞脸的就是卡片。不如让卡片平时保持原样，悬停……」
  - 007：「让你的文字排版更顺眼（以中英文为例）……更重要的是，在做 i18n 的时候，让 Agent…」
  - 011：「如何选择更合适的动画节奏？」
- **11 月中旬—12 月（013–036 期）**：逐渐简化为 `999 Design Tips · NNN + 短主谓句/疑问句` 或「直击具体症状」：
  - 026：「让浮层学会避让」「这一期提到的内容，是 AI 生成界面时非常容易忽略的细节。」
  - 030：「AI 流式文字的 5 种出现效果」「这也是我一直想分享的作弊技巧：当你不知道怎么优化一个效果时，就让 Agent…」
  - 031：「AI Agent 的 5 种状态加载动画」「昨天那期流式文字效果很受欢迎。今天继续分享一个设计加载动画的作弊技巧：跳出产品本身，从数学曲线、物理与天体运动中寻找灵感。」
  - 035：「数字变化的动效怎么选？」「一秒变好几次的直接不做动画」
  - 036：「侧边栏该用哪种样式？……区别在于侧边栏和页面的层级关系。」

## 3. 抖音发布文案的固定模板
15 条抖音文案高度统一，呈「**痛点钩子（反问/现象）→ 场景归因（『当我们做 X 时，很容易……』）→ 系列期号 → 1/2/3 参数化解法 → 边界注记 → 标签**」：
- 001（2026-10-30）：「用 AI 写代码（Vibe Coding）做出来的产品，按钮往往就是一块平平的色块，点下去没什么反馈，一看就有『AI 味』。」「按下时像一颗键被压进纸里，有真实的『咔哒』感。」
- 002：「很多大厂产品都在用，但很少有人知道。」「不会一碰就闪」
- 004：「普通圆角和直边相接的地方有一道折痕，超椭圆过渡更顺，接近 iOS 的圆角」「【这个值可以换】注：corner-shape 目前只有 Chrome、Edge 139+ 支持，Safari 和 Firefox 会忽略这一行、显示普通圆角，不影响使用，只是效果会有一点差别。」（**习惯主动交代浏览器兼容边界与优雅降级**）
- 008：「页脚（Footer）为什么可以超过半屏高？」
- 009：「一个小操作弹出一个大窗，一个长表单放进小弹窗，用户用起来很累。」
- 013：「要而言之，这个效果是由六层组成的……」（书面过渡词「要而言之」直接用在短视频文案里，理工/学术感）

## 4. 评论区作者原话与 GitHub 回复风格（即兴回答）
### 4.1 抖音评论区（未登录可见部分，2026-12-25 直读）
- 被问演示动画怎么做（002 级联菜单评论区，2026-12-21 前后）：
  > 「使用 Opus 5.5 口述的」 —— https://www.douyin.com/video/7721109687839640847 评论区（作者回复 `horcrux`）
  （即他的演示视频也是口述给 AI 编程模型生成的代码动画，非纯 After Effects 手 K。）
- 被问用什么模型（012 聊天气泡评论区）：
  > 「Opus 5.5」 —— https://www.douyin.com/video/7721710041799167242 评论区
- **面对质疑「感觉一般啊，主要是已经有很多效果更好的开源方案了」时的回应（010 液态玻璃评论区，极重要的非防御性原话）**：
  > 「这个方案大概是两三个月前的了。这两个月确实有看到些更好的」 —— https://www.douyin.com/video/7721126675836161307 评论区（作者回复 `丁丁车`）
  （面对批评不嘴硬、不拉踩，直接承认时间差并认可更好的新方案。）
- 被问 Wiki 布局能否开源（008 评论区）：
  > 「Lumno Wiki 的官网站点是开源的」 —— https://www.douyin.com/video/7721710323824168228 评论区

### 4.2 GitHub Issue 回复语气（中文 vs 英文）
- 中文回复：**客气、简洁、技术因果直接给透，常先复述根因再给精确改动数值和版本号**。
  - #157（触屏误拖图标）：「原因是之前触屏和鼠标用的是同一套判断：手指在图标上移动超过 10px 就开始拖动……已改为：触屏上按下后要原地按住约 0.35 秒才会开始拖动，这时图标会略微放大；按下后直接滑动就是滚动页面……鼠标操作不变。」（https://github.com/kubai087/lumno-extension/issues/157 ）
  - #173（抖音风控拦截 Lumno）：「谢谢反馈，排查得很清楚，原因和你说的一致……已经按你建议的第一种方式修复……这个方式需要 Chrome 130 或更高版本。」（https://github.com/kubai087/lumno-extension/issues/173 ）
  - #131（光标停着不动干扰标签切换器）：「Thanks for the clear report, that was exactly it. When the switcher opened under a resting cursor, the card that appeared beneath it ... took over the selection ... Hovering now only changes the selection once you actually move the pointer after the switcher opens」（https://github.com/kubai087/lumno-extension/issues/131 ）——「光标未移动不触发 hover 选中」后来也写进了他的交互逻辑。
  - #119（拒绝接入 Apple Intelligence，`not_planned`）：「Thanks for the suggestion. This one isn't possible, unfortunately: the providers in that list are websites that Lumno opens with your text filled in, and Apple Intelligence has no website, and no interface a browser extension can call. Reaching it would take a separate Mac app ... so I'm closing this as not planned.」（https://github.com/kubai087/lumno-extension/issues/119 ）

## 5. 声音六维画像
- **句式**：短句、因果句和条件句极多；高频「原因：/ 改法：/ 问题：」「不是 A，而是 B」「先 X，再 Y」「只有当……才……」。提问常用真实用户困惑句（「弹窗还是抽屉？」「侧边栏该用哪种样式？」）。
- **用词**：中性技术词 + 少量物理/拟物隐喻词（「压进纸里」「撞脸」「跑丢」「热启动」「中宫」「笔画」「铰链」「配合」「接住」）；几乎不用夸张的「颠覆」「炸裂」，偶用圈层热词「焚决」「作弊技巧」「一键升级」做标题钩子，正文立刻切回精确参数。
- **节奏**：先抛 1 个肉眼可见的糟心现象（红叉 Before），再拆原因，再给 3–6 个结构化参数与公式，最后主动交代「什么时候不适用」和浏览器/性能边界。
- **幽默**：极淡，主要是生活化比喻（「像一根矛」「像钥匙」「密码锁转盘像电源键」「像试管」）和网感词点睛，不玩梗过度。
- **确定性**：对已验证的数值和物理因果语气笃定（「必须为 2」「不要加 polyfill」），但对新技术和自身旧方案很坦率（「这两个月确实有看到些更好的」「Alpha 已上线，欢迎尝试与反馈」），对无法绕过的平台限制明确说「Sorry / 做不到」并给出替代路径。

## 6. 和先验不一样的地方
- **推翻**：以为他是传统 AE 动效师逐帧做演示。**其实**他公开回复演示动画是用 **Opus 5.5 口述生成代码**做的，音乐音效亦用代码合成（另有仓库 `demo-soundtrack` 用 numpy 合成点击音与七种情绪配乐，https://github.com/kubai087/demo-soundtrack ）。
- **推翻**：以为设计博主面对「不如开源方案」的评论会辩护。**其实**他直接承认「这个方案是两三个月前的了，这两个月确实有看到些更好的」（010 抖音评论）。
- **新增**：他的表达有清晰的「**标题说人话/造钩子，正文给公式和边界**」双层结构；英文 Prompt 正文严格写成第一人称「I/my」供用户直接投喂给 Agent（`Written in the user's voice: I, me and my mean the user`）。
