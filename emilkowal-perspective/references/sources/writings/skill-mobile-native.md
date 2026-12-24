---
source_url: https://aiforui.dev/skills/mobile-native.md
fetched_at: 2026-12-07
---

---
title: "Mobile Native"
slug: "mobile-native"
type: "skill"
description: "Makes your web app feel better on touch devices. It fixes all of the small things that separate a website from an app."
url: "https://aiforui.dev/skills/mobile-native"
updatedAt: "2026-09-15"
---

# Mobile Native

Makes your web app feel better on touch devices. It fixes all of the small things that separate a website from an app.

```sh
npx skills@latest add emilkowalski/skills --skill mobile-native
```

Invoke with `/mobile-native`. Updated September 15, 2026.

## What it does

- Matches what you describe to a problem from the “symptom table”, then fixes it
- Puts hover behind `@media (hover: hover)` so you don’t see hovers on touch devices and removes tap highlight, so taps don’t flash or stick
- Fixes heights with `dvh`, inputs that zoom the page, laggy taps, pull-to-refresh, and content under the notch
- Tells you which fixes it verified from the code and which you need to check on a real device, as those are required sometimes as well

## When to use it

When you want your web app to feel right on a phone, or touch devices in general. Most apps don’t go that extra mile, so it’s an easy way to improve the experience and stand out.

## What the skill changed

Without the skill, the browser flashes its gray tap highlight, and the hover style stays applied even after you release the button, so it looks selected. With the skill, the press shows while you are touching the button, and nothing is left behind after you release it.

```
/mobile-native on my iPhone buttons flash gray when I tap them and stay highlighted
```

## Example prompts

```
/mobile-native the page zooms in when I focus the email input
```

```
/mobile-native our bottom bar sits under the home indicator
```

## Pairs with

- [Apple Design](https://aiforui.dev/skills/apple-design.md): Gestures that feel native
- [Break UI](https://aiforui.dev/skills/break-ui.md): Narrow screens, long text
