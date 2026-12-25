# Skills

AI Agent 技能集合，当前收录 18 个通用技能，统一位于 `Skills/` 目录。

## 工程与工作流

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`agentwork`](Skills/agentwork/SKILL.md) | 跨模块实现、关键接口或数据契约变更、在途规格恢复与独立验收的工程任务路由协议 | `Skills/agentwork/SKILL.md` |
| [`grilling`](Skills/grilling/SKILL.md) | 需求访谈、拷问与压力测试，适用于方向、边界或验收未决取舍 | `Skills/grilling/SKILL.md` |

## 设计与 UX

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`ux-strategy-gate`](Skills/ux-strategy-gate/SKILL.md) | 多 Skill 圆桌会议式 UX 策略、减法评审、交互仲裁与系统性 UI/UX 评审门禁（默认只读） | `Skills/ux-strategy-gate/SKILL.md` |
| [`badgoods-ui-quality-framework`](Skills/badgoods-ui-quality-framework/SKILL.md) | 前端与 UI 质量框架：定界—证据—台账—验收—交付 | `Skills/badgoods-ui-quality-framework/SKILL.md` |
| [`oil-ux`](Skills/oil-ux/SKILL.md) | 新功能/产品操作流程设计、简化流程与中断恢复（MIT） | `Skills/oil-ux/SKILL.md` |
| [`oil-motion-effect`](Skills/oil-motion-effect/SKILL.md) | 网页与 App 界面动效设计、实现与检查（MIT） | `Skills/oil-motion-effect/SKILL.md` |
| [`shadcnuikit-dashboard-framework`](Skills/shadcnuikit-dashboard-framework/SKILL.md) | Dashboard 设计与重构框架：对象驱动首屏、非对称栅格配比、密度档位与企业跨栈清洗闸门 | `Skills/shadcnuikit-dashboard-framework/SKILL.md` |

## 思维视角

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`antfu-perspective`](Skills/antfu-perspective/SKILL.md) | Anthony Fu 的思维框架：工具链、抽象、兼容路径与架构取舍 | `Skills/antfu-perspective/SKILL.md` |
| [`feizhizhang-perspective`](Skills/feizhizhang-perspective/SKILL.md) | 费纸张的思维框架：离散几何刻度、视觉对齐优先与作用域锁 | `Skills/feizhizhang-perspective/SKILL.md` |
| [`emilkowal-perspective`](Skills/emilkowal-perspective/SKILL.md) | Emil Kowalski 的思维框架：产品品味、默认体验、可打断交互与动效手感 | `Skills/emilkowal-perspective/SKILL.md` |
| [`kubai-perspective`](Skills/kubai-perspective/SKILL.md) | 枯白啃设计（Kubai）的设计工程框架：物理语义、材质分层、意图时序与参数化质感 | `Skills/kubai-perspective/SKILL.md` |
| [`cuvii-perspective`](Skills/cuvii-perspective/SKILL.md) | Cuvii（@thecuvii）的设计工程框架：空间先于样式、可计算排版参数与 AGENTS.md 约束 | `Skills/cuvii-perspective/SKILL.md` |

## 实现风格与代码审查（Ponytail 套件）

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`ponytail`](Skills/ponytail/SKILL.md) | 显式启用的实现风格切换（lite/full/ultra/ultra++，MIT） | `Skills/ponytail/SKILL.md` |
| [`ponytail-audit`](Skills/ponytail-audit/SKILL.md) | 仓库整体只读质量审计 | `Skills/ponytail-audit/SKILL.md` |
| [`ponytail-debt`](Skills/ponytail-debt/SKILL.md) | 列出 `shortcut:` / `ponytail:` 注释形成债务台账 | `Skills/ponytail-debt/SKILL.md` |
| [`ponytail-gain`](Skills/ponytail-gain/SKILL.md) | 展示 Ponytail 节省基准报告 | `Skills/ponytail-gain/SKILL.md` |
| [`ponytail-help`](Skills/ponytail-help/SKILL.md) | Ponytail 级别、技能与命令速查 | `Skills/ponytail-help/SKILL.md` |
| [`ponytail-review`](Skills/ponytail-review/SKILL.md) | 指定变更或 PR 的只读代码审查 | `Skills/ponytail-review/SKILL.md` |

## 目录结构

```text
.
├── Skills/
│   ├── agentwork/
│   ├── antfu-perspective/
│   ├── badgoods-ui-quality-framework/
│   ├── cuvii-perspective/
│   ├── emilkowal-perspective/
│   ├── feizhizhang-perspective/
│   ├── grilling/
│   ├── kubai-perspective/
│   ├── oil-motion-effect/
│   ├── oil-ux/
│   ├── ponytail/
│   ├── ponytail-audit/
│   ├── ponytail-debt/
│   ├── ponytail-gain/
│   ├── ponytail-help/
│   ├── ponytail-review/
│   ├── shadcnuikit-dashboard-framework/
│   └── ux-strategy-gate/
├── .gitignore
└── README.md
```

## 使用方式

将 `Skills/` 下的对应技能目录放入宿主 Agent 的技能根目录即可，例如：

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
