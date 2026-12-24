---
source_url: https://aiforui.dev/skills/animation-performance.md
fetched_at: 2026-12-07
---

---
title: "Animation Performance"
slug: "animation-performance"
type: "skill"
description: "If your animation doesn’t run at 60 frames per second, nothing else matters. This skill ensures your animations stay smooth regardless of the device or browser."
url: "https://aiforui.dev/skills/animation-performance"
updatedAt: "2026-11-02"
---

# Animation Performance

If your animation doesn’t run at 60 frames per second, nothing else matters. This skill ensures your animations stay smooth regardless of the device or browser.

```sh
npx skills@latest add emilkowalski/skills --skill animation-performance
```

Invoke with `/animation-performance`. Updated November 2, 2026.

## What it does

- Swaps layout and paint properties for ones the compositor handles well, like `transform` instead of `margin`
- Moves motion off the main thread when the page is busy, with CSS, WAAPI, or Motion’s accelerated path
- Catches the subtle issues: React re-rendering every frame, inherited CSS variables, and `will-change` everywhere
- Finds the cause of a dropped frame before changing anything in code

## When to use it

When you encounter any performance issues with your animations.

## What the skill changed

Animating the sidebar with `margin-left` causes the app to drop frames, so the skill uses `transform` instead. The skill analyzed the cause and fixed it.

```
/animation-performance this sidebar animation is janky on my phone
```

## Example prompts

```
/animation-performance why does the drawer drag get laggy with a long list
```

```
/animation-performance should I add will-change to these cards
```

## Pairs with

- [Apple Design](https://aiforui.dev/skills/apple-design.md): Smooth gestures
- [Review Animations](https://aiforui.dev/skills/review-animations.md): Checking it before it ships
