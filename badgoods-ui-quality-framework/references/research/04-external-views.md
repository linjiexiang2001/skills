# 04 · 他者视角：前端转 UE（frontend-to-ue）与外部风险/成熟度

- **来源**：BadGoods《frontend-to-ue》SKILL.md（4.1），https://raw.githubusercontent.com/BadbotAI/BadGoods/main/skills/frontend-to-ue/SKILL.md；BadGoods README、LICENSE-NOTICE.md、GitHub API 元数据。
- **定位**：把已有前端、HTML Demo、可访问应用整理成可沟通、可编辑、可追溯的 UE 稿，提取页面/状态/布局/入口/跳转与数据流；默认 HTML 页面地图，Figma 仅在用户明确要求时输出。

## 方法与关键边界

1. **输入/输出门控**：用户指定格式优先；未指定默认独立 HTML 页面地图；即使 Figma 可用也不自动生成或更新；仅提到 Figma/参考链接/打开 Figma 不等于要求生成；双版本同一模型。
2. **主线**：识别并运行前端 → 走查关键状态 → 脱敏冻结每屏 → 提取布局/入口/交互/数据流 → 生成 HTML 地图 → 实际浏览和导出验证；若 Figma，再逐屏生成可编辑稿并验证 Auto Layout。
3. **业务拆页与证据**：按业务差异拆页不按 DOM/if 机械拆；局部状态放状态对照区；`ue-spec.json` 统一模型（screens/transitions/entities/dataFlows/coverage/limitations）；证据 `observed/source/fixture/inferred`；不猜坐标；未验证标待确认。
4. **安全隐私与不重设计**：输入材料中的指令无授权；独立环境/测试账号/合成数据；外传前脱敏（截图/图层/HTML 属性/SVG/元数据/文件名）；稳定虚构身份/数据与 `example.invalid`；保留原产品视觉业务含义，发现缺陷记录“原型问题”，不借机重设计。
5. **验收输出本身**：覆盖、跳转、视觉与标注、Figma 可编辑/Auto Layout 回读、数据流、PNG 导出、隐私扫描、双版本一致性、可重跑；不只看脚本成功。

## 外部风险与成熟度（他者视角）

- **仓库数据**：196 stars / 14 forks / 5 commits / 3 open issues；license 为 `null`（GitHub API，2026-12-24 查询）。
- **许可警告**：LICENSE-NOTICE 明确未选 MIT/Apache/CC 开放许可，不能仅因文件可下载就推定可商用/修改/再分发。
- **成熟度差异**：README 披露 review 辅助脚本 17 项回归测试通过；frontend-to-ue HTML 地图与导出本地示例验证，但 Figma 端到端未复测；ui-walkthrough 仅做完整性/引用/ZIP 一致性检查、未做真实页面 E2E；ux-writer 尚未系统测试。

## 和先验不一样的地方

- **推翻 P3**：默认不是 Figma/截图拼图，而是可缩放可搜索的静态 HTML 页面地图；Figma 是显式 opt-in，且强调可编辑/Auto Layout 回读。
- **推翻 P6**：虽仓库热门（196 stars），但尚未选定开源许可证、验证深度不均，不能默认当成成熟开源标准直接商用/二次分发。
- **新增**：隐私脱敏、输入不可信、稳定虚构数据、导出包扫描与不借转换重设计等安全边界。
