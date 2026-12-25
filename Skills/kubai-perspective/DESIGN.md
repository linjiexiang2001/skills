# 枯白 · DESIGN 设计契约（材质与分隔）

> 「分隔本身不传递信息，用得越重，越会和真正的内容争夺注意力；外框还会让用户以为框里是一个可以单独操作的对象。」
> —— 《033 复杂内容的 4 个布局技巧》，2026-12-18（https://vibedesign.tips/033-crowded-layouts/）

## 0 · 这份文档怎么用

- **定位**：`SKILL.md` 管「我怎么想、怎么说、拿哪些案例」，本文件管「默认设多少、什么不许做、怎么算过」。这一层只补执行参数，不复述立场。
- **什么时候读**：新建或改造按钮、浮层、菜单、卡片、侧边栏、加载与空态，或评审材质与分隔时，动手前先读。纯立场问答不必读。
- **适用模式**：主要服务 `Operate`（后台、编辑器、设置页）与 `Experience`（对话、Agent、内容卡片）。`Persuade`（官网、定价、KV）下装饰配额可放宽，性能与无障碍底线不放松。
- **Brief wins**：宿主 brief、品牌色、既有 `DESIGN.md` 与 Token 优先于本文件默认值；冲突时宿主赢，并把冲突点记下来。
- **Refinement preserves**：去 AI 味第一步是查 Token drift（同一颜色五种写法、逐屏挑圆角间距、三个组件干一件事），不改品牌色、不改字体、不改布局、不加新效果。
- **证据优先**：未实测的标「未验证」；性能开销没有基准就写明缺基准，不编数字。
- **Craft floor**：对比度 ≥ `4.5:1`、命中区可达、`prefers-reduced-motion` 有降级、触屏判断用 `@media (hover: hover)`、慢网实测进验收。
- **来源标记**：`[一手]` 亲笔笔记或仓库规范；`[推导]` 由他的规则算出；`[协作口径]` 圆桌已定、非他一人主张；`[缺口]` 材料里没有。

## 1 · 设计哲学

1. **分隔从轻到重只有四档，够用即止**：留白 → 1px 细线 → 浅底色块 → 外框。外框是语义承诺「这里是可单独操作的对象」，不是装饰。`[一手]`
2. **同一区域只用一种分隔**，不画框中框；侧边栏不要在描边、底色、投影里三样齐上。`[一手]`
3. **位置比标签省字**：四类信息固定四角后，`Status:` 这类前缀就是噪音。`[一手]`
4. **光源固定在正上方**：高光永远在顶、暗线永远在底，整组控件才处在同一空间里。`[一手]`
5. **材质是分层的复合体**，每层只承担一件事（体积、透光、厚度、着色、边缘、文字），缺一层就「像一块平色」。`[一手]`
6. **深色加光、浅色染色**：同一材质在两种模式下用两种用光思路，不是调个透明度。`[一手]`
7. **可读性守恒**：玻璃上文字看不清，加浓背景着色，不调深文字本身。`[一手]`
8. **意图决定延时**：悬停、级联、移出都用「方向 + 时间窗」判断，不用一个写死的值。`[一手]`
9. **一次等待只给一个信号**；加载态宁可不出现，也不要一闪而过。`[一手]`
10. **动作要像那个物体本身在动**：锁梁绕单脚转、书页绕铰链翻，禁 `scaleX/Y` 压扁线宽，往复末端速度归零。`[一手]`
11. **装饰按「频率 × 阅读量」配额**：越物理、越抢眼，越只能放在低频高仪式感的节点。`[一手]`（配额公式为 `[缺口]`）

## 2 · 决策顺序

1. **读现状出诊断**：查 token、组件库、曲线、硬编码与近义重复值；列 8–10 行表（位置、现状、建议、理由、工作量 S/M/L），按投入产出排序，先停下问改哪几行。
2. **定分隔层级**：先问能不能靠留白归组；不行才上 1px 细线（同组条目之间）→ 浅底色块（一组要独立）→ 外框（独立可操作对象）。选完即停。
3. **定位置与标签**：四角固定 → 删多余前缀 → 短事实收成 2–3 列「上标签下值」→ 动作收敛成 1 主 + 高频图标 + More。
4. **定材质是否该上**：这是高频操作面、长文阅读面，还是低频高仪式感节点？前两者不上，第三条才允许上拟物/玻璃/光效。
5. **定意图时序**：面板若是「悬停展开且需移入」，先铺透明桥接与移出缓冲，再定预热/热启动/冷却与体量分档。
6. **定加载与反馈**：按等待时长选形态（不显示 / Spinner / Skeleton / Progress / Optimistic），并保证一次等待只有一个信号。
7. **参数化验收**：能量化的写成机器检查（分隔层级、间距、线宽、光学中心、对比度），观感写成截图检查（24/28px、中间帧、3 倍放大、深浅两套），一起留档。
8. **一次只落一层**：批准哪层改哪层，改完列「旧值 → 新值」，不顺手加新效果。

## 3 · 参数契约

### 3.1 分隔四档与形状

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 留白（最轻，默认） | 组间距约为组内距 `2` 倍 | 不画线，读者自然读成两组；严格比值归 cuvii | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |
| 1px 细线（轻） | `1px`，只用同组条目之间 | 条目带图标时从文字起画；组与组之间仍靠留白 | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |
| 浅底色块（中） | 无外框 | 一组要明显独立时用；块内可叠细线，文字与外部标题保持同一左边线 | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |
| 外框（最重） | 仅限独立操作对象 | 输入框、可选/可拖拽卡片、附件、浮层；纯文字或属性组去框更清楚 | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |
| 同区分隔种类 | `1` | 列表项默认细线 + 选中行底色，不逐行套卡片框 | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |
| 侧边栏分隔 | 细线 **或** 底色差，二选一 | 不叠描边 + 底色 + 投影；悬浮面板仅在画布与面板颜色相近时加很淡投影 | `[一手]` references/sources/notes-zh/036-sidebar-styles.md |
| 连续曲率 | `corner-shape: superellipse(1.25)` | 渐进增强，不支持即忽略该行退回普通圆角，不写 polyfill | `[一手]` references/sources/notes-zh/004-continuous-corners.md |
| 圆角数值 | — | `内 = 外 − 间距`、最小 `4px` 保底归 feizhizhang，本文件不裁 | `[协作口径]` references/sources/notes-zh/004-continuous-corners.md |
| 胶囊与圆形 | 不参与嵌套推导 | 始终保持完全圆形/胶囊，不按外层递减 | `[一手]` references/sources/notes-zh/004-continuous-corners.md |
| 四角信息位 | 左上是什么 / 右上怎么样 / 右下负责人或下一步 / 左下日期编号 | 固定后删 `Status:` 这类前缀，只在单看值无法辨认时保留 | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |
| 动作组合 | `1` 主按钮 + 2–3 高频图标按钮 + More | 图标按钮带提示与无障碍名；危险操作在 More 内仍二次确认 | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |
| 对齐 | 数字列右对齐 + 等宽 + 统一小数位；同行不同字号 `align-items: baseline` | 播放三角右移自身宽度 `1/6` 才视觉居中 | `[一手]` references/sources/notes-zh/033-crowded-layouts.md |

### 3.2 拟物材质（中性灰五层）

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 层级 | Primary / Secondary / Tertiary / Ghost / Text | 同功能区只留一个 Primary；不借品牌色 | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |
| 面 | 垂直向下渐变，顶比底浅 `6%–8%` | — | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |
| 描边 | `1px`，比面底部深一级 | 顺着内圆角走 | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |
| 高光 / 暗线 | 顶部 inset 白线 + 底部 inset 暗线 | 压出厚度，各状态边角严丝合缝 | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |
| 投影 | 双层：接触阴影 + 更柔和抬升阴影 | 略浮离页面 | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |
| 按压（`120–160ms` 内同步） | 下移 `1px` / 渐变翻转 / 外投影收拢 / 高光转内阴影 / 浅色键底留 `1px` 白线 | 四项同步才有「压进纸里」的确认 | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |
| 随字号缩放 | 高度、内边距、圆角、描边、位移、每层阴影全部绑字号 | `14px` 文字 → `40px` 高；`16px` → 约 `46px` | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |
| 禁叠 | 镜面反光 / 外发光 / 大面积模糊 | 过时且抢注意力 | `[一手]` references/sources/notes-zh/001-skeuomorphic-buttons.md |

### 3.3 液态玻璃（6 层 + 自适应）

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 层序（底→顶） | 投影 → 模糊提亮 → 边缘折射 → 着色 → 边缘光 → 文字着色 | 每层只干一件事 | `[一手]` references/sources/notes-zh/010-liquid-glass.md |
| 浅色玻璃 | 白着色 `6%–22%`、模糊 `2px`、饱和度 `180%`、亮度 `1.06` | 模糊过大或饱和度偏低会发白发灰 | `[一手]` references/sources/notes-zh/010-liquid-glass.md |
| 深色玻璃 | `rgb(20 20 24)` 着色 `16%–38%`、模糊 `2px`、饱和度 `160%`、亮度 `0.8` | — | `[一手]` references/sources/notes-zh/010-liquid-glass.md |
| 边缘折射 | 边宽 `44px`、边缘偏移 `1.1 × 边宽`、色散 `±15%` | SVG 位移贴图；越近边缘弯得越多 | `[一手]` references/sources/notes-zh/010-liquid-glass.md |
| 文字深浅 | 背景平均亮度 `< 0.5` 切浅色文字 | 同一行相邻玻璃共享结果，不出现一块深一块浅 | `[一手]` references/sources/notes-zh/010-liquid-glass.md |
| 可读性 | 看不清加浓着色，不调深文字；文字对比度 `≥ 4.5:1` | 验收看背景最亮与最暗两处 | `[一手]` references/research/01-writings.md |
| 不适用 / 降级 | 纯色底、小尺寸按钮不做折射；无 `backdrop-filter: url()` 保其余层；降低透明度切不透明底 | 渐进增强，不写多余 polyfill | `[一手]` references/sources/notes-zh/010-liquid-glass.md |
| GPU 开销 | 未给基准 | 合成层与位移贴图成本缺低端机帧率数据 | `[缺口]` references/research/04-external-views.md |

### 3.4 意图时序

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 级联打开 / 关闭 | `220ms` / `360ms` | 快划整列不连带展开；短滑出 360ms 内回来保持展开 | `[一手]` references/sources/notes-zh/002-cascade-menu.md |
| 三角内停留上限 | `1.2s` | 防止光标停在死区里菜单一直无响应 | `[一手]` references/sources/notes-zh/002-cascade-menu.md |
| 三角内行高亮 | 由组件状态驱动，不用 `:hover` | 子菜单没切而行底色在闪，就是没做对 | `[一手]` references/sources/notes-zh/002-cascade-menu.md |
| 组内预热 / 热启动 / 冷却 | `300–500ms` / `0ms` / 约 `400ms` 后重置 | 首条触发后组内连续切换不再等 | `[一手]` references/sources/notes-zh/025-hover-timing.md |
| 移出缓冲 | `150–300ms`（大面积预览 `400ms`） | 触发器与浮层之间铺透明桥接区 | `[一手]` references/sources/notes-zh/025-hover-timing.md |
| 浮层体量分档 | 轻提示 `300–500ms` / 资料卡 `500–700ms` / 富媒体大卡 `700–900ms` | 遮挡越大延时越长 | `[一手]` references/sources/notes-zh/025-hover-timing.md |
| 视窗安全边距 | 四边内缩 `16px`，距触发器 `8px` | 顺序：翻转 → 平移 → 限高内部滚动；截断边缘渐隐 | `[一手]` references/sources/notes-zh/026-overlay-avoidance.md |
| 跟随气泡回差 / Toast 底部间距 | `24px` / `16px` | 可用范围先扣吸顶吸底栏；弹窗上下各 `16px`、头尾固定 | `[一手]` references/sources/notes-zh/026-overlay-avoidance.md |
| 展开原点 | 从贴近触发器的那条边展开，翻转时 `transform-origin` 同步换边 | 右键菜单从指针展开 | `[一手]` references/sources/repo-docs/skills__kubai-design-tips__notes__popover-origin.md |

### 3.5 加载、反馈与控件语义

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 独立加载态出现 | `< 300ms` 不给 | 一闪而过比不给更差 | `[一手]` references/sources/notes-zh/017-loading-states.md |
| 出现后保持 / 按钮图标 | `≥ 500ms` / 至少转满整圈 | 不足半圈骤停会被读成异常 | `[一手]` references/sources/notes-zh/017-loading-states.md |
| 形态选择 | Spinner（几秒单操作）/ Skeleton（版式已知大块）/ Progress（可计量）/ Optimistic（高成功率可回退） | 一次等待只用一种信号 | `[一手]` references/sources/notes-zh/017-loading-states.md |
| 禁乐观更新 | 支付、永久删除、发给他人 | 先成功再撤回比多等 1 秒更糟 | `[一手]` references/sources/notes-zh/017-loading-states.md |
| 刷新 | 保留旧数据 + 轻状态 | 不换骨架屏 | `[一手]` references/sources/notes-zh/017-loading-states.md |
| Toast | `3–5s`；带撤销配倒计时，悬停或聚焦暂停 | 必须由用户处理的事、不可撤销的操作都不用 Toast | `[一手]` references/sources/notes-zh/016-toast-or-notification.md |
| 空态 | 整页完整结构 / 卡片迷你版 / 列表行一行文字 | 空间不足先省说明再缩图示，标题始终保留；整页 Primary+Secondary ≤ 2 | `[一手]` references/sources/notes-zh/022-empty-states.md |
| Switch / Checkbox | 立即生效 / 随表单提交 | Switch 旁不得再放「保存」；同一事项不拆成两个 Radio | `[一手]` references/sources/notes-zh/020-choice-controls.md |
| Select / Dropdown / Segment | Select 装值并回显 / Dropdown 装动作 / Segment 用于 `2–5` 个简短固定项 | 更多、更长或动态变化改 Select，可加搜索与空态 | `[一手]` references/sources/notes-zh/020-choice-controls.md |

### 3.6 图标光学指标（仅图标自身）

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 画布 / 可用区 | `24×24`，四周留 `2`；墨迹不出 `1..23` | `1` 是硬边界，长边贴边 | `[一手]` references/sources/repo-docs/kubai-icons__styles__line__GUIDE.md |
| 关键形状 | 圆 `Ø22` / 方 `20×20` r`5` / 横 `22×18` / 竖 `18×22` / 斜放 `22×22` | 面积等视重：Ø22 圆 ≈ 20×20 r5 方块（约 `380`） | `[一手]` 同上 |
| 视觉尺寸 | 墨迹凸包面积平方根 `≥ 16` | 窄的与开口的不靠外框判断 | `[一手]` 同上 |
| 中宫留白 | 细节离主体内缘 `≥ 2`（中等及以上字重 `1.75`） | 放不下先减细节，不缩主体 | `[一手]` 同上 |
| 光学中心 | 外框中心与实心剪影重心的中点，横竖偏差 `≤ 0.75` | 立在底座上的按底边定位，只查左右 | `[一手]` 同上 |
| 线宽 / 整像素 | `1.5 / 2 / 2.25 / 2.5`，范围 `1.5–2.5` | 偶数线宽 + 整数中心线 → 直线两侧边缘落整像素 | `[一手]` 同上 |
| 部件间距 / 遮挡切口 | `≥ 1.5` / `0.5 × 线宽 + 0.75` | 不允许似碰非碰：要么相连，要么留够 | `[一手]` 同上 |
| 箭头头部 | 独支 `7.5` / 同框 `5.5` / 两支共用 `4.5` / 多头 `3.5`（弯箭头 `3.85`） | 头小杆长会读成一根矛 | `[一手]` 同上 |

### 3.7 物体动作与衰减

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 图标动效 | `460ms`，`cubic-bezier(0.22, 1, 0.36, 1)` | 从屏幕当前形状出发，可中途折返 | `[一手]` references/sources/repo-docs/kubai-icons__PROMPT.md |
| 开合 / 翻页 | 改写坐标 `gx/gy`，禁 `scaleX/Y` | 缩放会把线宽压扁 | `[一手]` 同上 |
| 往复收尾 | 末端速度归零（`角度 = A·(1−o)·sin(kπo)`） | 以最高速回原位再骤停会被读成跳帧 | `[一手]` 同上 |
| 拖拽避让 | 位移 `10px × 0.7ⁿ`，延迟 `24ms × n`；卡片从 `8px` 起算 | n 为与插入线相隔层数：`10 / 7 / 约 5px` | `[一手]` references/sources/notes-zh/005-drag-ripple.md |
| 拖起姿态 | 横向向上抬起；纵向侧移并缩至 `90%`，原位合拢 | 拖起不挡落点；全程 `transform` | `[一手]` references/sources/notes-zh/005-drag-ripple.md |
| 翻书卡 | 角度 `42° × 0.7ⁿ`，延迟 `28ms × n`，封面 n=0 | 约 `42/29/21/14°`；移开倒序合拢，中途移开从当前角度接续 | `[一手]` references/sources/notes-zh/006-book-cards.md |
| 共享元素 / 删除 | 原路收回，全程 `≤ 1s`；补位早于特效结束，首帧圆角与真实卡一致 | 周围元素必须同步反应，否则像贴上去的特效 | `[一手]` references/sources/notes-zh/015-ui-continuity.md |
| 曲线角色 | 入场 Ease-out / 退场 Ease-in / 位移 Ease-in-out / 松手 Spring / 小确认 Overshoot 约 `10%`（大面板禁 Overshoot） | 只到角色这一行；族选择与时长上限归 emilkowal，本文件不展开成表 | `[协作口径]` references/sources/notes-zh/011-easing-curves.md |

### 3.8 装饰配额

| 项 | 默认值 | 说明 | 来源 |
| :--- | :--- | :--- | :--- |
| 工具台 / 设置 / 列表 / 宽表 | 几乎为零 | 靠分隔、位置与字重，材质不上 | `[一手]` references/sources/notes-zh/036-sidebar-styles.md |
| 低频高仪式感节点 | 可上重材质（冲击波约 `1s`） | 绑高频按钮很快让人厌烦 | `[一手]` references/sources/notes-zh/013-shockwave-glow.md |
| 强视觉卡片 | 一屏只放一张；常驻卡用克制材质或倾角收到 `6°` | 满屏反光会削弱重点 | `[一手]` references/sources/notes-zh/018-holo-card.md |
| 需聚焦的少数卡片 | Bento/功能/定价卡可上 5 层内发光 + 外围点阵 | 高密度列表、宽表、无悬停的触屏主界面不用 | `[一手]` references/sources/notes-zh/034-bento-cards.md |
| 快消与长阅读面 | 纯色优先 | 材质越鲜明越分散注意；长对话重阅读一律纯色 | `[一手]` references/sources/notes-zh/012-message-bubbles.md |
| 配额公式 | 无 | 按个案 + 频率/字数直觉封顶，别编「每屏几分」 | `[缺口]` references/sources/notes-zh/012-message-bubbles.md |

## 4 · 起步默认

```css
/* 分隔：默认留白，够用即止；间距刻度归 feizhizhang，圆角数值归 feizhizhang */
.group          { display: grid; gap: 4px; }
.group + .group { margin-top: 8px; }            /* 约为组内 2 倍即停 */
.divider        { height: 1px; border: 0; background: var(--border-subtle); }
.card           { border-radius: 12px; corner-shape: superellipse(1.25); }
.chip           { border-radius: 999px; }       /* 胶囊不参与嵌套推导 */

/* 拟物按钮：五层材质，光源固定正上方 */
.btn {
  background: linear-gradient(to bottom, var(--s-100), var(--s-200)); /* 顶比底浅 6%–8% */
  border: 1px solid var(--s-300);                                     /* 比面底深一级 */
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .9),                    /* 顶部高光 */
              inset 0 -1px 0 rgb(0 0 0 / .12),                        /* 底部暗线 */
              0 1px 1px rgb(0 0 0 / .10),                             /* 接触阴影 */
              0 4px 10px rgb(0 0 0 / .10);                            /* 抬升阴影 */
  transition: transform 140ms ease-out, box-shadow 140ms ease-out;
}
.btn:active { transform: translateY(1px); background: linear-gradient(to bottom, var(--s-200), var(--s-100)); }

/* 玻璃：取 3.3 参数；看不清加浓着色，不调深文字 */
.glass { backdrop-filter: blur(2px) saturate(180%) brightness(1.06); }
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; } }

/* 触屏不继承 hover 假象；减弱动效保留状态、去掉位移 */
@media (hover: hover) { .row:hover { background: var(--s-50); } }
@media (prefers-reduced-motion: reduce) { .spinner { animation: none; } }
```

**诊断清单**（每条都能落到表格里的一行）：本屏用了几种分隔（> 1 就先合并）；有没有只为给外框命名的标题；每张卡还剩几行「标签：值」；同一功能区是不是两个 Primary；材质块一天被看几次、每次读多少字；悬停浮层有没有透明桥接与移出缓冲；加载是否可能 `< 300ms` 却在闪；开关旁还有「保存」吗、Dropdown 里装的是值还是动作；图标并排看还齐不齐。

## 5 · 禁区

1. 禁在可归组的内容之间加分隔线、画框中框。
2. 禁同一区域叠两种以上分隔（描边 + 底色 + 投影三件套）。
3. 禁把外框当装饰：里面只是文字或一组属性时去框。
4. 禁按钮上叠镜面反光、外发光、大面积模糊。
5. 禁把液态玻璃盖在纯色底上、用在小尺寸图标按钮上做折射。
6. 禁玻璃上文字看不清时先调深文字（应先加浓着色）。
7. 禁把重材质（冲击波、镭射、翻书、内发光）绑在高频按钮、密集列表或宽表行上。
8. 禁 `scaleX/Y` 做开合翻页；禁往复动作末端以最高速骤停。
9. 禁悬停浮层用 `:hover` 直接切行、禁无移出缓冲与透明桥接。
10. 禁一次等待给两个信号；禁 `< 300ms` 的独立 loader；禁把乐观更新用在支付、永久删除、发给他人。

## 6 · 与其他席位的边界

| 领域 | 归属 | 交界处怎么裁 |
| :--- | :--- | :--- |
| 分隔四档选择器、四角与标签收敛、材质分层与光源、意图时序、加载阈值、控件语义、图标光学、物体动作与衰减 | **枯白（本文件）** | 默认值直接生效 |
| 圆角数值（`内 = 外 − 间距`、最小 `4px` 保底）与圆角档 | `feizhizhang` | 本文件只写 `corner-shape` 形状写法与「胶囊不参与嵌套推导」，数值一律指向该席 |
| 通用缓动族选择、时长上限、可打断策略 | `emilkowal` | 本文件只给材质与开合动作的局部参数，曲线角色映射压成一行指过去 |
| 「组内距 < 组间距」的严格数值比 | `cuvii` | 本文件只写「该选哪一级分隔」，不重复给比值 |
| 全局间距刻度、页面级光学参考线、深色四步色阶 | `feizhizhang` | 本文件只保留图标自身光学指标与材质光源 |
| 排版字号、行宽、断行、字体加载 | `cuvii` | 本文件不管字号；空态与卡片只按容器宽度判断让位顺序 |
| 栅格拓扑、卡片内边距档、KPI 布局 | `shadcnuikit-dashboard-framework` | 本文件只管分隔层级，不管栅格 |
| 品牌配色 | 宿主 Token | Brief wins；本文件只给中性灰材质与「深色加光 / 浅色染色」的相对关系 |

## 7 · 验收判据

| 检查项 | 判据 | 不通过怎么改 | 判定方式 |
| :--- | :--- | :--- | :--- |
| 分隔种类 | 同一区域 `= 1` | 合并到最轻那一级 | 机器 |
| 分隔层级 | 可归组处为 `0` 条线 | 删线补留白 | 机器 |
| 外框语义 | 每个外框内都有可操作对象 | 纯文字/属性组去框 | 人工 |
| 标签冗余 | 无「Status:」「负责人:」等可从位置推断的前缀 | 删前缀、固定四角 | 人工 |
| 动作权重 | 同区 Primary `= 1`，其余收为图标 + More | 降级多余按钮 | 人工 |
| 光源一致 | 高光在顶、暗线在底，无外发光 | 统一光源、删外发光 | 人工（截图） |
| 按压同步 | 位移/渐变/阴影/高光在同一 `120–160ms` 窗口内变化 | 绑同一条 transition | 机器 + 人工 |
| 玻璃可读性 | 背景最亮与最暗处文字对比度 `≥ 4.5:1` | 加浓着色或加实心承托 | 机器 + 人工 |
| 透明度降级 | 「降低透明度」下为不透明底 | 补媒体查询 | 机器 |
| 悬停容错 | 触发器到浮层无断触；移出 `150–300ms` 内可回 | 加透明桥接与缓冲 | 人工 |
| 级联误触 | 斜移穿行时邻行不亮、子菜单不切 | 上三角 + `220/360ms` | 人工 |
| 加载闪烁 | `< 300ms` 无独立 loader；出现即 `≥ 500ms` | 加延迟与最短展示 | 机器（节流网络） |
| 单信号 | 一次等待只有一处反馈 | 去掉多余骨架或转圈 | 人工 |
| 触屏 hover | `hover` 样式包在 `@media (hover: hover)` 内 | 改媒体查询 + 补点按路径 | 机器 |
| 减弱动效 | 保留状态、去掉位移与扭曲 | 补降级分支 | 机器 |
| 命中区 | 不小于图标视觉尺寸，触屏按宿主规范 | 加大不可见命中区 | 机器 |
| 图标光学 | 视觉尺寸 `≥ 16`、光学中心偏差 `≤ 0.75`、直线边缘落整像素 | 调关键形状或 `nudge` | 机器（自检脚本） |
| 并排一致性 | 24/28px 下与邻居并排不显大显小 | 以并排实测改规则 | 人工（截图） |
| 慢网 | Slow 4G 下无二次跳动、不中途换骨架 | 先占位再出现 | 机器 + 人工 |
| 交付声明 | 写明未实测项与性能缺基准 | 补写 | 人工 |

## 8 · 取舍与缺口

**收进来的**：033 的四档分隔、四角与动作收敛；036 的单分隔；001 的五层拟物与 `120–160ms` 按压；010 的六层玻璃与自适应；002/025/026 的意图时序；017/016 的加载与反馈阈值；020 的控件语义；022 的空态分级；005/006/015/014 的衰减与连续性；033/034/012/013/018 的频率配额；`GUIDE.md`/`PROMPT.md` 的图标光学与物理动作。

**没写进来的**：圆角数值与间距刻度、页面级光学参考线、深色色阶（归 feizhizhang）；通用缓动族与时长上限（归 emilkowal）；字号行宽断行（归 cuvii）；栅格与卡片内边距档（归 shadcnuikit）。`SKILL.md` 与 `casebook.md` 的案例叙事与语气留在原处，不复述、不反填。

**标为 `[推导]` 或 `[协作口径]` 的**：§3.1 的「组间距 ≈ 组内距 × 2」（原文只说「约 2 倍」，严格比值归他席）；§3.7 曲线角色一行（协作口径）；§3.1 连续曲率与胶囊不参与（形状归我、数值归他席，写成协作口径）；`@media (hover: hover)` 与慢网验收（圆桌已定，他原文只在 023/017 给方向）。

**已知缺口**：

- 材质效果（玻璃折射、冲击波、内发光、镭射）的 GPU 与合成层开销**缺低端机帧率、内存、包体基准**；评论区追问「内存/掉帧」他未给量化答复，只有图标墙分层的 GPU trace（约 11%，并自陈误差约 10%）可作方向参考。
- **几何与光学公式对紧凑容器（`< 100px` 图标按钮、密集工具栏）与高密度宽表不适用**：宽表要求严格行对齐时，不能用 `nudge` 破坏纵向网格。
- **装饰感与极简效率的长期张力未收敛**：他一边给冲击波、镭射、翻书、玻璃划死频率，一边说纯色最好读最省性能，没有统一公式。
- 液态玻璃与拟物按钮的参数只在常规尺寸组件上验证，紧凑尺寸与极端长文本下未实测。
- 本文件未在真实项目跑完整验收；对比度、合成层开销、`corner-shape` 观感都需实测或截图才算验过（`[未验证]`）。

**实际读过的原始文件**：`references/voice.md`；`references/research/01-writings.md`、`04-external-views.md`、`05-decisions.md`、`06-timeline.md`；`references/sources/douyin-15-works-verified.md`；`references/sources/notes-zh/` 的 001、002、004、005、006、009、010、011、012、013、014、015、016、017、018、020、022、025、026、028、029、030、031、033、034、036；`references/sources/repo-docs/` 的 `skills__kubai-design-tips__catalog__index.md`、`skills__kubai-design-tips__notes__design-system-pass.md`、`skills__kubai-design-tips__notes__popover-origin.md`、`kubai-icons__PROMPT.md`、`kubai-icons__styles__line__GUIDE.md`、`kubai-icons__styles__line__CHANGELOG.md`、`kubai-icons__docs__authoring.md`。
