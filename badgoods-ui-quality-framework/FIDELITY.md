# 验证与来源说明

- **蒸馏日期**：2026-12-24
- **类型**：主题框架 Skill（由 BadGoods 仓库 4 个源 Skill 蒸馏，非人物视角）
- **产物路径**：`badgoods-ui-quality-framework/`

## 验证情况
- 本次按 `huashu-nuwa` 主题 Skill 变体完成结构、证据、术语与边界整理，并通过 `quality_check.py` 机检。
- 未重新运行双盲任务测试/增量测试；`references/research/holdout.md` 预留 3 道后续复验题（未写入运行态案例库）。
- 源 Skill 的原始实测声明（来自 BadGoods 仓库 README）：
  - `review-frontend-production` 0.3.0-beta：辅助脚本 17 项回归测试通过；不代表被审查产品通过上线验收。
  - `frontend-to-ue` 4.1：HTML 地图与图片导出本地示例验证；Figma 端到端未复测。
  - `ui-walkthrough` v2（2026-11-11）：检查文件完整性/相对引用/ZIP 一致性；未做真实页面端到端走查。
  - `ux-writer` 2.3：检查包结构与源码一致性；规则来自界面审查经验，尚无系统测试。

## 许可提醒
- BadGoods 仓库 `license: null`，`LICENSE-NOTICE.md` 明确说明未选择 MIT/Apache/CC 等开放许可；本 Skill 仅作本地个人蒸馏使用，不包含或再分发源仓库全文，商业使用/修改/再分发需先向权利人确认授权。
