# 前端工程红线、高频边缘契约与外站 Token 提取

> 蒸馏自 `addyosmani/agent-skills`（`frontend-ui-engineering`、`accessibility-engineering`）、`ui-ux-pro-max-skill`（`ux-guidelines.csv`、`charts.csv`）与 `arvindrk/extract-design-system`。

## 一、前端 UI 工程红线与状态阶梯

1. **结构红线**：
   - 单组件超过 **200 行**必须拆分（Container 取数分流与 Presentation 纯渲染分离）；
   - **Composition over configuration**：优先 `<Card><CardHeader>...</CardHeader><CardBody>...</CardBody></Card>`，拒绝塞满十几个配置 props 的全能巨无霸组件；
   - **Prop Drilling `<= 3` 层**：超过 3 层透传必须上提 Context 或重组组件树；
   - 严禁仅靠颜色区分状态（必配图标、文字或纹样）。
2. **6 级状态选型阶梯（严选最简可用层级）**：
   `Local useState（局部 UI） → Lifted state（2–3 兄弟） → Context（主题/鉴权/语言，读多写少） → URL searchParams（筛选/分页/可分享状态） → Server state（React Query/SWR） → Global store（Zustand/Redux）`
3. **5 态完备强制门禁**：交互界面必须同时覆盖 **`loading`**（内容区用骨架屏 + `role="status" aria-busy="true"`）、**`empty`**（图标 + 说明 + 下一步按钮，禁白屏）、**`error`**（明确原因与 `retry` 重试）、**`success`** 与 **`permission`**（无权限态）。
4. **WCAG 2.2 AA vs AAA 区分**：
   - Web AA 最小指针热区为 **SC 2.5.8 `24×24 CSS px`**（含间距豁免），不可拿 AAA `44×44px` 当 AA 阻塞红线；移动端原生仍守 iOS `44pt` / Android `48dp`。
   - 弹窗必满足：**打开入焦 → `Tab` 焦点陷阱 → `Escape` 关闭 → 归还焦点到原触发按钮**；粘性顶栏/底栏不可遮住 `:focus` 元素（配置 `scroll-padding-top`）。

## 二、Web 高频暗坑契约（IME / 表单 / Chip / 地图）

1. **IME 输入法组合态 `Enter` 防误提交（中日韩必备）**：
   必须先判断修饰键 → 在确认要接管的 `Enter` 上先 `preventDefault()` → 再拦截 `e.isComposing || e.keyCode === 229` 与 `!e.repeat`，绝不可在 `compositionend` 提交或裸拦截所有 `Enter`：
   ```js
   textarea.addEventListener('keydown', (e) => {
     if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
     e.preventDefault();
     if (e.isComposing || e.keyCode === 229) return;
     if (!e.repeat) form.requestSubmit();
   });
   ```
2. **表单校验与保值 4 铁律**：
   - 修复即刻清除错误（`input` 时若已通过立刻清除 `aria-invalid` 与错误文案）；
   - **禁止提前报错**（不在 `onFocus` 或首击就判错，空必填项留到提交时统一校验）；
   - **提交失败必须保留用户全部已输入值**（禁调 `form.reset()` 清空表单）；
   - **提交按钮不预置 `disabled`**（点击后展示具体缺项；仅在请求 `in-flight` 时禁用防重并配 Spinner + 幂等键）；顶部错误摘要聚焦并锚点链接至对应字段。
3. **Chip 集合与可取消过渡**：
   - 多标签/筛选 Chip 用 `flex-wrap` 或可操作的 `+N` 展开，严禁固定高度 `overflow: hidden` 硬切；
   - 长 Token（URL/ID）设 `min-inline-size: 0; overflow-wrap: anywhere`；
   - 快速连点切换状态时，先取消前一过渡并**直接写入语义终态**，绝不把状态正确性绑在 `transitionend` 回调里。
4. **Web 地图 UX（Mapbox / MapLibre / Leaflet）**：
   - 保留数据归因与 Logo 可见（禁 `display: none` 隐藏归因）；
   - 地图需配 `role="region"`、`aria-label`、核心结论文本摘要及联动筛选的**可访问特征列表/数据表**；
   - 必须保留键盘方向键平移/`+/-` 缩放与搜索/坐标直达（不可仅靠鼠标拖拽）；
   - 区域填色图（Choropleth）必须用**归一化比率**（人均/每平方公里/占比），严禁用原始总量填色误导大面积区域；优先单色阶/色盲安全色带（Viridis/ColorBrewer），禁用 Rainbow 伪色阶；Popup 文本用 `setDOMContent`/`textContent` 防 XSS；海量点开启聚合（`cluster: true`）或改矢量瓦片；`flyTo`/自转动画遵守 `prefers-reduced-motion`。

## 三、常见图表渲染阈值与 A11y 降级（源：`charts.csv`）

| 数据意图 | 推荐图表 | 数据量渲染阈值与切换 | 强制无障碍降级 |
| :--- | :--- | :--- | :--- |
| 时间趋势 | Line / Area | `< 1000` 点用 SVG；`>= 1000` 用 Canvas+降采样；`> 10000` 按区间聚合；`< 4` 点改用统计卡 | 实线/虚线/点线区分系列（禁纯色区分）+ 可见数据表 + 键盘焦点读数 |
| 分类对比 | Bar（竖/横） | `< 20` 类竖柱；`20–50` 类横柱；`> 50` 类直接改分页表 | 降序排列 + 直接标数值 + 可排序数据表 |
| 占比结构 | Pie / Donut（慎用） | 严格 `<= 5–6` 片且差距 `>= 5%`；超出改 100% 堆叠柱或 Waffle 图 | **高 A11y 风险**：必配百分比标签 + 纹样/表格视图切换 |
| 相关性/分布 | Scatter / Bubble | `< 500` SVG；`500–5000` Canvas(透明度 `0.6–0.8`)；`> 5000` Hexbin/聚合 | 区分标记形状 + 起始范围输入框替代纯拖拽框选 |
| 热力图 / 矩阵 | Heat Map | 最高约 `10,000` 格；日历热力单 SVG 限 `365` 格；`< 20` 格改柱状图 | 格内可显示值/纹理 + 网格数据表 |
| 层级/桑基/关系网 | Treemap / Sankey / Network | Treemap `< 200` SVG / `200–1000` Canvas（深度 `<= 3` 层）；Sankey `< 50` 流 SVG / `>= 50` Canvas / `> 200` 归并 `Other`；Network `<= 100` SVG / `101–500` Canvas / `> 500` 先聚类 | 树表 / 起止流向表 / 邻接表作为无障碍主视图，图形为辅 |
| 实时流 / 3D | Streaming / WebGL | 实时 `>= 1Hz` 必用 Canvas 并缓冲最近 `60–300s`、配暂停键；3D 仅限 Z 轴不可替代时用 WebGL（`> 50k` 点开 LOD） | 实时更新不抢焦点 + 必配暂停键；3D 必提供 2D 投影与旋转/缩放按钮 |

## 四、外部公开网站 Token 提取安全规范（源：`extract-design-system` 思想）

当需要从外部公开参考站提取颜色/字号/间距/圆角/阴影作为项目起手参考时：
1. **双目录物理隔离**：原始抓取与归一化中间产物放入参考缓存目录（如 `.extract-design-system/`），确认保留的令牌再写入项目目标目录（如 `design-system/tokens.css` / `DESIGN.md`）；**严禁未经用户确认自动覆写现有业务样式或 Tailwind 配置**。
2. **第三方不可信边界**：目标网站 DOM/CSS 视作不可信第三方输入，谨防将参考站品牌文案、特有图标或噪声 CSS 污染进主仓；单页抽取结果不等于完整组件库。
3. **补齐原生提取短板**：
   - 提取色板时务必**保留 Alpha 通道**与语义角色（不要像简化脚本那样丢弃透明度或漏掉 `--palette-N` 变量定义）；
   - 将提取结果纳入本地规范时，最终格式与命名规范仍以当前主技能（`oil-ui-pro` / `impeccable` 的 `DESIGN.md`）为准。
