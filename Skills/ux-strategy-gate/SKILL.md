---
name: ux-strategy-gate
description: "明确要求 UX 策略、立项评估、减法评审、交互取舍、多设计方案仲裁、前端边界专项核查、系统性 UI/UX 评审/设计系统梳理/精修整改，或点名 Impeccable 命令及对应 UI/UX 专项任务时使用；默认强制以多 Skill 圆桌会议（/swarm 独立子代理 + 公共辩论区、发言以「我认为」开头、实质定稿与改动由各入席 Skill 逐席投票）协同评审，默认只读不改代码。"
---

# UX 策略与评审

每次使用本 Skill 都默认召开**多 Skill 圆桌会议**：按场景动态选 **3–5 个互补 Skill**（含主持席 `ux-strategy-gate`）入席，不再由单个 Skill 单点处理。局部/单点问题走**简版圆桌**，系统性/整页/复杂争议走**标准圆桌**；两档都必须执行同一套 `我认为` 发言规则与逐席投票规则。完整流程见 [多 Skill 圆桌会议协议](references/multi-skill-roundtable.md)，技能能力与场景组局见 [能力表](references/design-skill-roster.md)。

需要前端生产审查、UI 用例走查、前端转 UE 或界面文案设计/审查时，按场景选入 `badgoods-ui-quality-framework` 作为圆桌质量验证与交付文档席位（详见能力表）。

- **执行形态（/swarm）**：默认用 `/swarm` 落地——主持席为协调者，每个入选 Skill 为 1 个独立子代理 worker，`/swarm` 公共消息板为唯一辩论与通信区；禁止主持席在单上下文假扮多个 Skill。
- **议事规则 1（发言口令）**：所有入席 Skill 在会议公开发言（Round 1 陈述、质询、回应、动议、修正、投票）正文必须以「我认为 ……」开头；主持席程序性通知可标 `[主持]` 除外，其作为席位发表实质观点或投票时同样必须遵守。
- **议事规则 2（投票定稿）**：凡涉及实质性方案的定稿和改动（方向选择、P0/P1 必改项、Cut/Fix List、推荐整改方案、最终决议包及其修改），都必须由全部入席 Skill 逐席投票决定；每席 1 票，正式通过需达到全体入席 Skill 的严格多数且不触犯 L1–L3 红线。主持席无单方定稿权；未达多数或平票须复议或提交用户裁决，严禁单个 Skill 单方面决定。
- **人物视角自动入席**：`feizhizhang-perspective`、`emilkowal-perspective` 等人物视角 Skill 按场景匹配自动入席，不再要求用户点名；入席后统一使用**第三人称专业分析模式**，不角色扮演、不输出套话免责声明。
- **默认只读**：圆桌只做只读评审并输出决议，不改业务代码、文件或配置；仅用户明确授权落地后才进入下游执行；存量删减、云端契约、未点名页面与新增依赖仍标 `[需用户确认]`。若 `/swarm` 不可用或有效席位不足 3，必须显式标注降级，不得冒充完整圆桌。

模式 B1–B5 决定本局主任务类型与专业交付重点；无论命中哪个模式都进入圆桌流程（简版或标准按复杂度选择）。

| 模式 | 触发信号 | 立即读取（按需加载，不通读） | 核心交付物 |
| :--- | :--- | :--- | :--- |
| **模式 B1：立项/需求前检** | “值不值得做、做什么、怕拍脑袋、怎么低成本验证、如何形成留存闭环” | [product-discovery-gate.md](references/product-discovery-gate.md) | 四风险门槛核查 + Opportunity Assessment 7 问 + 假说与实验保真阶梯 + 伦理封顶校验 |
| **模式 B2：减法与二元评审** | “乔布斯式评审、太复杂/功能太多、砍需求、全链路背面（404/空态/错态/退订）” | [jobs-subtraction-review.md](references/jobs-subtraction-review.md) | `INSANELY GREAT / NOT DONE` 二元裁决 + `Steps-to-value` + 强制 `Cut list` / `Fix list` / `Back of the fence` |
| **模式 B3：冲突仲裁与微交互** | “简洁 vs 灵活、确认弹窗 vs Undo、加载转圈闪烁、国际化/RTL 语义踩坑” | [ux-conflicts-and-microinteractions.md](references/ux-conflicts-and-microinteractions.md) | 5 大冲突 **Both-And 解法** + 延迟毫秒阶梯（`<100ms / <300ms / 1–5s`）+ 跨文化检查 |
| **模式 B4：工程红线与边缘契约** | “状态选型、5 态完备、IME 回车误提交、表单保值、大数据图表、WCAG 2.2 AA、扒参考站 Token” | [frontend-edge-contracts.md](references/frontend-edge-contracts.md) | 200 行/3 层红线 + 6 级状态梯 + IME/表单/地图/25 类图表阈值 + 外站 Token 物理隔离提取 |
| **模式 B5：全链路评审与精修（Impeccable 能力路由）** | “全面检查所有 UI/UX、设计评审/技术审计、设计系统梳理、精修整改、文案/布局/排版/配色/动效/无障碍/性能/响应式专项、截前后对比图验收” | [impeccable-workflow.md](references/impeccable-workflow.md) → 按需读取已安装的 `impeccable` 真源命令参考 | 模式与平台定界 + 独立评审（Nielsen 10 `/40`）或技术审计（5 维 `/20`）+ 分级发现 `F1..`（P0–P3）+ `[需用户确认]` 边界 + 阶段 0 `DESIGN.md`/Token + 分包整改与前后对比验收计划 |

1. **强制圆桌与真源零拷贝**：`ux-strategy-gate` 只维护圆桌编排、路由与议事规则；每个入席 Skill 的独立 worker 按需探测并直读自身真源，严禁复制上游正文、脚本或品牌，也不得修改其他 Skill 目录。Impeccable 命令能力按用户任务路由，遵循 [Impeccable 指令路由与任务前缀](references/impeccable-command-routing.md)：显式命令优先于意图推断，裸 `/impeccable` / 推荐请求只提供建议、不自动执行；`impeccable` 入席时由其独立 worker 执行，未入席时主持席只可按路由参考提供建议或显式降级。
2. **五级权威阶梯与默认只读**：冲突审查与资格校验顺序严格为 **`L1 用户指令与存量功能零丢失 > L2 宿主 DESIGN.md/Token 体系 > L3 无障碍/IME/5 态/动效硬事故等工程底线 > L4 产品意图与 IA > L5 视觉美学与手感`**。L1–L3 为硬闸门（违反则不得进入通过表决），L4–L5 为辩论权重与参考；合规范围内的实质定稿按各入席 Skill 逐席投票决定，主持席无单方决定权。默认只读评审不改业务代码；涉及存量真实业务功能删减、云端数据契约/后端接口变更、未点名页面或新增依赖的改动必标 `[需用户确认]`。
3. **实证优先与只用项目既有验证工具**：严禁凭脑补放行视觉或交互结论（未实机验证须明示）；绝不擅自安装新的测试/Lint/无头浏览器依赖；自动化扫描（如 `axe-core`）不等于读屏实测，未用 VoiceOver/NVDA 实测项一律标 `manual`。Web 平台可用 `impeccable detect`/`shot`；Native 或小程序等非 Web 容器按平台降级（A-only / 源码+模拟器实拍+运行时探针），不假装 detector 已运行。
4. **可视化对比与下游接力闭环**：决议落地只向下游主控 Skill（`oil-ui-pro` / `impeccable` / `gemini-frontend-design` / `oil-art-landing` / `prototype` / `oil-motion-effect` / `badgoods-ui-quality-framework` 的前端审查/走查/UE/文案质量验证）交接**经投票通过的决议包**。整页多方向对比默认走 `oil-ui-pro` → `oil-explorer-annotate` 增强标注 → 宿主内置评审壳预览；代码落地后衔接 `oil-motion-effect`（有动效时 `motion_check.mjs` 清零 `✗`）与 `web-design-guidelines`（`file:line` 终检）及存量零回退核对。
5. **阶段 0 规范 + 分包整改闭环（授权落地时）**：评审后若用户授权直接整改，先落 `DESIGN.md`（已有文件不静默覆盖，先展示并确认 refresh/overwrite/merge）与语义 Token/全局底线，再按主题拆包（阶段 1–3 / 包 A、B…）；每包按「修改前基线截图 → 修改 → 项目门禁/单测 → 实机编译截图 + 运行时探针 → 前后对比图」验收，禁止一次性大重构或暗删存量入口。
