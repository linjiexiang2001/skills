---
source_url: https://aiforui.dev/skills/ask-emil.md
fetched_at: 2026-12-07
---

---
title: "Ask Emil"
slug: "ask-emil"
type: "skill"
description: "Not sure which skill or what workflow to use? Describe your situation, it’ll point you to the right one, or the right sequence of them."
url: "https://aiforui.dev/skills/ask-emil"
updatedAt: "2026-11-15"
---

# Ask Emil

Not sure which skill or what workflow to use? Describe your situation, it’ll point you to the right one, or the right sequence of them.

```sh
npx skills@latest add emilkowalski/skills --skill ask-emil
```

Invoke with `/ask-emil`. Updated November 15, 2026.

## What it does

- Reads the skill’s own instructions before recommending it
- Recommends one skill, or one short sequence, instead of listing everything that might apply
- Says in a sentence why that skill fits, and names the one you’d reach for next
- Knows the whole path, from trying options and building to breaking it, reviewing, and learning from the session

## When to use it

When you know what you want to do but not which skill does it. There are a lot of skills, and you shouldn’t have to remember every one of them.

It’s also useful when you’re new to the skills and want to see how they fit together.

## What the skill recommended

The same question, answered two ways. Without the skill, the agent lists four skills and leaves the decision to you. With it, the agent picks the skill that fits best, explains why, and tells you what to run after.

```
/ask-emil I want this list to animate when items are added and removed, where do I start?
```

## Example prompts

```
/ask-emil the whole app feels slow, which skill should I run?
```

```
/ask-emil I just built a settings page, what should I check before shipping?
```

## Pairs with

- [Choreograph](https://aiforui.dev/skills/choreograph.md): Where this answer leads
- [Learn Taste](https://aiforui.dev/skills/learn-taste.md): The last step of the path
