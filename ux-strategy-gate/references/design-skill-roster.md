# 本地设计 Skills 能力图谱、动态组局与盲区互捉矩阵

> 本文件只维护路由索引、互补分工与已知盲区，**严禁复制任何上游 Skill 正文**；实际评审与落地一律按需直读各 Skill 真源 `SKILL.md`。所有场景均纳入多 Skill 圆桌会议协议（`references/multi-skill-roundtable.md`）。

## 一、真源解析与零拷贝加载纪律

1. **按顺序动态探测真源（不写死本机专属绝对路径）**：
   - 优先级 1：当前工作区 `.agents/skills/<skill>/SKILL.md`
   - 优先级 2：`~/.agents/skills/<skill>/SKILL.md`
   - 优先级 3：`~/.config/magpie/library/skills/<skill>/SKILL.md`（或通过 `magpie-skills` 路由索引定位）
2. **只读本局席位，拒绝全量吞吐**：每局按场景动态选 **3–5 个互补席位（含主持席 `ux-strategy-gate`）**，不启动全量技能名单；每个席位由 `/swarm` 中 1 个独立 worker 承担，只读自己对应的 1 份 `SKILL.md`（及命中参考），主 Agent 不把全部设计 Skills 一次读入主上下文。
3. **缺失显式降级**：若某推荐席位在当前设备未安装，自动由主持席按其核心视角简要补位或跳过，并在决议报告元数据中标注 `已跳过（未安装）`，严禁假称已调用；有效席位不足 3 席时标 `⚠️ DEGRADED: 有效席位不足 3`，不得冒充正式圆桌表决。
4. **人物视角自动入席纪律**：`feizhizhang-perspective`、`emilkowal-perspective` 等人物视角 Skill 随场景匹配**自动入席**，不再要求用户点名；入席后必须在派发指令中显式指定 **「第三人称专业分析模式，不角色扮演、不输出套话免责声明」**，直接提取其心智模型、启发式、反例与边界盲区。
5. **会议与表决纪律**：所有入席 Skill 在会议中公开发言时，正文统一以「我认为 ……」开头；凡涉及实质性方案的定稿与改动，都必须由全体入席 Skill 逐席投票（1 席 1 票、全体严格多数）决定，主持席无单方定稿权。

## 二、设计 Skills 全景能力与已知盲区档案

### A. 策略、减法与底线中枢（默认主持、规则与计票席，1 席 1 票，无单方定稿权）

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `ux-strategy-gate` | `~/.agents/skills/ux-strategy-gate/` | 圆桌主持/议程/规则校验与逐席计票（1 票，无单方定稿权）；立项四风险与验证闸门、乔布斯二元减法（`Cut list` / `Steps-to-value` / `Back of the fence`）、5 大 UX 冲突 Both-And、感知延迟阶梯、5 态 / WCAG 2.2 AA / IME / 表单保值 / 地图 / 25 类图表阈值 | 不做视觉美学定调、品牌配色、字排与具体动效曲线 |

### B. 视觉架构、评审与多方向探索引擎

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `oil-ui-pro` | `~/.config/magpie/library/skills/oil-ui-pro/` | 领域骨架（说服/工作区/内容浏览/游玩）、存量诊断与改造、3 方向同屏 HTML 对比（`style-explorer.html`）、`DESIGN.md` 治理、真实截图盲审与 UX 风险探针 | 常规路径单兵运行，不替代上游立项验证或底层 IME/状态机契约 |
| `impeccable` | `~/.agents/skills/impeccable/`（动态探测） | 4 页面模式、Nielsen 10 项启发式定量评分（`/40`）+ 角色红旗 + `detect` 扫描、20+ 专项精修命令；圆桌中可作为独立席位入席并承担 B5 命令路由（按任务类型路由到命令真源、按需读取 reference、注入 `[Impeccable route]` 任务前缀，见 `references/impeccable-command-routing.md`） | 独立运行时自成闭环指令流；存量项目须额外受宿主 `DESIGN.md`、Scope Lock 与圆桌投票约束 |
| `gemini-frontend-design` | `~/.agents/skills/gemini-frontend-design/` | 0→1 独立网站与 Web App 视觉定调、破除千篇一律配色、2 字体/3 档正文字号纪律、按格式选首屏（工具直进内容；品牌页弃 50/50 模板）、清理眉标/装饰假胶囊/按钮墙/嵌套卡盒 | 偏 0→1 独立站点，重型 B 端存量系统不可拿“禁一切胶囊”误杀合法业务状态徽章 |
| `oil-art-landing` | `~/.config/magpie/library/skills/oil-art-landing/` | 艺术感品牌官网与多屏落地页：50 套非日常艺术媒介锚点、0 积分 3 方向预览、星型 `--ref` 分屏出图与透明前景遮挡交接包 | 仅用于艺术感官网/落地页视觉稿，不用于后台工作台或直接写业务代码 |
| `oil-explorer-annotate` | `~/.config/magpie/library/skills/oil-explorer-annotate/` | `oil-ui-pro` 对比页非侵入式后处理：精准高亮框、Before/After Tooltip、跨方案同区联动、`1–9` 导览 | 仅做对比页标注增强，不参与设计策略决策；严禁改动 `oil-ui-pro` 源码 |
| `prototype` | `~/.config/magpie/library/skills/prototype/` | 单一高杠杆 UI 部件发散：按命名轴线构建 3–5 个真差异可交互变体 + 零动画切换器（`PICKER.md`） | 每次只聚焦一个组件/局部，不处理全站信息架构或整页改版 |

### C. 专项领域与大师视角顾问

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `feizhizhang-perspective` | `~/.agents/skills/feizhizhang-perspective/` | 存量 Scope Lock、先剥特效去 AI 味、离散刻度（`4/8/12/16/24/32`）、同心圆角 `max(0, R_out - pad - border)`、光学内容对齐、负逻辑外边距保热区、多层语义间距、深色 4 步校准、预测锥与两段式侧栏收起 | 重型 B 端宽表与深层级权限树覆盖弱；浅色次文易掉下 `4.5:1` AA；0→1 暖灰预设不可覆写宿主 Token；`overflow: hidden` 父级会裁切负边距热区；`width` 过渡易触发重排 |
| `emilkowal-perspective` | `~/.agents/skills/emilkowal-perspective/` | 品味差异化、Opinionated Defaults 砍配置开关、高频（`>100次/天`）与键盘 `0ms` 零动画减法、可打断 transition/spring 物理手感、非对称时间预算、隐形细节复利 | 深度 WAI-ARIA 读屏合规短板（如 Toast `role="status"`）；重度 B2B 多表 IA；极端跨端 iOS Safari 键盘边界 |
| `shadcnuikit-dashboard-framework` | `~/.agents/skills/shadcnuikit-dashboard-framework/` | 对象驱动首屏（拒默认 4-KPI）、非对称栅格与纵切平齐（`8:4`/`7:5`/`3:2`/`4:3`）、4 档卡片内边距、标题降权 + `tabular-nums` 两档数字、窄卡 `Progress` 替复杂图、Action-First、单页溢出为多页子路由簇、企业跨栈三道清洗闸门 | 展示型模板存在假交互空回调；`1024px` 侧栏不折叠；冗余 `CardDescription` 副标题；灰阶图表 `.dark` 未反转；CJK 截断与高密度宽表短板 |

### D. 动效、代码规范与技术栈终检

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `oil-motion-effect` | `~/.config/magpie/library/skills/oil-motion-effect/` | 原生 CSS 定制 `cubic-bezier`（防零初速弹簧发闷）、6 条工程避坑配方、`motion_check.mjs` 自动体检（`✗ = 0`）与 10× 慢放逐帧核查 | 不负责静态视觉排版与产品减法 |
| `web-design-guidelines` | `~/.config/magpie/library/skills/web-design-guidelines/` | Web Interface Guidelines 源码级合规检查，输出紧凑 `file:line` 缺陷清单 | 偏代码静态审查，不替代真机看图与业务流程走查 |
| `shadcn-vue` | `~/.config/magpie/library/skills/shadcn-vue/` | Vue + `shadcn-vue` 组件检索、registry、presets 与样式组合 | 仅在命中 `components.json` / Vue 技术栈时适用 |

### E. 前端交付质量与验证（BadGoods 主题框架）

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `badgoods-ui-quality-framework` | `~/.agents/skills/badgoods-ui-quality-framework/` | 前端生产审查（quick/full、`audit.json` 覆盖台账、FND P0–P3/复验）、UI 用例走查（五态/归因/截图证据）、前端转 UE（HTML 地图/`ue-spec`/隐私脱敏）、界面文案策略卡与 AI 味审查；统一「定界—证据—台账—验收—交付」方法 | 源仓库无开放许可证（仅本地试用/需确认授权）；4 源 Skill 缺端到端系统验证；默认只读/文档交付，不能替代真实浏览器/Playwright/Figma 执行；不覆盖性能压测、安全渗透、后端实现证明；需防把 quick/部分审查当完整/上线就绪 |

## 三、6 类场景动态组局表（强制圆桌，每局 3–5 席含主持席）

| 场景 | 默认参会席位（3–5 席，含主持席） | 按需加席（总数不超 5） | 下游落地与验收接棒（授权后） |
| :--- | :--- | :--- | :--- |
| **1. B 端后台 / Dashboard / 工作台优化** | `ux-strategy-gate` + `shadcnuikit-dashboard-framework` + `feizhizhang-perspective` + `oil-ui-pro` | `impeccable`（Operate 定量启发式）、`badgoods-ui-quality-framework`（前端审查/UI 走查）、`shadcn-vue`（Vue 栈） | 对比：`oil-ui-pro` + `oil-explorer-annotate` + 评审壳；终检：`web-design-guidelines` |
| **2. 存量 Web App / 业务页全面体验升级** | `ux-strategy-gate` + `impeccable` + `feizhizhang-perspective` + `oil-ui-pro` | `emilkowal-perspective`（高频手感）、`badgoods-ui-quality-framework`（前端审查/UE/文案）、`web-design-guidelines` | 落地：经授权后 `oil-ui-pro` / B5 分包；动效：`oil-motion-effect`；终检：`web-design-guidelines` |
| **3. 品牌官网 / 营销落地页 / 0→1 新站** | `ux-strategy-gate` + `gemini-frontend-design` + `oil-ui-pro` | `oil-art-landing`（艺术感视觉稿）、`oil-motion-effect`（滚动叙事）、`impeccable`、`badgoods-ui-quality-framework`（界面文案/UE/走查） | 探索：`oil-art-landing` → `oil-ui-pro` + `oil-explorer-annotate`；终检：`oil-motion-effect` + `web-design-guidelines` |
| **4. 单组件 / 微交互 / 动效手感打磨** | `ux-strategy-gate` + `emilkowal-perspective` + `feizhizhang-perspective` + `oil-motion-effect` | `prototype`（需 3–5 套真异构交互变体挑款）、`impeccable`、`badgoods-ui-quality-framework`（前端审查/文案/走查） | 挑款：`prototype`；实机体检：`oil-motion-effect`（`motion_check.mjs`）；终检：`web-design-guidelines` |
| **5. 需求立项 / 改版方向争议 / 方案多选一** | `ux-strategy-gate` + `oil-ui-pro` + 场景领域席（默认按页面补 1 席：看板 `shadcnuikit-dashboard-framework` / 存量工作台 `feizhizhang-perspective` / 官网 `gemini-frontend-design`） | `impeccable`、`emilkowal-perspective`、`badgoods-ui-quality-framework`（前端审查/UE/走查，按需补至 5 席） | 纸面僵局或表决未决 → **Demo Derby**（`oil-ui-pro` + `oil-explorer-annotate` 或 `prototype`）交用户裁决 |
| **6. 单点策略或工程问题** | **简版圆桌**：`ux-strategy-gate` + 按问题动态选 2 个互补席（例：`feizhizhang-perspective` + `web-design-guidelines`，或 `badgoods-ui-quality-framework` + `impeccable`；总 3–5 席） | 按需补第 4–5 互补席 | 仍执行「我认为」发言与逐项投票；发现跨层连锁问题升级标准圆桌 |

> 所有场景强制执行圆桌会议：按复杂度选「简版圆桌 / 标准圆桌」，但均须由 3–5 个独立 Skill worker 在 `/swarm` 公共板协同；所有公开发言以「我认为 ……」开头；任何实质性方案定稿/改动均须全体入席 Skill 逐席投票（严格多数）决定，单个 Skill 与主持席不得单方拍板。

## 四、高频跨 Skill 张力与盲区互捉对照表（Round 2 必查）

| 碰撞双方 | 典型冲突 / 盲区雷点 | 标准仲裁方向（仍须经圆桌投票） |
| :--- | :--- | :--- |
| `ux-strategy-gate`（Jobs `Cut list`）× `feizhizhang`（Scope Lock）/ 存量红线 | 极简减法想砍入口/配置，但存量业务要求功能、筛选、快捷键与权限零丢失 | 区分**视觉降噪/渐进披露**（直接落地）与**真实业务功能删减**（标 `[需用户确认]`，禁暗删） |
| `emilkowal`（Toast 堆叠 / Cohesion 破例）× `ux-strategy-gate` / `web-design-guidelines` | 优雅浮层动效漏 WAI-ARIA 读屏播报，或在 `<300ms` 放反馈、用 Toast 替代就地反馈 | 能就地改变触发元素就不弹 Toast；若用浮层必补齐 `role`/`aria-live` 与 `Escape`/焦点闭环 |
| `shadcnuikit`（灰阶模板 / `CardDescription`）× 宿主 `DESIGN.md` / 企业 B 端 | 照搬灰阶色板、105 条冗余副标题、暗色未反转图表与 `1024px` 挤压侧栏 | 只借对象驱动拓扑与非对称配比，强制过**三道跨栈清洗闸门**，颜色与密度服从宿主 Token |
| `feizhizhang`（负边距热区 / 同心圆角 / 浅灰次文）× `ux-strategy-gate` / `impeccable` | 父容器 `overflow: hidden` 裁掉 `-8px` 热区；紧凑卡 `R_out - pad` 归零；浅灰次文低于 `4.5:1` | 核查父容器 `overflow` 并保住 WCAG 2.2 AA `24×24px` 热区与 `4.5:1` 对比度；紧凑卡设最小圆角保底 |
| `feizhizhang`（侧栏折叠 / `view-transition-name`）× `oil-motion-effect` | 宽表页直接过渡 `width` 触发 Layout 重排；动态菜单同帧重名 `view-transition-name` 静默失效 | 大容器禁用 `width` 过渡，改用 `oil-motion-effect` 定宽裁切/`transform`/`clip-path` 配方并确保命名唯一 |
| `gemini-frontend-design`（去一切装饰胶囊）× B 端工作台（`shadcnuikit` / `oil-ui-pro`） | 把营销页“零徽章/零眉标”一刀切套进数据表，误删合法状态标识 | 营销区块/卡片清零装饰性假标签；数据表与业务终态保留低噪 `6px` 语义圆点或合规状态徽章（配图标+文字） |
| `oil-ui-pro` / `oil-art-landing`（视觉叙事）× `ux-strategy-gate`（MobileMe 承诺对齐） | 首屏视觉惊艳但压挤核心任务，或用 3 行假数据掩盖真实脏数据/空错态崩溃 | 视觉服从页面模式（Operate/Read 直进内容）；必须用真实脏数据、长文本与 5 态做压力核验 |
| 任意两席方向僵局 × `ux-strategy-gate`（反缝合铁律） | 两套互斥布局/交互各有强理，试图各取一半折衷 | 先按圆桌公开辩论与逐项投票收敛；仍未达严格多数时转 **Demo Derby** 产出真数据可视化对比交用户裁决；严禁主持席或单个 Skill 强行缝合/拍板 |
| `badgoods-ui-quality-framework`（全量台账/逐页取证） × `ux-strategy-gate` / `oil-ui-pro`（快速迭代/局部改版） | 全量台账与逐页走查拉长周期；quick/冒烟又可能被误当完整覆盖或上线就绪 | 按任务选 quick/smoke 或 full/标准并显式标注未覆盖/未验证；证据不足不冒充实测；实质验收结论仍需圆桌逐席投票 |
