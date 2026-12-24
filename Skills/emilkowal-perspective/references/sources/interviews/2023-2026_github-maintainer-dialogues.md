# GitHub 维护者即兴对话与技术取舍存档（2023–2026）

- **来源**：GitHub REST API 直接拉取自 `emilkowalski/sonner`、`emilkowalski/vaul`、`emilkowalski/skills` 仓库的真实 Issue / PR / Commit 记录
- **可信度**：一手（本人 GitHub 账号 `emilkowalski` 在无预设提纲下回应真实用户质疑、Bug 追问与贡献者 PR 的即时对话）

---

## 1. `sonner#5`：关于 `className` 覆盖失效与 `:where()` 伪类的现场追问（2023-02 ~ 2023-03）

- **链接**：https://github.com/emilkowalski/sonner/issues/5
- **背景**：用户反馈 `className` 传参无法覆盖 Sonner 默认样式。
- **原话摘录（`emilkowalski`）**：
  - `[2023-02-24]`: "Are the classnames in the html and just overriden by library css or are they not there at all?"
  - `[2023-03-01]`: "You'd need to use inline styling via the `style` prop or `!important` for the classes to override it. Further customization will be possible in the future by rendering a fully custom toast."
  - *(用户提议用 `:where` 伪类把样式权重降为 0 后)* `[2023-03-01]`: "Could you elaborate?"
  - `[2023-03-11]`: "You should try to use the `style` option as much as possible as that's the easiest way to override the default styling, classes need a higher specificity level which can be achieved with `!important` or just adding more selectors for example. That's not ideal when you are using Sonner with tailwind for example, but in that case you probably want to customize the toast even more (lose the default styling) which the [headless](https://github.com/emilkowalski/sonner#headless) option allows."

---

## 2. `sonner#436`：无障碍（Screen Reader）PR 搁置与“靠直觉拍板合并”（2024-06 ~ 2024-11）

- **链接**：https://github.com/emilkowalski/sonner/pull/436
- **背景**：贡献者 `@tricinel` 修复 `<li>` 上非法 `role="status"` 导致旧版屏幕阅读器不播报的问题（关联 `#306`）。期间提议先弃用 `important` 字段。等待 4 个月未合入后，贡献者留言 `"I kept merging main into this, but I don't think it'll ever actually get merged, so I gave up :("`。
- **原话摘录（`emilkowalski`）**：
  - `[2024-11-02]`: "Thanks, merged. My guess is that not a lot of people use `important`, so it's ok to merge."

---

## 3. `sonner#449`：面对严格 CSP（Content Security Policy）拒绝妥协 DX（2025-02 ~ 2025-04）

- **链接**：https://github.com/emilkowalski/sonner/issues/449
- **背景**：企业用户要求不要自动向 `<head>` 注入 `<style>`，以兼容严格 CSP。
- **原话摘录（`emilkowalski`）**：
  - `[2025-02-12]`: "The solution here would be moving into a stylesheet instead of injecting the styles into the head, am I understanding it correctly?"
  - `[2025-04-25]`: "We've looked into it with @huozhi, but decided not to support it. Requiring users to import the styles manually is bad DX and there doesn't seem to be a good solution that would support both. Feel free to fork this repo and import the styles manually instead of injecting them. Or use the solution that @arnemolland mentioned https://github.com/emilkowalski/sonner/issues/449#issuecomment-2166002302."

---

## 4. `sonner#763`：被追问“这个库是不是也死了？”（2026-05 ~ 2026-08）

- **链接**：https://github.com/emilkowalski/sonner/issues/763
- **背景**：用户 `jandolezal71` 看到 Sonner 从 2025 年 8 月后长期未处理 PR，又因 Vaul 已弃坑，发问 `"Is this library also dead? What about to give some active maintainers right to continue? :-)"`。
- **原话摘录（`emilkowalski`）**：
  - `[2026-08-05]`: "It’s not dead, updates coming soon."
- **后续动作事实**：`2026-08-08` 合并批处理修复 PR `#777`，`2026-08-09` 发布 `v2.0.8`。

---

## 5. `vaul#161`、`vaul#294`、`vaul#422`：移动端调试、向后兼容失误与社区二次确认（2023 ~ 2024）

- **`vaul#161`（https://github.com/emilkowalski/vaul/issues/161 ）**：
  - 用户追问 `snapPoints` 与 `dismissible={false}` 组合无效，且指出与 Emil 沟通存在误解；Emil 先给复现示例确认问题边界，随后在 `2023-12-17` 回复 `"@IsaiahHarris This is released now!"`。
- **`vaul#294`（https://github.com/emilkowalski/vaul/issues/294 ）**：
  - `[2024-04-06]`: "If you are experiencing this issue, please ensure that you have [this](...) html structure. Padding and overflow should be applied to the div right below `Drawer.Content`. This is the optimal structure. ... It's difficult to ensure that Vaul would work with any structure."
- **`vaul#422`（https://github.com/emilkowalski/vaul/issues/422 ）**：
  - `0.9.3` 将 `vaul-drawer-wrapper` 改为 `data-vaul-drawer-wrapper` 导致大量升级用户样式崩坏。
  - `[2024-09-16]`: "@maiconcarraro Thank you so much for this reproductions and explanations. I changed `vaul-drawer-wrapper` to `data-vaul-drawer-wrapper` in version `0.9.3`, so people that updated are probably still using the old attribute. I made it backwards compatible in this PR #412, will make sure to release a new version later today and close this issue when it's released."
  - `[2024-09-16]`: "I agree that this is a configuration issue. Consequences of this misconfiguration where avoided before, because we returned early if there was no wrapper even if `shouldScaleBackground` was true. [This](https://github.com/emilkowalski/vaul/pull/426) PR brings back the early return. @maiconcarraro Does this PR make sense to you? Want to double-check before I merge."

---

## 6. `vaul` 放弃维护声明、`vaul#497`、`vaul#630` 与 `skills#55` 改推 Base UI（2025-10 ~ 2026-11）

- **`vaul` README 变更提交 `3e97aac`（`2025-10-03`）**：
  - 链接：https://github.com/emilkowalski/vaul/commit/3e97aac6a38e4481bade71d7233ed6002e80f9b0
  - 原文：
    > "This repo is unmaintained. I might come back to it at some point, but not in the near future. This was and always will be a hobby project and I simply don't have the time or will to work on it right now."
- **`vaul#497`（https://github.com/emilkowalski/vaul/issues/497 ）**：
  - 2024-11 曝出 `modal={false}` 焦点陷阱 bug，PR `#580` 于 `2025-07-25` 合入主干，但截至 2026-05 仍未发布新版 npm 包（npm 最新版停留在 `2024-12-14` 的 `v1.1.2`），导致社区用户被迫用 `stopImmediatePropagation` 甚至降级到 `v0.8.9`。
- **`vaul#630`（https://github.com/emilkowalski/vaul/issues/630 ）**：
  - 用户询问 Vaul 未来与接手可能；`2025-12-23` Emil 回复 `"@zechdc Could you email me e@emilkowal.ski if you are still open to this?"`，此后无官方移交落地，社区用户陆续转向 Base UI Drawer 或 Ark UI。
- **`emilkowalski/skills` PR #55（`2026-11-29`）**：
  - 链接：https://github.com/emilkowalski/skills/pull/55
  - 标题：`Recommend Base UI's Drawer for drawers and bottom sheets`
  - 原文：`"The skills still sent drawers and bottom sheets to Vaul. Base UI now ships its own Drawer, with swipe-to-dismiss, snap points and nested drawers, so that's the pick now."`
