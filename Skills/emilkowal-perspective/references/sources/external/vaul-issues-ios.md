# emilkowalski/vaul Selected Issues

## #294: Mobile Input - Causes whitespace + keyboard is blocking view

- URL: https://github.com/emilkowalski/vaul/issues/294
- State: closed | Author: mrm2234 | Created: 2024-03-10T22:57:00Z | Comments: 38


### Body
Hi All - this is a super cool component, thanks for working on it. 

I am having some trouble with allowing for users to submit inputs in the mobile experience. 

In particular, the two issues are:
1. The keyboard obstructs the view of the input field
2. The dialog seems to pop up a huge white rectangle over the drawer when in the mobile experience. 

Has anyone found a way to fix this? 

I'm using version 0.8.9

Thanks!

<img width="418" alt="Screen Shot 2024-03-10 at 4 00 07 PM" src="https://github.com/emilkowalski/vaul/assets/60762357/e5937174-0ee0-4dc0-9fac-1bdf65030a1b">






#### Comment by Danillooost (2024-03-15T20:59:46Z)
Due to the following part of the code there is a new height attribute set:

```
React.useEffect(() => {
    function onVisualViewportChange() {
      if (!drawerRef.current) return;

      const focusedElement = document.activeElement as HTMLElement;
      if (isInput(focusedElement) || keyboardIsOpen.current) {
        const visualViewportHeight = window.visualViewport?.height || 0;
        // This is the height of the keyboard
        let diffFromInitial = window.innerHeight - visualViewportHeight;
        const drawerHeight = drawerRef.current.getBoundingClientRect().height || 0;
        if (!initialDrawerHeight.current) {
          initialDrawerHeight.current = drawerHeight;
        }
        const offsetFromTop = drawerRef.current.getBoundingClientRect().top;

        // visualViewport height may change due to some subtle changes to the keyboard. Checking if the height changed by 60 or more will make sure that they keyboard really changed its open state.
        if (Math.abs(previousDiffFromInitial.current - diffFromInitial) > 60) {
          keyboardIsOpen.current = !keyboardIsOpen.current;
        }

        if (snapPoints && snapPoints.length > 0 && snapPointsOffset && activeSnapPointIndex) {
          const activeSnapPointHeight = snapPointsOffset[activeSnapPointIndex] || 0;
          diffFromInitial += activeSnapPointHeight;
        }

        previousDiffFromInitial.current = diffFromInitial;
        // We don't have to change the heigh


#### Comment by emilkowalski (2024-03-16T21:47:39Z)
Can you provide a demo with reproduction?


#### Comment by AdiRishi (2024-03-17T00:10:39Z)
@emilkowalski I ran into this issue myself while using this component through Shadcn.

Made a reproduction here - https://github.com/AdiRishi/vaul-shadcn-drawer-issue
Hope this helps. Really keen to see this fixed 🙏 

Others have also made a reproduction in the linked Shadcn issue. See https://github.com/WhyAsh5114/shadcn-drawer-mobile by @WhyAsh5114


#### Comment by hqasmei (2024-03-18T08:20:11Z)
Yup also experiencing the same thing 


#### Comment by pjhi (2024-03-18T12:28:32Z)
I have encountered the same problem when using Chrome on android - but it seems to work fine when using Firefox on android! 


#### Comment by alvvaysxxx (2024-03-19T16:18:04Z)
Same problem on Safari


#### Comment by williamlmao (2024-03-28T21:29:49Z)
Same problem on safari! 


#### Comment by WatanabeThiago (2024-04-02T23:42:59Z)
same problem on safari


#### Comment by hqasmei (2024-04-02T23:45:55Z)
I was able to get it working on my end.

This example helped a lot https://codesandbox.io/p/devbox/drawer-with-scale-forked-73f8jw?file=%2Fapp%2Fmy-drawer.tsx 

I had to make sure the the Drawer.Content was exactly like in the example

``` 
<Drawer.Content className="bg-white flex flex-col fixed bottom-0 left-0 right-0 max-h-[96%] rounded-t-[10px]">
          <div className="max-w-md w-full mx-auto flex flex-col overflow-auto p-4 rounded-t-[10px]">
...
```


#### Comment by emilkowalski (2024-04-06T16:07:44Z)
If you are experiencing this issue, please ensure that you have [this](https://codesandbox.io/p/devbox/drawer-with-scale-forked-73f8jw?file=%2Fapp%2Fmy-drawer.tsx) html structure. Padding and overflow should be applied to the div right below `Drawer.Content`. This is the optimal structure. If you ever notice that something else is not working as expected, please ensure that your structure matches the examples.

It's difficult to ensure that Vaul would work with any structure. The keyboard problem on mobile devices is hard to solve due to many differences between devices. 


#### Comment by IRediTOTO (2024-04-10T03:08:41Z)
Same problem on safari!


#### Comment by AlaDouagi (2024-04-10T04:07:09Z)
Same problem on Chrome iOS


#### Comment by WatanabeThiago (2024-04-10T20:13:45Z)
[TEMP Solution]:
I use *TOP* Sheet instead and works. 
https://ui.shadcn.com/docs/components/sheet
![image](https://github.com/emilkowalski/vaul/assets/50850299/78861cd1-1c2c-42d4-8e58-de661e877627)



#### Comment by alvvaysxxx (2024-04-17T06:26:32Z)
> [TEMP Solution]:
> 
> I use *TOP* Sheet instead and works. 
> 
> https://ui.shadcn.com/docs/components/sheet
> 
> ![image](https://github.com/emilkowalski/vaul/assets/50850299/78861cd1-1c2c-42d4-8e58-de661e877627)
> 
> 

God bless you 🥰🥰😘😘


#### Comment by AlexanderIsom (2024-05-27T21:58:32Z)
Closed my other issue as it was a duplicate of this, but to add to this, it's breaking in my experience specifically in chrome and with the default vaul example linked [here](https://codesandbox.io/p/devbox/drawer-with-scale-forked-73f8jw?file=%2Fapp%2Fmy-drawer.tsx%3A1%2C1) using nextjs 14.1.3 

https://github.com/emilkowalski/vaul/assets/37072462/a91f8103-6bec-4510-9875-8561c800e882



## #374 ERROR: HTTP Error 403: rate limit exceeded

## #497 ERROR: HTTP Error 403: rate limit exceeded

## #520 ERROR: HTTP Error 403: rate limit exceeded

## #615 ERROR: HTTP Error 403: rate limit exceeded

## #619: BUG: The drawer goes outside the screen on IOS when input is clicked.

- URL: https://github.com/emilkowalski/vaul/issues/619
- State: open | Author: rakshit087 | Created: 2025-08-29T11:39:36Z | Comments: 7


### Body
I am currently on Safari Browser, and I have a simple drawer setup with a bottom fixed at 0px. 
When I click the input the Keyboard opens which completly shoots the drawer upwards. Sometimes the input becomes completly out of the view. 
I know I can do  repositionInputs={false} but then the keyboard overlaps the input.

IOS: 17.4

<img height="600" alt="Image" src="https://github.com/user-attachments/assets/205d981c-a84d-4dd1-8e05-89db7ed322b9" />


#### Comment by rakshit087 (2025-09-19T03:31:36Z)
Yes, it's a hacky way, but I detect the device first and for Android,  I keep the reposition on, for the rest I disable it by repositionInputs={false}


#### Comment by xiechen1201 (2025-09-22T08:49:56Z)
I have the same problem.


#### Comment by Mostafakahani (2025-09-25T09:12:16Z)
I use this: repositionInputs={false}
its working.


  if (context.isMobile) {
    return (
      <Drawer
        open={data.isDrawerOpen}
        repositionInputs={false} //// worked!
        onOpenChange={() => {
        ////.....
        }}
      >


#### Comment by aryomuzakki (2025-12-10T10:51:07Z)
> Yes, it's a hacky way, but I detect the device first and for Android, I keep the reposition on, for the rest I disable it by repositionInputs={false}

I have same problem, would u share your code for how you detect the device?


#### Comment by rakshit087 (2026-02-11T06:13:59Z)
> > Yes, it's a hacky way, but I detect the device first and for Android, I keep the reposition on, for the rest I disable it by repositionInputs={false}
> 
> I have same problem, would u share your code for how you detect the device?

Sure, I do this:

```javascript
const userAgent = navigator.userAgent.toLowerCase();
let deviceType: 'android' | 'ios' | 'pc' | 'unknown' = 'unknown';
if (/android/.test(userAgent)) {
  deviceType = 'android';
} else if (/iphone|ipad|ipod/.test(userAgent)) {
  deviceType = 'ios';
} else {
  deviceType = 'pc';
  appLink = '';
}
```

I save it in my zustland store, and for drawer I do:

```
   repositionInputs={config.deviceType === 'android'}
```


### Why this is happening:

IOS tries to put the input in focus so it shifts everything upwards when virtual keyboard opens, and vaul when keyboard opens adds some padding at the bottom, therefore creating an extra shift. 

## #652 ERROR: HTTP Error 403: rate limit exceeded
