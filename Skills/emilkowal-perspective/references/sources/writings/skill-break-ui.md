---
source_url: https://aiforui.dev/skills/break-ui.md
fetched_at: 2026-12-07
---

---
title: "Break UI"
slug: "break-ui"
type: "skill"
description: "Tries to break your UI by using worst-case data: long names, unusual emails, one-letter names, huge counts, and empty lists. It creates a report and fixes each issue."
url: "https://aiforui.dev/skills/break-ui"
updatedAt: "2026-10-02"
---

# Break UI

Tries to break your UI by using worst-case data: long names, unusual emails, one-letter names, huge counts, and empty lists. It creates a report and fixes each issue.

```sh
npx skills@latest add emilkowalski/skills --skill break-ui
```

Invoke with `/break-ui`. Updated October 2, 2026.

## What it does

- Maps every field in your UI so it knows how long the dynamic values can get
- Builds a worst-case dataset: long, short, missing, huge, empty, non-Latin, emojis
- Puts it behind a “Demo data / Worst case” toggle, so you can see the before and after
- Reports each broken UI element with its cause and fix, like `min-width: 0` or `Intl.PluralRules`

## When to use it

This has many use cases, but I personally use it before I ship any feature. Literally any feature. Prevents unexpected surprises in production.

## What the skill changed

The skill prepares you for the worst-case scenario by simply showing you what it would look like. It then fixes the issues, so the UI looks good regardless of how wild the data is. You can see the before and after below.

```
/break-ui try to break the member row in the team settings
```

## Example prompts

```
/break-ui stress test this table with the worst data you can think of
```

```
/break-ui I built this settings page, can you help me test it?
```

## Pairs with

- [Mobile Native](https://aiforui.dev/skills/mobile-native.md): Narrow screens and phones
- [Review Animations](https://aiforui.dev/skills/review-animations.md): The motion side of a review
