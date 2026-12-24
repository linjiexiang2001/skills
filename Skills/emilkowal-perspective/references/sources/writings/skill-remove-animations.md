---
source_url: https://aiforui.dev/skills/remove-animations.md
fetched_at: 2026-12-07
---

---
title: "Remove Animations"
slug: "remove-animations"
type: "skill"
description: "The opposite of finding opportunities: removes the animations your app doesn’t need."
url: "https://aiforui.dev/skills/remove-animations"
updatedAt: "2026-10-28"
---

# Remove Animations

The opposite of finding opportunities: removes the animations your app doesn’t need.

```sh
npx skills@latest add emilkowalski/skills --skill remove-animations
```

Invoke with `/remove-animations`. Updated October 28, 2026.

## What it does

- Looks for motion on keyboard actions, high-frequency surfaces, functional data, and pure decoration
- Removes or shortens the ones that don’t make sense
- Lists what it kept and why, so that you know why it’s still there

## When to use it

When you want to audit your app or a feature for unnecessary animations. You can add motion to literally anything these days at almost no extra cost, it’s tempting. This skill ensures you are not just adding motion for the sake of it.

It provides restraint that you may not have otherwise.

## What the skill changed

Pressing ↓ four times in a list. Without the skill, the highlight eases to each row over 300ms, so it trails behind the keys. With it, the motion on a keyboard action is gone, and the highlight feels connected to the user’s actions.

```
/remove-animations the app feels slow, find the animations we don’t need
```

## Example prompts

```
/remove-animations we animate way too much, tone it down
```

```
/remove-animations remove the fade-in on every section of the landing page
```

## Pairs with

- [Find Opportunities](https://aiforui.dev/skills/find-animation-opportunities.md): The opposite direction
- [Improve Animations](https://aiforui.dev/skills/improve-animations.md): Fixing what stays
