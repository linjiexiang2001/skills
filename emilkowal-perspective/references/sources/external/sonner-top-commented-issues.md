# GitHub Issue Search: repo:emilkowalski/sonner is:issue
Total: 448

- [emilkowalski/sonner#449](https://github.com/emilkowalski/sonner/issues/449) [closed] (20 comments, 2024-06-13) **Incompatibility with strict CSPs**
  Author: arnemolland
  Snippet: ### Describe the feature / bug 📝:  Sonner does not work with strict CSPs as there's inline styles.  ### Steps to reproduce the bug 🔁:  1. Use any CSP with the `style-src` directive set to anything other than `unsafe-inline`.  I'm looking into some fixes, but in essence all styles have to be defined in stylesheets for other CSPs to work. If it's impractical to apply a fix, there's always th

- [emilkowalski/sonner#168](https://github.com/emilkowalski/sonner/issues/168) [closed] (18 comments, 2023-10-05) **toast does not work in useEffect or useLayoutEffect **
  Author: X-Vneer
  Snippet: I have a multi step registration form , each step has its own page, i have a context to store data for each step and share it. for a better user experience i want to make sure in each step the context has a validate data from previous setp if NOT i shoud send user back to previous step and alert him for not having complete or valid data.  this is a snapshot of the code i have  btw it works wh

- [emilkowalski/sonner#5](https://github.com/emilkowalski/sonner/issues/5) [closed] (16 comments, 2023-02-23) **Customization via className prop doesn't work**
  Author: jonasmerlin
  Snippet: Neither when passing it to the `<Toast />` component nor when using it inside the options of the `toast()` call does the `className` options do anything. Tested it with both Tailwind classes as well as my own globally defined ones. The style of the toast stays the same. `style` works though!

- [emilkowalski/sonner#242](https://github.com/emilkowalski/sonner/issues/242) [closed] (15 comments, 2023-11-30) **Default classNames are not working for other variants**
  Author: imopbuilder
  Snippet: ```tsx 'use client';  import { useTheme } from 'next-themes'; import { Toaster } from 'sonner';  export function ToastProvider() { 	const { theme } = useTheme();  	return ( 		<Toaster 			toastOptions={{ 				classNames: { 					toast: '!border-border', 				}, 			}} 			theme={theme as 'light' | 'dark' | 'system'} 			richColors 		/> 	); } ``` When the classNames for toast are cha

- [emilkowalski/sonner#306](https://github.com/emilkowalski/sonner/issues/306) [closed] (13 comments, 2024-01-19) **BUG: Invalid WAI-ARIA setup preventing screen readers from announcing new toasts**
  Author: FearlessSlug
  Snippet: ### Describe the feature / bug 📝: New toasts are not announced when using some screen readers like window's narrator (`ctrl+Start+Enter` on Windows 10/11) as well as old versions of iOS's VoiceOver  ### Steps to reproduce the bug 🔁: 1. Open Windows 10 narrator by clicking `ctrl+Start+Enter` 2. Click a button that opens a toast 3. See that the toast is not being announced  ### Why this is h

- [emilkowalski/sonner#361](https://github.com/emilkowalski/sonner/issues/361) [closed] (13 comments, 2024-03-04) **Shadow DOM support**
  Author: STiXzoOR
  Snippet: ### Describe the feature / bug 📝:  I have a project where i use sonner in a web extension, but recently I moved the rendering to the shadow dom. Then I noticed that the toasts where not rendering as they were suppose to. After checking the source code and styles, it seems that the styles are loaded in the document's head and therefore in the shadow dom are not available.  ### Steps to reproduc

- [emilkowalski/sonner#222](https://github.com/emilkowalski/sonner/issues/222) [closed] (12 comments, 2023-11-07) **Feature request : Support multiple Toasters with specifying target toaster per toast**
  Author: bonboncinnabon
  Snippet: Similar to [#132](https://github.com/emilkowalski/sonner/issues/132), but for multi-Toaster support rather than individual toast position.   In my use case, I have a global `Toaster` for most app level notifications. But, I would also like to support a separate notification set just for another key component. For example, notifications for the page vs notifications for a drawing canvas. Would th

- [emilkowalski/sonner#524](https://github.com/emilkowalski/sonner/issues/524) [closed] (12 comments, 2024-12-07) **Can't find variable: Xt (next js 13)**
  Author: abdulrahimiliasu
  Snippet: After deploying to `vercel` with `nextjs 13`, the `toast.promise` returns Error: - name : `Can't find variable: Xt` - type: `Reference Error`  I've tried with all versions of node i.e `16`,`18`,`20` & `22`, it still throws this error. It happens only after deploying to Vercel, works fine on local dev environment.

- [emilkowalski/sonner#231](https://github.com/emilkowalski/sonner/issues/231) [closed] (11 comments, 2023-11-18) **Getting module not found error on versions after 0.7.4 **
  Author: pranavgoel29
  Snippet: ![image](https://github.com/emilkowalski/sonner/assets/48860494/b7d318a9-4ca1-45f0-821d-ad01c311a054) 

- [emilkowalski/sonner#603](https://github.com/emilkowalski/sonner/issues/603) [closed] (11 comments, 2025-03-12) **Does not work in monorepo**
  Author: khanakia
  Snippet: I have a UI Library which includes the toaster and the App Repo itself which imports the UI package  - sonner is installed on both app and UI library package.json and version is same  when I develop locally on monorepo toaster works fines  I have correctly included the Toaster in root.tsx and then when I call the `toast.success("test")` from the UI package it does not works when in productions  So

- [emilkowalski/sonner#386](https://github.com/emilkowalski/sonner/issues/386) [closed] (10 comments, 2024-03-26) **Missing sonner styles in Remix + Vite application**
  Author: edbella
  Snippet: ### Describe the feature / bug 📝: I'm running a Remix application with the Vite bundler approach. When I trigger a toast, I see the toast content appended to the `DOM` but it is not displayed on the screen. After taking a deeper look, I realised that the `style.css` in the `Toaster` component is not loaded into the page.  I guess this has to do with the requirement of using url imports for css 

- [emilkowalski/sonner#329](https://github.com/emilkowalski/sonner/issues/329) [closed] (10 comments, 2024-02-06) **Bad backdrop filter**
  Author: Wollace-Buarque
  Snippet: ### Describe the feature / bug 📝:  As you can see only the middle toast is blurred because I put a tailwind class to try remove the blur: ![image](https://github.com/emilkowalski/sonner/assets/29075798/e080465a-f267-43fb-a075-90cb606328e4)  ![image](https://github.com/emilkowalski/sonner/assets/29075798/c7a0530a-de49-4304-a2e4-0928a8372fba)  If I don't have that tailwind class:  ![image](

- [emilkowalski/sonner#401](https://github.com/emilkowalski/sonner/issues/401) [closed] (10 comments, 2024-04-10) **Loading state of a toast isn't removed when using toast() with the same ID of the toast.loading()**
  Author: webdevelukas
  Snippet: ### Describe the feature / bug 📝:  If I create a toast with `toast.loading('loading', { id: 'test' })` and I later call `toast('not loading anymore', { id: 'test' })` which for my expectation should remove the loading state from the toast. It doesn't do that. It just switches the text, but it stays in the loading state. I want to do it like this because I just want to show a "neutral" toast when

- [emilkowalski/sonner#4](https://github.com/emilkowalski/sonner/issues/4) [closed] (9 comments, 2023-02-23) **Toast width**
  Author: tobyab
  Snippet: ![image](https://user-images.githubusercontent.com/77097223/221032828-606f3373-a8b7-4a99-94b9-307294454caa.png)  Rather than having a fixed width, I think it would make more sense to instead apply padding to the element, or at least have this as an option. This way, if the toast only contained a small amount of text, it would fit the toast element better.

- [emilkowalski/sonner#322](https://github.com/emilkowalski/sonner/issues/322) [closed] (9 comments, 2024-02-02) **Two toasts appear when displaying toast from a `useEffect()` in strict mode**
  Author: markmiro
  Snippet: ### Describe the feature / bug 📝:  Two toasts appear when running in strict mode.  I understand that usually toasts shouldn't be rendered via a `useEffect`. In my case I have a hook called `useNotifications` that returns a count. And it also shows toasts corresponding to the notifications.  ### Steps to reproduce the bug 🔁:  ```tsx // double-toast.tsx  import {toast} from 'sonner'  ex
