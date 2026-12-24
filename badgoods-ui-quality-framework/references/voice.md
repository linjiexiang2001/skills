# BadGoods 前端与 UI 质量框架 · 术语与原话库

> 主题框架不模拟人物口吻；本文件维护领域术语表与源 Skill 关键规则原话摘录，供圆桌发言和审查报告引用。

## 领域术语表

| 术语 | 定义 | 来源 |
| :--- | :--- | :--- |
| `quick / full` | 前端审查与走查的深度档；quick 仅部分审查，不能声称完整覆盖 | `review-frontend-production` / `ui-walkthrough` |
| `audit_plan / implement` | 只读审查并输出方案 vs 经明确授权实施修改 | `review-frontend-production` |
| `PAGE / DEF / CMP` | 页面、共享实现、页面组件实例（审查台账粒度） | `review-frontend-production` |
| `FND / EV / BP / TASK` | 发现、证据、组件蓝图、修复/验收任务 | `review-frontend-production` |
| `observed / source / fixture / inferred` | UE 证据四级：实际操作、源码可见、人工夹具、推断 | `frontend-to-ue` |
| `通过 / 不通过 / 阻塞 / 未执行 / 待确认` | UI 走查五态；后三态不混同为通过或不通过 | `ui-walkthrough` |
| `TC-xxx / D-xxx` | 走查用例编号 / 缺陷编号 | `ui-walkthrough` |
| `产品缺陷 / 预设缺陷 / 环境行为` | 走查缺陷归因三类；产品通过率排除预设缺陷与环境行为 | `ui-walkthrough` |
| `文案策略卡` | 定位、用户三问、语气表、对象/动作/状态词表 | `ux-writer` |
| `常驻 / 按需 / 交给控件 / 不展示` | 逐屏信息归档四档 | `ux-writer` |
| `HTML 页面地图 / Auto Layout` | 前端转 UE 默认产物 / Figma 分支可编辑布局校验 | `frontend-to-ue` |

## 审查与证据纪律

> “把‘完整’落实为可核对的范围、分母、检查、证据与关联。不得承诺穷举无限输入或保证没有缺陷；不得以此跳过已发现页面、组件或困难问题。”
> —— BadGoods《review-frontend-production》SKILL.md，0.3.0-beta

> “没有浏览器就不声称运行实测；没有源码就不声称已核对实现或后端权限；没有 Python 就不声称执行过台账脚本，可人工整理相同字段并标‘未机械校验’。”
> —— BadGoods《review-frontend-production》SKILL.md，0.3.0-beta

## 前端转 UE 与隐私边界

> “UE 稿描述已有证据，不借转换之机默默重设计产品。”
> —— BadGoods《frontend-to-ue》SKILL.md，4.1

> “默认保留源文件，在独立输出目录工作。沿用明确的目标文件或版本更新约定；不要覆盖无关设计或发布到公网。”
> —— BadGoods《frontend-to-ue》SKILL.md，4.1

## UI 走查与判定

> “证据说话：判定基于页面快照、截图、控制台报错和网络请求，不凭印象。”
> —— BadGoods《ui-walkthrough》SKILL.md，v2

> “不确定就标注：‘待确认’‘未执行’‘阻塞’都不是‘不通过’，也不是‘通过’。”
> —— BadGoods《ui-walkthrough》SKILL.md，v2

## 界面文案与 AI 味

> “界面上每一句话的读者只有一个：正在使用它的用户。这个人没看过聊天记录，不知道需求是什么，不关心你刚改了什么，此刻只想完成手上的事。”
> —— BadGoods《ux-writer》SKILL.md，2.3

> “能用控件说的，不用句子说。”
> —— BadGoods《ux-writer》SKILL.md，2.3
