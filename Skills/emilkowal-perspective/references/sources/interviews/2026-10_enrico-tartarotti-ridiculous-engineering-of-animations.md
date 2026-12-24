# 外部视频嘉宾记录：Enrico Tartarotti — *The Ridiculous Engineering Of Animations*

- **来源链接**：https://www.youtube.com/watch?v=z3Lo5QT7nME
- **发布时间**：2026 年 10 月（视频时长 `18:36`）
- **频道 / 主持人**：Enrico Tartarotti (`https://www.youtube.com/@enricotartarotti`)
- **人物参与方式**：Emil Kowalski 作为特邀专家嘉宾提供语音/口述片段（未真人出镜），解释 UI 动画的物理直觉、缓动曲线与可打断性。
- **可信度**：一手（本人原始口述录音在 YouTube 视频中播出；本存档所录原话来自搜索引擎对 YouTube 视频内容的索引摘录）。

---

## 一、抓取状态与限制说明（如实记录）

1. **YouTube oEmbed 元数据验证**：成功通过 `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=z3Lo5QT7nME&format=json` 验证标题为 `"The Ridiculous Engineering Of Animations"`、作者为 `"Enrico Tartarotti"`。
2. **字幕抓取出错记录**：在本地执行 `yt-dlp --write-auto-sub --sub-lang en --skip-download "https://www.youtube.com/watch?v=z3Lo5QT7nME"` 与 Python `urllib.request` 抓取页面时，均被 YouTube 拦截并返回：
   `ERROR: [youtube] z3Lo5QT7nME: Sign in to confirm you’re not a bot.`（页面仅返回 `<title> - YouTube</title>`，未暴露 `captionTracks`）。
3. **结论**：本环境因未配置登录态 Cookie 且受限于 YouTube 反爬校验，**无法下载完整的 `.vtt` 原始字幕文件**；以下仅保留通过 `search_web` 从该视频索引中提取、经交叉确认可追溯至该视频的逐字原话片段。

---

## 二、已核实的本人逐字口述原话（Verbatim Spoken Excerpts）

### 片段 1（约 `11:15`）：用汽车加速与减速类比 UI 缓动（Easing）

> "and then gets to its top speed and and ends or like starts fast then slows down in the middle because it reaches its top speed and and then it needs to decelerate again like this feels much better because that's how a car sort of moves you kind of want to mimic that to some extent."

### 片段 2（约 `11:35`）：iOS 动画的可打断性与重定目标（Interruptibility / Retargeting）

> "one of the things that contributes to those animations not feeling sluggish is that you have the ability to interrupt them midway. if you swipe something down on iOS you you can still like swipe it up if it's not at the bottom like if it doesn't if it didn't disappear. like all of the things that animate on iOS you can like retarget as they are animating. you have the full control of the UI at all times."

### 片段 3（视频中引用的核心观点表述，见 `search_web` 对 `z3Lo5QT7nME` 的摘录）

> "This one feels slow like it takes a second to get going, this one feels fast and snappy, and this one feels smooth. And the only difference is how much the speed changes over time—or in animation terms, easing... while tweaking this curve seems like a little inconsequential detail, it's actually one of the most important things that goes into how an animation feels."

*(注：片段 3 在表达上带有讲稿/教程修辞感，可能是视频中引自 Emil 课程 `animations.dev` 的解说或为其口述讲解，已与片段 1、2 区分标注。)*

---

## 三、关联排除记录（非本人受访）

1. **Armchair Safari e13: Emil's slick animations**（https://www.youtube.com/watch?v=ofoVCws7gFs ，时长 `13:25`）：经核实为设计师 Jesper Bylund 主持的“浏览并点评他人网页与动效作品”单人评述系列（第 13 期），并非 Emil Kowalski 本人受访。同样因 YouTube `Sign in to confirm you're not a bot` 无法提取字幕，且 `oembed` 返回 `HTTP 401`。
2. **Dive Club / Syntax #1058 / devtools.fm / PodRocket / Przeprogramowani**：经直接抓取上述节目官网 sitemap、单集目录或对应页面源码，均确认 Emil Kowalski **从未作为受访嘉宾出演**（Syntax #1058 与 Dive Club 仅在讨论 AI UI 技能时提及 `emilkowalski/skills`）。
3. **KontainerKonf 演讲者 Emil Kowalski**：同名不同人，为云原生/后端工程管理者，非前端 Design Engineer Emil Kowalski。
