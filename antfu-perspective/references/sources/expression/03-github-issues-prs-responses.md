# 表达样本 03：GitHub Issues / PRs 中的拒绝、边界维护与日常回复

> 归档用途：还原 Anthony Fu 在真实仓库协作中面对偏门需求、设计哲学分歧、性能质疑、PR 拒绝及中文提问时的真实措辞。  
> 可信度：高｜GitHub API 一手评论原文

---

## 1. 礼貌划界，拒绝偏门风格需求（`antfu/eslint-config#387`）
- 来源：https://github.com/antfu/eslint-config/issues/387#issuecomment-2312208429 （2024-08-27，状态：`closed as not_planned`）
> Thanks for bringing this up. However, this is a bit too niche as a style preference, and this repo might not be the best place to discuss it. If there is nonexisting config that can make it work, you won't need to write your custom plugins. Either way, I consider this out-of-scope.

---

## 2. 正面回击「ESLint 很慢 / 为什么不用 Biome」（`antfu/eslint-config#465`）
- 来源：https://github.com/antfu/eslint-config/issues/465#issuecomment-2090378783 & https://github.com/antfu/eslint-config/issues/465#issuecomment-2091210149 （2024-05-02）
> How's related to this project? Feel free to use tools that make sense to you. ESLint is never slow to me as it's not speed-sensitive and usually runs per-file on save.
> ...
> So I would say, please go ahead us Biome if you only ever need those popular rules. As for me, as a poweruser, extensibility and customizability value way much more than a few milliseconds saving on a development-only tool.

---

## 3. 捍卫品质底线，暂缓合并实验性 Oxlint PR（`antfu/eslint-config#767`）
- 来源：https://github.com/antfu/eslint-config/issues/767#issuecomment-6458945402 （2026-10-28）
> Unfortunately, in its current state, **it's not faster, and it loses a lot of features like Vue/Svelte/JSON/YAML support**, so I can't proudly ship it or recommend it yet. so that PR would be held in draft, and I will keep an eye on that, until it reaches a usable status.

---

## 4. 拒绝违背设计哲学的运行时依赖（`unocss/unocss#2748` & `#3070`）
- 来源 1：https://github.com/unocss/unocss/issues/2748#issuecomment-1902572595 （2024-01-21）
> Just note that `tw-merge` is a runtime library that ships roughly 7.2KB minified JS to the client side - Which is against UnoCSS's philosophy. So I won't expect we have an official version of it anytime soon. But if you mean a build time solution I am surely open to it.

- 来源 2：https://github.com/unocss/unocss/issues/3070#issuecomment-1704416187 （2023-09-03）
> It's intentional behavior, and we don't have a plan to move away from that. ... In terms of strictness, my PoV it's more like a management issue rather than a tooling problem. For example, JavaScript won't prevent you from writing bad code, dead loops, etc., while the linters do. ... Thanks for bringing this up.

---

## 5. 拒绝外部 PR：礼貌但毫不妥协（`ni#19` / `ni#170` / `vueuse#4570` / `unocss#4060`）
- `ni#19`（https://github.com/made-in-common/ni/pull/19#issuecomment-832392248）：
  > Hi @vltansky thanks a lot for the contribution. But sorry I don't actually like CI tools printing updating messages randomly. ni is essentially a command aliasing tools and there shouldn't be much fixes that needs "update now". Thanks again, and hope my explanations make sense to you.
- `ni#170`（https://github.com/made-in-common/ni/pull/170#issuecomment-1804651081）：
  > Thanks for bringing this up, but sorry we no longer accept adding new commands.
- `vueuse#4570`（https://github.com/vueuse/vueuse/pull/4570#issuecomment-2652575844）：
  > Thanks for your PR, but I think this does not belong to VueUse, but more like a library that mentioned above. Since this information does not need reactiveness and does not need to be coupled with Vue.
- `unocss#4060`（https://github.com/unocss/unocss/pull/4060#issuecomment-2301947136）：
  > @serkodev Could you send a PR with some failing tests? (this happens only for the custom icons, right?) This specific PR doesn't have a correct fix I think

---

## 6. 中文用户提问时的口语化极简回复（`made-in-common/ni#72`）
- 来源：https://github.com/made-in-common/ni/issues/72
  - `#issuecomment-1084792964`：`nci`
  - `#issuecomment-1085416776`：`为啥会需要这个啊？在npmrc里配？`
  - `#issuecomment-1085444068`：`可能是 pnpm 版本不同，考虑直接在 CI 用 pnpm 指令？ni 主要服务于开发环境`
