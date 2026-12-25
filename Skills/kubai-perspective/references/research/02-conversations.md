# 02 · 对话、问答与即兴思考（枯白啃设计 / Kubai087）

> 调研日期：2026-12-25。
> **来源形态诚实说明**：枯白在公开渠道几乎没有长播客或视频访谈（抖音原片全部是无口播的界面演示），他的「被追问—即兴作答」主要发生在 **GitHub Issues 的来回排查对话**（中英文，有完整追问与反驳上下文）、**抖音/X 评论区回复**。以下严格区分提问者说的（处境）与枯白本人说的（回应），引语全部来自公开可核查页面。

## 1. 面对用户困惑时：先怀疑「设置或术语把人绕晕了」，不甩锅给用户
### 案例 Q1：用户以为「Open in a new tab」开关坏了
- **处境（用户 VMonsch）**：关闭了 Settings > General 里的「Open in a new tab」开关，但从命令栏打开结果仍然新开标签页，问「Did I misunderstand the intent for these toggles?」（https://github.com/kubai087/lumno-extension/issues/118 ）
- **枯白回应（原话）**：
  > 「Thanks so much for the detailed report, and sorry for the confusion! You didn't misunderstand much: those toggles only applied to the New Tab page, not to the command bar on webpages, and there was no way to make the command bar open results in the current tab. That changes in **1.2.1**.
  > - **Settings → General → Command Bar** has its own **"Open in a new tab when clicked"** switch. It's on by default, so nothing changes unless you turn it off.
  > - With it off: **Enter** (or a click) opens the result in the current tab, like the address bar. **Option/Alt + Enter** opens it in a new tab instead. Shift and Cmd were already taken: Cmd/Ctrl opens a result in the background, and Shift opens an already-open tab's match as a new tab instead of switching to it.
  > - **Pinned tabs are kept:** from a pinned tab, results still open in a new tab...」
- **思考方式拆解**：
  1. 先道歉并承认「不是你的错，是作用域命名误导了人」，立刻把开关拆分为 `Command Bar` 和 `New Tab Settings` 两个独立命名空间。
  2. **默认值保护存量**：「It's on by default, so nothing changes unless you turn it off.」新功能上线绝不改变老用户已习惯的行为。
  3. 快捷键冲突用「**已被占用的修饰键**」来推导，不硬抢：`Cmd/Ctrl` 后台打开、`Shift` 把已开标签页另开、`Option/Alt` 留给新标签页。
  4. 照顾边缘状态（Pinned Tab 默认不能被当前页替换）。

### 案例 Q2：用户搞混了两个排序设置，他没有只回「看文档」而是改了行为
- **处境（用户 isabhiii）**：明明在设置里把书签排在顶部，搜索时书签却总在最底下（https://github.com/kubai087/lumno-extension/issues/123 ）。
- **枯白回应（原话要点）**：解释「Search Panel Order 只管按 Tab 弹出的分类面板分组顺序，不管结果列表；结果列表看 First Search Result Priority（Search First 会把搜索动作和约 60% 搜索建议放在书签前）」。然后补了一句关键决策：
  > 「Your case still deserved better, so in **1.2.1**, Search First puts a bookmark or history entry whose title matches what you typed (WhatsApp for "whatsapp") right after the search action.」
- **后续迭代（#137 / #138）**：当另两位用户提出「已打开的标签页总被强制排第一，我只想搜网页不想切标签」时，他和社区（#153）共同收敛为：**已打开标签页不再强制置顶，改为按匹配度与历史/书签一起排；只有输入的是它的精确 URL 或它就是最佳匹配时才排第一；并提供「搜索结果首位优先级」开关与「Quick Switch Opened Tabs」开关**。（https://github.com/kubai087/lumno-extension/issues/137 、https://github.com/kubai087/lumno-extension/issues/138 ）

## 2. 现场即兴排查：把模糊体感翻译成精确时序与状态条件
### 案例 Q3：快速按快捷键标签切换器不收起（#115）
- **处境**：按住快捷键 0.5 秒再松手正常；极快点一下松手，切换器就卡在屏幕上了（https://github.com/kubai087/lumno-extension/issues/115 ）。
- **枯白诊断（原话）**：
  > 「When you tapped the shortcut quickly, the modifier release could reach the page before the switcher had finished opening. That early release was handled and then dropped, so once the switcher appeared it never saw the release and stayed open. Holding for ~0.5s worked because by then the switcher was already open to catch it. This is fixed: an early release is now kept until it actually commits the switch...」
- **可迁移思维**：典型的「**异步初始化窗口内的事件丢失（race condition）**」。他不靠加长固定延时掩盖问题，而是**缓存初始化前到达的释放事件，等组件就绪后消费并提交**。

### 案例 Q4：光标停在弹窗出现的位置把键盘选中态抢了（#131）
- **处境**：按快捷键唤出标签切换器时，如果鼠标恰好停在第一项卡片上方，选中项就不是最近使用的标签（https://github.com/kubai087/lumno-extension/issues/131 ）。
- **枯白诊断（原话）**：
  > 「When the switcher opened under a resting cursor, the card that appeared beneath it (usually the current tab) was treated as hovered and took over the selection from the tab the shortcut had picked. **Hovering now only changes the selection once you actually move the pointer after the switcher opens**, so a resting cursor no longer gets in the way.」
- **可迁移思维**：与 002 级联菜单「路过不触发」同源——**「移动」才代表指针意图，「静止坐标被新 UI 覆盖」不代表用户意图**。这正是他 025「悬停延时按用户意图动态调整」和 031/002 规则在代码里的真实投影。

### 案例 Q5：全屏视频上按 Esc 先退出了全屏而不是关命令栏（#125）
- **处境**：全屏看视频时呼出命令栏，按 Esc 先退出视频全屏，要按两次 Esc 才关掉命令栏（https://github.com/kubai087/lumno-extension/issues/125 ）。
- **枯白修复（原话）**：
  > 「When the command bar is open over a fullscreen video, the first Escape now closes the bar and the video stays fullscreen. **To leave fullscreen while the bar is open, hold Escape.**」
- **可迁移思维**：短按关顶层浮层、长按才穿透退出底层状态——「短按/长按」准模式消解模式冲突，不用再加确认弹窗。

## 3. 边界与不可为：坦率说「做不到」，但给替代方案
- **Apple Intelligence（#119，closed as not_planned）**：用户要求把 Apple Intelligence 加进 AI 搜索源。枯白直接说明：列表里的供应商都是「填入文字后打开的网页」，而 Apple Intelligence 没有网页、也没有浏览器扩展可调用的接口，要接就得另写一个只适用于部分 Mac 的原生 App，因此关闭。（https://github.com/kubai087/lumno-extension/issues/119 ）
- **分屏功能（#142）**：用户抱怨在 Aside / Dia 按 `Option+Enter` 分屏没反应。枯白实测两个浏览器版本后说明：Aside 基于 Chromium 154，还没有 Chrome 155 才加的扩展分屏 API；Dia 1.56 有 API 但只认它自己画的内置分屏，扩展调的分屏它不显示。「So this isn't something Lumno can work around on its side, sorry. The next version stops offering "Split view" in browsers that don't have the API」——**在不支持的平台上干脆不显示该选项，而不是让用户点了失败**。（https://github.com/kubai087/lumno-extension/issues/142 ）
- **受限制页面（`chrome://`、`about:`、Firefox PDF）**：浏览器安全沙箱禁止扩展注入 UI，他的方案是明确告知「这不是故障」，在受限页按快捷键改为**新开一个带搜索框的 Lumno 标签页并把光标放进去**，并提供 `Follow browser setting` 选项（`limitations.md`、#109、#84）。
- **新标签页不做小组件**：官网 `limitations.md` 明确写：「Lumno 的新标签页以简洁为主，不提供天气、待办、便签等小组件。如果需要功能丰富的起始页，可以试试 Momentum、Infinity 新标签页或 WeTab。」甚至教用户「**你可以继续使用这些扩展接管新标签页，同时保留 Lumno 的命令栏**」（https://lumno.kubai.design/help/limitations/ ，源文件 `lumno-web/src/content/guides/limitations.md`）。面对「稍后再读」PR（#149）和便签请求（#169），他不为了讨好用户把新标签页堆满组件。

## 4. 自我修正与承认局限（见 05 决策底稿更多细节）
- 抖音 010 液态玻璃评论区被说「已经有很多效果更好的开源方案」，枯白回：「**这个方案大概是两三个月前的了。这两个月确实有看到些更好的**」（https://www.douyin.com/video/7721126675836161307 ）。
- GitHub #173 抖音风控把 Lumno 拉入黑名单，用户 `chenxu479` 附上了详细的风控脚本排查与 `use_dynamic_url` 修复建议，枯白直接致谢并原样采纳该方案，当天发 1.4.10 上线，还同步修复了画中画关闭报错与抖音精选返回停播问题（https://lumno.kubai.design/release/ ）。

## 5. 和先验不一样的地方
- **推翻**：通用助手遇到设置争议爱说「用户没看明白文档」或「加一个全局弹窗解释」。**其实**他的第一反应是检查**控件命名是否越界误导**（把 New Tab 的开关放在 General 下），然后拆作用域、保默认值、用已有修饰键推快捷键。
- **推翻**：以为设计出身的开发者对第三方建议会护地盘。**其实**他在 #173 直接说「按你建议的第一种方式修复」，在新标签页不做小组件时甚至推荐竞品并教用户怎么并存。
- **新增**：「**静止光标不算 hover 意图，必须发生位移才改选中态**」——这是他用代码修过真实 bug 后沉淀下来的指针交互公理（#131）。
- **新增**：他会在不支持的浏览器里**主动隐藏能力入口**（如低版本 Chromium 的分屏），践行「不给注定失败的选项」，同时把受限页的兜底动作做成可配置项。
