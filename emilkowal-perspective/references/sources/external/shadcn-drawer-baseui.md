# Archived Source: shadcn-drawer-baseui.md
- Final URL: https://ui.shadcn.com/docs/components/base/drawer

Drawer - shadcn/ui
Toggle Menu Menu Home Docs Components Blocks Charts Directory Typeset Create
Search documentation... Search...
130k
Toggle theme
New
Sections
Introduction
Components
AI Elements
Installation
Theming
CLI
Typeset
Skills
Registry
Changelog
Components
Accordion
Alert
Alert Dialog
Aspect Ratio
Attachment
Avatar
Badge
Breadcrumb
Bubble
Button
Button Group
Calendar
Card
Carousel
Chart
Checkbox
Code Block
Collapsible
Combobox
Command
Context Menu
Data Table
Date Picker
Dialog
Direction
Drawer
Dropdown Menu
Empty
Field
Hover Card
Input
Input Group
Input OTP
Item
Kbd
Label
Marker
Menubar
Message
Message Scroller
Native Select
Navigation Menu
Pagination
Popover
Progress
Questionnaire
Radio Group
Resizable
Scroll Area
Select
Separator
Sheet
Sidebar
Skeleton
Slider
Spinner
Switch
Table
Tabs
Textarea
Toast
Toggle
Toggle Group
Tooltip
Trace
Typography
AI Elements
Introduction
Chain of Thought
Chat
Checkpoint
Confirmation
Context
File Tree
Inline Citation
Message
Model Selector
Plan
Prompt Input
Queue
Reasoning
Sources
Stack Trace
Subagent
Suggestion
Task
Terminal
Test Results
Tool
Get Started
Installation
components.json
Package Imports
Theming
Typeset
Dark Mode
CLI
Monorepo
Skills
JavaScript
Figma
llms.txt
Legacy Docs
@shadcn/react
Message Scroller
Questionnaire
@shadcn/helpers
AI SDK
TanStack AI
Forms
React Hook Form
TanStack Form
Formisch
Utilities
scroll-fade
shimmer
Registry
Introduction
Getting Started
GitHub Registries
Registry Directory
Registry Health
Examples
Namespaces
Authentication
Dynamic Search
MCP Server
Open in v0
FAQ
API Reference
registry.json
registry-item.json
Drawer
Copy Page
Previous Next
A drawer component for React.
Base UI React Aria Radix UI
Open Drawer
Copy
"use client"
import * as React from "react"
View Code
The drawer component now uses Base
UI instead of Vaul. If you
installed the previous version, see the migration
guide .
Installation #
Command Manual
pnpm npm yarn bun
pnpm dlx shadcn@latest add drawer
Copy
Add the following to your global styles. On iOS Safari, the drawer overlay is absolutely positioned and requires a positioned body to cover the viewport after the page is scrolled. See the Base UI docs for details.
Copy body {
position : relative ;
}
Usage #
Copy import {
Drawer,
DrawerClose,
DrawerContent,
DrawerDescription,
DrawerFooter,
DrawerHeader,
DrawerTitle,
DrawerTrigger,
} from "@/components/ui/drawer"
Copy < Drawer >
< DrawerTrigger render ={ < Button variant = "outline" /> } > Open </ DrawerTrigger >
< DrawerContent >
< DrawerHeader >
< DrawerTitle > Are you absolutely sure? </ DrawerTitle >
< DrawerDescription > This action cannot be undone. </ DrawerDescription >
</ DrawerHeader >
< div className = "p-4" > { /* Content here */ } </ div >
< DrawerFooter >
< Button > Submit </ Button >
< DrawerClose render ={ < Button variant = "outline" /> } > Cancel </ DrawerClose >
</ DrawerFooter >
</ DrawerContent >
</ Drawer >
Composition #
Use the following composition to build a Drawer :
Copy Drawer
├── DrawerTrigger
└── DrawerContent
├── DrawerHeader
│ ├── DrawerTitle
│ └── DrawerDescription
└── DrawerFooter
DrawerContent composes the portal, overlay, viewport, and popup from Base UI. For lower-level control, DrawerPortal , DrawerOverlay , and DrawerSwipeHandle are also exported.
Custom Sizes #
A vertical drawer sizes itself to its content and is capped at calc(100dvh - 6rem) by default. A side drawer spans 75% of the viewport width, or 24rem on larger screens.
To customize the height of a vertical drawer, use the h-* and max-h-* utilities on DrawerContent .
Copy < DrawerContent className = "h-[50vh]" >
To customize the width of a side drawer, use the w-* and max-w-* utilities on DrawerContent .
Copy < DrawerContent className = "w-96" >
When the same component renders in multiple directions, scope an override to one axis using the data-[swipe-axis=*] variants.
Copy < DrawerContent className = "data-[swipe-axis=y]:max-h-[50vh] data-[swipe-axis=x]:w-96" >
To make a region of the drawer scrollable, make the scroll container a flex item. Avoid h-full , which does not resolve inside a content-sized drawer.
Copy < DrawerContent >
< DrawerHeader > ... </ DrawerHeader >
< div className = "flex-1 overflow-y-auto p-4" > { /* Scrollable content */ } </ div >
< DrawerFooter > ... </ DrawerFooter >
</ DrawerContent >
Styling #
The drawer exposes CSS variables for style-level customization. Set the sizing variables on DrawerContent . Set the overlay variable on [data-slot=drawer-overlay] in your CSS.
Variable Default Description --drawer-inset 0px Floats the drawer from the viewport edges. --drawer-bleed-background var(--color-popover) Fills the gap behind the drawer on swipe overshoot. --drawer-overlay-min-opacity 0 Minimum overlay opacity. Defaults to 0.5 when snap points are active.
The drawer also sets data attributes you can target with variants such as data-[swipe-direction=down]: on DrawerContent , or group-data-[swipe-axis=y]/drawer-popup: on its descendants.
Attribute Values Set when data-swipe-direction up , right , down , left Always. data-swipe-axis x , y Always. data-snap-points Present The drawer has snap points. data-expanded Present The drawer is at the full snap point. data-swiping Present A swipe is in progress. data-nested-drawer-open Present A nested drawer is open on top.
Position #
Use the swipeDirection prop to set the side of the drawer.
Available options are up , right , down , and left .
Open Left Drawer
Copy
import { Button } from "@/components/ui/button"
import {
Drawer,
View Code
Swipe Handle #
Use showSwipeHandle on Drawer to render a swipe handle.
Open Drawer
Copy
"use client"
import { Button } from "@/components/ui/button"
View Code
Nested #
Open drawers from inside another drawer. Parent drawers stay mounted and stack behind the frontmost drawer.
Open Drawer
Copy
"use client"
import { useIsMobile } from "@/hooks/use-mobile"
View Code
Non Modal #
Set modal={false} to allow interaction with the rest of the page while the drawer is open. Combine with disablePointerDismissal to prevent the drawer from closing on outside presses. Use modal="trap-focus" to keep focus inside the drawer while leaving scroll and pointer interaction unrestricted.
Non Modal
Copy
import { Button } from "@/components/ui/button"
import {
Drawer,
View Code
Snap Points #
Use snapPoints to snap a drawer to preset heights. Numbers between 0 and 1 represent fractions of the viewport. Numbers greater than 1 are treated as pixel values. String values support px and rem units. Snap points apply to vertical drawers.
Track the active snap point with the controlled snapPoint and onSnapPointChange props. At the full snap point, the drawer gets a data-expanded attribute you can style with the data-expanded: variant.
Open Snap Drawer
Copy
"use client"
import { Button } from "@/components/ui/button"
View Code
Responsive #
You can combine the Dialog and Drawer components to create a responsive dialog. This renders a Dialog component on desktop and a Drawer on mobile.
Edit Profile
Copy
"use client"
import * as React from "react"
View Code
Migrating from Vaul #
The base drawer now uses Base UI
instead of Vaul. If you installed the previous base drawer, update your usage
to the Base UI API.
Update the dependency.
Copy - npm install vaul
+ npm install @base-ui/react
Replace direction with swipeDirection .
Use down instead of bottom , and up instead of top . left and right
stay the same.
Copy - <Drawer direction="bottom">
+ <Drawer swipeDirection="down">
Replace asChild with render .
For DrawerTrigger , pass the trigger element to the render prop.
Copy - <DrawerTrigger asChild>
- <Button variant="outline">Open</Button>
- </DrawerTrigger>
+ <DrawerTrigger render={<Button variant="outline" />}>
+ Open
+ </DrawerTrigger>
For DrawerClose , pass the close element to the render prop.
Copy - <DrawerClose asChild>
- <Button variant="outline">Cancel</Button>
- </DrawerClose>
+ <DrawerClose render={<Button variant="outline" />}>
+ Cancel
+ </DrawerClose>
Update snap point props.
If you use snap points, rename the controlled snap point props and the sequential
snap point prop.
Copy <Drawer
snapPoints={[0.25, 0.5, 1]}
- activeSnapPoint={snapPoint}
- setActiveSnapPoint={setSnapPoint}
- snapToSequentialPoint
+ snapPoint={snapPoint}
+ onSnapPointChange={setSnapPoint}
+ snapToSequentialPoints
>
Update animation and focus props.
Copy - <Drawer onAnimationEnd={(open) => setDone(open)}>
+ <Drawer onOpenChangeComplete={(open) => setDone(open)}>
Copy - <DrawerContent onOpenAutoFocus={(event) => event.preventDefault()}>
+ <DrawerContent initialFocus={false}>
Review Vaul-only props.
Vaul props like handleOnly , repositionInputs , and
shouldScaleBackground do not have one-to-one replacements in the base drawer
API. Use Base UI props such as disablePointerDismissal , modal , snapPoints ,
or controlled open state for the behavior you need.
Copy - <Drawer handleOnly repositionInputs={false} shouldScaleBackground>
+ <Drawer>
Copy - <Drawer dismissible={false}>
+ <Drawer disablePointerDismissal>
Update custom data attribute selectors.
Replace Vaul's data-vaul-drawer-direction selectors with Base UI's
data-swipe-direction selectors.
Copy - <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[50vh]">
+ <DrawerContent className="data-[swipe-direction=down]:max-h-[50vh]">
Base UI also exposes attributes like data-swiping , data-starting-style , and
data-ending-style for swipe and transition states. Descendants inside
DrawerContent can use group-data-[swipe-axis=x]/drawer-popup and
group-data-[swipe-axis=y]/drawer-popup for axis-specific styling.
API Reference #
See the Base UI documentation for the full API reference.
Direction Dropdown Menu
On This Page Installation Usage Composition Custom Sizes Styling Position Swipe Handle Nested Non Modal Snap Points Responsive Migrating from Vaul API Reference
Deploy your shadcn/ui app on Vercel
Trusted by OpenAI, Sonos, Adobe, and more.
Vercel provides tools and infrastructure to deploy apps and features at scale. Deploy Now Deploy to Vercel
Built by shadcn at Vercel . The source code is available on GitHub .
Get Code
