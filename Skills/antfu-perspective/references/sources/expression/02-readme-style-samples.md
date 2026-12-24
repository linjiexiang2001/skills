# 表达样本 02：开源项目 README 与个人主页风格（GitHub / antfu.me）

> 归档用途：记录 Anthony Fu 编写文档、界定“个人偏好（opinionated）”边界及使用极客微幽默的典型风格。  
> 可信度：高｜一手仓库 README / 主页原文

---

## 样本 A：`antfu-collective/ni` README 开篇
- 来源：https://github.com/antfu-collective/ni/blob/main/README.md

```markdown
# ni

~~*`npm i` in a yarn project, again? F\*\*k!*~~

**ni** - use the right package manager
```

- 表达特征：第一行先用删除线自嘲开发者日常踩坑的真实暴躁情绪（并带克制的星号遮罩 `F**k!`），下一行立刻切回极简冷静的产品定位句。

---

## 样本 B：`antfu/eslint-config` README 头部与 FAQ
- 来源：https://github.com/antfu/eslint-config/blob/main/README.md

### 顶部 `[!WARNING]` 免责与边界声明
```markdown
> [!WARNING]
> I am super appreciative and even a bit flattered that so many of you are fond of using this config. For that reason, I tried to make it as flexible and customizable as possible to fit more use cases.
>
> However, please keep in mind that this is still **_a personal config_** with a lot of opinions. Changes might not always work for everyone and every use case.
>
> If you are using this config directly, I suggest you **review the changes every time you update**. Or if you want more control over the rules, always feel free to fork it. Thanks!
```

### FAQ 坦承「极度主观（very opinionated）」
```markdown
### Top-level Function Style, etc.

I am a very opinionated person, so as this config. I prefer the top-level functions always using the function declaration over arrow functions; I prefer one-line if statements without braces and always wraps, and so on. I even wrote some custom rules to enforce them.

I know they are not necessarily the popular opinions. If you really want to get rid of them, you can disable them with:

```ts
import antfu from '@antfu/eslint-config'

export default antfu({
  lessOpinionated: true
})
```

### I prefer XXX...

Sure, you can configure and override rules locally in your project to fit your needs. If that still does not work for you, you can always fork this repo and maintain your own.
```

---

## 样本 C：个人主页 `antfu.me` 开篇与自我标签
- 来源：https://github.com/antfu/antfu.me/blob/main/pages/index.md

```markdown
Hey! I'm Anthony Fu, a fanatical open sourceror and design engineer.
```

- 表达特征：自造合成词 **`open sourceror`**（open source + sorcerer，开源魔法师）；在社交链接中按语言严格切分账号：`Twitter (@antfu7)`、`中文推 (@antfuzh)`、`日本語 (@antfujp)`、`Bluesky (@antfu.me)`。
