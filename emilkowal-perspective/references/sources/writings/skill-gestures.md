---
source_url: https://aiforui.dev/skills/gestures.md
fetched_at: 2026-12-07
---

---
title: "Gestures"
slug: "gestures"
type: "skill"
description: "Contains all the knowledge you need related to gestures. Whether it’s building a drawer, a sheet, a swipeable card, or a modal, this skill will help you."
url: "https://aiforui.dev/skills/gestures"
updatedAt: "2026-11-08"
---

# Gestures

Contains all the knowledge you need related to gestures. Whether it’s building a drawer, a sheet, a swipeable card, or a modal, this skill will help you.

```sh
npx skills@latest add emilkowalski/skills --skill gestures
```

Invoke with `/gestures`. Updated November 8, 2026.

## What it does

- Tracks the pointer 1:1 with motion values, and rubber-bands past the edges
- Dismisses on distance or velocity, and carries the momentum on release
- Derives linked values like the overlay’s opacity from how far the sheet has been dragged

## When to use it

When you build anything people drag, swipe, fling, or hold. Also when you have performance issues with gestures.

## What the skill changed

The drawer on the left below has a simple dragging mechanism. Drag it until a certain threshold is reached, and the drawer will be dismissed. We can do better than that. This skill implements velocity-based dismissal, if the drag is fast enough, the drawer will be dismissed without waiting for the threshold to be reached.

```
/gestures make this bottom sheet draggable with swipe to dismiss
```

## Example prompts

```
/gestures add drag to this notification so I can swipe it away
```

```
/gestures the drawer jumps when I let go halfway
```

## Pairs with

- [Apple Design](https://aiforui.dev/skills/apple-design.md): Springs and momentum
- [Animation Performance](https://aiforui.dev/skills/animation-performance.md): Ensure dragging stays smooth
