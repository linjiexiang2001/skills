# Agents with Taste, emilkowalski/skills & pick-ui-library

- **Source URL**: https://emilkowal.ski/ui/agents-with-taste
- **Retrieved**: 2026-12-07
- **Archive Note**: Primary pivot toward AI for UI (2026), encoding taste into SKILL.md, and replacing Vaul with Base UI Drawer in his own curated library picker.

---

## Part 1: Agents with Taste

URL: https://emilkowal.ski/ui/agents-with-taste


Agents with Taste

Emil KowalskiDesign Engineer

An engineer has never been more leveraged than today thanks to a fleet of agents. But when it comes to more visual work, like animations, coding agents don’t quite know what great feels like.

My way of getting there is to create a skill file for each aspect of the interface. If you know what great feels like, describe the rules, then give them to your agents so they can follow them.

The result is an AI that has your taste and knowledge and can produce significantly better results, like the interactive Linear logo I made with Claude Code:

Transferring taste

With enough experience, you can not only tell what feels better, but also why. By then you’ve not only built your taste, but also the ability to articulate it.

The correct animation below feels right, because it animates from a higher initial scale value. It makes the movement feel more gentle, natural, and elegant.

scale(0) on the left feels wrong because it looks like the element comes out of nowhere. A higher initial value resembles the real world more. Just like a balloon, even when deflated it has a visible shape, it never disappears completely.

Options

Options

That’s the why. There’s no magic involved. Almost every “taste” decision has a logical reason if you look close enough. This applies to any other  discipline really.

Of course the more creative part of the job is still up to you, but the more you can package into a skill, the more leverage you can get out of your agents.

Since we know how to articulate why something feels good, we can use that knowledge to guide the agents, just like you would guide a less experienced designer. In this case the scale trick and many others live under “Practical Tips” in my skill:

## Practical Tips

| Scenario                        | Solution                                        |
| ------------------------------- | ----------------------------------------------- |
| Make buttons feel responsive    | Add `transform: scale(0.97)` on `:active`       |
| Element appears from nowhere    | Start from `scale(0.95)`, not `scale(0)`        |
| Shaky/jittery animations        | Add `will-change: transform`                    |
| Hover causes flicker            | Animate child element, not parent               |
| Popover scales from wrong point | Set `transform-origin` to trigger location      |
| Sequential tooltips feel slow   | Skip delay/animation after first tooltip        |
| Small buttons hard to tap       | Use 44px minimum hit area (pseudo-element)      |
| Something still feels off       | Add subtle blur (under 20px) to mask it         |

Practical tips for building better animations.

Another example is choosing the right easing, the most important part of any animation. This is strict so the agent doesn’t have to guess or make up its own rules. It just follows the flowchart and picks the right easing according to my philosophy.

## Easing Decision Flowchart

Is the element entering or exiting the viewport?
├── Yes → ease-out
└── No
├── Is it moving/morphing on screen?
│   └── Yes → ease-in-out
└── Is it a hover change?
├── Yes → ease
└── Is it constant motion?
├── Yes → linear
└── Default → ease-out

Choosing the right easing has never been easier.

We can then cover all other ingredients of an animation so that the agent knows exactly what to do in each scenario. Duration is another animation piece:

## Duration Guidelines

| Element Type                      | Duration  |
| --------------------------------- | --------- |
| Micro-interactions                | 100-150ms |
| Standard UI (tooltips, dropdowns) | 150-250ms |
| Modals, drawers                   | 200-300ms |

**Rules:**
- UI animations should stay under 300ms
- Larger elements animate slower than smaller ones
- Exit animations can be ~20% faster than entrance
- Match duration to distance - longer travel = longer duration

Duration guidelines for UI animations.

You can package any “taste” decision into a skill in this way, whether it’s layout, icons, or color theory. Here are some rules on typography in one of my skill files:

## Typography

1. Cap body text at about 65ch instead of stretching full width so line length stays comfortable to read.
2. Apply `tabular-nums` to price columns so digits align and the column reads cleanly.
3. Use the `…` character instead of `...` in markup so truncation follows the container instead of snapping at a fixed character count.
4. Loosen letter-spacing on uppercase labels; tight uppercase reads cramped.
5. Declare a fallback stack whose x-height and weight match the primary face so loading does not cause layout shift.
6. Reserve underlines for links; emphasize non-link text with weight or color so underline stays a reliable affordance and people are not tempted to click inert copy.
7. Prefer bold for interface emphasis and keep italic for citations and linguistic stress in prose — italic hierarchy reads like print editorial, not UI hierarchy.

So take a step back, ask yourself why you made a certain decision, articulate clearly why something has to be done this way, set the rules, be strict. To make this process easier, I use the skill-creator skill from Anthropic.

After you’ve packaged your taste into a skill, you can feed it to your coding agents.

Here’s me asking Claude Code to improve a dialog animation using my animation skill. It gives me a clear list of issues based on the rules I defined and a before and after table of what has changed:

00:00

-00:00

Going further

Turning your taste into skills is a big part of aiforui.dev, my course on using AI for interface work. Enrollment opens again on January 19th, but you can get two free lessons now by joining the waitlist.

Get two free lessons

---

## Part 2: emilkowalski/skills README

<a href="https://aiforui.dev/">
<img width="360" height="202" alt="opengraph-image 2" src="https://github.com/user-attachments/assets/84fca9a6-0b2b-4927-8f48-f3ce194a5c47" />
</a>

# Skills For Designers and Engineers

[![skills.sh](https://skills.sh/b/emilkowalski/skills)](https://skills.sh/emilkowalski/skills)

For designers and engineers to help them build better user interfaces.

Knowing whether you made a right choice when it comes to animations, or design in general, is hard. These skills aim to help you get to those right decisions faster.

They are based on my years of experience working at companies like Vercel and Linear.

All the skills here are a side-effect of domain-expertise. AI doesn’t replace such expertise, it amplifies what you can get out of it and makes you way better relative to others.

So learn to code, design, or develop expertise in any other field. It’s extremely valuable.

You can stay up to date with my skills here:

[Sign Up To The Newsletter](https://aiforui.dev/newsletter)

## Install

```bash
npx skills@latest add emilkowalski/skills
```

Or, in Claude Code, install it as a plugin:

```
/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski
```

Plugin skills are namespaced, so you call them as `/emil:animate`, `/emil:review-animations`, and so on. Claude still picks them up on its own when your request matches.

Every skill page at [aiforui.dev/skills](https://aiforui.dev/skills) shows when to use the skill, an example of the result, and prompts to try.

## Why use it?

Agents don’t have great taste

I have seen plenty of times that agents don’t pick the right ingredients for an animation. An `ease-in` easing for an enter animation when it’s supposed to be `ease-out` ([here’s why](https://emilkowal.ski/ui/7-practical-animation-tips#4.-choose-the-right-easing)). Or they choose a solid border instead of a semi-transparent shadow for your UIs.

All these small things compound and make your interface either amazing, or just... not that great.

As explained in [Agents with Taste](https://emilkowal.ski/ui/agents-with-taste), these skills list all the little mistakes agents can potentially make and explain how to fix them.

This is your shortcut to great interfaces. A shortcut to stand out in a sea of slop.

## Reference

- **[emil-design-eng](https://aiforui.dev/skills/emil-design-eng)** — The main skill that consists of mostly animation, but also some design advice.
- **[animate](https://aiforui.dev/skills/animate)** — Builds an animation from scratch while choosing the correct curve, duration, properties, and so on.
- **[animate-expo](https://aiforui.dev/skills/animate-expo)** — The same bar, for React Native and Expo: gestures, sheets, haptics, screen transitions, and keeping motion off the JS thread.
- **[review-animations](https://aiforui.dev/skills/review-animations)** — Review your animations in a strict way, based on my rules.
- **[improve-animations](https://aiforui.dev/skills/improve-animations)** — Audit all the animations in your codebase and get prioritized, self-contained plans that any agent can execute.
- **[find-animation-opportunities](https://aiforui.dev/skills/find-animation-opportunities)** — Search your UI for places that would genuinely benefit from motion, while also telling you what not to animate.
- **[remove-animations](https://aiforui.dev/skills/remove-animations)** — The opposite of finding opportunities: remove the animations your app doesn't need, think of motion on keyboard shortcuts, fade-ins on every section, and delay on every tooltip in a group.
- **[choreograph](https://aiforui.dev/skills/choreograph)** — Coordinate several elements that animate together: what leads, what follows, what runs in parallel, and what shouldn't move at all.
- **[animation-performance](https://aiforui.dev/skills/animation-performance)** — Fix animations that drop frames. It includes lots of subtle issues that most agents miss.
- **[animation-vocabulary](https://aiforui.dev/skills/animation-vocabulary)** — Get better animations from an AI by telling it exactly what you want by using the right words.
- **[apple-design](https://aiforui.dev/skills/apple-design)** — Apple’s principles for interface design and fluid motion, distilled from their WWDC design talks and translated for the web.
- **[gestures](https://aiforui.dev/skills/gestures)** — Build drag, swipe, and sheet interactions that track the finger 1:1, carry the speed of the release, and can be caught mid-animation.
- **[pick-ui-library](https://aiforui.dev/skills/pick-ui-library)** — Have your agent pick the right library for the task based on libraries I use and trust, instead of letting AI hand-roll a toast component or install an abandoned package.
- **[prototype](https://aiforui.dev/skills/prototype)** — Build multiple different versions of a UI piece you describe and go through them using a switcher.
- **[mobile-native](https://aiforui.dev/skills/mobile-native)** — Make your web app feel native on a phone: sticky hover states, tap highlight flashes, the 100vh bug, inputs that zoom the page, laggy taps, safe areas, and the rest of the small fixes that separate a website from an app.
- **[break-ui](https://aiforui.dev/skills/break-ui)** — Try to break the UI you built with worst-case data: long names, unusual emails, one-letter names, huge counts, empty lists, long labels.
- **[fix-layout-shift](https://aiforui.dev/skills/fix-layout-shift)** — Load every page on a slow connection at mobile and desktop widths, record every layout shift (on load and after interaction), fix the cause instead of the symptom, and get a before and after video of every fix.
- **[learn-taste](https://aiforui.dev/skills/learn-taste)** — Run it at the end of a session. It collects every design correction you made, including the edits you made yourself, and turns each one into a rule with its reason in your `DESIGN.md`, so the next agent doesn’t make the same mistake.
- **[ask-emil](https://aiforui.dev/skills/ask-emil)** — Not sure which skill to use? Describe your situation and it points you to the right skill, or the right sequence of them, from idea to shipped.
- **[ask-sonner](https://aiforui.dev/skills/ask-sonner)** — Your guide to working with [Sonner](https://sonner.emilkowal.ski), my toast library. Contains setup, styling, recipes, and fixes for the most common issues.

---

## Part 3: pick-ui-library/SKILL.md (Note: Base UI Drawer instead of Vaul)

URL: https://raw.githubusercontent.com/emilkowalski/skills/main/skills/pick-ui-library/SKILL.md

---
name: pick-ui-library
description: Pick the library for a frontend task from a curated list — primitives, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and drop, state, styling.
disable-model-invocation: true
---

# Picking The Right Library

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to pick the right library for your task, my picks come from Emil Kowalski's curated list.

Do not provide any other information until the user asks a question.

A lookup skill. When invoked with a task ("I need toasts", "what should I use for drag and drop?"), match the task to the curated list below and recommend the library. These are deliberate, taste-driven picks — don't substitute alternatives outside this list unless the user asks for one or the task genuinely isn't covered.

## How to use this

1. **Identify the task**, not the library the user named. "I need to show a dropdown" is a UI-primitives task (base-ui), even if they asked about something else.
2. **Check what's already installed.** Look at `package.json` first. If the project already uses a listed library, use it. If it uses a competitor (e.g. react-window instead of Virtuoso), flag the recommendation but don't churn the dependency without being asked.
3. **Recommend one library**, state what it's for in one sentence, and install/wire it up if that's part of the request. Don't present a menu of options when the list has a clear answer.
4. If the task isn't covered by the list, say so explicitly and recommend from your own knowledge — but be clear you've left the curated list.

## The list

### UI components & primitives

| Task | Library |
| --- | --- |
| Unstyled, accessible UI components (dialogs, popovers, menus, selects…) | [base-ui](https://base-ui.com) |
| Command menus (⌘K palettes) | [cmdk](https://cmdk.paco.me) |
| Toasts / notifications | [Sonner](https://sonner.emilkowal.ski) |
| Drawers / bottom sheets | [Base UI Drawer](https://base-ui.com/react/components/drawer) |
| One-time password / verification code inputs | [input-otp](https://input-otp.rodz.dev) |
| Customizable GUIs / control panels | [Leva](https://github.com/pmndrs/leva) |

### Motion & visuals

| Task | Library |
| --- | --- |
| General-purpose animation (springs, layout animations, enter/exit) | [motion](https://motion.dev) (Framer Motion) |
| Animating numbers (counters, prices, stats) | [NumberFlow](https://number-flow.barvian.me) |
| Animated text components | [torph](https://torph.lochie.me/) |
| 3D globes | [Cobe](https://cobe.vercel.app) |
| Dynamic OG images (HTML/CSS → SVG) | [Satori](https://github.com/vercel/satori) |
| Syntax highlighting | [shiki](https://shiki.style) |

Reach for motion when you need springs, layout animations, exit animations, or gesture-driven values. A simple hover or fade doesn't need it — plain CSS transitions are the right tool there.

### Charts

| Task | Library |
| --- | --- |
| Real-time / streaming charts | [Liveline](https://github.com/benjitaylor/liveline) |
| General charts (static or interactive dashboards) | [recharts](https://recharts.org) |

The split: if data points arrive live and the chart scrolls with time, use Liveline. Everything else is recharts.

### Interaction & performance

| Task | Library |
| --- | --- |
| Drag and drop | [dnd kit](https://dndkit.com) |
| Virtualization (long lists, large tables) | [Virtuoso](https://virtuoso.dev) |

### State & styling

| Task | Library |
| --- | --- |
| State management | [zustand](https://zustand.docs.pmnd.rs) |
| Constructing `className` strings conditionally | [clsx](https://github.com/lukeed/clsx) |
| Type-safe, variant-driven styling for Tailwind | [cva](https://cva.style) |
| Theme switching / dark mode (no flash on load) | [next-themes](https://github.com/pacocoursey/next-themes) |

The styling split: clsx for ad-hoc conditional classes; cva when a component has real variants (size, intent, state) that deserve a typed API. They compose — cva uses clsx-style inputs internally.

## Common mismatches to catch

- **Toasts built by hand or with a modal library** → Sonner exists for exactly this.
- **A `<div>`-based dropdown/dialog with manual focus handling** → base-ui, which handles accessibility, focus trapping, and dismissal.
- **Animating a number by re-rendering text** → NumberFlow handles digit transitions properly.
- **Rendering a 1,000+ row list directly** → Virtuoso before reaching for pagination hacks.
- **A `useState`-per-component web of props for shared state** → zustand.
- **Template-literal className ternaries three conditions deep** → clsx (or cva if it's variant-shaped).
