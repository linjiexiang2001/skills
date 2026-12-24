---
source_url: https://aiforui.dev/skills/learn-taste.md
fetched_at: 2026-12-07
---

---
title: "Learn Taste"
slug: "learn-taste"
type: "skill"
description: "Collects every design correction you made during a session and turns each one into a strict rule with reasoning, so that the next agent doesn’t make the same mistake."
url: "https://aiforui.dev/skills/learn-taste"
updatedAt: "2026-11-12"
---

# Learn Taste

Collects every design correction you made during a session and turns each one into a strict rule with reasoning, so that the next agent doesn’t make the same mistake.

```sh
npx skills@latest add emilkowalski/skills --skill learn-taste
```

Invoke with `/learn-taste`. Updated November 12, 2026.

## What it does

- Finds every correction, including the ones you haven’t explicitly expressed. Think edits you made to its files, repeated nudges, and reverted changes
- Turns a fix on one component into a rule for every similar one, so it can be applied to a larger surface area
- Never makes up a reason. When you didn’t say why, it proposes one and asks you to confirm it
- Writes the rules into your `DESIGN.md`, or suggests a lint rule when a check would catch the mistake more reliably

## When to use it

At the end of a session where you corrected the agent more than once. Every correction could be saved so that the next session doesn’t make the same mistake again.

Once you run it after enough sessions, your `DESIGN.md` becomes a record of your taste that every agent in the project reads before it touches the UI. An improvement that compounds over time.

## What the skill proposed

The same session, wrapped up two ways. Without the skill, the agent writes two vague rules with no reasons, and misses the duration you changed yourself. With it, each correction becomes a rule a future agent can follow, with the reason attached.

The reason behind the decision is extremely important. If the agent knows the why, it can extend that rule to other parts of the UI.

```
/learn-taste go through this session and pull out everything I corrected
```

## Example prompts

```
/learn-taste look at my last 3 sessions too, I keep fixing the same things
```

```
/learn-taste prune, DESIGN.md is getting long
```

## Pairs with

- [Design Engineering](https://aiforui.dev/skills/emil-design-eng.md): The taste it starts from
- [Prototyping](https://aiforui.dev/skills/prototype.md): Choices worth recording
