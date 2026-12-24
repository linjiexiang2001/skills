# Skills

AI Agent 技能集合，当前收录两个通用技能：

| Skill | 定位 | 入口 |
| --- | --- | --- |
| [`agentwork`](agentwork/SKILL.md) | 跨模块实现、关键接口或数据契约变更、在途规格恢复与独立验收的工程任务路由协议 | `agentwork/SKILL.md` |
| [`ux-strategy-gate`](ux-strategy-gate/SKILL.md) | 多 Skill 圆桌会议式 UX 策略、减法评审、交互仲裁与系统性 UI/UX 评审门禁（默认只读） | `ux-strategy-gate/SKILL.md` |

## 目录结构

```text
.
├── agentwork/
│   ├── SKILL.md
│   ├── README.md
│   ├── test-prompts.json
│   ├── references/          # 5 份权威细则 + 90 条回归场景
│   └── scripts/             # 零依赖 Node.js ESM 探针与健康诊断脚本
└── ux-strategy-gate/
    ├── SKILL.md
    └── references/          # 圆桌协议、能力表、各模式评审细则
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
- 本仓库不包含本地工具运行缓存（如 `.olem-data/`）。
