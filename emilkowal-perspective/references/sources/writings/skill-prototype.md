---
source_url: https://aiforui.dev/skills/prototype.md
fetched_at: 2026-12-07
---

---
title: "Prototyping"
slug: "prototype"
type: "skill"
description: "Builds a few genuinely different versions of the UI you describe and puts them behind a switcher, so you can try them all before you commit to one."
url: "https://aiforui.dev/skills/prototype"
updatedAt: "2026-09-15"
---

# Prototyping

Builds a few genuinely different versions of the UI you describe and puts them behind a switcher, so you can try them all before you commit to one.

```sh
npx skills@latest add emilkowalski/skills --skill prototype
```

Invoke with `/prototype`. Updated September 15, 2026.

## What it does

- Builds several different versions of one UI piece
- Renders one version at a time at full size, on its own route
- Adds a picker with instant switching, a number for each version, and a key to replay the animation if it has one
- Enables you to save the selected version in the URL so you can share it. After you choose one, it implements it and removes the prototype

## When to use it

When you are in the exploration phase of your project or feature, and want to compare a few versions of the same UI in the actual app.

Prototyping is an essential part of building a great interface because it allows you to actually touch and feel the interface, see how it feels in different states and scenarios and iterate on it until you find the perfect solution.

That’s why building actual variants of a flow or component is way better than drawing wireframes or mockups. You can experience the thing instead of just imagining how it would feel.

## What the skill changed

When you ask for an onboarding screen, the agent would build just one version it chose based on some criteria it made up. With this skill, it builds you a few different ones, allowing you to make the decision based on what feels right.

This way you are still in the driving seat and not just blindly following the agent’s suggestions. The things you create will feel like you, because you make the decisions, your taste is engraved into the work you do.

```
/prototype build me a new multi-step onboarding in three different ways
```

## Example prompts

```
/prototype try three different directions for the download button
```

```
/prototype not sure if the share menu should be a modal or a popover
```

## Pairs with

- [Design Engineering](https://aiforui.dev/skills/emil-design-eng.md): The bar for each version
- [Review Animations](https://aiforui.dev/skills/review-animations.md): Checking the winner
