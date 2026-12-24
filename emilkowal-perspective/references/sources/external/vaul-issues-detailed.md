# emilkowalski/vaul Detailed Issues (HTML Extracted)

## emilkowalski/vaul#374 — Drawer sometimes becomes unresponsive on iPhone when Safari is set to "Tab Bar" option · Issue #374 · emilkowalski/vaul · GitHub
- URL: https://github.com/emilkowalski/vaul/issues/374

### hamishtaplin (2024-06-07T09:49:44Z)
On iPhone (when using "Tab Bar" setting - ie. the tab/address bar is at the bottom of the screen) opening the drawer on a page where the user has scrolled down causes it to become almost completely unresponsive. It cannot be dismissed and you cannot interact with its children (eg. radio buttons).

## Steps to reproduce

- drawer configured with defaults (so that it can be swiped to close)
- on a real iPhone (not simulator)
- in Safari settings use "Tab Bar" option
- on a page with content that is longer than the viewport height
- scroll to bottom of page
- open drawer
- most of the time the drawer is now unresponsive

## Example

Here's a [reproducible example](https://66l88p-3001.csb.app)

[Codesandbox](https://codesandbox.io/p/devbox/vaul-test-66l88p)

## Additional info

- using `dismissible={false}` makes the drawer responsive to touch but obviously can't be swiped closed anymore
- the restoration of scroll position is also janky (you can see this in the example, the "open drawer" button isn't always in the same position when you close the drawer)


### erikdroh (2024-07-25T09:23:12Z)
Can add that this only seems to be an issue for iOS versions over 17.5 (since Safari is updated with iOS updates)

### The criteria for it not working seems to be
- Safari settings use "Tab Bar" option
- iOS version above ~17.5

All other browsers seems to work fine.


### Rainase (2024-08-22T12:35:32Z)
Will this be fixed by any chance ?

### Adam-Collier (2024-08-28T17:40:22Z)
Also experiencing this issue, any of you find a fix for this?

### Adam-Collier (2024-08-29T10:05:41Z)
After using the below it seems to be working for me as expected:
```
<Drawer
    open={open}
    onOpenChange={handleOnOpenChanged}
    direction='bottom'
    handleOnly={true}
    scrollLockTimeout={100}
    disablePreventScroll
  >
      <-- content -->
</Drawer>
```
I think a big contributor here was the scroll prevention, hope this can help!


### emilkowalski (2024-09-17T11:07:22Z)
This should be fixed in #406 

## emilkowalski/vaul#497 — Focus is trapped inside drawers when always open even with modal=false · Issue #497 · emilkowalski/vaul · GitHub
- URL: https://github.com/emilkowalski/vaul/issues/497

### natlus (2024-10-28T15:25:30Z)
When a Drawer is always open and non-dismissible, for example when using snapPoints, tabbing into the drawer or nested drawers will trap the focus and you won't be able to tab back into the rest of the page. Even when using `modal={false}`.

Repro: https://codesandbox.io/p/devbox/85dwhz

Tabbing the page will result in focus on:
1. Button outside drawer
2. Handle in main drawer
3. Handle in secondary drawer

Tabbing will now be stuck in a loop between main and secondary drawer. (This also happens with only 1 drawer, nested drawers only to debug my specific case.)

Is there a way to get around this behavior? Or is it an issue with Radix dialogs and/or vaul's handling of `modal=false`?

### alexdemers (2024-11-01T19:10:20Z)
This has been bugging me for weeks. With my quick investigation, it looks like it's an issue with Radix and not this library. 

### alexdemers (2024-11-01T19:57:03Z)
Add this to your Component that renders your Drawer, and it will bypass the focus trap

```js
// Hack to remove focus trap 
useLayoutEffect(() => {
    document.addEventListener('focusin', e => e.stopImmediatePropagation());
    document.addEventListener('focusout', e => e.stopImmediatePropagation());
}, []);
```

### aparent-emgs (2024-11-05T18:39:04Z)
> Add this to your Component that renders your Drawer, and it will bypass the focus trap
> 
> ```js
> // Hack to remove focus trap 
> useLayoutEffect(() => {
>     document.addEventListener('focusin', e => e.stopImmediatePropagation());
>     document.addEventListener('focusout', e => e.stopImmediatePropagation());
> }, []);
> ```

Using the snippet of code inside my component that renders the Drawer does not fix the issue at all for me. The focus still gets trapped inside the drawer and I cannot focus on anything else in the page. Is this workaround missing a critical bit of information?

### alexdemers (2024-11-05T18:52:53Z)
> > Add this to your Component that renders your Drawer, and it will bypass the focus trap
> > ```js
> > // Hack to remove focus trap 
> > useLayoutEffect(() => {
> >     document.addEventListener('focusin', e => e.stopImmediatePropagation());
> >     document.addEventListener('focusout', e => e.stopImmediatePropagation());
> > }, []);
> > ```
> 
> Using the snippet of code inside my component that renders the Drawer does not fix the issue at all for me. The focus still gets trapped inside the drawer and I cannot focus on anything else in the page. Is this workaround missing a critical bit of information?

My fix was for focusing on input elements outside the drawer. Below is a fix for clicking on anything outside the drawer that you can try

```js
useEffect(() => {
    if (isOpen) {
        // Pushing the change to the end of the call stack
        const timer = setTimeout(() => {
            document.body.style.pointerEvents = '';
        }, 0);

        return () => clearTimeout(timer);
    } else {
        document.body.style.pointerEvents = 'auto';
    }
}, [isOpen]);
```

### aparent-emgs (2024-11-05T19:05:32Z)
I'm confused, the issue talks about a problem with not being able to use _keyboard navigation_ to _tab out_ of the Drawer's focus trap, not about clicking interactable elements outside of the Drawer's content. I have no problem interacting with the rest of the page, I simply cannot navigate outside of the drawer's inputs with keyboard navigation, and the first snippet that supposedly should be a workaround for this still does not fix that issue for me. Am I missing something?

### aparent-emgs (2024-11-08T00:12:41Z)
If I understand the Radix component correctly, the issue here is that we never send the `modal` property to `DialogPrimitive.Root`. If this value is never set, it is by default `true`, and by default the Modal implementation of the DialogContent will be used, which sets the focus to _always_ be trapped inside the dialog as long as it is opened:

How Vaul's Drawer implementation calls `DialogPrimitive.Root` on [line 747](https://github.com/emilkowalski/vaul/blob/17a60c592eeea89584d3a5a9f914a31b4eaa7b2d/src/index.tsx#L747C6-L760C6):
```typescript
    <DialogPrimitive.Root
      defaultOpen={defaultOpen}
      onOpenChange={(open) => {
        if (!dismissible && !open) return;
        if (open) {
          setHasBeenOpened(true);
        } else {
          closeDrawer(true);
        }

        setIsOpen(open);
      }}
      open={isOpen}
    >
```
The definition of `Dialog` (DialogPrimitive.Root) on [line 57](https://github.com/radix-ui/primitives/blob/74b182b401c8ca0fa5b66a5a9a47f507bb3d5adc/packages/react/dialog/src/Dialog.tsx#L57):
```typescript
const Dialog: React.FC<DialogProps> = (props: ScopedProps<DialogProps>) => {
  const {
    __scopeDialog,
    children,
    open: openProp,
    defaultOpen,
    onOpenChange,
    modal = true,
  } = props;
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const contentRef = React.useRef<DialogContentElement>(null);
  const [open = false, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <DialogProvider
      scope={__scopeDialog}
      triggerRef={triggerRef}
      contentRef={contentRef}
      contentId={useId()}
      titleId={useId()}
      descriptionId={useId()}
      open={open}
 

### aparent-emgs (2024-11-14T17:59:48Z)
So after searching a bit as far as I understand the modal property was removed in #424, but I'm not entirely sure why...

As it clearly breaks non-modal drawers functionality, could we see about adding it back? Or investigate a way to bypass this focus trap?


### FcYash (2024-12-05T13:29:19Z)
@aparent-emgs Got any workaround for this?

I'm facing the same issue

### aparent-emgs (2024-12-05T14:59:40Z)
Right now no. I have plan to try to address this at some point during the next weeks as this is clearly an issue we'll want to fix in our own application, but it's not our priority right now. The first workaround above in this issue makes it so you can focus elements outside of the drawer using a click or a touch, which fixes select inputs not working on some platforms, but I have yet to find a workaround to fix the issue with keyboard navigation.

This is the bit of code that handles the focus trap in the Radix library, if that can help anyone trying to find a workaround as well:
https://github.com/radix-ui/primitives/blob/4584a37bfa239c390b516282290cde882dd3af19/packages/react/focus-scope/src/FocusScope.tsx#L73

### t0rbik (2024-12-13T14:42:30Z)
I have just caught this same issue. `modal` prop doesn't behave as it used to, for us causing an error: `Rendered fewer hooks`. One of the solutions is to revert to versions `<=0.9.3`

### t0rbik (2024-12-13T15:03:05Z)
> > > Add this to your Component that renders your Drawer, and it will bypass the focus trap
> > > ```js
> > > // Hack to remove focus trap 
> > > useLayoutEffect(() => {
> > >     document.addEventListener('focusin', e => e.stopImmediatePropagation());
> > >     document.addEventListener('focusout', e => e.stopImmediatePropagation());
> > > }, []);
> > > ```
> > 
> > 
> > Using the snippet of code inside my component that renders the Drawer does not fix the issue at all for me. The focus still gets trapped inside the drawer and I cannot focus on anything else in the page. Is this workaround missing a critical bit of information?
> 
> My fix was for focusing on input elements outside the drawer. Below is a fix for clicking on anything outside the drawer that you can try
> 
> ```js
> useEffect(() => {
>     if (isOpen) {
>         // Pushing the change to the end of the call stack
>         const timer = setTimeout(() => {
>             document.body.style.pointerEvents = '';
>         }, 0);
> 
>         return () => clearTimeout(timer);
>     } else {
>         document.body.style.pointerEvents = 'auto';
>     }
> }, [isOpen]);
> ```

Thank you for the inspiration. For us we just targeted the exact element we want to be able to click on with css and set pointer events to auto with `!important` keyword.

### NicoToff (2024-12-31T14:23:15Z)
This is still not fixed and many other open issues are related to not passing the `modal` prop correctly :(

### NicoToff (2024-12-31T15:36:26Z)
> Add this to your Component that renders your Drawer, and it will bypass the focus trap
> 
> ```js
> // Hack to remove focus trap 
> useLayoutEffect(() => {
>     document.addEventListener('focusin', e => e.stopImmediatePropagation());
>     document.addEventListener('focusout', e => e.stopImmediatePropagation());
> }, []);
> ```

For the record, this clever hack fixed the issue for me.

### aparent-emgs (2025-01-07T14:57:35Z)
> > Add this to your Component that renders your Drawer, and it will bypass the focus trap
> > ```js
> > // Hack to remove focus trap 
> > useLayoutEffect(() => {
> >     document.addEventListener('focusin', e => e.stopImmediatePropagation());
> >     document.addEventListener('focusout', e => e.stopImmediatePropagation());
> > }, []);
> > ```
> 
> For the record, this clever hack fixed the issue for me.

I think we ought to be precise in what it fixes exactly though. For me the only thing it fixes is that I can now _click_ outside the drawer and set the focus to an element that is outside of its content. However, it still does not fix the fact that when I use `Tab ↹` to navigate using my keyboard, as soon as the focus is on an element inside the drawer it will stay stuck there **(which is what this issue is exposing)** until an element outside the drawer is clicked. This is not desirable when you expect the drawer to be non-modal.

It's a worthy compromise for now, but it really doesn't fix the issue at hand.

### NicoToff (2025-01-09T07:02:58Z)
Dear maintainer @emilkowalski , do you think a patch version can be considered in the foreseeable future to fix this issue?

### FcYash (2025-01-27T05:46:35Z)
@aparent-emgs I'm facing a issue where whenever i open a normal dialog in react app above vaul bottomsheet, the scroll events don't work in normal dialog.

### htutwaiphyoe (2025-04-10T07:10:56Z)
I also faced this issue and had to downgrade Vaul to v0.8.9 to resolve it.



### kickbuss (2025-05-25T23:33:07Z)
Fix please

### andrelzsousa (2025-06-13T19:23:33Z)
> Add this to your Component that renders your Drawer, and it will bypass the focus trap
> 
> // Hack to remove focus trap 
> useLayoutEffect(() => {
>     document.addEventListener('focusin', e => e.stopImmediatePropagation());
>     document.addEventListener('focusout', e => e.stopImmediatePropagation());
> }, []);

you saved my life

### sepidsoroush (2025-06-27T07:44:08Z)
Add these two props to the main Drawer component:
```
noBodyStyles: true,
disablePreventScroll: false 
```

### shanuflash (2025-07-29T17:07:00Z)
@FcYash were you able to find a solution for the scroll issue? facing the same.

### onyedikachi23 (2025-11-17T06:18:30Z)
> > > Add this to your Component that renders your Drawer, and it will bypass the focus trap
> > > // Hack to remove focus trap 
> > > useLayoutEffect(() => {
> > >     document.addEventListener('focusin', e => e.stopImmediatePropagation());
> > >     document.addEventListener('focusout', e => e.stopImmediatePropagation());
> > > }, []);
> > 
> > 
> > Using the snippet of code inside my component that renders the Drawer does not fix the issue at all for me. The focus still gets trapped inside the drawer and I cannot focus on anything else in the page. Is this workaround missing a critical bit of information?
> 
> My fix was for focusing on input elements outside the drawer. Below is a fix for clicking on anything outside the drawer that you can try
> 
> useEffect(() => {
>     if (isOpen) {
>         // Pushing the change to the end of the call stack
>         const timer = setTimeout(() => {
>             document.body.style.pointerEvents = '';
>         }, 0);
> 
>         return () => clearTimeout(timer);
>     } else {
>         document.body.style.pointerEvents = 'auto';
>     }
> }, [isOpen]);

The `stopImmediatePropagation` didn't work for me, but refactoring this `setTimeout` solution to `setInterval`, it worked. It now aggressively removes `pointer-events: none` from the `body` element:

```ts
React.useEffect(() => {
		if (!props.modal && (props.open || props.defaultOpen)) {
			// Aggressively make the content outside the drawer interactible.
			const timer = setInterval(() => {
				document.body.style.pointerEvents = "";
			}, 10);

			return () => clearInterval(timer);
		}
	}, [props.defaultOpen, props.modal, props.open]);
```

### danylkod (2026-05-05T20:20:45Z)
PR #580 (merged 2025-07-25) directly addresses this — it forwards the `modal` prop to the underlying Radix `Dialog.Root`, so `modal={false}` actually disables the focus trap. However, the fix hasn't shipped: the latest release is v1.1.2 (2024-12-14), which still has the original bug.

I just hit this in production: a constanta-modal drawer (focus-trap-react) and a vaul `Drawer.Root` with `modal={false}` rendered side-by-side caused an infinite focus ping-pong (`RangeError: Maximum call stack size exceeded` between focus-trap's `checkFocusIn`/`tryFocus` and Radix `FocusScope`'s `handleFocusOut2`). Patching node_modules with the one-liner from #580 fixes it.

Could a v1.1.3 (or v1.2.0) be cut to release #580? Until then, anyone hitting this can apply the same patch via `pnpm patch vaul@1.1.2`.

## emilkowalski/vaul#520 — onAnimationEnd is not called after the opening animation (when using the `open` prop) · Issue #520 · emilkowalski/vaul · GitHub
- URL: https://github.com/emilkowalski/vaul/issues/520

### clementoriol (2024-12-02T20:57:26Z)
**Issue**
On a controlled drawer (that uses the `open` prop to open/close, as its state is managed by a parent component),
the `onAnimationEnd` prop function is not called after the opening transition.

**Expectations**
`onAnimationEnd` should  *always* be called after the opening transition, even when using the `open` prop instead of a `Vaul.Trigger`

**Reproduction**
Codesandbox link: https://codesandbox.io/p/devbox/zzfxtc

### kavika-1 (2024-12-31T09:33:34Z)
Agreed - and would also be helpful if `onAnimationEnd` would also be called when the `open` prop is set to `false` to allow signaling the parent to wait for the close animation to complete before cleaning up the Drawer.

### travikk (2025-01-25T03:58:51Z)
@emilkowalski facing this issue as well.

### MaximKondratev (2025-01-25T07:50:14Z)
It is related to the same `onOpenChange` not being called as I described in my latest [issue](https://github.com/emilkowalski/vaul/issues/540) (my debug adventure is also described there and it is the root problem).  `onAnimationEnd` is called inside [onChange](https://github.com/emilkowalski/vaul/blob/73d06cdd3fd990bf4b83214cfe240c246908af0d/src/index.tsx#L173) (same as `onOpenChange`) which at the end expected to be triggered by Radix Dialog [here](https://github.com/emilkowalski/vaul/blob/73d06cdd3fd990bf4b83214cfe240c246908af0d/src/index.tsx#L759), but it does not for controlled state change.

I think the best way is either to move [onChange body](https://github.com/emilkowalski/vaul/blob/73d06cdd3fd990bf4b83214cfe240c246908af0d/src/index.tsx#L173) to useEffect to remove dependency of Radix implementation, or add useEffect inside useControllableState to call onChange there when state changes no matter controlled or not

### tgdn (2025-02-17T08:15:29Z)
Facing the same issue. `onAnimationEnd` is never triggered when either opening or closing a controlled drawer.

IMO this is a bug because regardless of whether the drawer is controlled or not there is an animation opening/closing it.

Use case: reseting the drawer's state once the animation has ended to prevent UI changes to be visible to the user.

[In the code](https://github.com/emilkowalski/vaul/blob/73d06cdd3fd990bf4b83214cfe240c246908af0d/src/index.tsx#L181) `onAnimationEnd` uses a timeout, to mimic this functionality we can do the same:


```typescript
TIMEOUT_DURATION_IN_SECONDS = 0.5;

setTimeout(
  () => {
    // Your code
  },
  TIMEOUT_DURATION_IN_SECONDS * 1000,
);
```

### tylerbecks (2025-05-09T00:02:22Z)
I also have this issue.
`"vaul": "^1.1.2"`

### isaachinman (2025-07-15T09:52:19Z)
> IMO this is a bug because regardless of whether the drawer is controlled or not there is an animation opening/closing it.

Agreed, this is a clear bug. It requires userland workarounds like this:

```tsx
const TIMEOUT_DURATION_IN_SECONDS = 0.5

const onOpenChange = useCallback((open: boolean) => {
  if (open === false) {
    setTimeout(
      () => onAnimationEnd(false),
      TIMEOUT_DURATION_IN_SECONDS * 1000,
    )
  }

  onOpenChangeProp(open)
}, [onAnimationEnd, onOpenChangeProp])
```

### abuu-u (2026-01-07T13:59:32Z)
`onAnimationEnd` on `Drawer.Content` worked for me

## emilkowalski/vaul#615 — page height changed after the keyboard is evoked on iOS （bottom whitespace） · Issue #615 · emilkowalski/vaul · GitHub
- URL: https://github.com/emilkowalski/vaul/issues/615

### ShallowGreen (2025-08-11T07:07:12Z)
https://github.com/user-attachments/assets/b7b2b072-0905-4c2d-be4b-78246cd25e0e

The page height is normal at the beginning. After calling up the keyboard in iOS, a white space will appear at the bottom of the page. You can reproduce it by using the link https://vaul.emilkowal.ski/inputs

## emilkowalski/vaul#652 — Buttons inside Drawer not clickable when tapping directly on text (iOS Safari) · Issue #652 · emilkowalski/vaul · GitHub
- URL: https://github.com/emilkowalski/vaul/issues/652

### yahyasahaja (2026-06-30T08:44:26Z)
### Description

On iOS Safari, tapping a `<button>` inside `Drawer.Content` **does not fire its `onClick` when the tap lands directly on the button's text**. Tapping the same button on a non-text area (padding/icon) fires the click normally. Desktop and Android Chrome are unaffected.

### Environment

- vaul: `1.1.2`
- Browser: Safari on iOS — reproduced across multiple devices / iOS versions (this does **not** appear to be tied to a specific iOS release; see *Suspected cause*)
- React 18, Next.js

### Reproduction

```tsx
<Drawer open={open} onOpenChange={setOpen}>
  <DrawerTrigger asChild><button>Open</button></DrawerTrigger>
  <DrawerContent>
    <button onClick={() => alert('clicked')}>
      <span>Tap exactly on this text</span>
    </button>
  </DrawerContent>
</Drawer>
```

1. Open on a real iPhone (Safari).
2. Tap precisely on the glyphs of the text → nothing happens.
3. Tap the button's padding (outside the text) → `onClick` fires.

### Expected

Tapping anywhere within the button (including its text) fires `onClick`.

### Suspected cause

The injected CSS scopes `user-select: none` to non-touch pointers only:

```css
@media (hover:hover) and (pointer:fine){ [data-vaul-drawer]{ user-select:none } }
```

On iOS this media query **never matches** — touch screens report `pointer: coarse` with no hover — so the rule is structurally excluded on **every** iOS Safari version (not gated by CSS feature support; `hover`/`pointer` media features have been supported since iOS 9). Drawer text therefore stays selectable on iOS regardless of version.

Combined with `[data-vaul-drawer]{ touch-action: none }` and the pointer-event listeners on `Drawer.Content`, a tap that lands on selectable text appears to be consumed by Safari's text-selection path, so the synthetic `click` 

### franciscoegcardoso (2026-11-23T12:58:20Z)
We investigated a similar symptom in production: on iPhone Safari, taps inside a vaul drawer sometimes don't fire `click`, and a second tap works. We found a mechanism that may be involved here, or at least worth ruling out.

We measured on vaul 0.9.9. The relevant code is unchanged in 1.1.2: the same `preventScrollMobileSafari` → `onTouchMove`, the same `usePreventScroll` `isDisabled` condition, and the same `onPress` guard.

## Mechanism

Per the Touch Events spec, a cancelled `touchmove` means the tap's `click` is not dispatched. iOS follows it.

`preventScrollMobileSafari` cancels `touchmove` with no tap tolerance:

- always, when the touched element's scroll parent resolves to `document.documentElement` or `body`;
- at the edge of a nested scroller, in the direction it can't scroll.

A finger that moves 1–2px during an ordinary tap is enough.

This lock is armed only after the drawer was opened through Radix's `onOpenChange(true)`, i.e. via `Drawer.Trigger` (`hasBeenOpened`). That matches the repro above.

Inside `Drawer.Content` it's usually masked: `onPress` sets `isDragging` on pointerdown, which disables `usePreventScroll` for the rest of the press. But `onPress` returns early when `!drawerRef.current.contains(event.target)`. So touches on content the drawer doesn't see as its own keep the lock active, for example a Radix Select / DropdownMenu opened inside the drawer and portaled out of it.

## Measurements

Safari on iOS 26.5 in the iOS Simulator, with real touches through the Simulator window (WebDriver touch actions on iOS never produce a `click`, so they can't reproduce this).

The drawer was opened via `Drawer.Trigger` and contained a Select with 20 options.

| Tap on a Select option | `touchmove.defaultPrevented` | Option selected |
|---|---|---|
| 2px f
