---
name: agentwork
slug: agentwork-protocol
displayName: agentwork 工程工作流
summary: "跨模块开发、规格恢复和独立验收的工程任务路由"
tags: [workflow, engineering, ai-agent, spec-driven, code-review, capability-routing]
description: 跨模块实现、关键接口或数据契约变更、恢复在途规格、独立验收，或用户点名 agentwork 时使用。局部任务按项目规则及验收要求处理。
metadata:
  version: "8.0.0"
  revision: "open-core-dynamic-router"
  workflow-contract: "agentwork-stages-v3"
  agentwork-agent-created: "true"
---

# agentwork 工程任务路由

我当前的指令优先于 skill 里的指令。适用的安全、授权和项目交付约束持续有效。

只读或先评审任务按用户指定的边界交付。按风险定级并查阅相应细则。普通局部任务按项目门禁与实际验收直接完成，免去固定探针、双拷问、二次查询与规格落盘。正式工作流的 L1–L3 保留 G1、G2 分别取证、唯一规格、终版路由核对、实施前审查、统一验证和终审。跨模型审查与独立复核按既有条件执行。

主代理和子代理追到根因、调用链和动态入口，查全同类问题、反证及失败路径。测试、回归、对抗场景和验证样本按任务需要写全、跑全。只去重相同证据，禁止因成本、时间或轮次合并、抽样、跳过用例或限制数量。

| 需求域 | 权威细则 |
| --- | --- |
| 范围、L0–L3 定级、S0–S10 动作、阶段状态、取证与恢复 | [1-routing-and-stages.md](references/1-routing-and-stages.md) |
| G1 自动解析、G2 压测、方案取舍、授权、矛盾审计与 Git 策略槽 | [2-grill-and-approval.md](references/2-grill-and-approval.md) |
| 9 抽象能力槽位、探针与动态路由、四层知识、主从仲裁与降噪卫生 | [3-capability-and-mcp.md](references/3-capability-and-mcp.md) |
| 证据纪律、TDD/S8 校验分层、R/F 审查、二次实证与零上下文独审 | [4-quality-and-review.md](references/4-quality-and-review.md) |
| 宿主自适应、多模型异构分工、写集 DAG、双闸、`notCovered` 与双模 | [5-orchestration-and-hosts.md](references/5-orchestration-and-hosts.md) |
| 协议维护与决策/安全边界回归场景（A–CL，90 条） | [skill-tests.md](references/skill-tests.md) |

目标或权限有歧义时暂停相关动作，继续独立且已获授权的工作。密钥由用户在本机配置，保护凭证、个人数据与他人的工作。涉及密钥或凭证操作、删除、付款、权限变更、对外发送、发布或不可逆操作前，核实用户对具体动作、对象和范围的明确确认。
用当前源码与运行核验文档和记忆。报告依据、结果、影响和未验证范围，分别标明静态检查、演练与实跑。提交、归档、推送和发布分别按授权与实际回执交付。
