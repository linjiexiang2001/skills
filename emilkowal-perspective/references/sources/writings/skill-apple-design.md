---
source_url: https://aiforui.dev/skills/apple-design.md
fetched_at: 2026-12-07
---

---
title: "Apple Design"
slug: "apple-design"
type: "skill"
description: "Apple’s principles for interface design and fluid motion, distilled from their WWDC design talks and translated for the web."
url: "https://aiforui.dev/skills/apple-design"
updatedAt: "2026-09-15"
---

# Apple Design

Apple’s principles for interface design and fluid motion, distilled from their WWDC design talks and translated for the web.

```sh
npx skills@latest add emilkowalski/skills --skill apple-design
```

Invoke with `/apple-design`. Updated September 15, 2026.

## What it does

- Tracks the pointer 1:1 during a gesture and responds on pointer-down
- Builds momentum-based gestures, it projects momentum so a flick lands where it was going
- Keeps every transition interruptible, animating from the current value instead of the target
- Covers materials, depth, and typography, not just motion

## When to use it

This can be used for lots of different things. As long as you want your product to feel like it belongs in the Apple ecosystem, this skill will help you.

## What the skill changed

The same quick flick toward the top right. Without the skill, the window snaps to whichever corner it’s nearest, which is still the one it was initiated from. With the skill, the release velocity is projected forward, so it lands in the corner you flicked it to. It carries your momentum forward.

Apple does this all over their products to make them feel more natural and fluid. This feels intuitive, when you throw something, it keeps going in the direction you threw it in.

```
/apple-design make this picture-in-picture video snap to the corners like on iOS
```

## Example prompts

```
/apple-design the sheet feels dead when I let go of it
```

```
/apple-design what spring should I use for this drawer
```

## Pairs with

- [Design Engineering](https://aiforui.dev/skills/emil-design-eng.md): The rest of the craft
- [Animation Performance](https://aiforui.dev/skills/animation-performance.md): Ensure dragging stays smooth
