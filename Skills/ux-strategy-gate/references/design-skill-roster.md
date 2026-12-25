# 本地设计 Skills 能力图谱、动态组局与盲区互捉矩阵

> 按需直读命中技能的原始 SKILL.md。本表提供能力线索和已知盲区。正式圆桌按[协议](multi-skill-roundtable.md)另行组织。

## 一、真源解析与零拷贝加载纪律

1. **按顺序动态探测真源（不写死本机专属绝对路径）**：
   - 优先级 1：当前工作区 `.agents/skills/<skill>/SKILL.md`
   - 优先级 2：`~/.agents/skills/<skill>/SKILL.md`
   - 优先级 3：宿主技能目录或环境变量指定的技能根目录（动态探测）
2. 只读取任务需要的技能及参考。普通评审按证据选择视角。高风险、专业分歧或规定的独立评审使用真实独立上下文。
3. 缺失时说明实际可用能力与未验证范围。正式圆桌缺少必要席位时按协议处理。
4. 人物视角按场景选择，采用第三人称专业分析。
5. 仅正式圆桌按协议逐席表决。专项审查的独立性与项目验收要求分别核实。

## 二、设计 Skills 全景能力与已知盲区档案

### A. 策略、减法与底线（正式圆桌时兼任主持）

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `ux-strategy-gate` | `~/.agents/skills/ux-strategy-gate/` | 圆桌主持/议程/规则校验与逐席计票（1 票，无单方定稿权）；立项四风险与验证闸门、乔布斯二元减法（`Cut list` / `Steps-to-value` / `Back of the fence`）、5 大 UX 冲突 Both-And、感知延迟阶梯、5 态 / WCAG 2.2 AA / IME / 表单保值 / 地图 / 25 类图表阈值 | 不做视觉美学定调、品牌配色、字排与具体动效曲线 |

### B. 视觉架构、评审与多方向探索引擎

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `oil-ui-pro` | `~/.agents/skills/oil-ui-pro/` | 领域骨架（说服/工作区/内容浏览/游玩）、存量诊断与改造、3 方向同屏 HTML 对比（`style-explorer.html`）、`DESIGN.md` 治理、真实截图盲审与 UX 风险探针 | 常规路径单兵运行，不替代上游立项验证或底层 IME/状态机契约 |
| `impeccable` | `~/.agents/skills/impeccable/`（动态探测） | 4 页面模式、Nielsen 10 项启发式定量评分（`/40`）+ 角色红旗 + `detect` 扫描、20+ 专项精修命令；圆桌中可作为独立席位入席并承担 B5 命令路由（按任务类型路由到命令真源、按需读取 reference、注入 `[Impeccable route]` 任务前缀，见 `references/impeccable-command-routing.md`） | 独立运行时自成闭环指令流；存量项目须额外受宿主 `DESIGN.md`、Scope Lock 与圆桌投票约束 |
| `gemini-frontend-design` | `~/.agents/skills/gemini-frontend-design/` | 0→1 独立网站与 Web App 视觉定调、破除千篇一律配色、2 字体/3 档正文字号纪律、按格式选首屏（工具直进内容；品牌页弃 50/50 模板）、清理眉标/装饰假胶囊/按钮墙/嵌套卡盒 | 偏 0→1 独立站点，重型 B 端存量系统不可拿“禁一切胶囊”误杀合法业务状态徽章 |
| `oil-art-landing` | `~/.agents/skills/oil-art-landing/` | 艺术感品牌官网与多屏落地页：50 套非日常艺术媒介锚点、0 积分 3 方向预览、星型 `--ref` 分屏出图与透明前景遮挡交接包 | 仅用于艺术感官网/落地页视觉稿，不用于后台工作台或直接写业务代码 |
| `oil-explorer-annotate` | `~/.agents/skills/oil-explorer-annotate/` | `oil-ui-pro` 对比页非侵入式后处理：精准高亮框、Before/After Tooltip、跨方案同区联动、`1–9` 导览 | 仅做对比页标注增强，不参与设计策略决策；严禁改动 `oil-ui-pro` 源码 |
| `prototype` | `~/.agents/skills/prototype/` | 单一高杠杆 UI 部件发散：按命名轴线构建 3–5 个真差异可交互变体 + 零动画切换器（`PICKER.md`） | 每次只聚焦一个组件/局部，不处理全站信息架构或整页改版 |

### C. 专项领域与大师视角顾问

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `feizhizhang-perspective` | `~/.agents/skills/feizhizhang-perspective/`（含 `DESIGN.md` 几何与空间契约：默认值、禁区与验收判据） | 存量 Scope Lock、先剥特效去 AI 味、离散刻度（`4/8/12/16/24/32`）、同心圆角 `max(0, R_out - pad - border)`、光学内容对齐、负逻辑外边距保热区、多层语义间距、深色 4 步校准、预测锥与两段式侧栏收起 | 重型 B 端宽表与深层级权限树覆盖弱；浅色次文易掉下 `4.5:1` AA；0→1 暖灰预设不可覆写宿主 Token；`overflow: hidden` 父级会裁切负边距热区；`width` 过渡易触发重排 |
| `emilkowal-perspective` | `~/.agents/skills/emilkowal-perspective/`（含 `DESIGN.md` 时间与手感契约：默认值、禁区与验收判据） | 品味差异化、Opinionated Defaults 砍配置开关、高频（`>100次/天`）与键盘 `0ms` 零动画减法、可打断 transition/spring 物理手感、非对称时间预算、隐形细节复利 | 深度 WAI-ARIA 读屏合规短板（如 Toast `role="status"`）；重度 B2B 多表 IA；极端跨端 iOS Safari 键盘边界 |
| `shadcnuikit-dashboard-framework` | `~/.agents/skills/shadcnuikit-dashboard-framework/`（含 `DESIGN.md` 栅格与密度契约：默认值、禁区与验收判据） | 对象驱动首屏（拒默认 4-KPI）、非对称栅格与纵切平齐（`8:4`/`7:5`/`3:2`/`4:3`）、4 档卡片内边距、标题降权 + `tabular-nums` 两档数字、窄卡 `Progress` 替复杂图、Action-First、单页溢出为多页子路由簇、企业跨栈三道清洗闸门 | 展示型模板存在假交互空回调；`1024px` 侧栏不折叠；冗余 `CardDescription` 副标题；灰阶图表 `.dark` 未反转；CJK 截断与高密度宽表短板 |
| `kubai-perspective`（枯白啃设计 / Kubai） | `~/.agents/skills/kubai-perspective/`（含 `DESIGN.md` 材质与分隔契约：默认值、禁区与验收判据；若本机未安装该独立 Skill，可直接用 `ux-strategy-gate/references/kubai-design-craft-review.md` 模式 B6 承担同等视角） | Design Engineer 质感诊断（Keep my look 清 Token drift 而非盲目换肤）、rule/effect 配额分离、最弱分隔阶梯与固定四角、五层中性灰拟物与 6 层液态玻璃材质参数、物理语义动效（禁 `sx/sy` 压线宽、共享元素原路收回）、300/500ms 与整圈停止、意图驱动悬停热启动与安全三角 | 液态玻璃/冲击波/镭射卡等材质效果 GPU 与合成层开销大（作者极少给低端机帧率基准）；几何光学公式对 B 端高密度宽表与 4.5:1 浅灰字需额外护栏；装饰感与极简效率本身存在张力；其规则仓库 `vibedesign-skills` 未附 LICENSE 不可整段搬源码 |
| `cuvii-perspective`（Cuvii / @thecuvii） | `~/.agents/skills/cuvii-perspective/`（含 `DESIGN.md` 排版契约：默认值、禁区与验收探针） | 排版与页面结构优先：层级只用两个杠杆（样式 + 空间），标题上 `22px`／下 `6px`、组内 `4px`／组间 `24px`；反分隔线并写进 `AGENTS.md` 禁令；x-height 对齐（16px Inter `8.7px` vs Halant `7.3px`）、行宽 `45–65ch`、大字号 `1.06` 行高配 `-0.03em`；密排界面 1px 级字号阶梯（`11/13/14/15`）；字体加载 CLS（`size-adjust`／`subset`／`unicode-range`）；设计系统与工具型高密度界面、创意编程与动效复刻；交付物先写「做不到什么」 | 方法论只写到排版一章，Motion／Color／Components 仍是占位页，故颜色、图标、动效配额无一手依据；无长访谈、无第三方独立评测；中文长文语料薄（规则多为英文排版语境，中文标点与全角字宽需另算）；原生端排版、B 端宽表、WCAG 系统合规未覆盖；「装饰配额」只有「按载体分区」这一句，无可计算公式 |

### D. 动效、代码规范与技术栈终检

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `oil-motion-effect` | `~/.agents/skills/oil-motion-effect/` | 原生 CSS 定制 `cubic-bezier`（防零初速弹簧发闷）、6 条工程避坑配方、`motion_check.mjs` 自动体检（`✗ = 0`）与 10× 慢放逐帧核查 | 不负责静态视觉排版与产品减法 |
| `web-design-guidelines` | `~/.agents/skills/web-design-guidelines/` | Web Interface Guidelines 源码级合规检查，输出紧凑 `file:line` 缺陷清单 | 偏代码静态审查，不替代真机看图与业务流程走查 |
| `shadcn-vue` | `~/.agents/skills/shadcn-vue/` | Vue + `shadcn-vue` 组件检索、registry、presets 与样式组合 | 仅在命中 `components.json` / Vue 技术栈时适用 |

### E. 前端交付质量与验证（BadGoods 主题框架）

| Skill | 真源位置 | 核心专长（上桌价值） | 已知盲区（供 Round 2 互捉） |
| :--- | :--- | :--- | :--- |
| `badgoods-ui-quality-framework` | `~/.agents/skills/badgoods-ui-quality-framework/` | 前端生产审查（quick/full、`audit.json` 覆盖台账、FND P0–P3/复验）、UI 用例走查（五态/归因/截图证据）、前端转 UE（HTML 地图/`ue-spec`/隐私脱敏）、界面文案策略卡与 AI 味审查；统一「定界—证据—台账—验收—交付」方法 | 源仓库无开放许可证（仅本地试用/需确认授权）；4 源 Skill 缺端到端系统验证；默认只读/文档交付，不能替代真实浏览器/Playwright/Figma 执行；不覆盖性能压测、安全渗透、后端实现证明；需防把 quick/部分审查当完整/上线就绪 |

## 三、6 类场景的技能选择

| 场景 | 互补视角候选 | 按需补充 | 下游落地与验收 |
| :--- | :--- | :--- | :--- |
| **1. B 端后台 / Dashboard / 工作台优化** | `ux-strategy-gate`（含 B6 去 drift 与弱分隔）+ `shadcnuikit-dashboard-framework` + `feizhizhang-perspective` + `oil-ui-pro` | `kubai-perspective`（控件选型、意图时序、按压质感；禁用其重材质效果进宽表）、`impeccable`（Operate 定量启发式）、`cuvii-perspective`（排版层级用空间替线条、标题上 22px／下 6px、组内 4px／组间 24px、1px 级字号阶梯、行宽与行高分档）、`badgoods-ui-quality-framework`（前端审查/UI 走查）、`shadcn-vue`（Vue 栈） | 对比：`oil-ui-pro` + `oil-explorer-annotate` + 评审壳；终检：`web-design-guidelines` |
| **2. 存量 Web App / 业务页全面体验升级** | `ux-strategy-gate` + `impeccable` + `feizhizhang-perspective` + `oil-ui-pro` | `emilkowal-perspective`（高频手感）、`cuvii-perspective`（间距替线条、字号与行宽重排、字体加载 CLS）、`badgoods-ui-quality-framework`（前端审查/UE/文案）、`web-design-guidelines` | 落地：经授权后 `oil-ui-pro` / B5 分包；动效：`oil-motion-effect`；终检：`web-design-guidelines` |
| **3. 品牌官网 / 营销落地页 / 0→1 新站** | `ux-strategy-gate` + `gemini-frontend-design` + `oil-ui-pro` | `oil-art-landing`（艺术感视觉稿）、`oil-motion-effect`（滚动叙事）、`cuvii-perspective`（标题断行 balance／pretty、字宽度量与字体子集）、`impeccable`、`badgoods-ui-quality-framework`（界面文案/UE/走查） | 探索：`oil-art-landing` → `oil-ui-pro` + `oil-explorer-annotate`；终检：`oil-motion-effect` + `web-design-guidelines` |
| **4. 单组件 / 微交互 / 动效手感打磨** | `ux-strategy-gate`（B3 + B6）+ `emilkowal-perspective` + `kubai-perspective`（意图时序/物理因果/材质五层） + `feizhizhang-perspective` + `oil-motion-effect` | `prototype`（需 3–5 套真异构交互变体挑款）、`impeccable`、`badgoods-ui-quality-framework`（前端审查/文案/走查） | 挑款：`prototype`；实机体检：`oil-motion-effect`（`motion_check.mjs`）；终检：`web-design-guidelines` |
| **5. 需求立项 / 改版方向争议 / 方案多选一** | `ux-strategy-gate` + `oil-ui-pro` + 场景领域席（按页面选择：看板 `shadcnuikit-dashboard-framework` / 存量工作台 `feizhizhang-perspective` / 官网 `gemini-frontend-design`） | `impeccable`、`emilkowal-perspective`、`badgoods-ui-quality-framework`（前端审查/UE/走查） | 纸面僵局或表决未决 → **Demo Derby**（`oil-ui-pro` + `oil-explorer-annotate` 或 `prototype`）交用户裁决 |
| **6. 单点策略或工程问题** | 直接检查问题与反例 | 按需引入前端、可用性或视觉复核 | 核对关联场景，项目明确要求时先走简版圆桌 |

> 表中组合供按需选择。正式圆桌的席位、表决与复审条件见[圆桌协议](multi-skill-roundtable.md)。

## 四、跨技能分歧与盲区对照

| 碰撞双方 | 典型冲突 / 盲区雷点 | 标准仲裁方向（仍须经圆桌投票） |
| :--- | :--- | :--- |
| `ux-strategy-gate`（Jobs `Cut list`）× `feizhizhang`（Scope Lock）/ 存量红线 | 极简减法想砍入口/配置，但存量业务要求功能、筛选、快捷键与权限零丢失 | 区分**视觉降噪/渐进披露**（直接落地）与**真实业务功能删减**（标 `[需用户确认]`，禁暗删） |
| `emilkowal`（Toast 堆叠 / Cohesion 破例）× `ux-strategy-gate` / `web-design-guidelines` | 优雅浮层动效漏 WAI-ARIA 读屏播报，或在 `<300ms` 放反馈、用 Toast 替代就地反馈 | 能就地改变触发元素就不弹 Toast；若用浮层必补齐 `role`/`aria-live` 与 `Escape`/焦点闭环 |
| `shadcnuikit`（灰阶模板 / `CardDescription`）× 宿主 `DESIGN.md` / 企业 B 端 | 照搬灰阶色板、105 条冗余副标题、暗色未反转图表与 `1024px` 挤压侧栏 | 只借对象驱动拓扑与非对称配比，强制过**三道跨栈清洗闸门**，颜色与密度服从宿主 Token |
| `feizhizhang`（负边距热区 / 同心圆角 / 浅灰次文）× `ux-strategy-gate` / `impeccable` | 父容器 `overflow: hidden` 裁掉 `-8px` 热区；紧凑卡 `R_out - pad` 归零；浅灰次文低于 `4.5:1` | 核查父容器 `overflow` 并保住 WCAG 2.2 AA `24×24px` 热区与 `4.5:1` 对比度；紧凑卡设最小圆角保底 |
| `feizhizhang`（侧栏折叠 / `view-transition-name`）× `oil-motion-effect` | 宽表页直接过渡 `width` 触发 Layout 重排；动态菜单同帧重名 `view-transition-name` 静默失效 | 大容器禁用 `width` 过渡，改用 `oil-motion-effect` 定宽裁切/`transform`/`clip-path` 配方并确保命名唯一 |
| `gemini-frontend-design`（去一切装饰胶囊）× B 端工作台（`shadcnuikit` / `oil-ui-pro`） | 把营销页“零徽章/零眉标”一刀切套进数据表，误删合法状态标识 | 营销区块/卡片清零装饰性假标签；数据表与业务终态保留低噪 `6px` 语义圆点或合规状态徽章（配图标+文字） |
| `oil-ui-pro` / `oil-art-landing`（视觉叙事）× `ux-strategy-gate`（MobileMe 承诺对齐） | 首屏视觉惊艳但压挤核心任务，或用 3 行假数据掩盖真实脏数据/空错态崩溃 | 视觉服从页面模式（Operate/Read 直进内容）；必须用真实脏数据、长文本与 5 态做压力核验 |
| `kubai`（物理材质/液态玻璃/冲击波/翻书卡）× `feizhizhang` / B2 减法（极简去装饰） | 一方主张用折射、按压下沉与材质微动效给产品记忆点，另一方主张先剥光渐变特效保纯扁平秩序；叠加 B 端宽表与高频扫读时易互相否定 | 按「rule 常查 / effect 按需」切分：圆角递进、意图延时、最弱分隔等 rule 可直接共识落地；液态玻璃/冲击波/翻书等 effect 只在低频仪式或特定内容隐喻节点使用，高频 B 端阅读与宽表默认纯色+克制按压反馈；最终由圆桌逐席投票决定 |
| `kubai`（拟物按压 / 错位位移 1px / 图标 `nudge` 偏移）× `ux-strategy-gate` B4（028 布局偏移 / 基线对齐） | 为做出按压缩进感或光学居中而改动外框尺寸、高度或让图标偏离网格，导致邻排按钮跳动或宽表基线错位 | 按压位移只用 `transform: translateY(1px)` 或内阴影视觉下沉，外框占位尺寸与文字宽度永远不变；图标光学偏移只在图标画布内部做，不破坏表格外框对齐 |
| 任意两席方向僵局 × `ux-strategy-gate`（反缝合铁律） | 两套互斥布局/交互各有强理，试图各取一半折衷 | 先按圆桌公开辩论与逐项投票收敛；仍未达严格多数时转 **Demo Derby** 产出真数据可视化对比交用户裁决；严禁主持席或单个 Skill 强行缝合/拍板 |
| `badgoods-ui-quality-framework`（全量台账/逐页取证） × `ux-strategy-gate` / `oil-ui-pro`（快速迭代/局部改版） | 全量台账与逐页走查拉长周期；quick/冒烟又可能被误当完整覆盖或上线就绪 | 按任务选 quick/smoke 或 full/标准并显式标注未覆盖/未验证；证据不足不冒充实测；正式圆桌中的实质验收结论须逐席投票 |
| `cuvii`（禁分隔线 / 全删连线）× `feizhizhang`（最弱分隔阶梯 / 外框）/ 宿主 `DESIGN.md` | cuvii 主张删线、用组内 `4px` 对组间 `24px` 重建分组；feizhizhang 要求按「留白→细线→底色→外框」取最弱**有效**分隔，可拖拽/单选/独立对象仍需要外框 | 可归组的设置项先删线做间距分组；宽表、可拖拽卡、危险操作区保留一条最弱线或外框；执行「禁 divider」前先确认宿主 `DESIGN.md` 与真实内容能否归组，不能归组的不得硬删 |
| `cuvii`（英文排版口径：`45–65ch`、x-height 对齐、`1.06` 行高）× 中文 / CJK 高密度界面 | cuvii 本人声明这些规则多为英文语境；`ch` 由 Inter 字宽推得，中文全角字宽、标点挤压与逐字断行会改变每行字数与观感 | 中文界面把行宽换成字数区间（约 `30–40` 字/行）并按 CJK 字宽重算，标题行高与字距单独标定；不直接搬 `45–65ch` 与 `-0.03em` |
