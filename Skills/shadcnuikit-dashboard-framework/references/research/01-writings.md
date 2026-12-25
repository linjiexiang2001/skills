# 01-writings：shadcnuikit 底座、架构与系统规范深度调研底稿

> **调研范围**：聚焦 `bundui/shadcn-ui-kit` 开源仓库源码、`shadcnuikit.com` 官方文档与实时渲染站点（`ego-browser` 实机审计），系统解析技术栈、Token 色彩与圆角体系、Radix UI + Base UI 双原语与 Registry 组织方式，以及 App Shell 与核心 Dashboard 组件的真实工程写法。  
> **事实分层纪律**：全文严格区分 **[实证源码]**（仓库代码直接确认）、**[实机实测]**（`ego-browser` 在线运行态 Computed Styles 与几何测量）、**[官方宣称]**（官网文案、README、Changelog 与作者公开文章）与 **[我推断的]**（基于多项一手事实的机制推演）。

---

## 1. 技术底座全景与仓库-线上双版本差异

### 1.1 核心依赖栈与版本基线

- **[实证源码 · 可信度：一手]** 开源仓库 `package.json`（来源：`https://github.com/bundui/shadcn-ui-kit`）锁定以下现代 React/Next.js 技术栈：
  - **框架与运行时**：`next: 16.2.6`（App Router）、`react: 19.2.4`、`react-dom: 19.2.4`、`typescript: ^5`、`pnpm@11.21.0`。
  - **样式与动画引擎**：`tailwindcss: ^4.2.0`、`@tailwindcss/postcss: ^4.1.18`、`@tailwindcss/typography: latest`、`tw-animate-css: ^1.4.0`、`class-variance-authority: ^0.7.1`、`clsx: ^2.1.1`、`tailwind-merge: ^3.6.0`、`motion: ^12.23.22`。
  - **组件 CLI 与双原语层**：`shadcn: ^4.12.0`、`radix-ui: latest`（unified 包）、`@base-ui/react: ^1.2.0`。
  - **专用域交互与可视化库**：`@tanstack/react-table: ^8.21.3`（表格）、`recharts: 3.8.0`（图表）、`@dnd-kit/core: ^6.3.1` + `@dnd-kit/sortable: ^8.0.0` + `@dnd-kit/modifiers: ^7.0.0`（表格行拖拽）、`cmdk: ^1.1.1`（命令面板）、`vaul: ^1.1.2`（抽屉）、`embla-carousel-react: ^8.6.0`（轮播）、`react-day-picker: ^10.0.1`（日历）、`react-resizable-panels: ^2.1.9`（分栏）、`sonner: ^2.0.3`（Toast）、`react-hook-form: ^7.56.4` + `zod: ^3.25.28` + `@hookform/resolvers: ^3.10.0`（表单校验）、`next-themes: ^0.4.6`（主题切换）、`zustand: ^5.0.1`（状态存储）。
  - **图标生态**：仓库同时引入 `lucide-react: ^0.511.0`、`@tabler/icons-react: ^3.36.1`、`@remixicon/react: ^4.8.0`；其中 `components.json` 全局 `"iconLibrary": "lucide"`，但 `/admin` 免费模板大量使用 `@tabler/icons-react`，Figma 2026-10 更新日志还提到支持 HugeIcons 与 Phosphor（来源：`https://shadcnuikit.com/changelog` `[一手]`）。
- **[官方宣称 · 可信度：一手]** 官网 `/admin-dashboard` 页面（`https://shadcnuikit.com/admin-dashboard`）与仓库 `README.md` 均宣称基于 **Next.js 16 + React 19 + Tailwind CSS 4 + shadcn/ui**，Pro 版额外在部分应用中使用 `Tiptap`（富文本编辑器）等插件，并声明组件本体为纯 React + Tailwind CSS，可移除 `next/link` 与 `next/image` 后迁移至 Vite、Remix、React Router 或 Astro（来源：`https://shadcnuikit.com/components` `[一手]`）。

### 1.2 Tailwind CSS v4 `@theme inline` 与布局/字体配置

- **[实证源码 · 可信度：一手]** `app/globals.css`（来源：`https://github.com/bundui/shadcn-ui-kit`）采用纯 CSS-first 的 Tailwind v4 架构，无 `tailwind.config.*`（`components.json` 中 `"config": ""`）：
  1. **入口与暗色指令**：顶部顺序引入 `@import "tailwindcss";`、`@import "tw-animate-css";`、`@import "shadcn/tailwind.css";`、`@plugin "@tailwindcss/typography";`，并以 `@custom-variant dark (&:is(.dark *));` 定义基于祖先或自身 `.dark` 类的暗色变体。
  2. **`@theme inline` Token 映射**：将 `:root` / `.dark` 的语义 CSS 变量实时内联映射到 Tailwind 工具类命名空间（`--color-background: var(--background)` 至 `--color-sidebar-ring: var(--sidebar-ring)`），并定义动态圆角阶梯：
     - `--radius-sm: calc(var(--radius) - 4px)`
     - `--radius-md: calc(var(--radius) - 2px)`
     - `--radius-lg: var(--radius)`
     - `--radius-xl: calc(var(--radius) + 4px)`
     - `--radius-2xl: calc(var(--radius) + 8px)`、`--radius-3xl: calc(var(--radius) + 12px)`、`--radius-4xl: calc(var(--radius) + 16px)`
  3. **自定义动效与容器**：在 `@theme inline` 内声明 `scroll`、`pulse-dot`、`text-gradient`、`caret-blink` 四个关键帧；使用 Tailwind v4 `@utility container` 将最大容器宽度在 `>=1500px` 视口扩展到 `1500px`。
  4. **全局交互手感补丁**：`@layer base` 强制为 `[data-slot="button"]`、`[data-slot="dropdown-menu-item"]`、`[data-slot="command-item"]`、`[data-slot="toggle-group-item"]`、`[data-slot="tabs-trigger"]` 等 9 类 `data-slot` 交互触发器注入 `@apply cursor-pointer!`，修正 Tailwind v4 默认取消 `button` 指针手型的问题；并对 `pre` 标签统一定制 `5px` 细滚动条。
- **[实证源码 vs 实机实测 · 可信度：一手]** **字体配置在开源仓库、免费 `/admin` 与线上 Pro 站点之间存在三层分化**：
  - 仓库根布局 `app/layout.tsx` 加载 Google `Inter`（`--font-sans`）与本地 `CalSans-SemiBold.woff2`（`--font-heading`，`600`），`body` 应用 `tracking-[-0.25px] antialiased`。
  - 仓库免费 `/admin` 布局 `app/admin/(dashboard)/layout.tsx` 显式通过内联 style 覆盖 `"--font-heading": "var(--font-sans)"`，在后台场景关闭展示型 `CalSans` 标题字体，回退为全站 `Inter`。
  - 线上 Pro 实时站 `https://shadcnuikit.com/dashboard/default` 实机测得 `bodyFont` 为 **`Geist, "Geist Fallback"`**，页头 `H1`（`"Dashboard"`）实测 **`18px / fontWeight: 600 / lineHeight: 28px`**，而仓库免费 `/admin` 页面的 `H1`（`"Welcome Toby"`）源码写法为 `text-2xl font-bold tracking-tight`（`24px / 700`）。

---

## 2. 颜色、暗色模式与视觉几何深度实情

> **核心结论**：`shadcnuikit` 并非只是一般意义上的「用默认灰阶」，而是在底层把整个品牌主色、图表色板与卡片阴影全部收敛进**极度克制的无彩色灰阶 + `1px` `oklab` 透明环**；同时，**开源仓库快照（`radix-luma` 风格）与线上 Pro 最新版（2026-11 极简去噪重构后）在圆角、内边距和阴影上存在明显代差**。

### 2.1 仓库 `globals.css`（OKLCH）与线上 `:root` / `.dark`（Lab）全量对照

- **[实证源码 + 实机实测 · 可信度：一手]** 下表对照了仓库 `app/globals.css`（来源：`https://github.com/bundui/shadcn-ui-kit`）与线上 `https://shadcnuikit.com/dashboard/default`（`ego-browser` 实测 `getComputedStyle(document.documentElement)`）的变量实情：

| CSS Variable | 仓库 `globals.css` Light (`:root`) | 仓库 `globals.css` Dark (`.dark`) | 线上实机 Light (`:root`) | 线上实机 Dark (`.dark`) | 对照解读 |
|---|---|---|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | `lab(100% 0 0)` | `lab(2.75381% 0 0)` | `oklch(0.145 0 0)` 换算为 CIE Lab 约 `2.75%`，亮暗底色一致 |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | `lab(2.75381% 0 0)` | `—`（未采集） | 极深炭黑文字，零色相 |
| `--card` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | `lab(100% 0 0)` | `lab(7.78201% -.0000149012 0)` | 暗色卡片亮度由 `2.75%` 抬升至 `7.78%` 形成微弱层阶 |
| `--primary` | `oklch(0.205 0 0)` | `oklch(0.922 0 0)` | `lab(7.78201% -.0000149012 0)` | `lab(90.952% 0 -.0000119209)` | **主色无色相**（亮色近黑、暗色近白） |
| `--muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | `lab(96.52% -.0000298023 .0000119209)` | `lab(15.204% 0 -.00000596046)` | 无色相浅灰 / 深灰 |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` | `lab(48.496% 0 0)` | `lab(66.128% -.0000298023 .0000119209)` | 亮色中灰 / 暗色浅灰 |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | `lab(48.4493% 77.4328 61.5452)` | `—`（未采集） | 仅有的高饱和语义警示红 |
| `--border` | `oklch(0.922 0 0)` | **`oklch(1 0 0 / 10%)`** | `lab(90.952% 0 -.0000119209)` | **`lab(100% 0 0/.1)`** | **暗色边框采用 10% 透明白叠加**而非实心灰 |
| `--input` | `oklch(0.922 0 0)` | **`oklch(1 0 0 / 15%)`** | `lab(90.952% 0 -.0000119209)` | `—`（未采集） | 仓库暗色输入框边框提高至 15% 透明白以增强可辨度 |
| `--ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | `lab(66.128% -.0000298023 .0000119209)` | `—`（未采集） | 无色相焦点环 |
| `--sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | `lab(98.26% 0 0)` | `lab(7.78201% -.0000149012 0)` | 侧边栏与主画布形成 `98.26%` vs `100%`（亮）微对比 |
| `--sidebar-primary` | `oklch(0.205 0 0)` | **`oklch(0.488 0.243 264.376)`** | `—` | `—` | 仓库 `.dark` 保留了 shadcn 默认蓝色侧栏主色 |
| **`--radius`** | **`0.45rem`（7.2px）** | 继承 `:root` | **`.625rem`（10px）** | 继承 `:root` | **实机基准圆角比仓库大，直接改变卡片与按钮几何** |
| **`--chart-1`** | **`oklch(0.87 0 0)`** | **`oklch(0.87 0 0)`** | **`lab(84.92% 0 -.0000119209)`** | **`lab(84.92% 0 -.0000119209)`** | **纯灰阶第 1 档，暗色未反转** |
| **`--chart-2`** | **`oklch(0.556 0 0)`** | **`oklch(0.556 0 0)`** | **`lab(48.496% 0 0)`** | **`lab(48.496% 0 0)`** | **纯灰阶第 2 档，暗色未反转** |
| **`--chart-3`** | **`oklch(0.439 0 0)`** | **`oklch(0.439 0 0)`** | **`lab(34.924% 0 0)`** | `—` | **纯灰阶第 3 档，暗色未反转** |
| **`--chart-4`** | **`oklch(0.371 0 0)`** | **`oklch(0.371 0 0)`** | **`lab(27.036% 0 0)`** | `—` | **纯灰阶第 4 档，暗色未反转** |
| **`--chart-5`** | **`oklch(0.269 0 0)`** | **`oklch(0.269 0 0)`** | **`lab(15.204% 0 -.00000596046)`** | `—` | **纯灰阶第 5 档，暗色未反转** |

> 注：仓库 `globals.css` 顶部 `:root` 还定义了一组带微弱蓝紫倾向的 `--base-50` 至 `--base-1000` 阶梯（如 `--base-100: oklch(0.967 0.0027 286.38)`、`--base-500: oklch(0.552 0.016 285.94)`），但核心语义映射（`--card`、`--primary`、`--border`、`--muted`）均未引用 `--base-*`，而是直接硬写零色相 `oklch(... 0 0)`。**[我推断的]** `--base-*` 可能是为早期组件变体或 Theme Generator 预设保留的底层梯阶，但当前默认主题并未启用它。

### 2.2 四大核心发现拆解

1. **`--chart-1`..`--chart-5` 默认全灰阶阶梯 + 暗色未反转风险**：
   - **[实证源码 + 实机实测 · 可信度：一手]** 无论是仓库 `app/globals.css` 还是线上 `shadcnuikit.com/dashboard/default` 实机读取的 `:root`，5 个图表色 Token 的色度全部为 `0`（Light 度依次为 `84.92%`、`48.496%`、`34.924%`、`27.036%`、`15.204%`），形成从浅灰到深炭灰的**单色明度阶梯**，而非传统多色对比调色盘。
   - 在 `components/admin/chart-area-interactive.tsx` 与 `components/admin/data-table.tsx` 中，Recharts `AreaChart` 的两条序列（`desktop` / `mobile`）甚至都没有用到 `--chart-1..5`，而是同时绑定 `"var(--primary)"`，仅靠 `stopOpacity` / `fillOpacity`（`1.0 -> 0.1` vs `0.8 -> 0.1`）区分前后层。
   - 更值得警惕的是，**`.dark` 中 `--chart-1..5` 完全没有做亮度反转**：在暗色模式下 `--card` 亮度仅 `7.78%`，而 `--chart-5`（`15.20%`）和 `--chart-4`（`27.04%`）会显著暗于亮色模式对比度，导致多序列深灰柱/线在黑底卡片上辨识度下降。
   - 线上 Pro 看板的彩色视觉焦点主要靠局部状态类提供（如 `default.md` 中观测到的 `text-green-600`、`text-emerald-600`、`bg-emerald-500`、`bg-sky-500`、`bg-red-500`、`border-destructive/50`），而非图表主调色盘（来源：`https://shadcnuikit.com/dashboard/default`、`audit-summary.md` `[一手]`）。
2. **`--radius` 与卡片样式的代差（仓库 `0.45rem` + `radix-luma` vs 线上 `.625rem` + 极简 `14px`）**：
   - **[实证源码 · 可信度：一手]** 仓库 `components.json` 使用 `"style": "radix-luma"`，`globals.css` `--radius: 0.45rem`（`7.2px`）；因此 `components/ui/card.tsx` 默认类名包含 `rounded-4xl`（`calc(0.45rem + 16px) ≈ 23.2px`）、`py-(--card-spacing)`（`--spacing(6)` = `24px`）、`gap-(--card-spacing)`（`24px`）和 `shadow-md ring-1 ring-foreground/5 dark:ring-foreground/10`；`components/ui/button.tsx` 默认圆角也是 `rounded-4xl`。
   - **[实机实测 + 官方宣称 · 可信度：一手]** 线上 `https://shadcnuikit.com/dashboard/default`、`ecommerce`、`crm`、`finance`、`project-management` 等全部实机卡片均测得：
     - **`radius: 14px`**：对应线上 `:root` `--radius: .625rem`（`10px`）叠加 `--radius-xl: calc(var(--radius) + 4px)` = **`14px`**（即 `rounded-xl`）；Header 按钮实测也使用 `rounded-lg` 而非仓库中的 `rounded-4xl`（来源：`round2-audit.json` `[一手]`）。
     - **`padding: 16px 0px`、`gap: 12px`**：竖向内边距固定 `16px`（`py-4`），横向上下子槽靠 `CardHeader`/`CardContent` 内部 `px-*` 控制，卡片内部子块垂直间距 `12px`（`gap-3`）。个别包含撑满表格或封面图的卡片（如 `crm`、`hospital-management`、`real-estate` 的末尾表卡）收紧为 `16px 0px 0px` 或 `0px`。
     - **[实证源码 + 官方宣称 · 可信度：一手]** `shadcnuikit.com/changelog`（2026-11-23）明确说明作者刚对所有 Dashboard Blocks 做过一轮极简去噪重构（*"refined with a calmer, more minimal look: default cards, smaller type, divided rows..."*）；且仓库内新增的 `contents/blocks/dashboard-ui/stat-cards/1` 与 `tables/1..7`（2026-10 新增）普遍手动追加 `shadow-none`（甚至 `gap-0 py-0 shadow-none`）来压掉 `radix-luma` 的 `shadow-md` 与宽间距，与线上实测的极简风格演变链路一致。
3. **`oklab(... / 0.1)` 1px Ring 替代重投影**：
   - **[实机实测 · 可信度：一手]** 实机审计所有 round1 代表页（`default`、`ecommerce`、`crm`、`finance`、`project-management`、`hospital-management`）的首张卡片，`boxShadow` 均统一表现为：
     `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px`
   - 对照 Tailwind v4 的 `--tw-ring-shadow` 编译产物与 `globals.css` 前景定义，`oklab(0.145 ... / 0.1)` 正是 `--foreground`（`oklch(0.145 0 0)`）以 `10%` 透明度渲染的 **`ring-1 ring-foreground/10`**（结合 `shadow-none`），在纯白卡片底与纯白/近白画布底之间以极克制的 1px 微轮廓代替模糊扩散阴影（`drop-shadow`）。
   - **[实机实测 · 可信度：一手]** 暗色模式下 `--border` 同样切为 `lab(100% 0 0/.1)`（即 `10%` 透明白），与 `card.tsx` 中的 `dark:ring-foreground/10` 共同构成轻透明描边体系。

---

## 3. Radix UI + Base UI 双原语架构与 `registry.json` 组织方式

### 3.1 `registry.json` 资产结构

- **[实证源码 · 可信度：一手]** 开源仓库根目录 `registry.json`（`"$schema": "https://ui.shadcn.com/schema/registry.json"`, `"name": "shadcnuikit"`）索引了全部 **559** 个免费可安装条目（来源：`https://github.com/bundui/shadcn-ui-kit` `component-and-block-inventory.md` 与 `registry.json` `[一手]`）：
  - `registry:component`：**530** 条（对应 `contents/components/` 下 50 个二级分类目录、532 个文件；`README.md` 摘要写为 527 个组件/49 分类，存在轻微文档滞后）。
  - `registry:block`：**29** 条（含 `contents/blocks/` 的 `application-ui`、`dashboard-ui`、`marketing` 三大类共 16 个文件，以及部分独立示例块）。
  - 另有 `contents/examples/` 14 个示例（`cards`、`date-picker` 两个子目录）。
- **[实证源码 · 可信度：一手]** `registry.json` 的典型条目结构非常扁平：每个条目只含 `name`、`type`、`href`、`title`、`description` 和 `files`（单文件映射 `contents/.../index.tsx` -> `target: "components/<name>.tsx"`）。运行 `pnpm registry:build`（即 `shadcn build`）后生成 `public/r/{name}.json`，业务侧通过在 `components.json` 添加 `"@shadcnuikit": "https://shadcnuikit.com/r/{name}.json"` 即可用 `npx shadcn@latest add @shadcnuikit/hero1` 拉取源码。
- **[官方宣称 · 可信度：一手]** 线上站 `https://shadcnuikit.com/components` 现展示 `1159` 个组件变体（其中 `1154` 个免费）跨 `99` 个分类，远超 GitHub 免费仓库快照中的 `530`/`559` 条，说明线上站点持续扩充免费组件目录而 GitHub 公开仓库同步周期明显偏慢（GitHub 最近一次提交为 `2026-10-06` `2b9cac0`）。

### 3.2 「Radix UI + Base UI 双原语支持」的真实代码机制

- **[官方宣称 · 可信度：一手]** `README.md`、`registry.json` 每条描述以及 `https://shadcnuikit.com/components` 均高调宣称 *"Every component works with both Radix UI and Base UI primitives"* / *"with the same markup and Tailwind classes"*，并在 `package.json` 同时安装 `radix-ui: latest` 与 `@base-ui/react: ^1.2.0`。
- **[实证源码 · 可信度：一手]** 经逐文件核查仓库 `components/ui/`（共 58 个文件）、`registry.json` 及 `contents/` 源码，**双原语并非在仓库中维护两套并行的代码实现，而是呈现「共享 `@/components/ui/*` 门面 + 原语按需混装 + `registry.json` 单入口分发」的真实格局**：
  1. **绝大部分交互原语在开源仓库内实际绑定 `radix-ui`**：`accordion`、`alert-dialog`、`avatar`、`button`（`Slot.Root`）、`checkbox`、`collapsible`、`context-menu`、`dialog`、`dropdown-menu`、`hover-card`、`label`、`menubar`、`navigation-menu`、`popover`、`progress`、`radio-group`、`scroll-area`、`select`、`separator`、`sheet`、`sidebar`、`slider`、`switch`、`tabs`、`toggle`、`toggle-group`、`tooltip`、`item`、`attachment`、`bubble`、`button-group` 全部 `import ... from "radix-ui"`。
  2. **仅 `components/ui/autocomplete.tsx` 真正引入 `@base-ui/react`**：因为 Radix UI 原生缺失 Autocomplete 原语，仓库直接 `import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"`，并使用 Base UI 专属子部件（`Backdrop`、`Positioner`、`Popup`、`Collection`）与动画属性（`has-data-starting-style:scale-98`）。
  3. **专用第三方控件独立选型**：`command` 绑定 `cmdk`、`drawer` 绑定 `vaul`、`carousel` 绑定 `embla-carousel-react`、`calendar` 绑定 `react-day-picker`、`sonner` 绑定 `sonner`、`resizable` 绑定 `react-resizable-panels`、`data-table` 绑定 `@tanstack/react-table`、`chart` 绑定 `recharts`。
  4. **`registry.json` 没有拆分 `-radix` / `-base` 双条目**：`accordion1`、`select1`、`autocomplete1` 等在 `registry.json` 中都只有唯一一份 JSX 源码，业务组件只导入语义化包装层 `@/components/ui/select`、`@/components/ui/dialog`。
  5. **跨原语兼容的真实隐患（`asChild` 与 `--radix-*` 耦合）**：在 `admin-dashboard-source.md` 与 `dashboard-blocks-samples.md` 中，大量 Trigger 组件（`DropdownMenuTrigger asChild`、`PopoverTrigger asChild`、`DrawerTrigger asChild`、`DialogTrigger asChild`、`SidebarMenuButton asChild`）依赖 Radix 的 **`asChild` 插槽合成模式**，且 `components/admin/nav-user.tsx:3769` 直接硬编码了 Radix CSS 变量 `w-(--radix-dropdown-menu-trigger-width)`。而 Base UI 采用的是 `render={<Component />}` 模式与 `--anchor-width` 变量，**并未在免费仓库区块代码里做零改动兼容**。
- **[我推断的]** `shadcnuikit` 所谓「双原语兼容」，在商业形态上体现为：**付费 Pro 模板分别基于指定原语构建**（如 `lib/products.ts:5011` 中 `Soho v2.0.0` 明确标注 `primitives: "Base UI"`，而 `changelog` 中 `Shopcn` 明确标注 `"shadcn/ui on Radix UI"`），并通过 Pro MCP Server 在安装时按宿主项目的 `components.json` 风格自动改写适配器（官网 `shadcnuikit.com/mcp` FAQ 承认 *"When your shadcn/ui style differs from the kit, the assistant adjusts the block"*），而非在免费 `registry.json` 中内建双原语抽象层。

---

## 4. App Shell 壳层与免费 `/admin` Dashboard 源码工程拆解

### 4.1 免费 `/admin` 壳层 vs 线上 Pro `/dashboard/*` 壳层实机对照

- **[实证源码 + 实机实测 · 可信度：一手]** 对比开源仓库 `app/admin/(dashboard)/layout.tsx`、`components/admin/*` 与线上 `https://shadcnuikit.com/dashboard/default`（`audit-summary.md`、`round2-audit.json`），两者的外壳工程架构同源但功能完整度差异显著：

| 壳层模块 | 免费版 `/admin`（仓库源码实证） | 线上 Pro `/dashboard/default`（`ego-browser` 实机实测） |
|---|---|---|
| **Sidebar 尺寸与布局** | `SidebarProvider` 传入 `--sidebar-width: calc(var(--spacing) * 72)`（**`288px`**）、`--header-height: calc(var(--spacing) * 12)`（`48px`）；`AppSidebar` 设为 `variant="inset"` + `collapsible="icon"`（收起宽 `3rem` = `48px`，`Ctrl/Cmd+B` 切换，Cookie `sidebar_state` 持久化 7 天） | 实测 `sidebarRect: {x: 0, y: 0, w: 256, h: 1336}`（**`256px` / `16rem`**，即 `sidebar.tsx` 默认宽度）；`1024×900` 视口下仍保持 `w: 256` 展开未自动折叠 |
| **Sidebar 分组与链接** | 扁平 `navMain`（7 项：Dashboard/Users/Settings/Login/Register/404/500）+ 底部 `navSecondary`（3 条外链）+ `NavUser`；源码内存在未渲染的死配置 `data.navClouds` | **5 个分组**（`Dashboards`、`Apps`、`AI Apps`、`Pages`、`Others`），共 **39 条导航链接**（实测见 `round2-audit.json`） |
| **Header 结构与控件** | `site-header.tsx` 高度 `h-(--header-height)`（`48px`），仅包含 `<SidebarTrigger />`、竖线 `<Separator />`、静态路由映射 `<h1>`（`titles[pathname]`）及右侧单一 `"Get Pro"` CTA 按钮。**无命令面板、无主题切换** | 实测 `headerRect: {x: 257, y: 9, w: 1164, h: 48}`；含 **6 个交互控件**：侧栏开关、`"Shadcn Outlet"` 店铺/工作区切换器、`"Download"` 链接、全局搜索触发器（打开 `Ctrl+K` Command Palette）、`"Toggle theme"` 按钮、用户头像菜单 |
| **Main 容器与内边距** | `<SidebarInset>`（桌面 `inset` 模式下带 `m-2 ml-0 rounded-2xl shadow-sm`，收起时 `ml-2`）包裹内部 `@container/main` 与 `flex flex-col gap-4 md:gap-6 p-4 lg:p-6` | 实测 `mainRect: {x: 256, y: 8, w: 1166, h: 1320}`，`mainPadding: "0px"`；首卡横坐标 `x: 273`（距 main 左缘 `17px ≈ p-4`），`1024×900` 下 `mainW: 750` |

- **[实证源码 · 可信度：一手]** **全局搜索（`Ctrl+K` Command Palette）与 Theme Toggle 的真实归属**：
  - 在开源仓库中，`ModeToggle`（`components/theme-toggle.tsx`，调用 `next-themes` 的 `useTheme()` 在 `"light"` 与 `"dark"` 间切换）与 `Search` / `SearchDialog`（`components/search.tsx` + `components/search-dialog.tsx`）是放在**展示站点 `(landing)` 导航栏**下的，并未接入免费 `/admin` 壳层；Pro 版则把二者直接集成进了 `/dashboard/*` 的 Header 中。
  - `components/search.tsx` 采用性能优化写法：全局监听 `keydown`（`e.key === "k" && (e.metaKey || e.ctrlKey)`），首次打开时再通过 `next/dynamic(..., { ssr: false })` 懒加载 `SearchDialog`（内部组合 `Dialog` + `cmdk` `Command` + `Tabs` 分类过滤 + `lib/routes-config.tsx` 路由索引）。

### 4.2 免费 `/admin` 核心业务组件代码结构与状态管理

1. **StatCard（`components/admin/section-cards.tsx` vs `blocks/dashboard-ui/stat-cards/1`）**：
   - **[实证源码 · 可信度：一手]** `/admin` 中的 `SectionCards` 是纯静态硬编码 JSX，利用 Tailwind v4 **容器查询**（`@container/main` 配合 `@xl/main:grid-cols-2 @5xl/main:grid-cols-4`，卡片自身使用 `@container/card` 控制 `@[250px]/card:text-3xl`）实现局部宽度自适应，不依赖全局屏幕断点。卡片使用 `*:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs` 营造微渐变底，右上角趋势徽章放在 `<CardAction>`（CSS Grid `col-start-2 row-span-2`）中，数字强制 `tabular-nums`。
   - 相比之下，仓库 `contents/blocks/dashboard-ui/stat-cards/1/index.tsx` 改用数据数组驱动 + `CardAction` 下拉操作菜单 + `CardFooter` 对比上月基线 + `shadow-none`，更贴近可复用组件设计。
2. **AreaChart（`components/admin/chart-area-interactive.tsx`）**：
   - **[实证源码 · 可信度：一手]** 采用 `"use client"` 组件包裹 91 天（`2024-04-01` ~ `2024-06-30`）静态 `chartData`；使用 `React.useState("90d")` 控制时间窗口，并通过 `useIsMobile()`（768px 断点）在 `useEffect` 中于移动端自动降级为 `"7d"`；Header 内依据卡片自身容器宽度 `@[767px]/card` 在 `ToggleGroup`（桌面）与 `Select`（窄卡片）之间切换。图表层封装在 `components/ui/chart.tsx` 的 `ChartContainer` 中——其内部用 `RechartsPrimitive.ResponsiveContainer`（默认 `INITIAL_DIMENSION = { width: 320, height: 200 }` 防 SSR 零宽高报错）并动态注入 `<style>` 声明 `--color-<key>` 供 SVG `linearGradient` 引用。
3. **DataTable（`components/admin/data-table.tsx`、`users/data-table.tsx` 与 `blocks/dashboard-ui/tables/1..7`）**：
   - **[实证源码 · 可信度：一手]** `/admin` 首页 `DataTable` 基于 `@tanstack/react-table` v8，整合了 Zod `schema` 校验定义、列显隐（`DropdownMenuCheckboxItem`）、分页（`10/20/30/40/50`）、行勾选以及 `@dnd-kit/core` + `@dnd-kit/sortable` 垂直行拖拽排序（`restrictToVerticalAxis` + `arrayMove`）；点击行标题可呼出响应式 `<Drawer direction={isMobile ? "bottom" : "right"}>` 详情编辑抽屉（桌面端内嵌 6 个月 `AreaChart`）。
   - **关键状态短板实证**：
     - `/admin` 主页 `DataTable` 中顶部的 4 个 `Tabs` 仅第 1 个 `"outline"` 渲染表格，其余 3 个（`past-performance`、`key-personnel`、`focus-documents`）内部均为空的 `aspect-video border-dashed` 占位框；行内 Target/Limit `<Input>` 的 `onSubmit` 仅触发 `toast.promise(setTimeout(1000))` 假保存且不写回 `data` 状态；行末 `Reviewer` 选择器和 `Edit`/`Make a copy`/`Delete` 菜单项均无状态绑定。
     - `/admin/users/data-table.tsx` 顶部 `Popover + Command` 多选筛选器（Status / Plan / Role）的 `onSelect={(currentValue) => {}}` 为**空函数**，内部 `<Checkbox>` 非受控，仅名字输入框、列排序、列显隐和翻页真正可交互。
     - `/admin/settings/profile-form.tsx` 使用 `react-hook-form` + `zodResolver` + `useFieldArray` 实现了完整校验逻辑，但 `onSubmit(data)` 为空函数。
     - 反观 `contents/blocks/dashboard-ui/tables/1..7/index.tsx`（2026-10 重建批次），开始在客户端 `React.useState` 级别完整实现状态闭环（例如 `tables/1` 的 `markPaid`、`copyId` 剪贴板反馈、状态 `ToggleGroup` 过滤与实时汇总金额；`tables/2` 的数量步进器、年付折扣开关与税费重算）。
4. **状态管理架构总结**：
   - **[实证源码 · 可信度：一手]** `zustand` 在整个开源仓库中**仅服务于官网组件浏览器外壳**（`store/block-theme.ts` 记录每个预览块暗色状态、`store/component-device-preview.ts` 记录 `mobile|tablet|desktop` 预览视口、`store/useCopyCode.ts` 传递弹窗代码文本）。`/admin` 后台完全不使用全局状态库，仅依赖局部 `useState`、`SidebarContext`（Cookie 持久化）、`next-themes` Context 与 React Hook Form 局部表单状态。

---

## 和先验不一样的地方

对照 [00-prior.md](./00-prior.md) 记录的盲写先验，本次一手源码与实机审计得出以下 **7 条核心修正（推翻 2 条 / 加深 3 条 / 新增 2 条）**：

| # | 变动类型 | 对照先验（`00-prior.md`） | 本次一手实证结论与证据来源 |
|---:|:---:|---|---|
| 1 | **推翻** | 先验 #3 假设此类套件底层**强绑定单一 Radix UI 原语与 Tailwind v3 配置体系**，较难适配其他原语或新体系 | 实证仓库已全面升级至 **Tailwind CSS v4（`@theme inline` + 纯 CSS 入口，零 `tailwind.config`）+ Next.js 16 + React 19**，并在依赖层同时引入 `radix-ui` 与 `@base-ui/react`；但进一步深挖发现，开源仓并非真做了双原语并行封装，而是「Radix 为主 + Base UI 仅用于原生缺失组件 `autocomplete.tsx`」，跨原语的 `asChild` 与 `--radix-*` 兼容仍需在消费侧或 Pro MCP 侧适配（来源：`package.json`、`globals.css`、`components/ui/*.tsx`、`shadcnuikit.com/mcp` `[一手]`）。 |
| 2 | **推翻** | 先验 #2 与常规印象默认模板依赖 `1px solid` 实心细线边框与通用投影层次区分卡片 | 实机 `ego-browser` 在 6 大 Pro 看板上抓到的卡片计算样式表明，线上新版已抛弃扩散阴影，改为 **`oklab(0.145 ... / 0.1) 0px 0px 0px 1px`（10% 透明前景色 `ring-1`）+ 零 `boxShadow` 弥散 + 暗色 `lab(100% 0 0/.1)` 半透明边框**，依靠极低对比微轮廓与背景亮度差（`lab(2.75%)` vs `lab(7.78%)`）分层（来源：`audit-summary.md`、`computed-styles-and-geometry.json` `[一手]`）。 |
| 3 | **加深** | 先验 #2 猜测「直接沿用官方默认 Neutral/Zinc 灰阶与 Recharts 默认 5 色调色盘」 | 实情比先验更极端：它**连 Recharts 的 `--chart-1` 至 `--chart-5` 都全部锁死为零色相单色灰阶梯**（`lab(84.92% 0)` 到 `lab(15.204% 0)`），甚至在 `.dark` 下未对 `--chart-1..5` 做亮度反转；`/admin` 面积图双序列也共同绑定 `--primary`，彩色只留给小尺寸状态徽章与圆点（来源：`globals.css`、`audit-summary.md`、`chart-area-interactive.tsx` `[一手]`）。 |
| 4 | **加深** | 先验 #5 判断开源与展示型 Demo 在后台业务交互上偏弱、存在静态展示问题 | 源码拆解精确锁定了断层所在：免费 `/admin` 不仅缺少 Header 的 `Ctrl+K` Command Palette 与 Theme Toggle，而且 `/admin/users/data-table.tsx` 的 Status/Plan/Role 多选筛选 `onSelect` 是空函数、`/admin` 主表的 3 个 Tab 是空虚线框、行内编辑仅用 `setTimeout` 假 Promise 提示；而 2026-10 新写的 `contents/blocks/dashboard-ui/tables/1..7` 才真正补上了客户端 `useState` 闭环（来源：`admin-dashboard-source.md`、`dashboard-blocks-samples.md` `[一手]`）。 |
| 5 | **加深** | 先验基线 #3 知道存在 Free 开源版与 Pro 商业版的分层 | 源码与实机对比揭露出**两套版本的视觉基线已经分叉**：开源仓库锁定在 `radix-luma` 风格（`--radius: 0.45rem`、`Card` 默认 `rounded-4xl` + `shadow-md` + `24px` 间距、`--sidebar-width: 288px`、`Inter/CalSans`），而线上 Pro 版已在 2026-11 完成极简去噪迭代（`--radius: .625rem` 对应 `14px` 圆角、`16px 0px` 卡片内边距 + `12px` gap + 无弥散阴影、`256px` 侧栏、`Geist` 字体），GitHub 免费仓明显滞后于官网线上版（来源：`tokens-and-config.md`、`card.tsx`、`audit-summary.md`、`changelog` `[一手]`）。 |
| 6 | **新增** | 先验 #4 假设页面主区按传统视口断点下的 `grid-cols-12` 与 `p-6 / gap-6` 排布 | 源码中大量采用了 Tailwind v4 **CSS Container Queries（`@container/main`、`@container/card`、`@xl/main:grid-cols-2`、`@[767px]/card:flex`）**，让 KPI 网格和图表工具栏响应**父容器宽度**而非全局浏览器窗口宽度（从根本上适配侧边栏展开/折叠导致的宽度变化）（来源：`app/admin/(dashboard)/layout.tsx`、`section-cards.tsx`、`chart-area-interactive.tsx` `[一手]`）。 |
| 7 | **新增** | 先验未预期到 `shadcnuikit` 内部 `shadcn` 组件槽位扩展与状态管理边界 | 仓库在 `components/ui/` 中扩充至 58 个基础原语文件（新增 `CardAction` 网格右上角动作槽位、`Item`、`Field`、`InputGroup`、`ButtonGroup`、`Empty`、`Bubble`、`Attachment`、`Kbd` 等 shadcn v4 复合原语），同时将 `zustand` 严格限制在官网文档站预览器状态中，Dashboard 本体保持零全局状态库依赖（来源：`component-and-block-inventory.md`、`card.tsx`、`store/*.ts` `[一手]`）。 |

---

## 信息不足的维度

以下关键维度受限于开源范围与公开资料可见性，现有证据不足以给出实证结论，需在后续调研或源码获取后补齐：

1. **Pro 版 18 个 Dashboard 的完整布局源码与主题生成器（Theme Generator）源码**：开源仓库 `bundui/shadcn-ui-kit` 不含 Pro `/dashboard/*` 源码（如 `ai-analytics`、`workflow-automation`、`logistics`、`hospital-management` 的 React 组件源码）及 `Theme Generator` / `Page Builder` / `Design Skills` 实现代码；目前线上 Pro 视觉规则只能通过 `ego-browser` 实机 DOM/CSSOM 采样与 SSR HTML 类名反推，无法直接审计其组件复用度与 Zustand/Context 状态架构。
2. **Pro 版纯 Base UI 模板（如 `Soho v2.0.0`）的源码写法**：开源仓虽安装了 `@base-ui/react: ^1.2.0`，但除 `autocomplete.tsx` 外 `components/ui/` 仍全部基于 `radix-ui`；未能读取到 Pro 版 Base UI 分支的完整 `components/ui/` 封装，无法实证对比作者在 Base UI 中如何统一改写 `asChild` 与 `data-slot` 样式选择器。
3. **线上 Pro 暗色模式全页实测**：`audit-summary.md` 与 `computed-styles-and-geometry.json` 仅在 `/dashboard/default` 采集了部分 `.dark` 变量（`--background`、`--card`、`--border`、`--primary`、`--muted`、`--muted-foreground`、`--chart-1..2`、`--sidebar`），其余 17 个行业 Dashboard 与 App 页（如 `workflow-automation` 节点画布、`hotel/bookings` 排期矩阵）在 `.dark` 下的真实渲染对比度与硬编码颜色 Bug 尚缺实机截图与 DOM 扫描数据。
4. **Pro MCP Server（`https://shadcnuikit.com/api/mcp`）的真实协议与提示词边界**：因需付费账号 API Key，未能直接调用其 MCP 工具集验证服务端到底提供哪些工具、Schema 颗粒度及自动改写宿主 `components.json` 差异的成功率。
5. **非拉丁字符（CJK 中文）与大数据量真实渲染压测**：仓库所有示例数据均为英文短文本（且行内表格默认仅 5~68 行），未包含长中文字符换行、表格定宽省略号（ellipsis）、千行虚拟滚动或高密度表单在 `14px` 圆角 + `16px 0px` 卡片框架下的实际挤压表现。
