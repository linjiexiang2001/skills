# Skills

AI Agent 技能集合，当前收录 15 个通用技能：

## 工程与工作流

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`agentwork`](agentwork/SKILL.md) | 跨模块实现、关键接口或数据契约变更、在途规格恢复与独立验收的工程任务路由协议 | `agentwork/SKILL.md` |
| [`grilling`](grilling/SKILL.md) | 需求访谈、拷问与压力测试，适用于方向、边界或验收未决取舍 | `grilling/SKILL.md` |

## 设计与 UX

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`ux-strategy-gate`](ux-strategy-gate/SKILL.md) | 多 Skill 圆桌会议式 UX 策略、减法评审、交互仲裁与系统性 UI/UX 评审门禁（默认只读） | `ux-strategy-gate/SKILL.md` |
| [`badgoods-ui-quality-framework`](badgoods-ui-quality-framework/SKILL.md) | 前端与 UI 质量框架：定界—证据—台账—验收—交付 | `badgoods-ui-quality-framework/SKILL.md` |
| [`oil-ux`](oil-ux/SKILL.md) | 新功能/产品操作流程设计、简化流程与中断恢复（MIT） | `oil-ux/SKILL.md` |
| [`oil-motion-effect`](oil-motion-effect/SKILL.md) | 网页与 App 界面动效设计、实现与检查（MIT） | `oil-motion-effect/SKILL.md` |

## 思维视角

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`antfu-perspective`](antfu-perspective/SKILL.md) | Anthony Fu 的思维框架：工具链、抽象、兼容路径与架构取舍 | `antfu-perspective/SKILL.md` |
| [`feizhizhang-perspective`](feizhizhang-perspective/SKILL.md) | 费纸张的思维框架：离散几何刻度、视觉对齐优先与作用域锁 | `feizhizhang-perspective/SKILL.md` |
| [`emilkowal-perspective`](emilkowal-perspective/SKILL.md) | Emil Kowalski 的思维框架：产品品味、默认体验、可打断交互与动效手感 | `emilkowal-perspective/SKILL.md` |

## 实现风格与代码审查（Ponytail 套件）

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`ponytail`](ponytail/SKILL.md) | 显式启用的实现风格切换（lite/full/ultra/ultra++，MIT） | `ponytail/SKILL.md` |
| [`ponytail-audit`](ponytail-audit/SKILL.md) | 仓库整体只读质量审计 | `ponytail-audit/SKILL.md` |
| [`ponytail-debt`](ponytail-debt/SKILL.md) | 列出 `shortcut:` / `ponytail:` 注释形成债务台账 | `ponytail-debt/SKILL.md` |
| [`ponytail-gain`](ponytail-gain/SKILL.md) | 展示 Ponytail 节省基准报告 | `ponytail-gain/SKILL.md` |
| [`ponytail-help`](ponytail-help/SKILL.md) | Ponytail 级别、技能与命令速查 | `ponytail-help/SKILL.md` |
| [`ponytail-review`](ponytail-review/SKILL.md) | 指定变更或 PR 的只读代码审查 | `ponytail-review/SKILL.md` |

## 目录结构

```text
.
├── agentwork/
├── antfu-perspective/
├── badgoods-ui-quality-framework/
├── emilkowal-perspective/
├── feizhizhang-perspective/
├── grilling/
├── oil-motion-effect/
├── oil-ux/
├── ponytail/
├── ponytail-audit/
├── ponytail-debt/
├── ponytail-gain/
├── ponytail-help/
├── ponytail-review/
└── ux-strategy-gate/
```

## 使用方式

将对应技能目录放入宿主 Agent 的技能根目录即可，例如：

```text
~/.agents/skills/agentwork
~/.agents/skills/ux-strategy-gate
```

也可以在各宿主的技能目录中通过目录符号链接（macOS/Linux）或 Junction（Windows）指向本仓库中的对应目录，保持唯一物理真源。

## 说明

- `agentwork` 内置的 `scripts/env-probe.mjs` 与 `scripts/doctor.mjs` 为零第三方依赖的 Node.js ESM 脚本，可按需运行。
- `ux-strategy-gate` 默认以只读圆桌模式评审，不直接修改业务代码；其引用的其他技能按需由宿主环境提供。
- `oil-ux` 与 `oil-motion-effect` 为 MIT 开源技能；`ponytail` 套件亦保留 MIT 声明。
- 本仓库不包含本地工具运行缓存（如 `.olem-data/`）或本地同步标记文件（`.*-library`）。
