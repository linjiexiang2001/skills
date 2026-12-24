# GitHub Issue Search: repo:shadcn-ui/ui vaul OR sonner
Total: 237

- [shadcn-ui/ui#1561](https://github.com/shadcn-ui/ui/pull/1561) [closed] (73 comments, 2023-09-19) **feat: ✨ add storybook to cli**
  Author: lloydrichards
  Snippet: ## Goals/Scope  This is extension of PR #11 regarding adding stories for storybook through the CLI. A lot of work was already done by [XavierGeerinck](https://github.com/XavierGeerinck) to get this going, but the PR seems to have been lost despite renewed interest and push to get this feature added. I've created this renewed PR with the hope of getting some attention and momentum in adding this 

- [shadcn-ui/ui#6585](https://github.com/shadcn-ui/ui/issues/6585) [closed] (108 comments, 2025-02-06) **Tailwind v4 and React 19**
  Author: shadcn
  Snippet: It’s here! Tailwind v4 and React 19. Ready for you to try out.  ## TLDR  If you're starting a new project with Tailwind v4 and React 19, use the `canary` version of the command-line:  ```bash npx shadcn@canary init ```  ## What's New  - The CLI (`canary`) can now initialize projects with Tailwind v4. - Full support for the new `@theme` directive and `@theme inline` option. - All components are upd

- [shadcn-ui/ui#1638](https://github.com/shadcn-ui/ui/pull/1638) [closed] (70 comments, 2023-09-30) **RTL Support**
  Author: nahasco
  Snippet: RTL support for all components in the registry.   Mainly replaced physical properties with logical properties and added `rtl:space-x-reverse` where `space-x-*` is used.  This fixes #530, fixes #4877 , fixes #5776, fixes #5658 , fixes #2759 , fixes #2736 , fixes #1919, fixes #7280, fixes #6493  ## Up to date list of adjusted components:  "🔸" means the component didn't need any changes to be

- [shadcn-ui/ui#9400](https://github.com/shadcn-ui/ui/issues/9400) [open] (68 comments, 2026-01-21) **[bug]: Unable to install combobox component using the CLI**
  Author: Robert-Christopher
  Snippet: ### Describe the bug  When I run `bunx --bun shadcn@latest add combobox` to install combobox component in my existing repository, I get the following error  <img width="1214" height="389" alt="Image" src="https://github.com/user-attachments/assets/dcc55d83-af4f-4b7d-8cd3-3135eabf5131" />    And when I visit `https://ui.shadcn.com/r/styles/new-york-v4/combobox.json` as given the above screenshot, I

- [shadcn-ui/ui#927](https://github.com/shadcn-ui/ui/issues/927) [closed] (53 comments, 2023-07-13) **Integrate/add react-select library with shadcn select component **
  Author: sayandedotcom
  Snippet: Integrate [react-select library](https://react-select.com/home) with shadcn ui select component and design system which gives features like multi-select, async-select, creatable-select, select-animations, etc. (just like command component Integrate with cmdk library) [Example Video](https://github.com/shadcn/ui/assets/107565578/8915b636-c852-4aa3-9326-9854c172ef06) 

- [shadcn-ui/ui#4366](https://github.com/shadcn-ui/ui/issues/4366) [closed] (40 comments, 2024-07-21) **[bug]: react-day-picker 9.0.0 release screws up Calendar component**
  Author: gregpr07
  Snippet: ### Describe the bug  ![CleanShot 2024-07-21 at 17 46 51@2x](https://github.com/user-attachments/assets/81909edc-30ed-4b67-8ce7-3f93463b02e7)  Currently, the component looks like this.  **Fix:** You can currently fix this by downgrading react-day-picker to version 8.^  ### Affected component/components  Calendar, Date Picker, ...  ### How to reproduce  1. Install Calendar component  ### Codes

- [shadcn-ui/ui#3579](https://github.com/shadcn-ui/ui/issues/3579) [open] (37 comments, 2024-04-22) **[bug]: The style overrides by shadcn for sonner are not working.**
  Author: anson0370
  Snippet: ### Describe the bug  <img width="737" alt="image" src="https://github.com/shadcn-ui/ui/assets/283559/b86e3f39-90bf-473a-a2d2-0e39bb2d58ba">  From the screenshot, it is evident that the styles added by `shadcn` have a lower priority than the inherent styles of `sonner` , and therefore cannot override them correctly.  ### Affected component/components  Sonner  ### How to reproduce  1. i

- [shadcn-ui/ui#4421](https://github.com/shadcn-ui/ui/pull/4421) [closed] (32 comments, 2024-07-26) **feat: :sparkles: new date picker v9**
  Author: flixlix
  Snippet: ## Added support for `react-day-picker` v9.  Currently using this version in conjunction with the calendar component leads to this broken view:  ![image](https://github.com/user-attachments/assets/7c63dc15-a403-44db-ae67-a0e227c8cff5)  The fix leads to this view (should be the same as before):  ![image](https://github.com/user-attachments/assets/33d5ac01-7d6f-4046-ba2e-eef3910d2d0f)  Had

- [shadcn-ui/ui#1351](https://github.com/shadcn-ui/ui/issues/1351) [closed] (27 comments, 2023-08-26) **Bug: Flickering In Command Component When Using In Dialog**
  Author: orelhochenboym
  Snippet: When using the Command component in a Dialog (the CommandDialog component) when the dialog/command flickers.  There is a video demonstrating:  https://github.com/shadcn-ui/ui/assets/45822217/dd76ec3a-0783-446a-b308-033038bbc0b3  The code of the component itself is unchanged from the cli, the usage of it in the code is the following: ![code](https://github.com/shadcn-ui/ui/assets/45822217/cd

- [shadcn-ui/ui#709](https://github.com/shadcn-ui/ui/issues/709) [closed] (26 comments, 2023-06-25) **Form in dialog doesn't send the Request.**
  Author: Nibycz
  Snippet: Hello,  i have a little Problem.   so thats my Code:   ```     <Dialog open={open} onOpenChange={setOpen}>       <Form {...form}>         <form onSubmit={form.handleSubmit(onSubmit)}>           <DialogContent className="sm:max-w-[425px]">             <DialogHeader>               <DialogDescription>                 Make changes to your profile here. Click save when youre done.         

- [shadcn-ui/ui#4516](https://github.com/shadcn-ui/ui/issues/4516) [open] (25 comments, 2024-08-06) **[bug]: CommandInput of Combobox inside a Dialog not working**
  Author: francescotau
  Snippet: ### Describe the bug  CommandInput field of a Combobox placed inside a Dialog is not working (cannot type anything in the input field).  ### Affected component/components  Combobox  ### How to reproduce  ``` import {   Dialog,   DialogContent,   DialogHeader,   DialogTitle,   DialogTrigger, } from "@/components/ui/dialog"; import {   Command,   CommandEmpty,   CommandGroup,   CommandIn

- [shadcn-ui/ui#10121](https://github.com/shadcn-ui/ui/pull/10121) [open] (20 comments, 2026-03-19) **feat: add Ark UI as a base**
  Author: Adebesin-Cell
  Snippet: Adds [Ark UI](https://ark-ui.com/) as another base you can build shadcn components on, next to Radix UI, Base UI, and React Aria. Run `npx shadcn add`, pick the ark base, and your components come backed by Ark's [Zag.js](https://zagjs.com/) state machines.  Ark is headless and framework-agnostic, with a consistent data-attribute API across every component. This PR wires it into the v4 registry a

- [shadcn-ui/ui#2167](https://github.com/shadcn-ui/ui/issues/2167) [closed] (24 comments, 2023-12-23) **ScrollArea in Drawer is not working**
  Author: thebkht
  Snippet: ### Description I've encountered an issue where the ScrollArea component isn't working as expected inside a Drawer component in the shadcn-ui framework.  ### Steps to Reproduce 1. Import the Drawer and ScrollArea components from shadcn-ui. 2. Implement a Drawer with a ScrollArea component inside it. 3. Populate the ScrollArea with sufficient content to require scrolling. 4. Observe that the

- [shadcn-ui/ui#2602](https://github.com/shadcn-ui/ui/issues/2602) [closed] (22 comments, 2024-01-28) **Drawer position property missing**
  Author: MilanObrenovic
  Snippet: How about having the option to change position of the drawer? I think the drawer is a very cool thing especially with the drag & swipe effect to close it. I think this would be perfect for mobile side navigation bar. So instead of forcing this drawer to be shown from the bottom of the screen, how about using it as a side navbar, where it appears from left side with menu items? This way anyone can 

- [shadcn-ui/ui#2891](https://github.com/shadcn-ui/ui/issues/2891) [closed] (20 comments, 2024-03-02) **Add Nonce support to prevent XSS attacks **
  Author: wiesty
  Snippet: Certain UI elements in the UI library, like Toast and NavMenu, lack nonce support. Nonces, or Number Used Once, are essential for Content Security Policy (CSP) to prevent XSS attacks by allowing only specific scripts to execute. Enhancing the UI library to include nonce functionality for these elements would align with security best practices and bolster protection against XSS attacks. See [Next.j
