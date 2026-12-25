# 封存件（验证用，内容不写进 SKILL.md / casebook.md / voice.md）

从一手材料挑了 4 件「有岔路的具体决定」留作考题。它们的具体参数与取舍**刻意没有**写进成品技能。

## H1 · solaris 的纹理与包体边界

- 出处：https://github.com/thecuvii/solaris （README，2026-09）
- 问题：你要发布一个 14 个天体的 React shader 组件库，纹理贴图每张几百 KB。包体、入口和失败恢复你会怎么切？
- 他实际怎么做：
  1. 每个天体一个 subpath 入口（`@cuvii/solaris/moon`、`/saturn`…），应用只 import 用到的；
  2. **纹理文件不进 npm 包**，由使用者托管或给 CORS 地址，通过 `textures` prop 传入；
  3. 默认开启离屏暂停、WebGL context 恢复、reduced-motion；
  4. 每个视觉参数在 JSDoc 里标单位、有效范围、默认值。
- 为什么选它：有明确岔路（打包纹理 vs 不打包），答案不是常识。

## H2 · flapkit 的板面结构约束

- 出处：https://github.com/thecuvii/flapkit （README，2026-09）
- 问题：翻页字符牌要支持多行、每行可有不同字符集与配色。你会让使用者自由组合，还是限制结构？
- 他实际怎么做：
  1. 一行里所有 cell 必须与首行结构一致——「that is the physical board」，不同布局要另开 Root 或 Grid；
  2. 只在相邻横向区域需要不同 label / deck / variant 时才引入 `Group`；
  3. 行与组可给稳定 ID，但 **ID 不保留进行中的动画状态**：重排会重建 cassette 并从当前目标重新起翻；
  4. 改值只更新「解析后 deck 位置变了」的那些 cassette。
- 为什么选它：物理隐喻反过来约束 API，靠背金句推不出来。

## H3 · emberfall 的语言切换与战斗状态

- 出处：https://github.com/thecuvii/emberfall （README，2026-09）
- 问题：实时动作游戏要支持中英即时切换，切换时正在进行的战斗怎么办？
- 他实际怎么做：
  1. 不重开战斗、不重置生命与冷却；
  2. 切换时**清空输入并取消正在进行的蓄力**，避免误释放；
  3. 首次访问按浏览器语言，未匹配回退英文；选择存 `emberfall-language`，禁用存储时本次页面仍可切；
  4. 词条集中在一个 i18n 文件，静态文本只更新文本节点，不替换按钮或 canvas；
  5. 有自动化检查覆盖运行中切换、菜单、键盘焦点和漏译。
- 为什么选它：典型的「没人会想到的细节」。

## H4 · lint 的硬规则取向

- 出处：https://github.com/thecuvii/lint （README，2026-11/12）
- 问题：给一个新仓库定 lint 基线，你会禁什么、会怎么让 agent 也遵守？
- 他实际怎么做：
  1. 禁 `no-explicit-any`；`consistent-type-assertions: never`；禁 `ban-ts-comment`；
  2. 可选层禁 `../` 相对父级导入；
  3. `init` 读 workspace catalog 与 tsconfig、识别框架后写配置，并**更新 AGENTS.md 里由它托管的一段**；
  4. 已有文件默认不覆盖，需 `--force`。
- 为什么选它：体现「规则要能被 agent 读到」，但成品只保留主张、不保留条目。

## 使用说明

成品技能不含上述四条的具体参数与取舍。验证完成后可解封进案例库，需在 FIDELITY.md 注明哪几件是测后才收进去。
