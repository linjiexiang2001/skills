# animations.dev Changelog & aiforui.dev Overview

- **Source URL**: https://animations.dev/changelog
- **Retrieved**: 2026-12-07
- **Archive Note**: Documents exact update cadence of animations.dev (Sep 2024 -> Nov 10, 2026) and second course aiforui.dev (4,600+ students, 32 skills, Lapse, $399/seat, PPP, Dec 8 reopening).

---

## Part 1: animations.dev Changelog (Sep 2024 - Nov 10, 2026)

animations.dev
Login
Changelog
Each enrollment period means new content. This changelog is a record of all updates since the initial release (September 2024). All of these updates are free of charge for existing students. In total there are more than 35 lessons and 40+ exercises.
November 10th, 2026
Skill pages and interactive demos
Each of the 15 animation skills now has its own page, with a before and after example, so you can see what a skill changes before you use it.
The new skills page.
The new skills page.
I added new demos to the theory and CSS lessons. You can drag the numbers of a cubic-bezier and watch a sheet open with that curve, try the same dropdown with every easing we cover, and see how easing restarts between keyframes.
Here’s the one from the spring lesson. Stiffness is the coil, damping is the fluid that slows the weight down, and mass is the weight:
const transition = {
type: "spring",
stiffness: 100,
damping: 10,
mass: 1.0,
};
m
0
1
00.5s1s1.5s2s
Settles in 0.85sOvershoots by 16%
ReplayReset
Drag a number, or pull the weight down and let go.
Lessons now link to the vocabulary too. When a term like ease-out comes up, you can hover it to read the definition or click it to go to its entry. There are 78 of these links across 37 lessons.
Ease-out
Starts fast, ends slow. The default for most UI and anything responding to the user.
Click to see it in the vocabulary
The dropdown needs ease-out, the drag needs a spring.
Improvements
• New video player with captions, playback speed, and keyboard shortcuts.
• Search results now link to the exact section of a lesson, and there’s a search button in the header.
• Train your judgement now shows your score at the end.
• Added hints and alternative solutions to the exercises in Transforms and Transitions.
• You can now mark a completed lesson as incomplete.
• Lessons remember your scroll position when you switch between them.
• Lessons load 40 to 65% less JavaScript.
• Updated the animation skills.
April 14th, 2026
Train your judgement
AI produces motion that works, but feels mediocre, and if you can’t tell the difference, you’ll ship it. You’ll settle for good enough, and that’s not good enough.
This lesson trains your ability to spot what’s wrong, name it, and fix it. There are more than 25 exercises, each of them shows two animations side by side. Your job is to pick the better one, write down why you chose it, then see my breakdown.
Here’s an example:
Acme
Page content
Select A
Acme
Page content
Select B
There’s also a new guest lesson by Josh Puckett called “Animations as Proof of Care” where he explains how to differentiate yourself through animations and showcase uncommon care.
Improvements
• Added search functionality.
• Improved the animations.dev skill file and added support for tools like Codex.
• Moved examples over from framer-motion to motion/react.
• Added 3 new practical tips to the practical animation tips lesson.
• Vault has been updated with new resources.
January 20, 2026
Hero illustration walkthrough
A while back I worked with a course student, dimi, on a new hero animations for animations.dev. We decided to create a 6 lesson walkthrough series on how we built it.
Hover over the illustrations to see the animations.
We’ll start with 3 lessons on SVG fundamentals. After these lessons you’ll understand:
The SVG coordinate system and viewBox
Basic SVG path syntax.
Stroke properties for path drawing animations.
How to use transform origins correctly for SVG transforms.
As always, you’ll learn through interactive examples and exercises, here’s a preview of an example we’ll use to understand SVG paths:
<svg viewBox="0 0 100 100">
<path
d=""
stroke="hsl(47, 94%, 66%)"
strokeWidth="1.5"
/>
</svg>
020406080100020406080100
Previous
Next
There are also a bunch of exercises that will help you solidify these concepts.
After learning the fundamentals of SVGs we’ll have 2 lessons that focus on two specific animiations of that hero illustration. We’ll cover them in detail while also discussing why specific choices were made.
In addition to the new lessons, there’s also a skill.md that you can use with coding agents. It can review your animations, suggest improvements, and basically answer all your motion-related questions based on my experience gathered over the years.
Here’s a preview of it using Claude Code:
Improvements
• Added light mode variant of the built-in code editor.
• Added a copy as markdown button to every lesson so you can feed the content to LLMs.
• Ability to select fixed video quality instead of dynamically adjusting it.
• Improved spring visualizier in the spring lesson (decimals for mass etc.).
• SKILLS.md file has been updated to be more robust and work better with tools like Cursor or Claude Code.
• Added 5 new practical tips to the practical animation tips lesson.
October 07, 2025
Fully refreshed theory module
I’ve learned a lot during the last two years about how to teach, but also I learned new stuff about animations. This felt like a good moment to refresh and improve the theory module based on my learnings.
All 7 lessons have been updated with new interactive examples, copy, videos, and more. The teaching style now leans much more into bad vs good examples to really show you the difference a proper animation makes.
There’s also a new lesson called “Practical Animation Tips”. It contains more than 15 tips that you can apply today and serves as a guide you can come back to whenever you need to make a decision or feel stuck on an animation.
One tip talks about using blur-sm when your animation feels off.
One of my favorite tips there is about recording your animations. When something about your animation feels off, but you can’t figure out what, record it and play it back frame by frame. This will not only help you see the animation in a new light, but also help you notice details that you might have missed at normal speed.
Improvements
• Added a new serif font for better emphasis of important words.
• Added custom scrollbars for code blocks.
• More distinct, yellow focus states.
• Fixed a bunch of smaller bugs and typos based on feedback from students.
July 08, 2025
New Walkthrough series
You’ll learn how to build a navigation menu component in a new, 3 part walkthrough series. As always, we’ll not only focus on the implementation, but also on the easing, duration, and so on.
There’s also a new theory lesson called “Animations and AI”. In it, we’ll talk about how AI can help you with animations and how I use AI in my work. You’ll also get a Cursor Rules file that contains all the principles from the theory lessons so that an LLM knows how to help you properly.
# Animations Guidelines
## Keep your animations fast
- Default to use `ease-out` for most animations.
- Animations should never be longer than 1s (unless it's illustrative), most of them should be around 0.2s to 0.3s.
## Easing rules
- Don't use built-in CSS easings unless it's `ease` or `linear`.
- Use the following easings for their described use case:
A solution to the coin flip reverse engineering exercise has been added based on requests from students.
Improvements
• Certificate design has been updated, it can be unlocked after completing 70% of the course.
• Interviews page has been redesigned so that all interviews are rendered in one place.
• Vault has been updated with new resources.
• Typography updates, nicer commas, quotes, etc.
April 08, 2025
New Framer Motion lessons
Two new Framer Motion lessons on hooks have been added. In them we cover things like useSpring and useTransform. These hooks are not used often, but they are very powerful.
We’ll start slowly by going over the basicsc and doing some simple exercises to get comfortable with these hooks. We’ll build the component below to wrap the first lesson. It’s not the most beautiful one, but it’s great to practice all that we’ve learned.
Hover over the card to experience the interaction.
In the second lesson we’ll have a few exercises that will result in the interactive graph component below. It’s worth noting that this type of interaction is meant for illustrations, not functional graphs like stock charts for example.
An interactive graph built with `useSpring` and other hooks.
Hold to Delete button
Students wanted to practice the things they learned in "The Magic of Clip Path" lesson so a new exercise has been added. In it we build a "Hold to Delete" button that has a scale down animation with a linear transition for the button color.
Hold to Delete
Hold to Delete
How to record animations and new interviews
Tips on how to record your animations have been shared in the "Animating in Public" lesson. There’s also a new, hour long interview with Dennis Brotzky from Fey, in which we talk about how Dennis got to where he is today and how he thinks about motion at Fey.
A screenshot used in the "Animating in Public" lesson.
Improvements
• All videos now have English captions.
• Login system has been refactored to use OTP codes for ease of use.
• Your preferred video speed now stays consistent and applies to all videos automatically.
• Vault has been updated with new resources.
January 14, 2025
New CSS Animations module
A new CSS Animations module has been added. We’ll start by understanding the foundation of web animations by learning about CSS transforms. Then, we’ll move to CSS transitions where we’ll build components like this one:
Add toast
A toast component made with CSS transforms and transitions.
After that, we’ll learn about keyframe animations. From animations like the blinking cursor:
To more complex ones like the orbiting animation. While it might not look amazing, it unlocks lots of possibilities as we learn about 3D transforms.
We’ll close this module off by learning about clip-path. It’s a very useful, but underrated tool. In this lesson we’ll build the tabs component among other components.
1x
Payments
Balances
Customers
Billing
Payments
Balances
Customers
Billing
New Interview
An interview with Lochie Axon, a design engineer working at Family, has been added. In there we talk about how he thinks about animations, the twelve basic principles of animation, his work at Family, and more.
One of the components Lochie has built at Family.
Improvements
• Your code editor progress in each exercise is now saved.
• Videos now have thumbnails.
• Intro lesson has been updated.
• You can now get a certificate of completion after completing 70% of the course.
Trusted by developers and designers at
Join
1
3
0
0
0+ designers and engineers learning animation.
Join the waitlist to get two free preview lessons  and behind-the-scenes content every two weeks.
Enrollment reopens in 2027
EmailGet two free chapters
animations.dev
by Emil Kowalski

---

## Part 2: aiforui.dev Landing Page (Dec 2026)

URL: https://aiforui.dev/


SkillsNotify me

Get AI to build the
interface
you actually
had in mind

A course for designers and engineers who want AI speed without lowering their quality bar.

Taught by Emil Kowalski

Enrollment reopens December 8th

4,600+ designers and engineers have already taken the course. Join the waitlist to get two free lessons and be the first to know when enrollment reopens.

EmailGet two free lessons

You can tell when an interface was built with AI.

The spacing is off. The animations feel cheap, or there are too many of them. Everything looks like a template. Sure, it works, but that’s about as good as it gets.

So you end up in one of two places. You either avoid AI for UI work altogether, and do everything by hand, or you let AI run and accept what comes out, shipping interfaces that feel generic or even bad.

Neither of those is a good place to be.

AI amplifies the skills of the person using it

Designers and developers getting great results with AI aren’t using a secret model or a magic prompt. They have a deep understanding of what a great interface looks like, and they know how to steer AI towards it.

They know how to make AI follow their taste instead of its defaults.

They know when to delegate and when to take over.

They know how to review and test AI’s output the way a proper designer or engineer would, and how to catch the details it gets wrong.

Your agent can build good interfaces. It just doesn’t know what you want yet.

When you understand how to use AI for UI, work that used to take a week takes a day. Your quality bar goes up instead of down, because you spend your time on the decisions that actually matter.

That’s the skill this course teaches.

“I’ve been in early access for the past few months, and it’s helped a ton with translating taste to UI, especially when it comes to describing what I actually want. It’s not magic, but it’s pretty dang close.”

JohnnySoftware Engineer, JPMorgan

What you’ll learn in AI for UI

This is a course about using AI the way it should be used, as a tool that amplifies your taste and experience, not a replacement for them. You’ll learn:

How to turn your taste into rules and skills, so you can stop correcting the same padding or easing, and focus on the things that actually matter.

Workflows for going from a rough prototype to an interface you’d put your name on, without having to prompt endlessly in hopes of getting it right.

Which parts of UI work to hand to AI, and where you should take over.

How to review AI’s output like a designer or engineer would.

You’ll also get the 32 skills I use every day, and Lapse, a tool I built for reviewing animations.

/prototype

/typography

/color

/surfaces

/component-design

/prep-for-prod

/design-system-docs

/package-my-work

/design-vocabulary

/prototype

/typography

/color

/surfaces

/component-design

/prep-for-prod

/design-system-docs

/package-my-work

/design-vocabulary

/animations

/ui-polish

/performance

/touch-and-accessibility

/mobile-native

/ask-lapse

/ask-emil

/product-thinking

/interaction-details

/animations

/ui-polish

/performance

/touch-and-accessibility

/mobile-native

/ask-lapse

/ask-emil

/product-thinking

/interaction-details

/writing-skills

/get-creative

/build-a-tool

/borrow-a-brain

/learn-taste

/engineering-vocabulary

/forms-and-inputs

/ui-review

/unslop-writing

/unslop-design

/writing-skills

/get-creative

/build-a-tool

/borrow-a-brain

/learn-taste

/engineering-vocabulary

/forms-and-inputs

/ui-review

/unslop-writing

/unslop-design

How this changes your work in practice

Design systems your agent can actually check. Encode taste into two-layer tokens, component metadata rules (whenNotToUse, limits, aliases), and a linter that catches raw hex values, one-off spacing, and duplicate primary buttons.

Repeatable review loops. Prototype five variations, run a multi-model critique, and use Lapse to hand your agent the exact frame that feels wrong.

Build a tool to build the thing. When prompting feels like a casino, stop asking for another variant. Have your agent build a small tool with the controls you need, and make the thing yourself.

Trusted by developers and designers at

People say educational content is dead but I bought this immediately. You just have to teach the things people are craving to learn, and that’s changed.

Adam WathanCreator of Tailwind CSS

For a long time as an engineer, I needed a better mental model of how to approach design. I could tell when a UI feels off but couldn’t figure out why. I got this an hour ago, and I’m already learning a lot.

Amr AwadFounder, Lunch Flow

I’ve been going through the course and it has probably been the best investment I have made this year. Simple to understand and easy to apply, both deep and super practical across different domains.

Ben WalshamArchitect

I’m a simple man. Emil releases something for agents, I buy. They are worth their weight in gold, really helps the agents build delightful experiences.

Iheanyi EkechukwuEngineer, Stripe

Using it for more than a month. One of the best investments this year. Thanks Emil for improving my UI skills and pushing me to write more specific prompts.

Arun SreenivasanKiruk Studio

Four lessons in, and it’s the clearest take on packaging judgment for agents I’ve seen.

AlonsoDesign Engineer

I was skeptical of “online classes” in 2026, but Emil keeps proving they’re worth the money. The format was never the problem!

jaceyangAI Engineer, Ubiquant

Loving the new course, skills, and community. Quality is insanely high, with daily resources shared in the community. Worth it!

Davide SalaFounding Product Manager, Datapizza

This is my second investment in Emil’s courses and I’ve gotten so much out of it. Just take it, you won’t regret it.

visheshBrand Designer

Highly recommend this! I actually learned the most from reading the skill contents.

Eric WuProduct Designer, Osmo

Been following Emil’s course. If you want to bridge AI engineering with top notch UI design skills, this is the one to follow!

David van ’t WestendeDesign Engineer

You probably know how much I love to build my ideas. Bought this last night and started jamming through lessons. Learning so much already.

Kris PuckettDesign Manager, Stripe

Loving the course and a daily user of Emil’s skills. Highly recommend for anyone looking to up their design and frontend abilities!

Adam WaxmanDesigner, Linear

After grabbing AI for UI, my UI work improved in a way the usual Claudisms have greatly toned down. Pretty cool! Also been prompting “ask emil on {x}” way too often for the skills routing.

Luiz NickelAltura Software

I’ve been using the “package my work” skill from Emil’s course and it’s a game changer. You describe a before/after and it renders a clean video, frame by frame. No screen recording, no editing. I’m turning everything I build into videos now.

Juan Antonio GaldoDesign Engineer

It goes even deeper than just UI. I spent 30 minutes working through the “friction as a feature” module with the product thinking skill, and it really got me into the shoes of the user.

KaiProduct Designer

I paid for this out of my own pocket. I don’t think there are many engineers as good as Emil at explaining something like this, definitely check it out!

Andrea BrunoOpen Source Developer

I wouldn’t normally respond to emails asking for feedback, but I’ve been so impressed by Emil’s AI for UI that I sent over a few thoughts and questions. Got a reply a few hours later with thoughtful tips and suggestions.

Abu AminStrategy & Tech, PwC

A couple of lessons in and I’ve already picked up several practical takeaways to design smarter, cleaner, easier to use LLM skills. Highly recommend!

Matt WoodsProduct Manager

Emil’s gone 2/2 with his courses. With so much subpar content on the subject, it’s refreshing to see a resource curated as tastefully as this.

MihirProduct Designer, Wayground

Some of the best money I’ve spent on myself recently.

Justin LevineEngineer, Mastra

The course is really well made, highly recommended.

DorianCreator of Kokonut UI

Show more reviews

Hey, I’m Emil

I previously worked as a design engineer at Linear, and before that on the design team at Vercel. I also created Sonner and Vaul, two open source React libraries downloaded over 90,000,000 times per week from npm.

Render a toast

Sonner, a toast component for React.

Open Drawer
Vaul, a drawer component for React.

My previous course, animations.dev, has been taken by over 13,000 designers and engineers from companies like OpenAI, Anthropic, Apple, and Stripe. If you’ve taken it, you know the level of quality to expect here.

“Emil's courses are simple but delightful!  In a world where AI makes shipping all types of UI extremely easy, he focuses on helping people gain the foundational principles needed to build exceptional interfaces.”

Pranathi PeriDesigner, Anthropic

You’ll also get

On top of the lessons, you get everything I use to build interfaces with AI.

32 UI skills to help you prototype, review, and build great interfaces.

/prototype

/typography

/color

/design-system-docs

/design-vocabulary

/prototype

/typography

/color

/design-system-docs

/design-vocabulary

/ask-emil

/animations

/ui-polish

/performance

/mobile-native

/product-thinking

/ask-emil

/animations

/ui-polish

/performance

/mobile-native

/product-thinking

/surfaces

/component-design

/forms-and-inputs

/ui-review

/prep-for-prod

/unslop-design

/ask-lapse

/surfaces

/component-design

/forms-and-inputs

/ui-review

/prep-for-prod

/unslop-design

/ask-lapse

/writing-skills

/get-creative

/build-a-tool

/borrow-a-brain

/learn-taste

/engineering-vocabulary

/unslop-writing

/touch-and-accessibility

/writing-skills

/get-creative

/build-a-tool

/borrow-a-brain

/learn-taste

/engineering-vocabulary

/unslop-writing

/touch-and-accessibility

Lapse, a tool that helps you slow down, inspect, and review animations properly.

Copied · ~530 tokens
C

An exclusive Discord community where you can learn with others.

7

AI for UI

A visual vocabulary of 244 terms to tell your agents exactly what you want.

“I was on the back foot thinking I already knew most of the stuff. I was completely wrong. Honestly, the price is worth it just for the skills themselves, which are saving me tons of back and forth in polish and prep for handoff on a day-to-day basis.”

Alexander TraykovLead Product Designer, Pave

Join

4

6

0

0 designers and engineers learning AI for UI.

Join the waitlist to get two free lessons and be the first to know when enrollment reopens.

Enrollment reopens on Tuesday, December 8

EmailGet two free lessons

Course

I’m a designer, not an engineer. Is this for me?

Yes. Directing AI well matters more than writing code yourself, and that’s exactly what this course teaches. If you can tell a great interface from a mediocre one, you’ll learn how to get AI to build the great one. The technical parts are explained along the way.

I’m an engineer, not a designer. Is this for me?

Yes. Getting AI to write working code is the easy part. Getting it to build an interface that feels right is much harder, and that’s what this course is about. You’ll learn how to set AI up so its output meets a high bar, and you get 32 UI skills that already encode a lot of that taste for you. The more you care about how your interfaces look and feel, the more you’ll get out of it.

Which AI tools does the course cover?

The workflows are built around Claude Code, but the core of the course, encoding your taste into rules and skills, knowing what to delegate, and reviewing AI’s output, applies to any coding agent. If a better tool comes out next year, everything you learn transfers.

AI is moving fast. Will this be outdated in six months?

Just like with animations.dev, you get all updates in this edition, so when the tools change, the course changes with them. But it also teaches a lot of timeless advice that will always be useful, regardless of the model or agent.

I already use AI every day. Will I learn anything new?

That’s who this course is for. Most people who use AI daily accept its defaults, and it shows in the output. This course improves what you get out of an agent through the right setup, rules, and workflows.

Do I need to take animations.dev first?

No, this course is fully standalone. animations.dev teaches you how to build great animations with and without AI, it builds domain-expertise and teaches you taste. This course teaches you how to get that level of quality out of AI after you’ve already acquired that expertise yourself. They complement each other, but neither requires the other.

What’s the format of the course?

It’s fully self-paced. There are no live sessions or deadlines, so you can go through it at your own pace and finish whenever you want. Lessons are text-based with interactive examples you can play with right in the browser. Videos are coming soon.

What exactly do I get during early access?

From day one you get 25 lessons, Lapse, and a complete set of 32 UI skills you can start using in your work immediately. The remaining lessons ship as I finish them. You will get an email when new content is added. Every lesson and update added to this edition is included at no extra charge.

Do you provide a certificate of completion?

Yes! After completing at least 70% of the course you will be able to save a pdf certificate with your name on it, showing that you’ve completed the course.

Purchasing

What if I don’t like it?

If you are not happy with the course, whatever the reason is, you can get a full refund within 30 days by sending an email to emil@aiforui.dev.

Will I have to pay again when the full course is out?

No. You pay once and get all updates in this edition at no extra charge.

Can I get an invoice?

Yes! After purchasing you’ll get an email with a link to generate a customized invoice.

Do you offer purchasing power parity?

Yes! If you are from a country that qualifies for a discount, you’ll see a banner below the purchase card with the discount code. Keep in mind that if you use the PPP code, you’ll only be able to access the course from the same country you purchased it from.

Can I purchase multiple licenses, for my team or group?

Yes! Head over to the team licenses page. Teams of 5 or more get a discount, and after purchasing you’ll receive a code your team members use to redeem their seats.

Help

Can’t find the answer you’re looking for?

Shoot me an email at emil@aiforui.dev.

aiforui.dev
Login
Get Good at AI for UI
