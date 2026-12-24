# Homepage Bio & Key Decision/Philosophy Essays

- **Source URL**: https://emilkowal.ski
- **Retrieved**: 2026-12-07
- **Archive Note**: Contains current bio (ex-Linear, ex-Vercel, working on AI for UI), early career mistake admission in 7 Practical Animation Tips, Linear AI marketing work in You Don't Need Animations, and Friction as a Feature.

---

## Part 1: Homepage Bio (emilkowal.ski)

URL: https://emilkowal.ski


Emil Kowalski

Emil KowalskiDesign EngineerToday
Currently working on AI for UI. In the past, I’ve worked at Linear and Vercel where I helped build the visual side of the product and marketing surfaces.

Projects
aiforui.devAI for Designers and Engineers.SonnerAn opinionated toast component for React.animations.devA course on web animations.VaulA drawer component for React.

Writing
You Don’t Need AnimationsWhy you are animating more often than you should.Agents with TasteHow to transfer taste into an AI.Building a Toast ComponentMy experience building Sonner, a toast library.Developing TasteWhy taste matters and how to develop it.The Magic of Clip PathOne of the most underrated CSS properties.7 Practical Animation TipsSimple ideas you can use to improve your animations.Building a Drawer ComponentMy experience building a drawer component for React.

MoreYou can see more of my work on Twitter and more of my code on GitHub.

---

## Part 2: 7 Practical Animation Tips

URL: https://emilkowal.ski/ui/7-practical-animation-tips


7 Practical Animation Tips

Emil KowalskiDesign Engineer

One mistake I made early in my career was thinking that design, and animations in particular, are an art you either “get” or you don’t.

Everything beautiful felt like magic, and that magic felt completely out of reach.

While it certainly requires developing good intuition, there are loads of tricks you can use to make your animations feel better without having to learn that “magic”.

Here are seven simple ideas you can use to improve your animations today.

1. Scale your buttons

The interface should feel as if it’s listening to the user. You should aim to give the user feedback on all of their actions as soon as possible. Submitting a form should show a loading state, copy to clipboard action should show a success state.

One easy way to make your interface feel instantly more responsive is to add a subtle scale down effect when a button is pressed. A scale of 0.97 on the :active pseudo-class should do the job:

Paste

Paste

2. Don’t animate from scale(0)

Elements that animate from scale(0) can make an animation feel off. Try animating from a higher initial scale instead (0.9+). It makes the movement feel more gentle, natural, and elegant.

Options

Options

I’m using an initial scale of 0.93 here.

Tap the buttons and compare the animations.

scale(0) feels wrong because it looks like the element comes out of nowhere. A higher initial value resembles the real world more. Just like a balloon, even when deflated it has a visible shape, it never disappears completely.

3. Don’t delay subsequent tooltips

Tooltips should have a delay before appearing to prevent accidental activation. Once a tooltip is open, hovering over other tooltips should open them with no delay and no animation. This feels faster without defeating the purpose of the initial delay.

Hover over one of the icons to see a tooltip, then quickly hover over another icon within the same group.

Radix and Base UI, two unstyled component libraries, skip the delay once a tooltip is shown. Base UI allows you to skip the animation as well. To do that you’ll need to target the data-instant attribute and set the transition duration to 0ms.

Here’s how the styles would look like to achieve this:

.tooltip {
transition:
transform 0.125s ease-out,
opacity 0.125s ease-out;
transform-origin: var(--transform-origin);

&[data-starting-style],
&[data-ending-style] {
opacity: 0;
transform: scale(0.97);
}

/** This takes care of disabling subsequent animations */
&[data-instant] {
transition-duration: 0ms;
}
}

4. Choose the right easing

Easing, which describes the rate at which something changes over a period of time, is the most important part of any animation.

It can make a bad animation look great, and a great animation look bad.

If you are animating something that is entering or exiting the screen, use ease-out. It accelerates at the beginning which gives the user a feeling of responsiveness.

The dropdown on the left below uses ease-in, which starts slow. The one on the right uses ease-out, which starts fast, making the animation feel faster too.

Options

Options

The duration for these dropdowns is identical, 300ms (you can inspect the code to verify this), but the ease-in one feels slower. That’s the difference easing makes.

You could decrease the duration to make ease-in work, but this easing is just not made for UI animations. It speeds up at the end, which is the opposite of what we want.

Here’s a visual representation of both curves, blue is ease-out. Notice how much faster it moves at the beginning, that’s what we want for our animations.

Replay the animation by pressing on the refresh icon in the bottom right corner.

Most of the animations you’ve seen so far also use custom easing curves to make them feel better.

The built-in easing curves in CSS are usually not strong enough, which is why I almost never use them. Take a look at the example below where we compare two versions of the ease-in-out curve:

Built-in

Custom easing feels more energetic.

You can still apply the easing principles, just use a custom ease-out for more impact. There are plenty of sites that offer custom variations of all easings, here’s one I recommend: easings.co.

5. Make your animations origin-aware

A way to make your popovers feel better is to make them origin-aware. They should scale in from the trigger. You’ll need CSS’s transform-origin for this, but its default value is center, which is wrong in most cases.

Click on the feedback button below to open the popover and see it animate from the center, close it, and press J tap on the grey X icon to set the correct origin and open the popover again.
Pressing S will slow the animation down so you can see the difference better.

Feedback

Press J to toggle between aware and unaware origins, then click on the button.

Click on the X icon to toggle between aware and unaware origins, then click on the button.

You can also click on the dashed buttons to move the component to a different position. The difference is most noticeable when both the horizontal and vertical origins don’t match, like top right.

Base UI and Radix UI support origin-aware animations through CSS variables. This means that applying these variables will set the correct origin automatically.

.radix {
transform-origin: var(--radix-dropdown-menu-content-transform-origin);
}

.baseui {
transform-origin: var(--transform-origin);
}

You might think that the difference is subtle, maybe you don’t even notice it. To be honest, whether you or your users notice it doesn’t matter that much. In the aggregate, unseen details become visible, they compound.

“
All those unseen details combine to produce something that’s just stunning, like a thousand barely audible voices all singing in tune.
”

Paul Graham,  Hackers and Painters

6. Keep your animations fast

A faster-spinning spinner makes the app seem to load faster, even though the load time is the same. This improves the perceived performance.

Which one works harder to load the data?

A 180ms select animation feels more responsive than a 400ms one:

Ethereum

Ethereum

As a rule of thumb, UI animations should generally stay under 300ms.

Remove animations or hover interactions altogether if they are seen tens, maybe even hundreds of times a day. Instead of delighting your users, they’ll quickly become annoying and make your interface feel slower.

Imagine you interact with this list often during the day.

Imagine you interact with this list often during the day.

I go into this topic in more detail in the "You Don’t Need Animations" post.

7. Use blur when nothing else works

If you tried a few different easings and durations for your animation and something about it still feels off, try adding a bit of filter: blur() to mask those imperfections.

Below we have a button that simply crossfades between two states, and another one that adds 2px of blur to that animation. It also uses tip #1 to scale the button down to 0.97 when pressed. Notice how much more pleasing the second button feels.

Click the button to toggle between two states.

Blur works here because it bridges the visual gap between the old and new states. Without it, you see two distinct objects, which feels less natural.

It tricks the eye into seeing a smooth transition by blending the two states together.

Notice how much more distinct the two states are without blur:

progress0.5

Scrub through the timeline to see the animation at different stages.

Continue learning

These tips will level up your animations, but this article only scratches the surface of how an interface can be improved through motion.

In animations.dev we go way deeper into the theory and practice of great animations. There are videos and interactive components that help you understand the theory, and exercises for you to practice building animations that feel right.

You can sign up for the waitlist using the link below to get a free course preview to see if it's a good fit for you:

Check out animations.dev

---

## Part 3: You Don't Need Animations

URL: https://emilkowal.ski/ui/you-dont-need-animations


You Don't Need Animations

Emil KowalskiDesign Engineer

When done right, animations make an interface feel predictable, faster, and more enjoyable to use. They help you and your product stand out.

But they can also do the opposite. They can make an interface feel unpredictable, slow, and annoying. They can even make your users lose trust in your product.

So how do you know when and how to animate to improve the experience?

Step one is making sure your animations have a purpose.

Purposeful animations

Before you start animating, ask yourself: what’s the purpose of this animation?
As an example, what’s the purpose of this marketing animation we built at Linear?

You can view the full animation on linear.app/ai.

This animation explains how Product Intelligence (Linear’s feature) works. We could have used a static asset, but the animated version helps the user understand what this feature does, straight in the initial viewport of the page.

Another purposeful animation is this subtle scale down effect when pressing a button. It’s a small thing, but it helps the interface feel more alive and responsive.

Paste

Paste

Sonner’s enter animation, on the other hand, has two purposes:

- Having a toast suddenly appear would feel off, so we animate it in.

- Because it comes from and leaves in the same direction, it creates spatial consistency, making the swipe-down-to-dismiss gesture feel more intuitive.

But sometimes the purpose of an animation might just be to bring delight.

Morphing of the feedback component below helps make the experience more unique and memorable. This works as long as the user will rarely interact with it. It’ll then become a pleasant surprise, rather than a daily annoyance.

Feedback

Press on the button to see it morph.

Used multiple times a day, this component would quickly become irritating. The initial delight would fade and the animation would slow users down.

How often users will see an animation is a key factor in deciding whether to animate or not. Let’s dive deeper into it next.

Frequency of use

I use Raycast hundreds of times a day. If it animated every time I opened it, it would be very annoying. But there’s no animation at all. That’s the optimal experience.

To see it for yourself, try to toggle the open state of the menu below by using the buttons belowpressing J and then K. Which one feels better if used hundreds of times a day?

AnimationNo animation

Command Menu

Suggestions

LinearApplication

ChatGPTApplication

CursorApplication

FigmaApplication

ObsidianApplication

Commands

Clipboard HistoryCommand

Emoji PickerCommand

Open Application ↵

When I open Raycast, I have a clear goal in mind. I don’t expect to be “delighted”, I don’t need to be. I just want to do my work with no unnecessary friction.

Think about what the user wants to achieve and how often they will see an animation. A hover effect is nice, but if used multiple times a day, it would likely benefit the most from having no animation at all.

Imagine you interact with this list often during the day.

Imagine you interact with this list often during the day.

The same goes for keyboard-initiated actions. These actions may be repeated hundreds of times a day, an animation would make them feel slow, delayed, and disconnected from the user’s actions. You should never animate them.

Since we can’t really use a keyboard on touch devices, you can press the buttons below to see how it feels with and without animation.

To see it for yourself, focus on the input below and use arrow keys to navigate through the list. Notice how the highlight feels delayed compared to the keys you press. Now press  (shift) and see how this interaction feels without animation.

AnimationNo animation

Command Menu

Suggestions

LinearApplication

ChatGPTApplication

CursorApplication

FigmaApplication

ObsidianApplication

Commands

Clipboard HistoryCommand

Emoji PickerCommand

Open Application ↵

Press shift to toggle the animation

But even if your animation won’t be used too often and it fulfills a clear purpose, you still have to think about its speed…

Perception of speed

Unless you are working on marketing sites, your animations have to be fast. They improve the perceived performance of your app, stay connected to user’s actions, and make the interface feel as if it’s truly listening to the user.

To give you an example, a faster-spinning spinner makes the app seem to load faster, even though the load time is the same. This improves perceived performance.

Which one works harder to load the data?

A 180ms dropdown animation feels more responsive than a 400ms one:

Options

Options

Click on the buttons to compare the speed.

As a rule of thumb, UI animations should generally stay under 300ms.

Another example of the importance of speed: tooltips should have a slight delay before appearing to prevent accidental activation. Once a tooltip is open however, hovering over other tooltips should open them with no delay and no animation.

This feels faster without defeating the purpose of the initial delay.

Building great interfaces

The goal is not to animate for animation’s sake, it’s to build great user interfaces. The ones that users will happily use, even on a daily basis. Sometimes this requires animations, but sometimes the best animation is no animation.

Knowing when to animate is just one of many things you need to know in order to craft great animations. If you’d like to dive deeper into the theory and practice of it, I’ve created a course that covers everything you need to know:

Check out animations.dev

---

## Part 4: Friction as a Feature

URL: https://emilkowal.ski/ui/friction-as-a-feature


Friction as a Feature

Emil KowalskiDesign Engineer

We treat friction as something bad. It makes us slow, inefficient, messy. Products brag about removing friction. Entire companies exist just to be “frictionless”.

And mostly, that’s right.

But friction was quietly doing a second job: it made us think before we built.

Before AI, writing code was expensive, so the cost of building imposed a higher threshold on which ideas survived long enough to be built. You had to be selective because the effort itself forced you to decide what was worth making.

AI removed that cost. Now an idea can become an app in minutes. So the bar for what’s worth building lowered drastically.

To be fair, cheap building is a way of thinking. Building option A and B and comparing them is often better validation than just theorizing about it. Prototyping is thinking.

But only if you actually validate the idea. Nothing stops you from shipping A and B, because there’s little effort in doing so, there’s no friction anymore.

That’s why people dislike the recent influx of vibe-coded apps and UI libraries. There’s rarely a thought behind them, because there’s no friction to force it.

They don’t feel designed, they just exist.1

That’s what happens when we remove friction. The only thing left is the output, it feels meaningless, empty, like there’s no texture to it.

So we still need friction. It forces us to use our judgement, and it filters out the ideas that don’t deserve to be built.

It’s a feature, not a bug.2

1This comes from a tweet by Swami which I thought fits the topic really well.

2This framing and the idea for this short article comes from a tweet by Drazen.
