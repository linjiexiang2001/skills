# 表达样本 01：博客长文与中英双语自述（antfu.me）

> 归档用途：记录 Anthony Fu 在个人博客中自创/重构概念、中英双语切换、自我剖析与坦诚表达的典型样本。  
> 来源仓库：`antfu/antfu.me`（可信度：高｜一手博客原文）

---

## 样本 A：重构「Yak Shaving」与自述开端

- 来源（EN）：https://antfu.me/posts/about-yak-shaving （2021-05-19）
- 来源（ZH）：https://antfu.me/posts/about-yak-shaving-zh （2021-05-19）

### 英文原文节选
> Yak Shaving usually refers to something negative, emphasizing inattentiveness or lack of clarity of purpose. But I kinda think it's also an important source of motivation for many things. When a person needs a tool, they are most motivated to solve it and make it happen. I, not coincidentally, am an obsessive Yak Shaving fan.
> ...
> The most important part of making Yak Shaving great is to **just be good enough** -- do not have too much expectation, if the idea is verified feasible, make it just good enough; if the idea does now work, don't be discouraged, just throw it away, maybe one day you can pick it back up again with new ideas.
> ...
> Cheers, and happy hacking!

### 中文对照原文节选
> 我猜大家多多少少都有过类似的经历。Yak Shaving 通常在指一些相对负面的东西，强调做事不专心或是目标不明确等等。而我却觉得，这反而是促成很多事情的重要动力来源。当一个人需要一个工具的当下，他最有动力去解决它把它实现出来。而我，不巧就是一个痴迷 Yak Shaving 的人。
> ...
> 利用 Yak Shaving 最重要的一点莫过于**点到为止** -- 不要抱有太大的期待，如果想法被验证了可行，做到够用即可；如果想法不可行，也不必气馁，丢掉便是了，也许哪天想明白了也可以再捡回来。
> ...
> 这样的故事我大概可以说上一天，几乎每个项目的背后都有这样一个试图去解决某个问题的动机。流水账了这么多，我想要说的是，利用得当，Yak Shaving 可以成为一个很好的驱动进步的引擎。
> ...
> Anyway，恭喜进入正循环！

---

## 样本 B：《Mental Health in Open Source / 开源的心理建设》（2024-03-16）

- 来源（EN）：https://antfu.me/posts/mental-health-oss
- 来源（ZH）：https://antfu.me/posts/mental-health-oss-zh

### 英文原文节选
> **TL;DR**: I am doing great and not going anywhere. Having some pressure but still holding up and trying to improve. Thank you and don't worry!
>
> For me, it's so much a challenge. I am quite introverted, I am not good at chatting or making conversations. I was terrible on my English exams back in school, and wasn't confident at all to speak in English. I got stage fright even just in front of my classmates. And I suppose I don't enjoy team management either, even though I never led a team - so many things to be afraid of.
> ...
> I am probably reluctant to admit my potential burnout. Not because I am afraid of it, but more like, I don't want to give up and handle it passively. I know to take rest when I need it, but calling myself "burnout" and giving up is an "easy way out" to escape from the responsibilities. I want to find out the _"root cause"_ and try to improve the situation instead of just _"workaround"_ it.
> ...
> **Thank you** for reading through my messy and verbose thoughts until the end!
> I know my opinions must be heavily biased.

### 中文版对应段落（体现「省流」及中英夹杂特点）
> **省流**: 我目前状态良好，并没有要离开开源。尽管还有一些压力，但仍然在尝试并改进现状。感谢关心！
> ...
> 我可能不愿意承认我潜在的倦怠（burnout）。这并不是因为我害怕，而是我不想轻言放弃，也不想被动地去应对。我知道该休息时就要休息，但称自己为「倦怠」并放弃对我来说像是一种「逃避责任」的「捷径」。我想找出「root cause」（根本原因），并尝试改善情况，而不仅仅是「workaround」（临时应对）。
> ...
> 可能是我太喜欢编程了，以至于我对这件事并没有强烈的感觉。对我而言，「工作」和「娱乐」的界限是相当模糊的。有时，一个最开始以娱乐为初衷的项目最终也可能演变成一个大家都依赖的重要项目。

---

## 样本 C：为什么推崇「Progressive Paths / 渐进式路径」与推翻 Zero-Major

- 来源（Talk）：https://github.com/antfu/talks/blob/main/2024-02-29/src/slides.md
- 来源（Blog）：https://antfu.me/posts/epoch-semver （2025-01-07）

### 演讲逐字稿节选（Vue Amsterdam 2024）
> From my understand, I think the progressive of breaking changes is fundamentally allowing the co-existence.
> When we make changes, we should provide the "middle stages" for ppl to take a rest on migration, allowing the coexistence of both legacy and new.
> ...
> To finish my talk with one sentence, I'd say "To provide the progressive paths, is to enable users the capability of 'Divide and Conquer' towards the goals they have".

### 《Epoch Semantic Versioning》推翻自己过往实践的原文
> I have to admit that sticking to **zero-major versioning isn't the best practice.** While I aimed for more granular versioning to improve communication, using zero-major versioning has actually limited the ability to convey changes effectively. In reality, I've been wasting a valuable part of the versioning scheme due to my peculiar insistence.
> ...
> Of course, I'm not suggesting that everyone should adopt this approach. It's simply an idea to work around the existing system, and only for those packages with this need.
