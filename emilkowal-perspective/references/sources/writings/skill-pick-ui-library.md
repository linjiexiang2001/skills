---
source_url: https://aiforui.dev/skills/pick-ui-library.md
fetched_at: 2026-12-07
---

---
title: "Pick a UI Library"
slug: "pick-ui-library"
type: "skill"
description: "Picks the library for a frontend task from a short, curated list I use and trust. This prevents the agent from building a custom toast or installing an abandoned package."
url: "https://aiforui.dev/skills/pick-ui-library"
updatedAt: "2026-09-15"
---

# Pick a UI Library

Picks the library for a frontend task from a short, curated list I use and trust. This prevents the agent from building a custom toast or installing an abandoned package.

```sh
npx skills@latest add emilkowalski/skills --skill pick-ui-library
```

Invoke with `/pick-ui-library`. Updated September 15, 2026.

## What it does

- Reads your `package.json` first, so it builds on what you already have
- Recommends one library per task, with the reason for the recommendation
- Covers the less obvious jobs too: animated numbers, virtualization, drag and drop, state, and styling
- Says when you don’t need a library at all, and when building it yourself is the better call

## When to use it

When you’re wondering whether to build a component yourself or use a library. These days it’s often better to build things yourself, because of how fast it can be done, but sometimes you want to use a prebuilt, high-quality solution.

## What the skill changed

An animated number looks like an easy task until you encounter all the edge cases. Here, the agent keyed each character by its position, so going from $996 to $1,008 changes every character, even the comma, while the width snaps and “/mo” jumps.

[NumberFlow](https://number-flow.barvian.me) keeps each digit in its place, animates the width, and animates the way the value moves. It takes care of all the edge cases.

```
/pick-ui-library the price needs to animate when it changes, what should I install?
```

## Example prompts

```
/pick-ui-library what should I use for the OTP input on the login page
```

```
/pick-ui-library we need a command menu, should we build it or install a library?
```

## Pairs with

- [Ask Sonner](https://aiforui.dev/skills/ask-sonner.md): Once Sonner is the choice
- [Prototyping](https://aiforui.dev/skills/prototype.md): Trying a few different ways
