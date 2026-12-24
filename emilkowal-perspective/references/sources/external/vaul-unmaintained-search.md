# GitHub Issue Search: repo:emilkowalski/vaul unmaintained OR alternative OR fork OR react 19
Total: 23

- [emilkowalski/vaul#318](https://github.com/emilkowalski/vaul/issues/318) [closed] (19 comments, 2024-04-04) **Page jumps to top when opening the drawer **
  Author: OrenMag
  Snippet: Loom:   https://www.loom.com/share/c146667a27774baebbcebeeb6985313f  Seems like the top of body is set to 0 upon opening (as well as right, left and position fixed)  vaul version: 0.9.0  Couldn't create reproducible sandbox

- [emilkowalski/vaul#475](https://github.com/emilkowalski/vaul/issues/475) [open] (9 comments, 2024-10-06) **Drawer lags while closing with swipe, when there is a more content on the page**
  Author: afkcodes
  Snippet:  There is good amount of content on the page, the drawer opens fine it open smoothly but while closing it lags,  Note: All the interactions are swipe  https://github.com/user-attachments/assets/5da85140-c325-4ff4-a1c9-6de7d89f84fd  

- [emilkowalski/vaul#435](https://github.com/emilkowalski/vaul/issues/435) [closed] (4 comments, 2024-09-20) **Page scrolled to top when drawer opened and touch targets offset**
  Author: TWilson023
  Snippet: iOS 18, Chrome/Safari  When opening a drawer while scrolled down from the top of the page, the page scroll in the background resets, and touch targets are sometimes (?) offset (tapping the space above "GitHub" in the video below causes the link to open).  In this video, I: * Scroll down * Tap the "Open Drawer" button (see the scroll reset in the background) * Use the drawer handle to move u

- [emilkowalski/vaul#569](https://github.com/emilkowalski/vaul/issues/569) [closed] (3 comments, 2025-03-16) **Page is scrolling down when drawer is closed**
  Author: otabekoff
  Snippet: This issue #152 is happening again. But this time scroling to bottom of the page. We know Shadcn uses value drawer. And this problem is happening when closing shadcn drawer which uses vaul drawer behind. It is scrolling to bottom of the page.  I am using React 19, Tailwindcss 4 and Shadcn latest version.

- [emilkowalski/vaul#131](https://github.com/emilkowalski/vaul/issues/131) [closed] (3 comments, 2023-10-03) **change `vaul-drawer-wrapper` to data attribute**
  Author: landsman
  Snippet: Please rename this attribute to a standard data attribute.  ![Screenshot 2023-10-03 at 13 01 19](https://github.com/emilkowalski/vaul/assets/3184228/7fab8465-7689-4d55-b0f7-7edfd3367abb) 

- [emilkowalski/vaul#58](https://github.com/emilkowalski/vaul/issues/58) [closed] (3 comments, 2023-08-19) **padding-right on Chrome with overflowing elements**
  Author: limitless-dev
  Snippet: When triggering the component on mobile devices using Chrome, and there's an element exceeding the screen's width, the browser automatically adds a `padding-right` to the `html` tag. On other browsers the drawer exhibits a lag before it's positioned correctly.  **Steps to reproduce:** 1. Open the demo on a mobile device or mobile view in Chrome: [Demo Link](https://9ppxs3-3000.csb.app/) 2. Tri

- [emilkowalski/vaul#525](https://github.com/emilkowalski/vaul/issues/525) [open] (2 comments, 2024-12-10) **A React Element from an older version of React was rendered**
  Author: quick007
  Snippet: I received this error while trying to implement Vaul.  ``` Error: A React Element from an older version of React was rendered. This is not supported. It can happen if: - Multiple copies of the "react" package is used. - A library pre-bundled an old copy of "react" or "react/jsx-runtime". - A compiler tries to "inline" JSX instead of using the runtime. ```  Relatively basic install with re

- [emilkowalski/vaul#567](https://github.com/emilkowalski/vaul/issues/567) [open] (2 comments, 2025-03-10) **Type error in React19 pnpm workspaces**
  Author: nayounsang
  Snippet: ForwardRef causes type error in @types/react 19 ver. ```bash 'Drawer.Trigger' cannot be used as a JSX component.   Its type 'ForwardRefExoticComponent<DialogTriggerProps & RefAttributes<HTMLButtonElement>>' is not a valid JSX element type.     Type 'ForwardRefExoticComponent<DialogTriggerProps & RefAttributes<HTMLButtonElement>>' is not assignable to type '(props: any, deprecatedLegacyContext?: an

- [emilkowalski/vaul#19](https://github.com/emilkowalski/vaul/issues/19) [closed] (1 comments, 2023-08-03) **Support multiple drawers**
  Author: manuelhpineda
  Snippet: I would like to use multiple drawers one on top of the other and close them accordingly. Is this possible in the current version? 

- [emilkowalski/vaul#588](https://github.com/emilkowalski/vaul/issues/588) [open] (1 comments, 2025-05-05) **Use `radix-ui` package instead of `@radix-ui/react-dialog`**
  Author: tom-sherman
  Snippet: My project uses `radix-ui` which includes Dialog but vaul depends on `@radix-ui/react-dialog` that installs it's own dialog.  It also causes type errors when used with pnpm and @radix-ui/react-dialog is not installed directly into my project:  ``` The inferred type of 'DrawerTrigger' cannot be named without a reference to '.pnpm/@radix-ui+react-dialog@1.1.11_@types+react-dom@19.1.2_@types+react@19

- [emilkowalski/vaul#344](https://github.com/emilkowalski/vaul/issues/344) [closed] (1 comments, 2024-05-07) **Error when run tests in 0.9.1 version**
  Author: ChengBenj
  Snippet: Hello everyone,  I just faced this error when my pipeline rans my tests.  ``` node_modules/.pnpm/vaul@0.9.1_@types+react-dom@18.2.19_@types+react@18.2.61_react-dom@18.2.0_react@18.2.0/node_modules/vaul/dist/index.mjs:415:41     413|         if (isOpen) {     414|             // avoid for standalone mode (PWA)     415|             const isStandalone = window.matchMedia('(display-mode: stand

- [emilkowalski/vaul#389](https://github.com/emilkowalski/vaul/issues/389) [closed] (1 comments, 2024-07-31) **When dragleave is outside the page BottomSheet hangs in the air**
  Author: danchistyakov
  Snippet: Here you can see that when I stop dragging BottomSheet outside the page it continues hanging in the air.  Actual behaviour: transform: translate3d(0px, -19.2872px, 0px); Expected behaviour: transform: translate3d(0px, 0px, 0px);  <img width="1470" alt="Снимок экрана 2024-07-31 в 18 13 30" src="https://github.com/user-attachments/assets/052f619f-5884-434d-9f42-5319f97805cf"> 

- [emilkowalski/vaul#355](https://github.com/emilkowalski/vaul/issues/355) [closed] (1 comments, 2024-05-19) **Vaul forces full width wherever the component is used and messes up the styling of the parent component/section**
  Author: Strangersknowme
  Snippet: I am using vaul to make a web component, a button, which is to be embedded on any ecom store. When this web component is loaded on that page, it completely messes up the styling of that page shown as in the example image below.  I don't know why Vaul is forcing full width wherever the component is used. I have checked my code and I have not added any width classes which might cause this issue wh

- [emilkowalski/vaul#101](https://github.com/emilkowalski/vaul/pull/101) [closed] (1 comments, 2023-09-19) **Fix controlled drawer closing bug**
  Author: emilkowalski
  Snippet: 

- [emilkowalski/vaul#60](https://github.com/emilkowalski/vaul/pull/60) [closed] (1 comments, 2023-08-19) **Improve viewport calculation**
  Author: emilkowalski
  Snippet: 
