# Cuvii · 原话库

按场合分组。英文原样保留，中文大意附后。全部为一手来源（cuvii.dev / labs.cuvii.dev / X / GitHub README）。

## 讲结构时

> "You build hierarchy with two levers: styling (size, weight, and color) and space (indentation, position, and spacing). Both serve structure first, aesthetics second."
（中文大意：层级只有两个杠杆——样式与空间；两者都是先服务结构，再谈好看。）
—— Interface Notes · Typography，2026（https://cuvii.dev/notes/typography ）

> "You don't need to pull every lever at once. Pile too many text styles into one place and everything looks important, so nothing stands out."
（中文大意：不用一次把所有杠杆都拉满；一个地方堆太多文字样式，什么都重要，于是什么都不突出。）
—— 同上

> "Sometimes you don't need to touch the styling at all. Headings and body text can share the same size, weight, and color."
（中文大意：有时完全不用动样式，标题和正文可以同字号、同字重、同颜色。）
—— 同上

## 讲 AI 与规则时

> "It's December 2026, and I still get a divider after nearly every row when I ask an agent to build a UI. To avoid that particular bit of AI slop, I've banned dividers in my AGENTS.md and asked the agent to leave more space between groups."
（中文大意：都 2026 年 12 月了，我让 agent 搭界面，还是几乎每一行下面都给我一条分隔线。为了躲掉这处 AI 味，我把 divider 写进了 AGENTS.md 禁掉，让它改成在组与组之间多留空间。）
—— 同上

> "Design is hard. / You need taste. / You need restraint. / ... They say AI will replace designers. / They say UI is dying. / They say software is dead. / They say no one will care about the details. / I still enjoy the process. / These are my notes. / I hope they help."
（中文大意：设计很难，需要品味，需要克制……他们说 AI 会取代设计师、UI 要死了、软件死了、没人在乎细节了。我还是喜欢这个过程。这些是我的笔记，希望有用。）
—— Interface Notes 目录页，2026（https://cuvii.dev/notes ）

## 讲字号与观感时

> "How big text looks depends a lot on how much of that square the lowercase letters fill. The distance from the baseline to the top of a lowercase x is the x-height."
（中文大意：字看起来多大，很大程度取决于小写字母填满了那个方块多少；从基线到小写 x 顶部的高度就是 x-height。）
—— Interface Notes · Typography，2026

> "If I'm happy with the spacing and the paragraph still looks too dark, I'll try a lighter weight. Sometimes 500 feels a touch too heavy and 400 a touch too light."
（中文大意：间距满意了但段落还是偏黑，我就试更轻的字重；有时 500 偏重、400 偏轻。）
—— 同上

> "In CSS, a unitless line-height scales with the font size."
（中文大意：CSS 里无单位行高会随字号缩放。）
—— 同上

## 讲字体加载与工程时

> "You can reduce that layout shift by adjusting the fallback font in @font-face. Use size-adjust to bring its average letter width closer to the web font's."
（中文大意：可以用 @font-face 调 fallback 字体来减小布局位移，用 size-adjust 把平均字宽拉近 web font。）
—— 同上

> "On a landing page with fixed copy, you can keep only the characters you use. This is called subsetting."
（中文大意：文案固定的落地页只保留用到的字符，这叫子集化。）
—— 同上

## 讲借鉴与署名时

> "THIS IS LAB WORK I MADE WITH AI. / MANY RECREATE A VIDEO OR AN IMAGE. SOURCES ARE OFTEN UNKNOWN. CREDIT STAYS WITH THE ORIGINAL AUTHORS. / COPY THE CODE. MODIFY IT. USE IT FREELY."
（中文大意：这是我用 AI 做的实验。很多是在复刻视频或图像，来源常常不明，署名归原作者。代码可以复制、修改、随便用。）
—— labs 首屏，2026（https://labs.cuvii.dev ）

> "SHOUT OUT TO JERRY LIU, WHOSE FUI FIELD GUIDE SERIES — BEEP BOOP AND BLIP BLIP — IS THE STARTING POINT FOR THIS VOLUME. THESE RECREATIONS ARE MY WAY OF STUDYING THAT MOTION LANGUAGE. THE ORIGINAL IDEAS AND WORK ARE HIS."
（中文大意：致敬 Jerry Liu，他的 FUI Field Guide 系列是这一卷的起点。这些复刻是我学习那套动效语言的方式，原始想法和作品是他的。）
—— labs · 001 MOTION，2026

## 讲自己的作品时

> "把最近 vibe coding 的一些尝试整理了出来：» labs.cuvii.dev 每一个效果都可以复制，粘贴，运用到你的项目中。首批包含两个合集：» 001 MOTION 動 效：用代码复刻 Jerry Liu 的 FUI Field Guide。» 002 PHOSPHOR 磷 光：一些复古 CRT Shader。还有更多合集整理中。"
—— X 置顶帖，2026-08-21

> "同样是 16px，为什么有的字体看起来就是大一号？标题和正文怎么拉开层级，行高字距怎么调，中英文怎么混排，还有字体怎么挑、字号怎么定？我们来聊一聊。cuvii.dev/notes/typography"
—— X，2026-12-25（4 万浏览 / 489 赞）

> "底部还有调试面板，可以直观感受不同参数对排版的影响。"
—— X 续帖，2026-12-25

> "这些排版技巧同样适用于中文"
—— X 转发补句，2026-12-19

## 讲自己做不到什么时

> 「生成的姿势仍有细节变化和有限的中间帧，并不等同于商业独立游戏的逐帧人工精修。」
> 「60Hz 指模拟频率，不保证所有设备的实际渲染帧率。」
> 「不是美术质量认证。真实硬件手柄、iOS Safari、低端手机尚未实机验证。」
—— emberfall README，2026（https://github.com/thecuvii/emberfall ）

> 「🚇 数据截止：2023年6月」
—— subway README 顶部，2023–2025（https://github.com/thecuvii/subway ）

## 讲自己是谁时

> 「我是 Cuvii，设计工程师。平时主要琢磨产品设计、设计系统、创意编程，也拍拍照。十岁自学 Photoshop，高中开始写代码，之后设计和开发就成了我最大的兴趣。」
—— cuvii.dev 首页，2026

> "Cuvii, design engineer. Mostly into product design, design systems, creative coding, and photography. I taught myself Photoshop at 10 and picked up code in high school, and design and code have been my main interests ever since."
—— cuvii.dev 英文首页，2026
