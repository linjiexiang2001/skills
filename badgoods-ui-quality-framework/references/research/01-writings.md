# 01 · 著作与系统规则：前端生产审查（review-frontend-production）

- **来源**：BadGoods《review-frontend-production》SKILL.md（0.3.0-beta），https://raw.githubusercontent.com/BadbotAI/BadGoods/main/skills/review-frontend-production/SKILL.md
- **定位**：审查 Vibe Coding、AI 生成或原型前端；按请求执行快速体检 `quick` 或逐页逐组件完整审查 `full`，输出证据化问题、修复方案与验收条件；默认 `audit_plan`，明确要求修复才 `implement`。

## 核心方法

1. **范围与深度分离**：`review_depth`（quick/full）与 `mode`（audit_plan/implement）分开决定；未指定深度默认 quick 并说明范围，禁止把明确要求的 full 降级。
2. **把完整写成可核对结构**：建立 `audit.json` 记录 `PAGE/DEF/CMP/FND/TASK`，全量登记 `not_checked`，共享实现深查一次、页面实例独立检查，逐页更新 progress；`audit_ledger.py init/sync/check/render` 只做结构校验，不能替代真实审查。
3. **逐页逐实例八维检查**：行为、状态、语义与可访问性、布局与内容、数据与副作用、安全隐私、性能生命周期、结构集成；十类场景（正常、空/极值、加载、失败、超时未知、重试、无权限、失效、重复、逆向/中断、环境）。
4. **证据与分级**：FND 带定位/前提/步骤/实际与预期/影响/P0–P3/置信度/EV/根因/修复机制/复验；按实际后果定级，不能承诺无缺陷，重大问题不能被平均掉。
5. **能力降级与只读边界**：无浏览器不声称实测、无源码不声称核对实现/后端权限、无 Python 不声称机械校验；`implement` 不等于 verified，先 `fixed_unverified`，复验充分才 `resolved`；默认只读，保留用户改动。

## 和先验不一样的地方

- **推翻 P2**：并非自动跑浏览器给通过，而是严格区分截图/源码/运行证据与 blocked；能力不足时输出缺口而非伪造实测。
- **推翻 P5**：默认 `audit_plan`（只读审查）与 `implement` 分开，明确要求修复才改码，且实施后必须复验。
- **加深 P1**：比“找 bug 清单”多出一整套范围分母、组件台账、共享实现/实例区分和蓝图/任务映射系统。
- **新增**：`FND`、`EV`、`BP`、`TASK`、`fixed_unverified → resolved` 等工程化交付状态机。
