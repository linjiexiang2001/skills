# Impeccable 能力路由与精修工作流（UX 策略与评审 · 模式 B5）

> 本文件只维护能力地图、路由编排与验收闭环，**不复制 `impeccable` 上游正文**。执行前按顺序动态探测真源并只读命中的 `SKILL.md` / `reference/*.md`：
> 1. `<workspace>/.agents/skills/impeccable/`
> 2. `~/.agents/skills/impeccable/`
> 3. 宿主技能目录或环境变量指定的技能根目录（动态探测）
> 若均不存在，显式降级为纯源码审查并标注 `已跳过（impeccable 未安装）`，严禁假称已调用。

## 一、定界（S0）

- **表面模式**：从被评审 surface 判定 `Persuade / Operate / Read / Experience`（不按整产品一刀切）。
- **平台**：`web` / `native`（`ios` / `android` / `adaptive`）/ 非 Web 容器（如微信小程序）。
- **授权**：默认只读评审不改代码；用户明确要求「直接改 / 落地 / 修复」才进入 S4–S6。
- **范围锁**：只改用户点名范围；未点名页面、存量业务控件/筛选排序/快捷键/权限门控零丢失；涉及删减、云端契约或后端筛选一律标 `[需用户确认]`。

## 二、Impeccable 五大能力域（提炼与路由）

| 能力域 | 对应命令 / 参考 | 在 B5 中的用途与产出 |
| :--- | :--- | :--- |
| **A. 定界与设计文档** | `shape` / `init` / `document` / `extract` / `foundations` | 需求访谈→确认 brief；`PRODUCT.md` 产品语境；从代码扫描生成 `DESIGN.md`（token frontmatter + 8 节规范，已有文件不静默覆盖）；把 3+ 次复用模式提炼为 token/组件；工程地基清单（secrets、tokens、reduced-motion、404、图标、CI 等） |
| **B. 评审与审计** | `critique`（+ `critique-rubric.md`）/ `audit`（+ `audit.native.md`） | `critique`：Design specificity + Nielsen 10 项 `/40` + 认知负荷 8 项 + 情绪旅程 + Persona 红旗 + `F1..`/P0–P3；`audit`：5 维 `/20`（Web：A11y/Performance/Theming/Responsive/Implementation Integrity；Native：Platform Conformance/Adaptivity）；要求 provenance 首行、双席隔离、降级横幅、报告末尾问题或 `Questions skipped` |
| **C. 专项精修** | `polish` / `distill` / `quieter` / `bolder` / `harden` / `clarify` / `layout` / `typeset` / `colorize` / `animate` / `adapt` / `optimize` / `onboard` / `delight` / `overdrive` | 按发现路由最小专项：`polish` 全路径收尾（triage 顺序 + 可继承/关闭 critique 快照）；`clarify` 文案与术语；`layout`/`typeset`/`colorize` 空间与视觉；`animate` 动效与 reduced-motion；`harden`/`adapt` 极端输入与多端；`optimize` 性能；`onboard` 首启/空态；`distill`/`quieter`/`bolder` 调性 |
| **D. 视觉变体（Web-only）** | `live` / `generate` | 仅当 Web dev server + 可注入浏览器环境时使用；小程序 / Native 不适用，改用 `oil-ui-pro` + `oil-explorer-annotate` 或真机/模拟器变体 |
| **E. 工具与守卫** | `context` / `signals` / `detect` / `shot` / `critique-storage` / `hooks` / `doctor` / `foundations` | 仅使用已安装且可验证的本地工具；不自动下载二进制、不改钩子；`detect`/`shot` 仅 Web；快照与趋势仅在项目允许且授权时写入；不把空扫描当 clean |

具体的 Impeccable 命令按任务目标进行自动路由，包含显式命令优先级、命令→任务矩阵、按需读取真源、平台/副作用门禁，以及执行前注入的 `[Impeccable route]` 任务前缀。详见 [impeccable-command-routing.md](impeccable-command-routing.md)。本文件的能力域表只作能力概览，不替代具体命令 reference；一次只加载命中的命令说明。

## 三、标准工作流（S0–S6）

### S0 定界与授权确认
- 明确目标（具体文件/页面/URL）、surface 模式、平台、存量/新建、用户是否授权落地。
- 只读评审不得修改业务代码或保存项目快照，除非用户明确授权。

### S1 证据包（Phase 0，全席复用）
- 源码路径与关键文件、现有 `DESIGN.md`/`PRODUCT.md`/Token/组件栈。
- 存量功能清单（控件、筛选排序、快捷键、权限门控、关键状态）作为零回退基线。
- 实机截图与运行时证据：优先宿主浏览器（如 `ego-browser`，不擅自装无头浏览器）或项目既有模拟器工具；长会话/多图委派子代理返回纯文本观察；无实机证据显式标注 `⚠️ 仅源码级审查（未实机视觉与交互验证）`。

### S2 独立评审 / 技术审计（反锚定）
- **全面设计评审**：按 `critique` 双席隔离——Assessment A 设计评审（先读 `critique-rubric.md` 完成打分与发现，不看检测器）；Assessment B 检测器 + 浏览器证据（Web：`detect --json` + 实机截图；Native：A-only 合法路径；小程序等非 Web 容器：A-only + 源码/静态/模拟器证据）。
- **技术质量专项**：按 `audit` 5 维 `/20` 扫描（Web）或 `audit.native.md`（Native），只记录问题不改码。
- **单项专项**：直接读取对应 `reference/<command>.md`（`clarify`/`layout`/`typeset`/`colorize`/`animate`/`harden`/`adapt`/`optimize`/`onboard`/`distill`/`polish`/`extract`/`document`/`foundations`）。
- **降级透明**：无子代理/权限时顺序降级，报告首行必须写 `⚠️ DEGRADED: single-context (<原因>)`；Native 无 B 席按 impeccable 约定不打降级横幅；Run Notes 写清未运行项与原因。

### S3 综合裁决与分级发现
- 合并 A/B 结果（去重、标出检测器误报，不简单拼接）。
- 每条发现独立编号 `F1..`，带 `P0–P3`、启发式/维度、位置、现象与可执行改法；未实机项标 `manual`。
- 按五级权威阶梯做红线校验与优先级标注：`L1 用户指令与存量零丢失 > L2 DESIGN.md/Token > L3 无障碍/IME/5 态/动效底线 > L4 产品意图与 IA > L5 视觉美学与手感`。
- 触发正式圆桌时，impeccable 作为独立席位提供证据，按[协议](multi-skill-roundtable.md)逐席投票。普通专项按实际范围和命令要求开展。
- 标出 `[需用户确认]` 边界：存量功能删减、云端契约/后端筛选、未点名页面、新增依赖/付费、帮助入口等。
- 报告结构：Provenance 首行、Design Health Score（Nielsen 10 `/40` 或 Audit 5 维 `/20`，N/A 重算分母）、Design Specificity/Integrity Verdict、What's Working、Priority Issues（3–5 条 P0–P3）、Persona Red Flags、All Findings 表、Run Notes；仅在优先级或范围有实质歧义时澄清。

### S4 阶段 0：规范与语义基线（授权落地时）
- 规范建设在授权范围内时，按 `document` 维护 `DESIGN.md`（现有规范优先复用，刷新或覆盖前核实具体授权；token frontmatter + 8 节正文或项目等价结构），跑项目既有校验（如 `check_design_md.py`）。
- 启用语义变量/Token，补齐全局 `prefers-reduced-motion` 与缺失 `aria-label`；记录零回退基线。
- 在 `DESIGN.md` 登记样板页、用户取舍、不要做与待迁移清单。

### S5 阶段 1–3：分包整改与前后对比验收
- 按主题/页面拆包（如：样板页整改 → 移动交互底线 → 表单/反馈 → 审计/数据 → 细节打磨），每包固定闭环：
  1. 读取当前精确源码，拍「修改前」基线截图与运行时度量；
  2. 只改包内文件；遵守 `DESIGN.md` 语义变量，不新增硬编码色值/圆角/字号、`!important` 或 `<22rpx` 微字；不碰云端契约与未点名页面；
  3. 跑项目既有静态门禁与单测（如 `npm run verify`）；
  4. 项目既有模拟器/真机编译 + 实拍截图 + 运行时探针（如微信开发者工具 `compile_wxml/compile_wxss`、`simulator_screenshot`、`automation_evaluate`/`automation_element_action`）；
  5. 拼同视口前后对比图（如 `shoot.mjs --stitch`），核对控制台零报错、无裁切/溢出；
  6. 汇报改动文件、验证结果、对比图路径与未放开边界。

### S6 收尾验收
- 按 `polish` 的 5 级 triage 顺序复查：功能/数据/状态 → 5 态 → 流程/层级/响应式/设计系统漂移 → 视觉/动效 → 代码清理。
- 清理源码 diff 噪点与临时产物；未实机读屏项标 `manual`；若使用 Impeccable 快照且项目允许，按 `critique-storage close` 关闭已清 backlog。
- 输出《评审/整改决议报告》+ 前后对比图 + 下一步 `[需用户确认]` 清单。

## 四、平台适配与降级矩阵

| 平台 | 评审方式 | 可用工具 | 禁止 / 降级 |
| :--- | :--- | :--- | :--- |
| **Web** | A+B 双席 | `impeccable detect --json`、`impeccable shot`、宿主浏览器（优先 `ego-browser`，不装无头浏览器） | 不把空扫描当 clean；后台服务须记录停止方式并收尾关闭 |
| **Native**（ios/android/adaptive） | A-only 设计评审；技术审计走 `audit.native.md` | 模拟器/真机截图、源码核对 | 不对 native 跑 `detect`（空结果会误导为 clean）；按 impeccable 约定不写 degraded 横幅 |
| **非 Web 容器**（如微信小程序） | A-only + 源码/静态审计 + 模拟器实拍 + 运行时探针 | 微信开发者工具 MCP、项目静态门禁/单测、前后对比拼图 | `detect`/`live`/`generate` 不适用；Run Notes 显式写明未运行原因 |

## 五、与 B1–B4、B6 的衔接

- **B1** 回答「值不值得做」；**B2** 回答「砍什么 / 背面死角」；**B3** 回答「冲突怎么兼得」；**B4** 回答「工程硬门槛」；**B5** 回答「现状几分 / 差在哪 / 如何系统整改与验收」；**B6**（[kubai-design-craft-review.md](kubai-design-craft-review.md)，枯白方法）回答「质感与手感具体怎么用物理因果、材质分层、最弱分隔和意图时序参数改到位」。
- B5 直接继承 B1–B4 的契约与五级权威阶梯；在 S2 专项或 S5 精修阶段若涉及「去 AI 味 / 材质按压 / 圆角与光学 / 浮层选型 / 悬停与加载时序 / 拥挤布局」，可叠加读取 B6 参考作为精修参数依据，并始终优先服从 L1–L3 与宿主 `DESIGN.md`；产出的整改包可再交下游 `oil-ui-pro` / `oil-motion-effect` / `web-design-guidelines` 执行与终检。

## 六、禁止项

- 禁止复制 `impeccable` 正文/脚本/品牌或修改其安装目录（会被 library 同步覆盖）。
- 禁止未授权下载 `impeccable` 二进制、初始化钩子或写入项目 `.impeccable/` 快照；只使用已安装且可验证的本地工具。
- 禁止凭脑补打分或把未实机验证写成已验证；禁止把 Web-only 检测器套到 Native/小程序并宣称 clean。
- 禁止借评审之名暗删存量业务功能、改云端接口或触碰用户未点名页面；一律标 `[需用户确认]`。
