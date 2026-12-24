# 第 4 路调研报告：外视角核查与企业级宿主兼容边界

> **调研基线与范围声明**：本报告基于先验快照 `00-prior.md` 与已提供的 11 份视频逐帧转录样本（`01`、`02`、`03`、`04`、`05`、`06`、`07`、`08`、`09`、`10`、`13`），对照国际前端与设计工程权威一手标准及主流框架规范进行核查，并结合带自有主题变量（`--brand-*` / `--c-*`）、高密度宽表、多条件筛选、`ElConfigProvider` 全局尺寸及严格「布局自解释」约束的企业级中后台宿主项目特征，划定迁移边界与裁剪清单。所有外部链接均按一手/二手标注可信度；全文不含任何本机路径或未核实推测。

---

## 一、方法论逐项对标：与主流前端设计工程共识的同异核查

### 1.1 WCAG 2.2 对比度 `4.5:1` 与交互热区要求

- **样本主张与数值核对**：
  - 样本 `09`（深色模式）明确提出去纯黑（`#121418` 替代 `#000000`）、柔化白字（`#E6E8EC` 替代 `#FFFFFF` 实现约 `15:1`）、次要文字对比度至少 `4.5:1`、柔化品牌蓝使对比度从 `#2F5BEA`（`3.3:1`，未达 AA）提升至 `#8FB0FF`（`8.6:1`，达标 AA），并将浅亮主按钮内文字切换为深色字。经按 WCAG 2.2 相对亮度公式逐一验算：`#E6E8EC` / `#121418` 为 **`15.03:1`**，`#2F5BEA` / `#121418` 为 **`3.34:1`**，`#8FB0FF` / `#121418` 为 **`8.62:1`**，`#121418` 文字 / `#8FB0FF` 按钮底为 **`8.62:1`**（若沿用 `#FFFFFF` 白字则骤降至 `2.14:1`），**深色模式定量演算完全准确**。
  - 样本 `03` 提出 `文字行高 + 留白 > 点击下限`；样本 `13` 针对桌面端 AI 对话框操作图标提出 `padding: 8px` 撑起 **`32×32`** 点击热区，并用负外边距齐边对齐正文左缘。
- **主流国际工程共识与关键裂痕**：
  1. **对比度要求（WCAG 2.2 SC 1.4.3 Level AA）**：要求常规文本及文本图像至少 **`4.5:1`**（大号文本 ≥18pt 或 ≥14pt 粗体至少 **`3:1`**），且明确**占位符（placeholder）与悬停/聚焦显露文本同样受 4.5:1 约束，品牌规范不能豁免对比度**。
  2. **【重大实证发现】浅色样本与暗色样本自相矛盾**：按同一公式验算样本 `01`（浅色仪表盘）所给出的 8 阶暖灰调色板——用于副标题、说明文案、`较上周` 对比基准、坐标轴刻度与占比数字的中灰 **`#8A8884`**，在纯白卡片 `#FFFFFF` 上对比度仅 **`3.54:1`**，在极浅暖白外底托 `#FAFAF8` 上仅 **`3.39:1`**（而 `较上周` 恰恰置于底托中），在浅暖灰侧栏 `#F3F2EF` 上仅 **`3.16:1`**，**全部未达到 WCAG 2.2 AA `4.5:1` 标准**（仅 `#464542` 深灰在 `#FFFFFF` 上为 `9.59:1`、`#3157FF` 强调蓝在 `#FFFFFF` 上为 `5.33:1` 达标）。这揭示了一个常见“Dribbble/Linear 演示陷阱”：作者在 `09` 专项讲深色模式时能精准落实 `4.5:1`，但在 `01` 浅色演示皮肤中仍沿用了高审美但低对比的浅暖灰次文。
  3. **点击热区梯度（WCAG 2.2 SC 2.5.8 / 2.5.5、Apple HIG 与 Bjango）**：WCAG 2.2 新增 **SC 2.5.8 Target Size (Minimum)（Level AA）** 要求指针目标至少 **`24×24 CSS px`**（或相邻小目标彼此不重叠 `24px` 直径安全圈），而 **SC 2.5.5（Level AAA）** 及 **Apple HIG 通用触控指南** 建议 **`44×44 px / pt`**。同时，**Bjango** 在《Interaction Density》中明确区分平台密度：**iOS 建议 `44×44 pt`**（最小 `28×28 pt`），而 **macOS 桌面精确指针环境默认 `28×28 pt`、舒适最小 `20×20 pt`**。因此，样本 `13` 的 `32×32 px` 热区在**桌面键鼠端**完全满足 WCAG 2.2 AA（`24px`）且符合 Bjango/macOS 密度预期，但若直接照搬至移动端/平板触控端，仍低于 `44×44` 标准（且放大 `padding` 至 `12–14px` 会使 `-12px` 负边距撑破常规卡片内边距）。

### 1.2 Chrome CSS View Transitions `view-transition-name` 文档对照

- **样本主张与机制核对**：样本 `08` 提出用单行 CSS 属性 `view-transition-name` 解决侧边栏选中胶囊跨组长距离滑行问题：同组共享同一名称（如 `pill-workspace`）使新旧快照自动位移插值（滑动），跨组切为不同名称（`pill-workspace` vs `pill-projects`）使浏览器自动降级为原位交叉淡入淡出。
- **主流国际工程共识与遗漏边界**：
  1. **机制完全吻合规范**：Chrome for Developers 与 MDN 均确认，`document.startViewTransition()` 对前后两次快照中拥有**相同 `view-transition-name`** 的元素生成单一 `::view-transition-group(name)` 并做几何位置/尺寸插值，不同名则各自走独立 `::view-transition-old` / `::view-transition-new` cross-fade。
  2. **四项关键生产级陷阱（样本 `08` 未覆盖）**：
     - **全局唯一性致命约束**：Chrome 与 MDN 规范明确警告，同一帧渲染树中**绝对不允许出现两个及以上同时拥有相同 `view-transition-name` 的元素**，否则 `ViewTransition.ready` Promise 直接 reject 并跳过整段动画。样本 `08` 有效的前提是“同一时刻全栏只有一个激活胶囊挂载在 DOM 中”；若页面存在多激活态、多实例并存或旧节点延迟卸载，动画将静默失效。
     - **静态选择器与动态权限菜单冲突**：样本 `08` 按 `#workspace` / `#projects` 硬编码 CSS；企业 B 端路由分组由后端权限动态下发，需绑定动态变量（如 `style="--vt-name: ..."`）或采用 Chrome 2025 年随 Baseline 推进的 `view-transition-name: match-element` 配合 `view-transition-class`。
     - **全页顶层快照阻塞与连点打断**：`startViewTransition()` 默认对整页 `root` 捕获快照并在顶层 `::view-transition` 覆盖展示，若未将高密度表格/输入框等无关重绘区隔离，或未在高频连续点击时调用 `transition.skipTransition()`，易引发整屏点击穿透阻滞或快照闪烁；在纯局部导航切换中，部分工程团队更倾向用脱离全页快照的局部 CSS/JS 指示条计算。
     - **浏览器回退与无障碍减动**：视频未展示 `!document.startViewTransition` 特性降级，也未处理 `@media (prefers-reduced-motion: reduce)` 下关闭 `::view-transition-group(*)` 位移缩放动画。

### 1.3 菜单预测锥（Amazon `menu-aim`、经典 macOS、Floating UI、Radix UI 与 Bjango 溯源澄清）

- **权威溯源纠偏（澄清常见误传）**：业内讨论常将“菜单预测锥”与 Bjango 混为一谈，但核查一手文献可知：**Bjango（Marc Edwards）** 的权威技术文章聚焦于**交互密度（44pt vs 20pt）**与**几何视觉微调公式（凸包面积、重心对齐）**，并未提出“菜单预测锥”算法；“安全三角形 / 逃逸角（Angle of Escape）”最早源自**经典 Mac OS / OS X 系统级分层菜单机制**（详见早期逆向观察记录与史料整理），而在 Web 前端工程史上，真正将“预测锥 + `300ms` 兜底”算法标准化的是一手开源项目 **Ben Kamens（2013）对 Amazon 巨型下拉菜单的拆解与 `jQuery-menu-aim` 实现**（其源码核心常量即为 `MOUSE_LOCS_TRACKED = 3` 与 `DELAY = 300`）。
- **样本 `02` 与现代组件库（Floating UI / Radix UI / Chrome Menu Guide）的同异**：
  - **高度一致**：样本 `02` 准确抓住了静态空间 `hover` 的“位置歧义”，用“上一鼠标位置 → 子菜单近侧两角”建三角形，锥内移动 `0ms` 保护、出锥 `0ms` 切换、锥内停顿 `300ms` 切换，并明确保护键盘与触控操作不变——这与 `jQuery-menu-aim`、**Radix UI `DropdownMenuSub`** 的指针意图保护（及 `NavigationMenu` 默认 `delayDuration: 200` / `skipDelayDuration: 300`）、**Floating UI `safePolygon()`** 完全同源。
  - **现代生产实现比样本 `02` 更深的三层边界**：
    1. **顶点锚定策略（Chrome 现代 Web 指南 & Floating UI）**：Google Chrome `modern-web-guidance` 菜单规范特别指出，三角形顶点必须固定在**指针离开触发项瞬间的坐标**（并加少量 `--bridge-slack` 容差），而不能每帧用当前鼠标坐标重算，否则用户轻微弧线移动就会在下一帧落出自己画出的三角形而误关菜单。
    2. **速度意图与水平反向撤防（Floating UI `requireIntent` / Chrome 指南）**：Floating UI 引入 `requireIntent`（默认 `true`），仅当光标具备朝向浮层的足够移动速度时才激活三角形，避免鼠标在相邻带子菜单项之间缓慢移动时过度锁死切换；Chrome 指南与 macOS 机制则强调当用户水平反向移离或从子菜单退回父菜单时，应立即撤消安全区。
    3. **遮挡与溢出翻转**：Floating UI 通过 `blockPointerEvents: true`（或 Chrome 方案用 `::before` + `clip-path: polygon(...)`）拦截途经兄弟项的 `hover`，但要求子菜单不得与父菜单分处隔离的 Portal 堆叠上下文且需 `overflow: visible`；同时，当触发项靠近屏幕右侧边缘导致子菜单**向左展开**时，必须动态取右侧近边两角而非写死左侧两角。

### 1.4 等宽数字对齐（`Geist Mono` 全等宽字体 vs CSS `tabular-nums`）

- **样本主张**：样本 `01` 规则 2 规定“文字用无衬线 `Noto Sans SC`，数字用等宽字体 `Geist Mono`”，包括大号 KPI（`¥186,430`、`3.9%`、`¥797万`）、列表金额与 Tooltip。
- **主流工程共识与分歧**：
  - **目标一致**：数字列纵向对齐以防跳动或参差，是所有数据产品的共识。
  - **工程方案分歧**：按照 **MDN `font-variant-numeric: tabular-nums`（对应 OpenType `tnum`）** 与 **Ant Design / Apple HIG / 主流企业设计系统** 的工程实践，标准做法是在**常规无衬线 UI 字体（如 PingFang SC / Inter / SF Pro / Segoe UI）上启用 `font-variant-numeric: tabular-nums`**，而不是将数字整体替换为代码等宽字体（`monospace`）。
  - **全等宽字体的三大副作用**：① 等宽字体强制 `,`、`.`、`%`、`¥` 与数字占同样宽度，在 `¥797万`、`2026年7月` 等中数混排场景造成视觉断裂与多余留白；② 在高密度企业多列表格中，全等宽字体的横向字符宽明显大于开启 `tnum` 的比例字体，会挤占列宽、诱发不必要的文本截断或横向滚动；③ `Geist Mono` 自带极强的“开发者后台 / Vercel 模板味”，直接覆盖品牌自身的数字识别气质。

### 1.5 动效性能、可打断性与无障碍降级（Emil Kowalski & web.dev）

- **高度共识**：样本 `08` 设定界面反馈 **`150–250ms`**，样本 `05` 提出“先藏字再收窄 / 先变宽再出字”，与 **Emil Kowalski** 的 `<300ms` 快响应、`ease-out` 曲线、视觉目的性以及 **Ant Design v6 `DESIGN.md`** 的 `motionDurationFast(0.1s) / Mid(0.2s) / Slow(0.3s)` 高度一致。
- **两大工程分歧与缺失项**：
  1. **Layout 动画性能陷阱（`05` vs web.dev & Emil Kowalski）**：样本 `05` 方案一在“先藏字”后执行“再收窄”，对应 CSS 中对容器 `width` 的过渡动画。**web.dev《High-performance CSS animations》** 与 **Emil Kowalski《Great Animations》** 均明确指出：`width`、`height`、`padding`、`margin` 属于**触发 Layout（重排）与 Paint（重绘）**的属性，在包含复杂图表或数百单元格的企业后台中逐帧触发整页主区重排极易掉帧掉卡。工程上要么走纯 GPU 合成层（`transform: translateX` + 脱离流覆盖 / 固定宽内层 `overflow: hidden`），要么直接放弃宽度补间动画。
  2. **可打断性、高频免动画与 `prefers-reduced-motion`**：Emil Kowalski 强调交互期间不得锁死输入、反向操作须从**当前活态呈现值（live presentation value）**平滑衔接（优先 CSS Transition / 弹簧而非不可打断的 `@keyframes`），且对**高频键盘触发或每日重复数十上百次的切换动作应零动画**（如 Raycast）；同时在 `@media (prefers-reduced-motion: reduce)` 下应撤除位移并降级为短促 `opacity` 淡入淡出（而非粗暴全局灭杀动画导致加载态停摆）。样本 `02`/`05`/`08` 虽触及状态解耦，但均未提及手势/连点中途反向接管及 `prefers-reduced-motion` 无障碍回退。

### 1.6 视觉变量、暗色分层、同心圆角与去 AI 味（shadcn/ui、Material Dark、Cloud Four、unslop、AGENTS.md）

- **高度合拍的生态映射**：
  - **shadcn/ui 主题架构**：样本 `01`/`06`/`07`/`09`/`10`/`13` 深度吸收了 **shadcn/ui** 的基因（暖中性灰基座、单主色聚焦、CSS 变量驱动、Tailwind `gap-*` 与 `margin-inline` 逻辑属性）。关键差异在于：shadcn/ui 官方（`ui.shadcn.com/docs/theming`）提供的是**可插拔的语义变量契约**（`--background` / `--card` / `--primary` 在 `:root` 与 `.dark` 间切换，不绑定任何单一 Hex 皮肤），而 `01` 展示的 `#3157ff` + 8 阶暖灰仅是其中一种具体预设。
  - **Google Material Design 2 Dark Theme**：样本 `09` 与 Material 暗色规范惊人同步——同样以近黑深灰（`#121212` vs `#121418`）避免纯黑纯白 `21:1` 产生光晕（Halation，尤其对散光人群读字模糊）、同样以 `~15–15.8:1` 为舒适上限、同样用“越高表面越亮”表达 Z 轴层级（Material 0dp→24dp 叠加 `0%→16%` 白色半透层 vs `09` `#121418 → #1B1E24 → #252831`）、同样要求品牌色去饱和提亮以在所有层级通过 AA `4.5:1`。样本 `09` 的工程补充亮点在于显式补上了**“添加淡淡的 `1px` 边框，不要只依赖阴影”**，这与现代桌面暗色工程实践完全一致。
  - **Cloud Four 同心圆角公式**：样本 `01`/`06`/`10` 反复强调的 `外圆角 = 内圆角 + 内边距`（及 `10` 中 `max(0, 外圆角 - 内边距)`）与 Cloud Four 经典推导完全一致。唯一工程补丁是：**当外层容器自带 `border` 时，精确公式应计入边框宽度**（`R_outer = R_inner + padding + borderWidth`）。
  - **`heydamir/unslop` 与 `AGENTS.md`**：样本 `06` 的 4 条“去 AI 味”规则（去紫蓝渐变发光、去 emoji/感叹号/`人气之选` 伪徽章、统一 `4px` 网格、单一左对齐轴）与开源社区 `heydamir/unslop`（CC BY 4.0）如出一辙；样本 `08` 进而将动效契约写入 `AGENTS.md`，对齐 Linux 基金会 Agentic AI Foundation 托管的 `AGENTS.md` 开放标准。不过 `unslop` 明确提醒：**去除“AI 味”只是清除缺陷的一半，若把所有产品都清成同一种暖灰极简卡片，就会掉进“另一种模板感”**，界面仍需回到具体业务身份与标志性工作流。

### 1.7 企业级中后台体系对照（Ant Design v6 / ProComponents / Element Plus `ConfigProvider`）

- **结构共识**：**Ant Design v6 `DESIGN.md`** 同样采用 **`4px` 基础网格**（`4/8/16/24/32px` 步进、严禁 `11px/13px` 魔数）与**三层表面模型**（`bg-layout` / `bg-container` / `bg-elevated`，且亮色为平铺降噪、暗色靠 `colorBgElevated` 提亮），这证实「费纸张」在“离散刻度 + 中性表面层级”上站在主流工业共识之内。
- **B 端体系鸿沟**：**Ant Design Pro**（`ProLayout` 多级权限路由与混合导航、`ProTable` 内置 `density` 密度切换 `default/middle/small`、`QueryFilter` 多栏折叠查询表单）与 **Element Plus**（`<el-config-provider :size="..." :table="...">` 全局统一尺寸与表格溢出提示）的存在，恰恰证明企业中后台的核心矛盾是**高信息密度、复杂服务端表格交互、多层级权限树与跨模块统一密度管控**；而样本 `01–10`、`13` 演示的全部界面均属于低密度、单页孤立卡片或轻量工具窗，尚未经受过中后台生产复杂度的压力测试。

---

### 1.8 对标汇总与外部参考链接清单

| 对照专题 | 「费纸张」样本核心主张 | 国际权威一手共识 | 结论判定 |
| :--- | :--- | :--- | :--- |
| **深色模式与对比度** | 去 `#000`/`#FFF` 眩光、`15:1`、高层越亮+`1px` 边框、品牌色提亮达 `4.5:1` | Material Dark Theme（`#121212`、`15.8:1`、elevation 提亮、去饱和过 AA）+ WCAG 2.2 SC 1.4.3 | **深色高度一致**；但样本 `01` 浅色 `#8A8884` 仅 `3.16–3.54:1`，**未达 AA 标准** |
| **交互热区** | 行高+留白＞下限（`03`）；`32×32` + `-8px` 负边距（`13`） | WCAG 2.2 SC 2.5.8 AA `24×24px` / SC 2.5.5 AAA `44×44px`；Bjango macOS `20pt+` / iOS `44pt` | **桌面端合标**，缺移动端触控适配区分与热区防裁切边界 |
| **View Transitions** | 同组同 `view-transition-name` 滑动，跨组异名淡入淡出（`08`） | Chrome Docs / MDN：机制正确，但同帧重名即跳过、全页顶层快照阻塞、需动态命名与回退 | **机制精巧**，缺唯一性守卫、连点打断与 `prefers-reduced-motion` |
| **菜单预测锥** | 上一位置+近侧两角建三角；锥内留、出锥切、停 `300ms` 切（`02`） | Amazon `jQuery-menu-aim`（`300ms`）、Floating UI `safePolygon`、Chrome Menu Guide、Radix UI | **核心算法正统**，缺顶点离场固定、速度门限、碰撞翻转及 Bjango 归因误植澄清 |
| **数字等宽** | 全盘使用 `Geist Mono` 代码等宽字体渲染业务数字（`01`） | MDN `font-variant-numeric: tabular-nums`、Ant Design / Apple HIG：无衬线体开 `tnum` | **方向对但手段过重**，`Geist Mono` 易致中数混排间距畸变与挤占表格列宽 |
| **动效与收起** | `150–250ms`（`08`）；先藏字再收窄、详情整块收（`05`） | Emil Kowalski / web.dev：`<300ms`、`ease-out`、禁 `width` 重排动画、随时打断、高频零动效 | **信息分级极佳**，`width` 收窄违背合成层性能原则，缺打断衔接 |
| **变量与中后台工程** | `4px` 刻度、同心圆角、去 AI 味、Scope Lock、`AGENTS.md` | shadcn/ui、Cloud Four、`unslop`、`agents.md`、Ant Design v6 / ProTable / Element Plus | **内核与规范化意识领先**，但全面缺失 B 端高密度宽表、多筛选与全局密度体系 |

**外部参考来源（严守不含非权威二手聚合与禁用站点）**：

- W3C WCAG 2.2 Recommendation（SC 1.4.3 / 2.5.5 / 2.5.8）：https://www.w3.org/TR/WCAG22/ — **可信度：一手**
- W3C WAI Understanding SC 1.4.3 Contrast (Minimum)：https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum — **可信度：一手**
- W3C WAI What's New in WCAG 2.2 (SC 2.5.8 Target Size Minimum)：https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ — **可信度：一手**
- Apple Developer UI Design Dos and Don'ts (44pt Hit Targets)：https://developer.apple.com/design/tips/ — **可信度：一手**
- Chrome for Developers — Same-document View Transitions：https://developer.chrome.com/docs/web-platform/view-transitions/same-document — **可信度：一手**
- Chrome for Developers — View Transitions in 2025 (`match-element` & `view-transition-class`)：https://developer.chrome.com/blog/view-transitions-in-2025 — **可信度：一手**
- MDN Web Docs — `view-transition-name`：https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-name — **可信度：一手**
- MDN Web Docs — `font-variant-numeric` (`tabular-nums`)：https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric — **可信度：一手**
- Ben Kamens — *Breaking down Amazon's mega dropdown* & `jQuery-menu-aim`：https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown 与 https://github.com/kamens/jQuery-menu-aim — **可信度：一手**（`jQuery-menu-aim` 原作者发布与源码）
- Google Chrome `modern-web-guidance` Menu Guide (Safe Triangle)：https://github.com/GoogleChrome/modern-web-guidance-src/blob/main/guides/ui-components/menu/guide.md — **可信度：一手**
- Floating UI `useHover` & `safePolygon` Documentation：https://floating-ui.com/docs/usehover — **可信度：一手**
- Radix UI Navigation Menu & Dropdown Menu Primitives：https://www.radix-ui.com/primitives/docs/components/navigation-menu 与 https://www.radix-ui.com/primitives/docs/components/dropdown-menu — **可信度：一手**
- Bjango — *Interaction Density* & *Formulas for Optical Adjustments*：https://bjango.com/articles/interactiondensity/ 与 https://bjango.com/articles/opticaladjustments/ — **可信度：一手**
- Michel Fortin — *Mac Sub-Menus* / Thomas Park — *Making Menus Escapable* / Smashing Magazine — *Better Context Menus With Safe Triangles*：https://michelf.ca/blog/2005/mac-sub-menus/ 、 https://thomaspark.co/2011/10/making-menus-escapable/ 、 https://www.smashingmagazine.com/2023/08/better-context-menus-safe-triangles/ — **可信度：二手**
- Google Material Design 2 — Dark Theme Specification：https://m2.material.io/design/color/dark-theme.html — **可信度：一手**
- Emil Kowalski — *Great Animations* & *7 Practical Animation Tips*：https://emilkowal.ski/ui/great-animations 与 https://emilkowal.ski/ui/7-practical-animation-tips — **可信度：一手**
- web.dev — *How to create high-performance CSS animations*：https://web.dev/articles/animations-guide — **可信度：一手**
- shadcn/ui — *Theming Documentation*：https://ui.shadcn.com/docs/theming — **可信度：一手**
- Cloud Four — *The Math Behind Nesting Rounded Corners*：https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/ — **可信度：一手**
- Ant Design v6 `DESIGN.md` & Dark Mode Spec & ProTable Docs：https://github.com/ant-design/ant-design/blob/master/DESIGN.md 、 https://ant-design.antgroup.com/docs/spec/dark 、 https://pro-components.antdigital.dev/en-US/components/table/ — **可信度：一手**
- Element Plus — *Config Provider Documentation*：https://element-plus.org/en-US/component/config-provider.html — **可信度：一手**
- Damir Sokolovsky — `heydamir/unslop` SKILL.md & `AGENTS.md` Specification：https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md 与 https://agents.md/ — **可信度：一手**

---

## 二、深度剖析：不覆盖宿主项目既有设计系统 + B 端企业级中后台盲区

### 2.1 冲突解剖：`01/06/09/10` 演示视觉皮肤 vs 企业级中后台宿主架构

当把「费纸张」的规范引入真实企业级 B 端项目（例如带有自有品牌与语义 Token 体系 `--brand-*` / `--c-*`、统一由 `ElConfigProvider` 控制全局控件尺寸、采用高密度宽表与多条件筛选、并执行严格「布局自解释」与「功能零丢失」红线的 Vue/Element Plus 中后台工作台）时，如果直接照搬 `01/06/09/10` 中的演示表现层，会在八个维度发生正面碰撞：

| 冲突维度 | `01/06/09/10` 演示皮肤特征 | 企业级中后台宿主真实约束 | 碰撞后果与裁决结论 |
| :--- | :--- | :--- | :--- |
| **1. 品牌与语义色彩体系** | `01` 采用 `#3157ff` 强调蓝 + 8 阶暖中性灰；`06` 主张单色极简黑灰“最多一种强调色”；`09` 采用冷蓝灰 `#121418` + 浅蓝 `#8FB0FF`；`01` 浅色次文 `#8A8884` 仅 `3.39–3.54:1` | 宿主锁定自有品牌色阶（如 `--brand-blue`、`--brand-collab`、`--brand-vital`）及语义映射 `--c-*`，多态徽章/表单校验需全套绿/黄/红/蓝状态通道，且要求正文/placeholder **实测 ≥ 4.5:1**（如亮色占位符深调至 `#686d80`） | **严禁覆盖宿主色板**：不可把 `#3157ff`、8 阶暖灰或 `#121418` 硬搬进宿主；更不能用“最多一种色”砍掉 B 端订单/告警/校验语义色，且必须拦截 `#8A8884` 这类低对比浅灰 |
| **2. 问候语与「布局自解释」** | `01` 页首放置大号 `早上好，张三` 与副标题 `看看蕨间本周的经营表现。`；部分演示含引导性说明短句与 `一条洞察` 推荐栏 | 宿主将**「布局自解释」**列为不可覆盖的最高红线：先用分组、间距、对齐、层级与控件表达结构；**删掉后用户仍能看懂的副标题、问候语与解释行必须彻底清洗** | **必须清洗演示多余文案**：在企业工作台中，“早上好，张三”及经营看板说明副标题属于典型冗余装饰文本，引入时会直接违反宿主「布局自解释」门禁 |
| **3. 字体族与数字排版** | `01` 强制 `Noto Sans SC` + `Geist Mono` 全等宽数字 | 宿主锚定 `14px` 根字号、系统中文优先字体栈（PingFang SC / Segoe UI / Microsoft YaHei）、正文字重 `500` / 导航 `600`，数据指标使用 **`tabular-nums`** | **以 `tabular-nums` 替代 `Geist Mono`**：保留等宽对齐目标，但严禁替换宿主字体栈或破坏 `14px` 根字号下的 `rem` 比例 |
| **4. 空间密度与卡片容器** | `01` 采用 `24px` 卡距 + `灰底托 (R20 = R12 + 8)` 双层嵌套壳；`10` 演示 `R28` 外圆角 + `12px` 内边距 + `R16` 按钮；`13` 轮间 `40px` | 宿主中后台受 `ElConfigProvider` 与共享密度刻度控制：表单/按钮统一标准高度（如 `36px`）、页面边距 `20px 24px`（窄屏自动收敛为 `16px 20px` / `12px 16px`）、共享语义圆角紧凑收敛（`tag 6px / control 8px / popover 10px / card 12px / dialog 14px`）、固定行高虚拟列表与多面板并列 | **拒绝双层灰底托与超大圆角**：`R20`/`R28` 与 `24px` 宽松间距在 B 端工作台会浪费大量首屏视口；且在宿主 `R12` 卡片 + `20px` 内边距下，机械套用 `max(0, R_outer - padding)` 会归零成尖角 `0px`，必须改用“**内圆角不小于 `4px` 的同心分级刻度**” |
| **5. 功能保留与「去噪」越界** | `06` 将 `🔥 人气之选` 徽章、`银行级安全` 等营销标签一并删空；`01` 主张“一条洞察不要十条” | 宿主严守**「功能零破坏与零丢失」**：业务角标、未读计数（AA 对比度）、多条件搜索/禁搜守卫、权限门控按钮、快捷键及辅助操作均属契约，不得以“极简/去 AI 味”为名删除 | **只删情绪装饰，不动业务控件**：可删掉无信息量的 emoji 与 `!!`，绝不可删减业务标签、计数角标、导出/筛选工具或表格列操作按钮 |
| **6. 侧边栏与多级路由结构** | `03/05/07/08` 演示悬浮圆角双面板侧栏、≤ 10 项单层图标菜单，选中卡片外框向边距外探以对齐内部文字 | 企业后台常为通栏贴边布局（顶栏 `56px` + 标签栏 `40px` + `240px` 多级树形导航，或双栏图标+子目录）；二级/三级菜单必须靠固定缩进表达父子归属，且边栏外留白有限 | **裁剪外框共享圆角与扁平左对齐**：通栏侧栏无外圆角；多级树是**“同级共用左参考线”**而非全树拍平；多级文字目录不得强行套用 `05` 方案一缩为孤立图标列 |
| **7. 深色模式层级与多态映射** | `09` 给出 3 阶固定表面色（`#121418 → #1B1E24 → #252831`）与单一浅蓝 CTA | 企业后台同一视口常叠加 **4–5 层 Z 轴**（画布底 → 卡片 → 表头/斑马/Hover 行 → 抽屉/弹窗 → 下拉/Tooltip），且需兼顾品牌三蓝与多种状态胶囊 | **迁移明度递增原则，拒绝硬编码 3 色**：将“高层更亮 + `1px` 边框 + 浅色品牌色提亮反字”转化为宿主暗色 Token 扩展逻辑 |
| **8. 负边距与表面材质特例** | `13` 用 `margin-inline: -8px` 延伸热区；`06/10` 绝对禁用一切玻璃态/渐变 | 宿主内层列表/虚拟容器常开 `overflow: hidden/auto`；部分宿主虽禁日常毛玻璃，但对通栏顶部 Header 保留带无障碍回退的受控液态玻璃特例 | **防裁剪与保留受控特例**：负边距热区前必须核验父容器非 `overflow: hidden` 且留足外边距；局部材质特例受宿主作用域锁保护，不得被 `06` 笼统“禁玻璃”一刀切覆盖 |

### 2.2 企业级 B 端中后台的五大核心盲区

1. **高密度宽表与虚拟滚动盲区**：11 份样本中**没有任何一篇**直接处理多列数据表格（B 端核心工作面）。诸如固定表头（`44px`）与固定左右列阴影、行高契约（如 `52px` 标准行高或 `68px` 固定高度虚拟滚动列表）、单行文本省略配 Tooltip、行内编辑态与操作列多按钮间距、分页栏尺度，均完全处于方法论视野之外。
2. **多条件筛选栏与宽屏混合表单盲区**：样本 `04` 的正反例仅围绕“7 项即时保存小开关”与“3 字段竖排注册弹窗”展开。真实 B 端高频页面充斥着 **6–12 个筛选项的横向网格筛选区**（带展开/收起与重置/查询按钮）、混排开关与多行文本域的统一底栏保存表单，以及 `1440px–1920px` 宽屏下若盲目套用 `04` 左右排导致“左侧标题与右侧开关相距上千像素、眼动与 Fitts 路径断裂”的问题——必须补充表单最大宽度钳制（`Max-Width`）与按组件复杂度分流的策略。
3. **全局组件尺寸统治与浮层防虚胖盲区**：在 Element Plus 等组件体系中，控件尺度应由 `ElConfigProvider` 全局配置与低优先级全局样式统一托管，严禁在业务页散落硬编码 `size="small"`；同时企业级下拉菜单与 Popover 强调宽度贴合触发器或内容本身（防“虚胖”空洞感）并支持碰撞边缘自动翻转，这在样本中均未被系统讨论。
4. **并发状态、CJK 极长文本与数据异常态盲区**：样本数据均为理想态中文短词（`室内植物`、`周宁`、`12 位成员`），未涉及超长租户/客户名截断、跨行折行、表格空态/加载骨架屏/局部接口重试、以及详情抽屉未保存草稿拦截等 B 端高频异常态。
5. **键盘效率与三信号无障碍回退盲区**：仅 `02` 附带了一句“保持键盘和触控操作不变”，全部 11 份样本均未给出 `focus-visible` 清晰焦点环规范、`prefers-reduced-motion`（禁止 `* { transition-duration: 0.01ms !important }` 误杀加载指示，改为短淡入淡出）、`prefers-reduced-transparency` 及 `prefers-contrast: more` 的系统级无障碍回退策略。

### 2.3 宿主兼容仲裁表：可无损迁移 vs 必须被宿主裁剪

面向已有设计系统的企业级项目引入「费纸张」视角时，应严格按如下两栏裁决（仲裁优先级：**宿主功能零丢失 & 安全守卫 > 宿主「布局自解释」& Token 体系 > 宿主组件密度与圆角刻度 > 费纸张结构/交互通用内核 > 费纸张演示皮肤（弃用）**）：

| 类别 | 明确清单 | 落地执行口径 |
| :--- | :--- | :--- |
| **可无损迁移的内核法则（推荐直接内化）** | 1. **`4px` 基础倍距与 `组内 < 组间` 格式塔层级**（含 `13` 的四级对话语义梯度思想）；<br>2. **同级内容共用参考线 & 容器外扩对齐内部文字**（`07`）；<br>3. **同心圆角几何关系**（`01`/`06`/`10`，附带 `borderWidth` 与宿主最小圆角保底修正）；<br>4. **图标略小于正文、多行项图标对齐首行中心**（`03`/`10`）；<br>5. **菜单预测锥 3 路分支逻辑 + 键盘触控保底**（`02`，补齐顶点固定与反向翻转）；<br>6. **组内滑动、跨组淡入淡出的动效语义隔离与 `150–250ms` 节律**（`08`）；<br>7. **属性-值详情面板禁缩图标栏、提炼主区摘要、折叠开关原地锚定**（`05`）；<br>8. **深色模式去纯黑纯白眩光、Z 轴越亮越靠前、`1px` 淡边框与品牌色 AA `4.5:1` 校验**（`09`）；<br>9. **提示词 Scope Lock 写法**（`03`/`07`/`09`：“仅优化对齐/深色，不重新设计；保留内容、样式和交互；色值进主题变量”）；<br>10. **去渐变换发光、去情绪 emoji 与 `!!`**（`06`）。 | 全部以**相对关系、几何约束或工程流程原则**形式吸收进规范，不绑定具体 demo 像素与色号。 |
| **必须被宿主系统裁剪/覆写/禁用的部分** | 1. **演示色板与低对比灰**：`#3157ff`、8 阶暖灰（尤禁 `#8A8884` 在亮底的 `3.54:1` 次文）、冷灰 `#121418` 硬编码、纯黑 CTA 按钮、0 强调色教条；<br>2. **演示字体方案**：`Noto Sans SC + Geist Mono` 全等宽数字强约束（改用宿主字体栈 + `tabular-nums`）；<br>3. **宽松 C 端空间尺度与双层壳**：`24px` KPI 卡距、`灰底托 R20=R12+8`、`R28` 超大卡片圆角、机械归零的 `max(0, R_outer - padding)`；<br>4. **违背「布局自解释」与功能守卫的文案/删减**：问候语+副标题（`早上好，张三`）、装饰性洞察条、无差别删光业务标签徽章；<br>5. **与 B 端复杂度冲突的局部规则**：`05` 对 `width` 做布局重排动画、单层全栏统一左线（拍扁多级菜单树）、多级目录强缩图标栏、未限制宽度的宽屏左右排设置页、未避开 `overflow: hidden` 的 `-8px` 负边距、无范围锁的 `06`/`10` 0→1 生成提示词。 | 凡命中宿主 Token、密度、布局自解释或功能守卫之处，一律由宿主规范直接否决并覆盖，严禁双向妥协或制造第二套样式源。 |

---

## 和先验不一样的地方

- **推翻**：彻底推翻 `00-prior.md` 中“**P1 固定皮肤偏见**”假设。先验仅凭首条 Dashboard 推测作者全系都在兜售“8 阶暖灰 + `#3157ff` + 灰底托”万能模板；核实 `01–10`、`13` 后发现，作者横跨浅暖灰（`01`）、深冷灰（`05`/`09`）、高对比单色暗卡（`06`）、macOS 设置窗（`04`）和**零颜色声明纯结构调优**（`03`/`07`），并在 `03`/`07` 显式禁止修改原有配色，其真正一以贯之的不是表面皮肤，而是**空间不等式、离散变量档位与同心几何关系**。
- **推翻**：彻底推翻 `00-prior.md` 中“**P2 纯静态像素布局派**”与“**P3 Checklist 式口水提示词**”两项假设。先验低估了作者的交互工程与提示词工程深度：样本 `02` 精确给出 3 分支预测锥几何判定与 `300ms` 兜底，样本 `05` 拆解状态时序解耦与信息载体语义分类，样本 `08` 精准命中原生 `view-transition-name` 命名分组原理并产出写入 `AGENTS.md` 的行为契约，样本 `13` 使用 CSS 逻辑属性 `margin-inline: calc(var(--pad) * -1)` 解耦热区与视觉边，样本 `03`/`07`/`09` 均自带强硬的 **Scope Lock + Blocklist + CSS 变量契约**，工程质感远超“口水形容词清单”。
- **加深**：修正并加深了对 `00-prior.md` 中“**P6 零宿主意识风险**”的判断。一方面，作者在**局部重构类样本**（`03`/`07`/`09`）中表现出了明确的宿主保护意识（`保留内容、配色与交互`、`保持浅色主题不变`），推翻了“完全零宿主意识”的悲观预期；但另一方面，这种保护意识仍停留在“防 AI 乱改眼前组件”，在面对**已有自有 Token、全局 `ElConfigProvider` 密度、高密度宽表与「布局自解释」硬红线的企业级中后台**时，作者的 `01`/`06`/`10` 仍存在直接覆盖宿主字体/色值/密度并引入多余问候副标题的重大风险，且尚未区分 `0→1` 绿地规则与存量宿主仲裁优先级。
- **新增**：通过国际一手规范核查与数值验算，新增发现两条仅看原视频或先验均未察觉的硬伤与盲区：① **作者自身的亮/暗模式无障碍标准双标**——`09` 暗色模式严格用 `4.5:1` 达标线淘汰 `#2F5BEA`（`3.34:1`），但 `01` 浅色演示里的 `#8A8884` 次要文字经实算仅 `3.16–3.54:1`，本身并未过 WCAG 2.2 AA；② **底层 Web 渲染机制与 B 端结构性盲区**——如 `05` 动画收缩容器宽度触发 Layout 重排、`08` 全页 `startViewTransition` 缺重名守卫与打断策略、`01` 用代码等宽字体替代 `tabular-nums` 挤占列宽，以及全系 11 份样本对企业中后台宽表、多条件筛选栏与多信号无障碍回退的集体缺席。

---

## 信息不足的维度

1. **真实线上代码落地与跨浏览器性能实测数据**：11 份训练转录稿绝大多数为高质量原型动画或极简静态代码片段（仅 `08` 展示 `sidebar.css` diff、`13` 展示 CSS 变量与 `margin-inline`），无法观察作者在大型 Vue/React 生产项目中如何处理 `startViewTransition` 与虚拟滚动、千行大表共处时的帧率开销、内存抖动与低版本浏览器兼容性。
2. **中后台多角色权限、动态长目录与表格实战样本**：现有训练样本未包含多级树形权限导航、复杂 CRUD 列表页、`QueryFilter` 筛选栏及多步审批流表单，无法确认作者本人面对高密度企业工作台时，会如何调整其间距档位与卡片边界规则（仅能从外部规范与宿主架构侧推导裁剪边界）。
3. **键盘焦点管理与全套无障碍媒询支持度**：除了 `02` 末尾一句“保持键盘和触控操作不变”与 `09` 提及 `WCAG AA 4.5:1`，现有训练样本未展示作者对 `:focus-visible` 焦点轮廓、ARIA 读屏语义、以及 `prefers-reduced-motion` / `prefers-reduced-transparency` / `prefers-contrast` 媒体查询的工程约定与取舍态度。
4. **多品牌 / 多租户主题共存时的 Token 分层治理方式**：`09` 虽要求“把深色色值统一放进主题变量”，但未展开当宿主已存在多层 Token 映射（原值品牌色 → 运行时语义 Token → 第三方组件库覆盖层）时，其推荐的 CSS 变量应落在哪一层，以及如何通过 Lint/守卫测试防止规则回归。
5. **国际化（i18n / RTL）与多端自适应实测边界**：除 `13` 使用了逻辑属性 `margin-inline`（客观上兼容 RTL）外，其余 10 份样本均为固定简体中文桌面/移动端静态视口演示；针对德语/英文长词导致的按钮撑破、表头换行、RTL 镜像菜单预测锥与不同 DPI 屏幕下的字体回退链路，均无足够一手信息支撑。
