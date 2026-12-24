# GitHub Issue Search: repo:emilkowalski/vaul is:issue
Total: 393

- [emilkowalski/vaul#294](https://github.com/emilkowalski/vaul/issues/294) [closed] (38 comments, 2024-03-10) **Mobile Input - Causes whitespace + keyboard is blocking view**
  Author: mrm2234
  Snippet: Hi All - this is a super cool component, thanks for working on it.   I am having some trouble with allowing for users to submit inputs in the mobile experience.   In particular, the two issues are: 1. The keyboard obstructs the view of the input field 2. The dialog seems to pop up a huge white rectangle over the drawer when in the mobile experience.   Has anyone found a way to fix this?  

- [emilkowalski/vaul#161](https://github.com/emilkowalski/vaul/issues/161) [closed] (28 comments, 2023-11-07) **Drawer still dimissible with snappoints**
  Author: imclint21
  Snippet: Hi,  I open this issue for centralise this problem:  After updating to the last version (0.7.8), and using snappoints, the drawer still dismissible, when it shouldn't.  Here is the code I'm using:  ```tsx <Drawer.Root 	shouldScaleBackground={true} 	open={open} 	snapPoints={[snapPoint1 || "290px", snapPoint2 || "650px"]} 	activeSnapPoint={snap} 	setActiveSnapPoint={setSnap} 	dismissi

- [emilkowalski/vaul#422](https://github.com/emilkowalski/vaul/issues/422) [closed] (28 comments, 2024-09-16) **Update from v0.9.1 to v0.9.3 CSS bug**
  Author: vartdalen
  Snippet: "bug" 1: Causes "background: black" to be applied to body by JavaScript (not with className) on Drawer open.  Applying black to background must be reverted or at least should be opt in.   bug 2: Causes "pointer events: none" to be applied to <body> by JavaScript (not with className) on Drawer open.  If I open the Drawer and quickly close it by clicking on the background right away, pointe

- [emilkowalski/vaul#152](https://github.com/emilkowalski/vaul/issues/152) [closed] (23 comments, 2023-10-23) **Opening a drawer scrolls to the top again**
  Author: mjxwb
  Snippet: This is the same issue in #55, but the fix for it seems to have broken. Here is the bug again in the v0.7.5:   https://codesandbox.io/p/sandbox/drawer-scrolls-to-top-8lpqx9 

- [emilkowalski/vaul#346](https://github.com/emilkowalski/vaul/issues/346) [closed] (23 comments, 2024-05-07) **Text in drawer can't be selected**
  Author: dmytro-ulianov
  Snippet: There was already a similar issue before: https://github.com/emilkowalski/vaul/issues/295.  It looks like the **#182 (drawer handle component)** discards the changes introduced in **#314 (block swipe if in wrong direction)**.  My guess is that this change from #314 was reverted in drawer handle PR and that's the reason why text selection is not working ![image](https://github.com/emilkowalski

- [emilkowalski/vaul#497](https://github.com/emilkowalski/vaul/issues/497) [open] (23 comments, 2024-10-28) **Focus is trapped inside drawers when always open even with modal=false**
  Author: natlus
  Snippet: When a Drawer is always open and non-dismissible, for example when using snapPoints, tabbing into the drawer or nested drawers will trap the focus and you won't be able to tab back into the rest of the page. Even when using `modal={false}`.  Repro: https://codesandbox.io/p/devbox/85dwhz  Tabbing the page will result in focus on: 1. Button outside drawer 2. Handle in main drawer 3. Handle in

- [emilkowalski/vaul#128](https://github.com/emilkowalski/vaul/issues/128) [closed] (20 comments, 2023-10-01) **Input looses focus**
  Author: iampawanpoudel
  Snippet: I am using multiple input tags in a drawer, but when I type or click on an input field, it loses focus. However, it works perfectly with a single input tag.

- [emilkowalski/vaul#432](https://github.com/emilkowalski/vaul/issues/432) [closed] (20 comments, 2024-09-18) **0.9.4 Does not fully respect noBodyStyles & modal={false}**
  Author: uhlenbrock
  Snippet: As soon as the drawer is opened in 0.9.4, the style `pointer-events: none` is added to the `<body>` regardless of setting `noBodyStyles` and/or `modal={false}`.

- [emilkowalski/vaul#318](https://github.com/emilkowalski/vaul/issues/318) [closed] (19 comments, 2024-04-04) **Page jumps to top when opening the drawer **
  Author: OrenMag
  Snippet: Loom:   https://www.loom.com/share/c146667a27774baebbcebeeb6985313f  Seems like the top of body is set to 0 upon opening (as well as right, left and position fixed)  vaul version: 0.9.0  Couldn't create reproducible sandbox

- [emilkowalski/vaul#55](https://github.com/emilkowalski/vaul/issues/55) [closed] (18 comments, 2023-08-19) **Opening a drawer scrolls to the top**
  Author: jackvane
  Snippet: I have a button that opens up a drawer near the bottom of a page.  Whenever I open the drawer, it will automatically scroll to the top of the page, which is unwanted behavior. Can you make this opt in?  The code I used is the Without scaled background codesandbox example and I'm using Next JS.

- [emilkowalski/vaul#492](https://github.com/emilkowalski/vaul/issues/492) [open] (16 comments, 2024-10-19) **Controlled drawer with `modal={false}` does not work because of bug in `useControllableState`**
  Author: skirsten
  Snippet: This took me a while to trace down, but basically a Drawer that is controlled and has modal false e.g.:  ```tsx const [open, setOpen] = useState(false);  return (   <>     <Drawer open={open} onOpenChange={setOpen} modal={false}>       {/* ... */}     </Drawer>     {/* Button somewhere else outside */}     <Button onClick={() => setOpen(true)}>Open</Button>   </> ); ```  and open i

- [emilkowalski/vaul#164](https://github.com/emilkowalski/vaul/issues/164) [closed] (15 comments, 2023-11-09) **Setting dismissable=false and modal=false still triggers the component to close**
  Author: xih
  Snippet: Here is the behavior that I am seeing https://github.com/emilkowalski/vaul/assets/8076886/fb058903-fa8a-49b8-bc4b-739369be16eb   BEST CASE: what i want to happen is: 1. click on two dots successfully in a row, causes the bottom sheet to stay open   MID CASE:  1. if i click on two dots in a row, it closes and reopens for each dot  CURRENT CASE: 1. if I click on two dots in a row. The fir

- [emilkowalski/vaul#153](https://github.com/emilkowalski/vaul/issues/153) [open] (14 comments, 2023-10-25) **iOS: Drag to close does not work after scrolling back up in overflowing content**
  Author: andrejilderda
  Snippet: I found that when you try to drag close on iOS after you scroll down and back up to the top of an overflowing content container it does not close. Most of the time a second drag is working, sometimes it gets completely stuck (see first video).   ~~This is a regression that is caused in v.0.7.1 by #137 . Reverting that line fixes the issue (second video).~~  _Upon further investigation, the fix 

- [emilkowalski/vaul#281](https://github.com/emilkowalski/vaul/issues/281) [open] (13 comments, 2024-02-26) **Drawer drag issue on touchscreen**
  Author: apetta
  Snippet: There seems to be an issue on touchscreen devices when working with scrollable content. If you drag the drawer down slightly, without closing it, and then scroll the content - everything scrolls around together. I'm not entirely sure what's causing it, but you can see it on the [scrollable with inputs example](https://codesandbox.io/p/sandbox/drawer-with-scale-forked-73f8jw?file=%2Fapp%2Fmy-drawer

- [emilkowalski/vaul#365](https://github.com/emilkowalski/vaul/issues/365) [closed] (13 comments, 2024-05-28) **iOS: Overflowing elements flash on drawer close**
  Author: ParkerMJones
  Snippet: #### Description of the issue - iOS only: Elements that exist below the height of the screen, and that overflow off the page horizontally, will flash when the drawer is closed - Sometimes on opening the drawer with these elements in view, the entire page will flash, and scroll position may be moved - Tested on Safari, Chrome, and Firefox with same results in each - Seems only to happen on real
