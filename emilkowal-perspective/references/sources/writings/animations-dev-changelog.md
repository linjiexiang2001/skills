---
title: "animations.dev"
source_url: https://animations.dev/changelog
fetched_at: 2026-12-07
---

[Login](/login)

# Changelog


Each enrollment period means new content. This changelog is a record of all updates since the initial release (September 2024). All of these updates are *free of charge* for existing students. In total there are more than 35 lessons and 40+ exercises.November 10th, 2026

## Skill pages and interactive demos


Each of the 15 animation skills now has its own page, with a before and after example, so you can see what a skill changes before you use it.![The skills page, with a sidebar listing every skill.](/_next/image?url=%2Fchangelog%2Fskills-overview.webp&w=1920&q=75)

The new skills page.![The skills page, with a sidebar listing every skill.](/_next/image?url=%2Fchangelog%2Fskills-overview-dark.webp&w=1920&q=75)

The new skills page.

I added new demos to the theory and CSS lessons. You can drag the numbers of a cubic-bezier and watch a sheet open with that curve, try the same dropdown with every easing we cover, and see how easing restarts between keyframes.

Here’s the one from the spring lesson. Stiffness is the coil, damping is the fluid that slows the weight down, and mass is the weight:const transition = { type: "spring", stiffness: 100, damping: 10, mass: 1.0,};0100.5s1s1.5s2sSettles in 0.85sOvershoots by 16%

Drag a number, or pull the weight down and let go.

Lessons now link to the vocabulary too. When a term like ease-out comes up, you can hover it to read the definition or click it to go to its entry. There are 78 of these links across 37 lessons.

[Ease-outStarts fast, ends slow. The default for most UI and anything responding to the user.Click to see it in the vocabulary](/learn/vocabulary#ease-out)

The dropdown needs [ease-out](/learn/vocabulary#ease-out), the drag needs a [spring](/learn/vocabulary#spring).

- • New video player with captions, playback speed, and keyboard shortcuts.
- • Search results now link to the exact section of a lesson, and there’s a search button in the header.
- • Train your judgement now shows your score at the end.
- • Added hints and alternative solutions to the exercises in Transforms and Transitions.
- • You can now mark a completed lesson as incomplete.
- • Lessons remember your scroll position when you switch between them.
- • Lessons load 40 to 65% less JavaScript.
- • Updated the animation skills.
April 14th, 2026

## Train your judgement


AI produces motion that works, but feels mediocre, and if you can’t tell the difference, you’ll ship it. You’ll settle for good enough, and that’s not good enough.

This lesson trains your ability to spot what’s wrong, name it, and fix it. There are more than 25 exercises, each of them shows two animations side by side. Your job is to pick the better one, write down why you chose it, then see my breakdown.

Here’s an example:AcmePage contentAcmePage content

There’s also a new guest lesson by Josh Puckett called “Animations as Proof of Care” where he explains how to differentiate yourself through animations and showcase uncommon care.

- • Added search functionality.
- • Improved the animations.dev skill file and added support for tools like Codex.
- • Moved examples over from framer-motion to motion/react.
- • Added 3 new practical tips to the practical animation tips lesson.
- • Vault has been updated with new resources.
January 20, 2026

## Hero illustration walkthrough


A while back I worked with a course student, [dimi](https://x.com/dimicx), on a new hero animations for [animations.dev](https://animations.dev). We decided to create a 6 lesson walkthrough series on how we built it.

Hover over the illustrations to see the animations.

We’ll start with 3 lessons on SVG fundamentals. After these lessons you’ll understand:

-

The SVG coordinate system and `viewBox`
-

Basic SVG `path` syntax.
-

Stroke properties for `path` drawing animations.
-

How to use transform origins correctly for SVG transforms.


As always, you’ll learn through interactive examples and exercises, here’s a preview of an example we’ll use to understand SVG paths:

```
<svg viewBox="0 0 100 100">
  <path
    d=""
    stroke="hsl(47, 94%, 66%)"
    strokeWidth="1.5"
  />
</svg>
```


There are also a bunch of exercises that will help you solidify these concepts.

After learning the fundamentals of SVGs we’ll have 2 lessons that focus on two specific animiations of that hero illustration. We’ll cover them in detail while also discussing why specific choices were made.

In addition to the new lessons, there’s also a skill.md that you can use with coding agents. It can review your animations, suggest improvements, and basically answer all your motion-related questions based on my experience gathered over the years.

Here’s a preview of it using Claude Code:

- • Added light mode variant of the built-in code editor.
- • Added a copy as markdown button to every lesson so you can feed the content to LLMs.
- • Ability to select fixed video quality instead of dynamically adjusting it.
- • Improved spring visualizier in the spring lesson (decimals for mass etc.).
- • SKILLS.md file has been updated to be more robust and work better with tools like Cursor or Claude Code.
- • Added 5 new practical tips to the practical animation tips lesson.
October 07, 2025

## Fully refreshed theory module


I’ve learned a lot during the last two years about how to teach, but also I learned new stuff about animations. This felt like a good moment to refresh and improve the theory module based on my learnings.

All 7 lessons have been updated with new interactive examples, copy, videos, and more. The teaching style now leans much more into bad vs good examples to really show you the difference a proper animation makes.

There’s also a new lesson called “Practical Animation Tips”. It contains more than 15 tips that you can apply today and serves as a guide you can come back to whenever you need to make a decision or feel stuck on an animation.

One tip talks about using blur-sm when your animation feels off.

One of my favorite tips there is about recording your animations. When something about your animation feels off, but you can’t figure out what, record it and play it back frame by frame. This will not only help you see the animation in a new light, but also help you notice details that you might have missed at normal speed.

- • Added a new serif font for better emphasis of important words.
- • Added custom scrollbars for code blocks.
- • More distinct, yellow focus states.
- • Fixed a bunch of smaller bugs and typos based on feedback from students.
July 08, 2025

## New Walkthrough series


You’ll learn how to build a navigation menu component in a new, 3 part walkthrough series. As always, we’ll not only focus on the implementation, but also on the easing, duration, and so on.

There’s also a new theory lesson called “Animations and AI”. In it, we’ll talk about how AI can help you with animations and how I use AI in my work. You’ll also get a Cursor Rules file that contains all the principles from the theory lessons so that an LLM knows how to help you properly.

```
# Animations Guidelines

## Keep your animations fast

- Default to use `ease-out` for most animations.
- Animations should never be longer than 1s (unless it's illustrative), most of them should be around 0.2s to 0.3s.

## Easing rules

- Don't use built-in CSS easings unless it's `ease` or `linear`.
- Use the following easings for their described use case:
```


A solution to the coin flip reverse engineering exercise has been added based on requests from students.

- • Certificate design has been updated, it can be unlocked after completing 70% of the course.
- • Interviews page has been redesigned so that all interviews are rendered in one place.
- • Vault has been updated with new resources.
- • Typography updates, nicer commas, quotes, etc.
April 08, 2025

## New Framer Motion lessons


Two new Framer Motion lessons on hooks have been added. In them we cover things like `useSpring` and `useTransform`. These hooks are not used often, but they are very powerful.

We’ll start slowly by going over the basicsc and doing some simple exercises to get comfortable with these hooks. We’ll build the component below to wrap the first lesson. It’s not the most beautiful one, but it’s great to practice all that we’ve learned.

Hover over the card to experience the interaction.

In the second lesson we’ll have a few exercises that will result in the interactive graph component below. It’s worth noting that this type of interaction is meant for illustrations, not functional graphs like stock charts for example.

An interactive graph built with `useSpring` and other hooks.

## Hold to Delete button


Students wanted to practice the things they learned in "The Magic of Clip Path" lesson so a new exercise has been added. In it we build a "Hold to Delete" button that has a scale down animation with a linear transition for the button color.

## How to record animations and new interviews


Tips on how to record your animations have been shared in the "Animating in Public" lesson. There’s also a new, hour long interview with Dennis Brotzky from Fey, in which we talk about how Dennis got to where he is today and how he thinks about motion at Fey.![A Twitter DM between me and Jordan Gonen where we discusses some working opportunities](/_next/image?url=%2Fhow-i-use-framer-motion%2Fanimating-in-public%2Fguillermo-dm.png&w=640&q=75)

A screenshot used in the "Animating in Public" lesson.

- • All videos now have English captions.
- • Login system has been refactored to use OTP codes for ease of use.
- • Your preferred video speed now stays consistent and applies to all videos automatically.
- • Vault has been updated with new resources.
January 14, 2025

## New CSS Animations module


A new CSS Animations module has been added. We’ll start by understanding the foundation of web animations by learning about CSS transforms. Then, we’ll move to CSS transitions where we’ll build components like this one:

A toast component made with CSS transforms and transitions.

After that, we’ll learn about keyframe animations. From animations like the blinking cursor:

To more complex ones like the orbiting animation. While it might not look amazing, it unlocks lots of possibilities as we learn about 3D transforms.

We’ll close this module off by learning about `clip-path`. It’s a very useful, but underrated tool. In this lesson we’ll build the tabs component among other components.

-
-
-
-


-
-
-
-


## New Interview


An interview with [Lochie Axon](https://x.com/lochieaxon), a design engineer working at Family, has been added. In there we talk about how he thinks about animations, the twelve basic principles of animation, his work at Family, and more.

One of the components Lochie has built at Family.

- • Your code editor progress in each exercise is now saved.
- • Videos now have thumbnails.
- • Intro lesson has been updated.
- • You can now get a certificate of completion after completing 70% of the course.


## Trusted by developers and designers at


## Join 13000+ designers and engineers learning animation.


Join the waitlist to get **two free preview lessons ** and behind-the-scenes content every two weeks.

**Enrollment reopens in 2027**Email

**animations**.dev

by [Emil Kowalski](https://x.com/emilkowalski)
