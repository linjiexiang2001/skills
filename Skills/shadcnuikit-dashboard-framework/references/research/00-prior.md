# 先验快照（00-prior.md）

> **盲写声明**：本文件撰写于正式拉取 `bundui/shadcn-ui-kit` 仓库源码、抓取 `shadcnuikit.com` 26 个页面以及运行 `ego-browser` 实机审计**之前**。用于记录采集前对 `shadcnuikit` 及 shadcn 类 Dashboard 设计系统的既有认识，作为后续识别「推翻 / 加深 / 新增」增量的唯一对照基准。

## 1. 最核心的 5 个先验认知与做法假设

1. **「套壳换皮」假设**：市面上大多数标榜「16+ 行业 Dashboard」的 shadcn 模板套件，本质上是同一套模板（顶部 4 张等宽 KPI 卡片 + 中段 1 张 Recharts 面积/柱状图 + 底部 1 张 TanStack 订单/客户表格）替换行业英文文案、模拟数字和几张图标，各行业看板之间在信息架构和二维栅格拓扑上并无本质分化。
2. **默认 Zinc 灰阶与无个性化 Token 假设**：shadcn/ui 衍生模板通常直接沿用官方默认的 Neutral/Zinc 灰阶、`1px solid` 细线卡片、大面积纯白留白以及 Recharts 默认 5 色调色盘，很少在密度体系、语义色彩分工或暗色层次上做深度重构。
3. **单一原语绑定假设**：受 shadcn/ui 历史惯性影响，此类套件底层多半强绑定 Radix UI 原语与 Tailwind v3 配置体系，较难平滑迁移到其他原语（如 Base UI）或非 React 技术栈。
4. **统一 12 列等宽栅格与均等密度假设**：页面主区普遍按 `grid-cols-12` 均等排布，桌面端保持宽松卡片内边距（`p-6` / `gap-6`）与大字体数字展示，缺乏针对高密度业务（如监控、排班、资产行情、流水对账）和低密度引导业务（如课程、房源展示）的差异化密度档位。
5. **展示型 Demo 偏科与 B2B 生产力短板假设**：此类商业 UI Kit 强于视觉首屏与截图美感，但在真实企业中后台刚需（多维复杂筛选栏、高密度定宽表格操作、大数据量状态流、表单联动、极端长文本/CJK 文本溢出防护、键盘快捷键与无障碍细节）上往往偏弱，甚至存在部分功能停留在静态展示层的问题。

## 2. 最有把握的 3 个基线事实

1. **技术底座**：基于 Next.js、React、TypeScript、Tailwind CSS 与 shadcn/ui 构建，表格与图表生态常规围绕 TanStack Table 与 Recharts 组织。
2. **作者与发行主体**：由 Bundui / Toby Belhome（`@TobyBelhome`）开发维护，域名 `shadcnuikit.com`。
3. **开源与商业分层模式**：存在 MIT 开源的免费仓库（`bundui/shadcn-ui-kit`，含一套免费 `/admin` dashboard 与基础组件/Registry），同时通过官网 Pro 授权提供完整的多行业 Dashboard 矩阵与 Web 应用页面。

## 3. 明确不确定的 3 个关键问题

1. **行业布局分化度**：`shadcnuikit.com` 的 18 个行业 Dashboard（尤其是较新的 `ai-analytics`、`workflow-automation`、`logistics`、`hospital-management`、`hotel`、`real-estate`）究竟是「4 KPI + 1 图 + 1 表」的微调，还是针对行业核心工作流真正设计了不同的首屏锚点、非对称栅格配比与专属 Widget？
2. **双原语与主题架构细节**：`bundui/shadcn-ui-kit` 宣称同时支持 Radix UI 与 Base UI、且官网具备 Theme Customizer 与 MCP 服务，其在代码架构、CSS 变量层级与组件封装上究竟是如何组织并规避重复的？
3. **真实评价与迁移代价**：社区与真实付费/开源用户在 GitHub Issues、Reddit 等渠道对它的正面认可与负面槽点（例如代码质量、更新频率、Free vs Pro 落差、响应式/暗色/性能问题）具体集中在哪里？哪些模式适合抽离为跨框架设计资产，哪些必须被 Vue + Element Plus + 宿主品牌体系拦截改写？

## 4. 大众/开发者对这类项目最常见的一句话印象

> 「长得非常干净高级的 Next.js + Tailwind + shadcn 后台模板集合，用来抄布局、做 SaaS 原型或快速交差很好用，但多行业模板多半是换皮换数据的演示壳子。」
