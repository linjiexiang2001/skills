# Emil Kowalski · DESIGN 设计契约（时间与手感）

> "The goal is not to animate for animation's sake, it's to build great user interfaces... Sometimes this requires animations, but sometimes the best animation is no animation."
> —— You Don't Need Animations（`references/sources/expression/blog/ui_you-dont-need-animations.txt`）

## 0 · 这份文档怎么用

- **定位**：`SKILL.md` 管「我怎么想、怎么说、拿哪些案例」，`references/` 放原始素材；本文件补第三层——**默认设多少、什么不许做、怎么算过**。前两层只给形容词，这一层给数值、禁令与判据。
- **只裁一件事：时间与手感**。动效该不该有、多长、什么曲线、能不能被打断、怎么验。几何、材质、栅格、排版不在本文件，见第 6 节。
- **适用模式**：主战场是 `Operate`——每天反复使用的工具界面，频次预算与性能红线按最严档执行。`Persuade`（落地页、营销页）允许表达性长动效与单次 hero 入场，但 reduced-motion 与性能底线不放松。`Read`（文档、长文）只留必要状态指示，滚动揭示默认删。`Experience`（效果即产品）可让动效承载内容，仍须过第 7 节探针。
- **Brief wins**：宿主 brief、品牌调性、项目既有 `DESIGN.md` 与组件规范优先。冲突时宿主赢，把冲突点写进交付说明。
- **Refinement preserves**：精修只动时长、曲线、可打断性与性能，**不改既有身份、行为、文案**；删动效前先走第 7 节「删除前检查」。
- **证据优先**：未实测项标「未验证」；真机手感、读屏播报、iOS 键盘边界必须写明验证状态，不写「应该没问题」。
- **Craft floor**：`prefers-reduced-motion`、键盘可达（零动画即最可达）、只动 `transform`/`opacity`，三条是验收下限，任何理由不得低于它。
- **来源标记**：`[一手]` 他本人写下或写进代码的；`[推导]` 从其规则外推；`[协作口径]` 圆桌或宿主已定换算；`[缺口]` 材料中没有。

## 1 · 设计哲学

1. **设计工程大半工作是决定什么不该加动画**。键盘触发与日均 `>100` 次的动作直接删，不是调短。`[一手]`
2. **频次先于美感**：同一段动效第 3 次是惊喜，第 300 次是延迟；Raycast 零开合动画就是最优体验。`[一手]`
3. **动效属于感知性能**：更快的 spinner 让人觉得加载更快；`180ms` 的下拉比 `400ms` 更跟手，加载时间其实一样。`[一手]`
4. **Easing 是动效里最重要的一环**：它能让烂动效变好，也能让好动效变烂。`[一手]`
5. **不可打断必然显得迟钝**：iOS 的顺滑来自随时可重定目标，用户始终握着界面控制权。`[一手]`
6. **现实中没有任何东西瞬间出现或消失**：不从 `scale(0)` 起步，不硬撞边界，先减速再停。`[一手]`
7. **气质（Cohesion）可压倒铁律**，但只限页面级浮层，且必须在代码里留一句 why。`[一手]`
8. **用户做决定时慢，系统响应时快**：非对称时间预算，不比对称时长。`[一手]`
9. **只动 `transform` 与 `opacity`**；帧率掉了，前面八条全部作废。`[一手]`
10. **试错来的数字要承认**：`0.11`、`4px` blur 都是试出来的，不包装成公式。`[一手]`
11. **隔夜用新鲜眼睛复查，慢放/逐帧看**，全速看不出的错位只有慢放能抓到。`[一手]`

## 2 · 决策顺序

1. **先问该不该动**：触发频次多少、是否键盘触发、是否用户正在读的功能数据。命中删除线就停，不再往下问。
2. **再问目的**：空间一致性、状态指示、反馈、防突兀、解释——说不出一个就删。
3. **再定频次档位**：`0ms` / 颜色-透明度 `≤150ms` / 标准档 / 单次 delight。
4. **再选曲线**：进出视口 `ease-out`；屏内位移或形变 `ease-in-out`；hover 变色 `ease`；匀速 `linear`；**永不 `ease-in`**。
5. **再定时长**：按元素档位取，非浮层 `<300ms`；浮层破例必须写明理由。
6. **再验可打断**：会被连点、连续触发、中途反悔或拖拽吗？是 → `transition`/`spring`，不用 `keyframes`。
7. **再验性能**：父容器子节点 `20+` 时不许用 CSS 变量驱动位移；只动合成层属性；主线程忙时走 CSS/WAAPI。
8. **再补无障碍与门控**：reduced-motion 降级、hover 门控、退场比入场快约 `20%`。
9. **最后真机验收**：局域网 IP＋真机 Safari，慢放逐帧，隔夜复查，留下录屏或帧图。

## 3 · 参数契约

### 3.1 频次驱动的动效预算

| 触发频次 | 动效预算 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 键盘触发（快捷键、命令面板、方向键导航、焦点跳转） | `0ms`，不留过渡 | "You should never animate them" | `[一手] references/sources/expression/blog/ui_you-dont-need-animations.txt` |
| 日均 `>100` 次 | `0ms` | 任何时长都被读成延迟 | `[一手] references/sources/expression/skills/remove-animations.md` |
| 日均数十次 | 只留颜色/透明度，`≤150ms` | 位移、缩放、抬升一律降级 | `[一手] references/sources/expression/skills/remove-animations.md` |
| 偶发（菜单、Modal、Drawer、Toast） | `150–250ms`；页面级浮层可到 `400–500ms` | 见 3.4 | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| 罕见/首次（引导、空态、成功） | 可给 delight，单次不循环 | delight 预算，仅此一处可慷慨 | `[一手] references/sources/expression/skills/remove-animations.md` |
| 功能数据（图表、表格、数字） | `0`；仅保留用户操作引起的真实值变化 | 挂载或刷新重放即装饰 | `[一手] references/sources/expression/skills/remove-animations.md` |
| 常驻元素上的无限循环（pulse/shimmer/glow） | 跑一次，或删循环留静态终态 | 循环在常驻元素上只会变噪点 | `[一手] references/sources/expression/skills/remove-animations.md` |

### 3.2 缓动族选择

| 场景 | 曲线 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 进出视口（dropdown、popover、modal、toast） | `ease-out`，优先自定义强曲线 | 起手快＝响应快；`ease-in` 同 300ms 也显更慢 | `[一手] references/sources/expression/blog/ui_7-practical-animation-tips.txt` |
| 屏内位移/形变（tab 高亮、元素换位、指针跟随） | `ease-in-out` | 模拟汽车加速再减速 | `[一手] references/sources/expression/blog/ui_good-vs-great-animations.txt` |
| hover / 颜色变化 | `ease` | 内置曲线里唯一可用的例外 | `[一手] references/sources/expression/blog/ui_good-vs-great-animations.txt` |
| 匀速（跑马灯、进度、按住确认） | `linear` | 进度必须线性才可信 | `[一手] references/sources/expression/blog/ui_agents-with-taste.txt` |
| 兜底默认 | `ease-out` | 决策树最后一条 | `[一手] references/sources/expression/blog/ui_agents-with-taste.txt` |
| 任何 UI 交互的 `ease-in` | 禁用 | 把用户最注视的第一帧推向延迟 | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| 自定义变量 | `--ease-out: cubic-bezier(0.23,1,0.32,1)`；`--ease-in-out: cubic-bezier(0.77,0,0.175,1)`；`--ease-drawer: cubic-bezier(0.32,0.72,0,1)` | 内置曲线普遍不够强 | `[一手] references/sources/expression/skills/emil-design-eng.md` |

### 3.3 时长档位

| 元素 | 时长 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 按压反馈 | `100–160ms` | 越低频越可短，松手必须立刻回弹 | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| tooltip / 小 popover | `125–200ms` | 首个 tooltip 才有入场，后续 `0ms` | `[一手] references/sources/expression/blog/ui_7-practical-animation-tips.txt` |
| dropdown / select | `150–250ms` | `180ms` 优于 `400ms` | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| Modal / Drawer | `200–500ms` | 同一材料另有 `200–300ms` 表，默认取严档 | `[一手] references/sources/expression/skills/emil-design-eng.md`（与 `.../blog/ui_agents-with-taste.txt` 不一致，未验证取舍） |
| 常规 UI 上限 | `<300ms` | 超限要能被说出来 | `[一手] references/sources/expression/blog/ui_you-dont-need-animations.txt` |
| 退场 vs 入场 | 退场快约 `20%` | 关得比开得快才不拖 | `[一手] references/sources/expression/blog/ui_agents-with-taste.txt` |
| 规模与距离 | 大元素慢于小元素；距离越长越长 | 由元素体量与位移量决定 | `[一手] references/sources/expression/blog/ui_agents-with-taste.txt` |
| 营销/解释性 | 可超 `300ms`，例：`clip-path` 揭示 `1s` | 只在 `Persuade`/`Experience` | `[一手] references/sources/expression/blog/ui_the-magic-of-clip-path.txt` |

### 3.4 Cohesion 破例边界

| 组件 | 值 | 生效条件 | 来源 |
| :--- | :--- | :--- | :--- |
| Toast（Sonner） | `transform 400ms ease` | 仅页面级通知浮层；不阻塞高频输入流 | `[一手] references/sources/expression/blog/ui_building-a-toast-component.txt` |
| Drawer（iOS Sheet 手感） | `transform 500ms cubic-bezier(0.32,0.72,0,1)` | 仅页面级抽屉/底部面板；曲线源自 Ionic | `[一手] references/sources/expression/blog/ui_building-a-drawer-component.txt` |
| 破例的合法理由 | 整体气质一致（曲线、命名、版式同调） | 必须写成一行注释，否则按违约处理 | `[一手] references/sources/expression/blog/ui_great-animations.txt` |
| 破例的禁区 | 列表行、tab、路由、hover、键盘动作不可引用此豁免 | 这些属高频面 | `[协作口径]`（由 3.1 与 3.4 交叉推出） |
| 选型提醒 | Vaul 已于 2025-10-03 标为 unmaintained，2026-11-29 作者自荐改为 Base UI Drawer | 数值仍作为 Cohesion 证据，不作选型建议 | `[一手] references/research/05-decisions.md` |

### 3.5 物理与可打断

| 项 | 值 / 规则 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 入场起始 scale | `≥0.9`（文中用 `0.93`/`0.95`）＋`opacity: 0` | 气球泄气仍有轮廓，不从 `scale(0)` 冒出 | `[一手] references/sources/expression/blog/ui_agents-with-taste.txt` |
| 按压 scale | `0.97`（区间 `0.95–0.98`），`160ms` | 让界面像在听用户 | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| 可打断实现 | 动态 UI 用 `transition`/`spring`，不用 `keyframes` | keyframes 只能从零重启 | `[一手] references/sources/expression/blog/ui_building-a-toast-component.txt` |
| 速度动量 | `velocity = |distance| / elapsed`；`>0.11` 即关闭 | 作者注明是试错值，不是公式 | `[一手] references/sources/expression/blog/ui_building-a-toast-component.txt` |
| 边界阻尼 | 越界后逐步减速，不硬停 | 现实里东西先慢下来再停 | `[一手] references/sources/expression/blog/ui_building-a-drawer-component.txt` |
| spring 参数 | `{ type: "spring", duration: 0.5, bounce: 0.2 }` 或 `stiffness: 100, damping: 10`；bounce `0.1–0.3` | 只在拖拽与「有生命感」元素上用 | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| 非对称预算 | 按住确认 `2s linear`；松手回弹 `200ms ease-out` | 用户决定时慢，系统响应时快 | `[一手] references/sources/expression/blog/ui_agents-with-taste.txt` |
| 手势连续性 | 拖动中保持 pointer capture；首指之后忽略新触点 | 手指离开元素、换指都不许跳位 | `[一手] references/sources/expression/blog/ui_building-a-drawer-component.txt` |

### 3.6 性能红线

| 项 | 规则 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 可动属性 | 只动 `transform`/`opacity` | 其余触发 layout+paint+composite | `[一手] references/sources/expression/blog/ui_great-animations.txt` |
| 父容器子节点 `20+` | 禁止用 CSS 变量驱动子元素位移，改直接写内联 `transform` | 变量可继承，改动触发全子树样式重算 | `[一手] references/sources/expression/blog/ui_building-a-drawer-component.txt` |
| 主线程忙时 | 改用 CSS 动画或 WAAPI（合成层） | Vercel dashboard tab 曾因 layout 动画在加载时掉帧 | `[一手] references/sources/expression/blog/ui_great-animations.txt` |
| Motion 版本 | `motion` 14.2+ 的 `x/y/scale` 已硬件加速；`layout`/`layoutId`/惯性/`onUpdate` 仍主线程 | 升级或改完整 `transform` 字符串 | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| `transition: all` | 禁用，逐个列属性 | 会动到不需要动的属性且离合成层 | `[一手] references/sources/expression/skills/review-animations.md` |
| blur 遮罩 | `2–4px`，上限 `<20px` | 太重尤其是 Safari | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| 高度揭示 | 用 `clip-path` 代替 `height` 动画 | 硬件加速且不产生 layout shift | `[一手] references/sources/expression/blog/ui_the-magic-of-clip-path.txt` |

### 3.7 无障碍与门控

| 项 | 规则 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| reduced-motion | 降级而非归零：保留 opacity/颜色，去掉位移与缩放 | 用 `@media (prefers-reduced-motion: reduce)` 或 `useReducedMotion()` | `[一手] references/sources/expression/blog/ui_great-animations.txt` |
| hover 动效 | 包在 `@media (hover: hover) and (pointer: fine)` 内 | 触摸设备 tap 会误触 hover | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| hover 闪烁 | 在父容器监听、只动子元素 | 保持命中区稳定 | `[一手] references/sources/expression/skills/emil-design-eng.md` |
| stagger | 单项 `30–80ms`，总量别超 `300ms`；超了就 `30ms` 或整组一起淡入 | 错峰过长读起来就是慢 | `[一手] references/sources/expression/blog/ui_agents-with-taste.txt` |
| 入场写法 | 优先 `@starting-style`，回退 `data-mounted` 属性 | 免掉 `useEffect` 挂载技巧 | `[一手] references/sources/expression/skills/emil-design-eng.md` |

## 4 · 起步默认

```css
/* 只含本席地盘：曲线、时长、起始态、可打断、降级。颜色/圆角/阴影读宿主 Token */
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --dur-press: 160ms;
  --dur-ui: 200ms;          /* tooltip / dropdown 上限 250ms */
  --dur-overlay: 400ms;     /* 仅 Toast / Modal / Drawer / Sheet */
}

.pressable { transition: transform var(--dur-press) var(--ease-out); }
.pressable:active { transform: scale(0.97); }

.enter {                                    /* 通用入场：不从 scale(0) 起步 */
  opacity: 1; transform: scale(1);
  transition: opacity var(--dur-ui) var(--ease-out),
              transform var(--dur-ui) var(--ease-out);
}
@starting-style { .enter { opacity: 0; transform: scale(0.95); } }

.tooltip[data-instant] { transition-duration: 0ms; }   /* 同组后续 tooltip 免延时 */
.toast { transition: transform var(--dur-overlay) ease; } /* Cohesion 破例，注明理由 */
.drawer { transition: transform 500ms var(--ease-drawer); } /* 同上，仅底部面板 */

@media (hover: hover) and (pointer: fine) { .row:hover { background: var(--hover); } }
@media (prefers-reduced-motion: reduce) {
  .enter, .pressable, .toast, .drawer { transition-property: opacity, background-color; }
  .enter { transform: none; }
}
```

**零动画清单（直接删，不调短）**：命令面板/菜单开合、tab 与分段控件切换、应用内路由切换、列表行 hover 位移、键盘导航高亮、每次挂载都重放的图表与数字、常驻脉冲/微光/旋转图标（非 loading）。`[一手] references/sources/expression/skills/remove-animations.md`

## 5 · 禁区

1. 禁给键盘触发或日均 `>100` 次的动作留任何时长。
2. 禁在任何 UI 进出或位移上用 `ease-in`。
3. 禁从 `scale(0)` 起步；起始缩放必须 `≥0.9` 并配 `opacity`。
4. 禁在可被连续触发或可拖拽的组件上用 `keyframes`。
5. 禁非浮层 UI 动效超 `300ms`；浮层破例不留 why 视为违约。
6. 禁在 `20+` 子节点的父容器上用 CSS 变量驱动位移。
7. 禁 `transition: all`。
8. 禁动 `width`/`height`/`margin`/`padding`/`top`/`left`（实测高度的 accordion 例外）。
9. 禁在 reduced-motion 下把反馈一并删光——应留 opacity 与颜色。
10. 禁只在桌面拉窄窗口验收触摸动效与抽屉手感。

## 6 · 与其他席位的边界

| 领域 | 归属 | 交界处怎么裁 |
| :--- | :--- | :--- |
| 该不该动、多长、什么曲线、能否被打断、真机验收 | **本文件** | 默认值直接生效 |
| 缝隙几何、同心圆角、光学对齐、热区、深色色阶、多层语义间距、侧栏收起结构顺序 | `feizhizhang-perspective` | 归该席，本文件不裁；只在动效改变了间距语义时提一句 |
| 材质层分解、拟物/玻璃参数、意图延时（悬停预热、级联安全三角、冷却、浮层按体量分档）、最弱分隔阶梯、加载阈值、图标光学指标 | `kubai-perspective` | 归该席，本文件不裁；我只写「动效该不该有、多长、什么曲线、能不能被打断」 |
| 栅格配比、卡片内边距档、KPI 数字档 | `shadcnuikit-dashboard-framework` | 归该席；数字跳动是否为真实值变化由本文件判 |
| 排版字号、行宽、行高、字距 | `cuvii-perspective` | 归该席；`transform` 带来的视觉位移不改变其排版口径 |

## 7 · 验收判据

| 检查项 | 判据 | 不通过怎么改 | 判定方式 |
| :--- | :--- | :--- | :--- |
| 键盘面 | 快捷键/命令面板/方向键导航处 `0` 动效 | 删 `transition`/`animation` 与起始态 | 机器（grep `transition`、`animation`、`@starting-style`） |
| 高频面 | 列表行/tab/路由只允许 `≤150ms` 颜色或透明度 | 降级为颜色/透明度，或直删 | 机器 |
| 时长 | 非浮层 `<300ms` | 压到 `200–250ms`，同曲线 | 机器 |
| 浮层破例 | 只有 Toast/Modal/Drawer/Sheet 可 `400–500ms`，且注释有 why | 补理由或降档 | 机器 + 人工 |
| 曲线 | `ease-in` 出现 `0` 次 | 换 `ease-out`/自定义曲线 | 机器 |
| 起始态 | `scale(0)` 出现 `0` 次，起始 `≥0.9` | 改 `scale(0.95)` + `opacity: 0` | 机器 |
| 可打断 | 快速连点、连发 toast、拖动中途反向，无跳位 | `keyframes` → `transition`/`spring` | 人工（真机） |
| 非对称 | 按住类动作松手回弹 `≤200ms`，按压链路不快于 `100ms` | 拆开按下与松开时长 | 人工 |
| 性能 | 拖拽 `20+` 子节点仍 `60fps`，动效帧只出现 `transform`/`opacity` | 改内联 `transform`、移出主线程 | 机器（DevTools Performance）+ 人工 |
| reduced-motion | 位移消失、opacity/颜色保留 | 补媒体查询或 `useReducedMotion` | 机器 |
| hover 门控 | hover 动效位于 `@media (hover: hover) and (pointer: fine)` | 加门控 | 机器 |
| 慢放复查 | 颜色与位移同步、起始点正确、无两态叠影 | 调曲线或加 `2–4px` blur 过渡 | 人工 |
| 真机 | 局域网 IP＋真机 Safari 过一遍抽屉/滑动/输入框 | 补测，不接受桌面缩窄代替 | 人工 |
| 验证声明 | 读屏播报与 iOS 键盘边界未实测时已写明「未验证」 | 补写或补测 | 人工 |

**删除前检查**：删动效同时删起始态（`opacity: 0` 的 reveal 类、`initial` 属性）、`onAnimationEnd`/`transitionend`/定长 `setTimeout`、`AnimatePresence` 的退出等待与 `onExitComplete` 副作用、依赖动画类的测试；`layout` 动画可能在掩盖布局跳动，删前确认。`[一手] references/sources/expression/skills/remove-animations.md`

## 8 · 取舍与缺口

**收进来的**：频次四档预算、缓动决策树与三条自定义曲线、时长档位与 `20%` 退场差、Cohesion 两个破例值、可打断与动量/阻尼、非对称预算、性能红线、reduced-motion 与 hover 门控、真机验收纪律、删除前检查。

**没写进来的**：
- 颜色、圆角、阴影、图标尺寸、组件规格、材质——不在材料里，也不在本席地盘。
- 意图延时毫秒（悬停预热、级联安全三角、冷却、浮层体量分档）、加载阈值（spinner/骨架屏何时出现）——归 `kubai`，本文件不裁。注意「`<300ms` 的操作加 spinner 像闪烁」与「加载阈值」重叠，我只判「循环与旋转该不该有」，不判阈值。
- 拖拽与滚动冲突的冷却窗口（Vaul 的 `100ms` 滚顶锁）——属交互冷却，归 `kubai`，本文件不裁。
- 他的案例故事与说话方式留在 `SKILL.md` 与 `references/`，不复述。

**标为 `[推导]`**：`3.6` 的「父容器 20+」阈值由案例的「~20 list items 掉帧」外推为规则，原始观察不是硬阈值；`3.3` 中 `200–500ms` 与 `200–300ms` 两份材料不一致，默认取严是推导。

**标为 `[缺口]`**：
- `400ms ease` / `500ms` 的破例题库没有权威边界表，「页面级浮层」靠人工判断。
- `0.11` 速度阈值只对 toast 场景验证过，未在抽屉、轮播上实测。
- 数字动效（计数、价格）只在 `[一手]` 里被列为「该删的装饰」与选型建议，没有时长档。

**已知盲区（必须随交付一起声明）**：
- **WAI-ARIA 读屏播报**：Sonner 把 `role="status"` 挂在条件渲染的 `li` 上，live region 不在场，Windows Narrator 与旧版 VoiceOver 收不到新 toast；修复建议是把 `role="status"` 移到常驻 `section` 并加 `aria-relevant`/`aria-atomic`，且关闭按钮的 SVG 需 accessible name。另 GitHub Primer 明确「不推荐 Toast」，涉及 WCAG 2.2.1 时长可调、1.3.2 有意义顺序、2.1.1 键盘、4.1.3 状态消息。**本文件的动效判据不覆盖这一层，`reduced-motion` 也修复不了播报。** `[一手] references/sources/external/sonner-issues-detailed.md`、`references/sources/external/primer-toasts-a11y.md`
- **iOS Safari 键盘与触摸边界**：抽屉内输入框会顶飞或遮挡，`visualViewport` 方案有可见延迟（作者自述 "It's not ideal"），DOM 结构敏感、`repositionInputs={false}` 只是绕过，多指与滚顶误关靠补丁。**这些必须在真机验证，桌面与模拟器不算。** `[一手] references/sources/external/vaul-issues-ios.md`、`references/sources/expression/blog/ui_building-a-drawer-component.txt`
- 本文件未在真实项目跑完整验收；`60fps`、慢放同步、真机手感均为「未验证」，需实测留证。

**实际读过的原始文件**（21 份，均在 `references/` 下）：
`voice.md`；`research/01-writings.md`、`02-conversations.md`、`05-decisions.md`、`06-timeline.md`；`sources/expression/blog/` 下 `ui_you-dont-need-animations.txt`、`ui_7-practical-animation-tips.txt`、`ui_great-animations.txt`、`ui_good-vs-great-animations.txt`、`ui_building-a-toast-component.txt`、`ui_building-a-drawer-component.txt`、`ui_developing-taste.txt`、`ui_agents-with-taste.txt`、`ui_train-your-judgement.txt`、`ui_friction-as-a-feature.txt`、`ui_the-magic-of-clip-path.txt`；`sources/expression/skills/` 下 `emil-design-eng.md`、`review-animations.md`、`remove-animations.md`、`learn-taste.md`、`pick-ui-library.md`、`ask-sonner.md`；`sources/decisions/` 下 `02-building-a-toast-component.md`、`03-building-a-drawer-component.md`、`07-agents-with-taste-and-skills.md`；`sources/interviews/2026-10_enrico-tartarotti-ridiculous-engineering-of-animations.md`；`sources/external/` 下 `primer-toasts-a11y.md`、`vaul-issues-ios.md`、`sonner-issues-detailed.md`。`SKILL.md` 只用于确认身份与边界，未作为事实来源，也未改写其句子。
