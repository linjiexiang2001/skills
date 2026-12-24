# 补充调研：Anthony Fu 手写 Agent Skills 工作流与工程治理（`antfu/skills` 深度补采）

> 补采时间：2026-12-08
> 补采背景：2026-12-07 首轮蒸馏仅归档了 `antfu/skills` 的 `README.md` 与 `skills/antfu/`（编码与工具栈偏好），未完整读入仓库中其余 6 份手写工作流 Skill 与根目录 `AGENTS.md`。本底稿对这 7 份一手原文进行全量归档与增量提炼。

## 一、归档一手文件清单

| 本地存档（`references/sources/writings/`） | 远程一手出处（`antfu/skills`） | 版本 / 性质 |
|---|---|---|
| `repo-skills-AGENTS.md` | https://github.com/antfu/skills/blob/main/AGENTS.md | 一手 · 仓库生成与维护规范 |
| `repo-skill-antfu-simplify.md` | https://github.com/antfu/skills/blob/main/skills/antfu-simplify/SKILL.md | 一手 · `2026.10.31` 手写 Skill |
| `repo-skill-antfu-review.md` | https://github.com/antfu/skills/blob/main/skills/antfu-review/SKILL.md | 一手 · `2026.12.04` 手写 Skill |
| `repo-skill-antfu-issue-triage.md` | https://github.com/antfu/skills/blob/main/skills/antfu-issue-triage/SKILL.md | 一手 · `2026.12.04` 手写 Skill |
| `repo-skill-antfu-create-pr.md` | https://github.com/antfu/skills/blob/main/skills/antfu-create-pr/SKILL.md | 一手 · `2026.12.04` 手写 Skill（改编自 `moeru-ai/airi` 与 Hugo Richard） |
| `repo-skill-antfu-upgrade-deps.md` | https://github.com/antfu/skills/blob/main/skills/antfu-upgrade-deps/SKILL.md | 一手 · `2026.11.27` 手写 Skill |
| `repo-skill-antfu-query.md` | https://github.com/antfu/skills/blob/main/skills/antfu-query/SKILL.md | 一手 · `2026.10.31` 手写 Skill（改编自 Matt Pocock `grilling`） |

---

## 二、事实记录（他做的 / 他说的）

### 1. 用「消融实验（Ablation Study）」执行代码雕塑（`antfu-simplify`，2026-10-31）
- **出处**：https://github.com/antfu/skills/blob/main/skills/antfu-simplify/SKILL.md [一手]
- **他做的**：针对当前 PR 或工作区 diff，强制先用一句话定下本次变更的目标准绳，盘点 diff 中每个新增部件（函数、封装层、参数、配置项、类型、守卫分支、`try/catch`、新文件、依赖、注释、测试），然后逐一尝试删除或内联，并跑单测/类型检查/Lint 验证；只有删掉会实质破坏行为或真实边界的部件才算「挣得了留下的资格」。明确严禁顺手重构无关代码（never keep drive-by edits）。
- **他说的（原话）**：
  - *"The method is an ablation study: remove each piece, check whether anything that matters breaks, and keep only what earns its place."*
  - *"The third repetition of something gets extracted; the first and second usually do not. A good abstraction removes more code than it adds."*
  - *"The target is neither fewest lines nor most layers, it is the fewest concepts a reader must hold."*
  - 区分减法边界：删掉 speculative（假想未来选项/钩子）、defensive against the impossible（防不可能空值/吞错）、one-use wrapper；保留或补足 robustness（真实边界与跨平台清理）与 universality（把写死个案泛化为通用规则）。

### 2. AI 代理参与开源队列治理的「人机分权与维护面守门」（`antfu-review`、`antfu-issue-triage`、`antfu-create-pr`，2026-11 — 2026-12）
- **出处**：
  - https://github.com/antfu/skills/blob/main/skills/antfu-review/SKILL.md [一手]
  - https://github.com/antfu/skills/blob/main/skills/antfu-issue-triage/SKILL.md [一手]
  - https://github.com/antfu/skills/blob/main/skills/antfu-create-pr/SKILL.md [一手]
- **他做的**：
  1. **只读安全闸门先于代码执行（`antfu-review`）**：检出代码或批准首次贡献者 CI 前，必须先通过 `gh` 只读审查 metadata、文件列表与完整 diff，排查 `.github/workflows/**`、`package.json` 生命周期脚本、lockfile 篡改及 PR 标题/评论/diff 中的 prompt injection。检出一律隔离在临时 `git worktree`，审完清理，不碰本地工作树。
  2. **严格守住「维护面（Maintenance Surface）」与人机权责界线**：将新配置项、公有 API、导出、flag、钩子、运行时依赖定性为「永久承诺（permanent commitments）」。Agent 可自主直接修并 push 明确 bug、缺失测试、lint/类型错误与保行为精简（遵循 Conventional Commits，**绝不 force-push 贡献者提交**）；但**严禁 Agent 自动 merge、严禁在 GitHub 上替维护者公开质疑或拒关善意 PR**——凡涉及扩大维护面、改公有 API 或拿不准的，一律暂挂并私下向人类维护者汇总提问；确认无误也只贴 `bot:reviewed` 标签由人做最终合并。
  3. **可续跑的分诊账本与动作确认表（`antfu-issue-triage`）**：确立 *"Maintainers decide; the agent investigates."*——确认前纯只读，先按已修复/重复/垃圾/低垂果实（`low hanging fruit`）/真实需求度（reactions + 评论人数 + 折叠重复单）分类，输出编号动作表由人逐项批准后再逐条执行；并用稳定 `TASKxx` 编码与带元数据（`Newest item scanned`）的 `Triage digest` Issue 支持跨次断点续跑与分域聚焦（Scoped digests）。
  4. **对外评论的透明署名与克制策略（2026-12-04 统一落地）**：所有 Agent 发出的 GitHub 评论首行强制独立一行标明 ``🤖 *by agent on behalf of `@<username>`:*``（用反引号防 ping 维护者）；禁用全角破折号（em/en dash）；关垃圾/恶意 PR 时只留温和短句、**绝不把判定推理贴到 GitHub 评论区**（理由只留在本地终端报告给维护者）。
  5. **「描述≠证明」的 PR 举证纪律（`antfu-create-pr`）**：明确要求按变更类型给真实 before/after 证据（bug 给同输入前后结果，性能给同负载对比，UI 用 `gh --attach` 贴真实截图而非伪造回滚），禁止 "safe / fixed / comprehensive / robust" 等无证据空词，且在 PR 正文披露 `## User prompts`（模型/工具与用户实际指令）及「人类是否已审核 diff」。
- **他说的（原话）**：
  - *"New config options, public APIs, exports, flags, hooks, or runtime dependencies are permanent commitments. Be strict: reject unnecessary surface expansion unless clearly justified and well-generalized."*（`antfu-review`）
  - *"Maintainers decide; the agent investigates."*（`antfu-issue-triage`）
  - *"A description conveys belief, not proof. Show the change working instead of only saying it works."*（`antfu-create-pr`）

### 3. 依赖升级的「下游无感」分级策略与 `peerDependencies` 拓宽原则（`antfu-upgrade-deps`，2026-11-27）
- **出处**：https://github.com/antfu/skills/blob/main/skills/antfu-upgrade-deps/SKILL.md [一手]
- **他做的**：用 `taze` 全量盘点过时依赖，严格按是否 **user-facing** 分层处理——内部开发工具（`devDependencies`）直接读 changelog 迁移升级；一旦大版本涉及公有 API 类型/导出透传、抬高 Node `engines` 下限、丢弃 CJS/平台支持或影响 `peerDependencies`，升级前必须先问维护者给出「接受破坏性变更 / 加兼容 shim / 跳过」三选一方案。对 `peerDependencies` 明确执行**拓宽兼容区间而非抬高下限**（如 `^4.0.0-0` → `^4.0.0-0 || ^5.0.0-0`），不因新主版本轻易甩下老用户；保留 pnpm catalogs 与 pinned versions，不静默删改 `overrides`/`patchedDependencies`。
- **他说的（原话）**：
  - *"The bar: after the PR, the project's consumers see no change unless the user approved it."*
  - *"Widen peer ranges; keep the old majors in them. Raising the floor drops support for users still on the old major."*

### 4. 需求对齐中的「事实与决策分离」（`antfu-query`）与按需 Skill 仓库治理（`AGENTS.md`）
- **出处**：
  - https://github.com/antfu/skills/blob/main/skills/antfu-query/SKILL.md [一手]
  - https://github.com/antfu/skills/blob/main/AGENTS.md [一手]
- **他做的**：
  - 在 `antfu-query`（改编自 Matt Pocock `grilling`）中用决策树前沿（frontier）分轮追问直到消除静默假设，并立下铁律：查代码/文件/文档属于 Agent 的事，只把真正需要拍板的决策分支交给用户。
  - 在 `antfu/skills` 的 `AGENTS.md` 中，用「脚本管理浅克隆 `sources/` + `GENERATION.md` 记录 Git SHA + `git diff {old-sha}..HEAD -- docs/` 增量同步」替代笨重的 git submodule（2026-11-11 commit `57becce`）；并严格要求生成的 Skill 只留 LLM 不熟悉且实战高频的用法模式，跳过入门指南和常识废话，一文件一概念。
- **他说的（原话）**：
  - *"Finding facts is your job, never the user's. ... The decisions are the user's: put each to them and wait."*（`antfu-query`）
  - *"Ignore user-facing guides, introductions, get-started, install guides, etc. Ignore content that LLM agents already confident about in their training data."*（`AGENTS.md`）

---

## 三、和先验不一样的地方

对照 [`00-prior.md`](00-prior.md) 与首轮底稿，本轮 `antfu/skills` 工作流深挖带来以下增量：

1. **【推翻】「反对 Vibe Coding PR = 排斥 AI 参与开源维护」的片面印象**：他在 2025-11 严厉叫停低质 AI PR，但 2026-11 至 2026-12 已系统化打造 `antfu-review`、`antfu-issue-triage`、`antfu-create-pr`、`antfu-upgrade-deps`，让 Agent 在临时 `worktree`、只读安全闸门和统一代理署名（`🤖 *by agent on behalf of \`@<username>\`:*`）下深度承担分诊、解冲突、补测试、读 changelog 迁大版本等重活，同时死守「不自动合并、不替人公开拒善意 PR、不越权扩维护面」的人机分权红线。
2. **【新增】具体可执行的「雕塑家（Sculptor）」代码精简工法——消融实验（Ablation Study）**：首轮只记录了他自称角色从 `builder` 转为 `sculptor`，本轮补齐了其核心操作手册 `antfu-simplify`——对 diff 逐件删除并跑校验验证必要性、以「读者心智中需记住的概念最少」而非行数最少为目标、坚持「三次重复才抽离，好抽象删掉的代码必须比新增的多」。
3. **【加深】「渐进兼容 / 允许共存」与「按需引擎」心智模型的新跨域证据**：在 `antfu-upgrade-deps` 中将 `Allow Coexistence` 具体落实为「拓宽 `peerDependencies` 区间保留旧主版本、区分内部 dev 升级与用户可见破坏性变更」；在 `antfu/skills` 的 `AGENTS.md` 与 `README.md` 中将「按需去冗余」跨界用到 Agent 知识库（跳过大模型已知常识、按 Git SHA 增量 diff 更新文档 Skill、借 `skills-npm` 随包同步）。
4. **【新增】开源社区运营中极细的防对抗与举证细节**：如关闭垃圾 PR 时将判定推理保留在本地终端、不贴到 GitHub 避免争吵与规则泄露；用 `Triage digest` + `TASKxx` 稳定编号把长尾 backlog 变成可断点续跑账本；PR 正文强制区分「相信」与「证明」并披露 `User prompts` 与人类审阅状态。
