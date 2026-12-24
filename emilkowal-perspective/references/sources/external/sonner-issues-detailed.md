# emilkowalski/sonner Detailed Issues (HTML Extracted)

## emilkowalski/sonner#306 — BUG: Invalid WAI-ARIA setup preventing screen readers from announcing new toasts · Issue #306 · emilkowalski/sonner · GitHub
- URL: https://github.com/emilkowalski/sonner/issues/306

### FearlessSlug (2024-01-19T08:27:10Z)
### Describe the feature / bug 📝:
New toasts are not announced when using some screen readers like window's narrator (`ctrl+Start+Enter` on Windows 10/11) as well as old versions of iOS's VoiceOver

### Steps to reproduce the bug 🔁:
1. Open Windows 10 narrator by clicking `ctrl+Start+Enter`
2. Click a button that opens a toast
3. See that the toast is not being announced

### Why this is happening:
The problem occurs due to the ARIA setup of the toasts and how some screen readers handle ARIA live regions:
- Each toast is wrapped with an `li` element with `role="status"`
- That `li` element is only present in the HTML when there's a toast and is removed when there's no toast
- This is the root cause of this bug because ARIA live regions should always be present on screen so that screen readers can subscribe to their changes in order to announce future changes, so by conditionally rendering the live region causes some ("dumb") screen readers to miss the changes of the live region therefore not announcing it

### Solution:
1. We can go the radix-ui route and have a separate element with `role="status"` that is always present in the HTML and the content of the latest toast will be injected to that element
2. Or we can move the `role="status"` to the `section` (which is always present in the HTML) and explicitly add `aria-relevant="additions text"` to only announce additions and not removals and also explicitly add `aria-atomic="false"` to not re-read all the toasts when a new toast is added but rather only the changes
3. Another suggestion is to allow consumers of the lib to provide their own ARIA props to the `section` element as well as to the `ol` and `li` elements in order to customize the looks / functionality and most importantly the ARIA settings (li

### emilkowalski (2024-01-20T15:27:15Z)
Let's use the second solution. Whhat errors did you run into locally? You should be good with `pnpm i` and then `pnpm dev:website`

### FearlessSlug (2024-01-22T22:30:26Z)
> Let's use the second solution. Whhat errors did you run into locally? You should be good with `pnpm i` and then `pnpm dev:website`

At first I got some errors after running `npm run dev:website`, I guess removing the directory and re-cloning it solved it
Right now I'm getting this printed out, I'm not sure what to do now, I tried going to `localhost:3000` but got nothing
```
• Packages in scope: sonner, website
• Running dev in 2 packages
• Remote caching disabled
sonner:dev: cache bypass, force executing SOME-ID
website:dev: cache bypass, force executing SOME-ID

 Tasks:    0 successful, 2 total
Cached:    0 cached, 2 total
  Time:    535ms
```

### mmalomo (2024-01-24T12:49:58Z)
> > Let's use the second solution. Whhat errors did you run into locally? You should be good with `pnpm i` and then `pnpm dev:website`
> 
> At first I got some errors after running `npm run dev:website`, I guess removing the directory and re-cloning it solved it Right now I'm getting this printed out, I'm not sure what to do now, I tried going to `localhost:3000` but got nothing
> 
> ```
> • Packages in scope: sonner, website
> • Running dev in 2 packages
> • Remote caching disabled
> sonner:dev: cache bypass, force executing SOME-ID
> website:dev: cache bypass, force executing SOME-ID
> 
>  Tasks:    0 successful, 2 total
> Cached:    0 cached, 2 total
>   Time:    535ms
> ```

Same thing happened to me. 

Im running `npm i` and then npm run `dev:website`

Edit:

@FearlessSlug just install pnpm and your are good to go. I had not seen the `packageManager` in the `package.son`.

### emilkowalski (2024-01-24T14:12:54Z)
@mmalomo Is correct, please use `pnpm`

### tricinel (2024-03-13T14:45:32Z)
Looking at this as well. `li` elements are not allowed to have the `status` role either (see [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/li#technical_summary)). I can have a look if no one is already working on it.

### FearlessSlug (2024-03-14T22:53:25Z)
> I can have a look if no one is already working on it.

That would be great, I've been too busy to dive deeper into this.

### tricinel (2024-03-15T09:01:34Z)
Alright, cool! Then I'll take it and update here early next week.

### emilkowalski (2024-03-16T21:41:57Z)
Thank you @tricinel 

### tricinel (2024-03-20T08:36:16Z)
This is the idea (sound on):

https://github.com/emilkowalski/sonner/assets/216008/baace819-1ae9-4cbc-8fae-1913945af29d

The thing is, now we can't do the different `aria-live` values of either `polite` or `assertive` using `toast.important` since we're putting the `aria-live` on the section (which may contain multiple toasts). We can make the entire section assertive if any of the underlying toasts are important - I'd argue we don't. Having it assertive might be a very disorienting experience if the screen reader stops mid-sentence to read the toast.

What do you think?

I could open a draft PR we can check. There are quite a few bells and whistles in there (like pointer event, swipping) which I must admit I haven't checked. And I don't have Windows 10 to check the original error. Maybe @FearlessSlug can check?

### isaacunderwood (2024-06-07T02:55:04Z)
Is there any update on this? I have been experiencing this in Cypress with it reporting as a "serious violation" which is not ideal.

Thanks! 🙏🏻 

### tricinel (2024-06-07T06:16:34Z)
I think I forgot about this. I'll open the PR.

### ooluyole-balogun (2024-09-04T17:10:29Z)
Hey @tricinel  is there any update on when your Fix would be merged? I have been experiencing this in storybook with it reporting "violation". 


### tricinel (2024-09-04T21:36:42Z)
@ooluyole-balogun I couldn't say. I don't have merging permissions etc :) I started using my fork for my projects already, but happy to go back to the original and not miss on the great work already put into this.

## emilkowalski/sonner#449 — Incompatibility with strict CSPs · Issue #449 · emilkowalski/sonner · GitHub
- URL: https://github.com/emilkowalski/sonner/issues/449

### arnemolland (2024-06-13T13:49:36Z)
### Describe the feature / bug 📝:

Sonner does not work with strict CSPs as there's inline styles.

### Steps to reproduce the bug 🔁:

1. Use any CSP with the `style-src` directive set to anything other than `unsafe-inline`.

I'm looking into some fixes, but in essence all styles have to be defined in stylesheets for other CSPs to work. If it's impractical to apply a fix, there's always the fork and modify path but having support baked in would be nice.

### arnemolland (2024-06-13T15:25:52Z)
Worth mentioning if someone else stumbles across this; I'm currently (manually) creating hashes of the computed inline styles and using `unsafe-hashes` to allow them. Without any modifications, these are the hashes needed to allow the inline styles from sonner:

- `47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=`
- `qixoDh78J8vISHKC3rLI7qSXmTShr8mhsUgjJL7W7aU=`
- `3gJFr3n77fnX5qwQpGju/zCOsoHW5RMqQd5XOb9WFcA=`

Which can be used with the `style-src` directive like this:
```
style-src 'unsafe-hashes' 'sha256-47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=' 'sha256-qixoDh78J8vISHKC3rLI7qSXmTShr8mhsUgjJL7W7aU=' 'sha256-3gJFr3n77fnX5qwQpGju/zCOsoHW5RMqQd5XOb9WFcA=';
```


### BaDo2001 (2024-06-25T06:41:49Z)
+1

### louis-foucart (2024-07-16T08:57:06Z)
+1

### WoetDev (2024-07-30T18:30:37Z)
+1

### AkshayCloudAnalogy (2024-09-19T08:40:46Z)
+1

### willrp (2024-10-28T09:25:20Z)
+1

### Pruxis (2025-01-27T12:36:31Z)
+1

### gregorjohannson (2025-01-27T12:47:01Z)
+1

### emilkowalski (2025-02-12T00:33:57Z)
The solution here would be moving into a stylesheet instead of injecting the styles into the head, am I understanding it correctly?

### hugomrdias (2025-02-16T11:34:48Z)
yes, dont bundle css you are already publishing the style.css file we can just import it the way makes more sense on our side.

### pleunv (2025-02-17T10:46:19Z)
Either that so CSS bundling becomes a user concern, allowing sonner to piggyback off i.e. Vite's [nonce support](https://vite.dev/config/shared-options.html#html-cspnonce) which would circumvent the issue, or by providing a similar nonce configuration inside of sonner itself. Personally I'd prefer the former so that all the nonce configuration can be centralized in the bundler.

### huozhi (2025-02-22T13:44:51Z)
How are you using strict CSP for other library right now? Can you provide more about your setup? (framework, how nonce is passed)

If we need to provide a unique `nonce` value per request, there needs to be a way pass the nonce from server to the library. vite can control the website rendering and they has the built-in contract to read the csp from `meta[property="csp-nonce"]` which not every website with CSP rule will have, also it's kinda leaking your CSP rule to all the JS.

I'd love to learn more about your setup and to see what we can adjust here

### pleunv (2025-03-17T11:08:02Z)
Personally I avoid libraries that do any sort of script/src injection _because_ of the CSP complications it introduces and instead prefer libraries that force the consumer to manually import the necessary assets (i.e. css) so I can let the bundler handle it with their centralized CSP config.

I do agree that Vite's (and webpack's, and probably any bundler's) CSP approach feels kind of insecure, however, I don't think there's really any viable alternative at the moment. And if you are employing secure CSP rules then it shouldn't matter that scripts can parse the meta tag because the CSP will prevent those scripts from running in the first place. In addition, CSP nonces are (well… should be) non-deterministic and refreshed on every request, making them impossible to be reused.

### Gunnbra (2025-04-24T15:29:00Z)
Hello, is there any movement on this?

### emilkowalski (2025-04-25T10:43:32Z)
We've looked into it with @huozhi, but decided not to support it. Requiring users to import the styles manually is bad DX and there doesn't seem to be a good solution that would support both.

Feel free to fork this repo and import the styles manually instead of injecting them. Or use the solution that @arnemolland mentioned https://github.com/emilkowalski/sonner/issues/449#issuecomment-2166002302.

### Gunnbra (2025-04-25T14:57:21Z)
Another solution I found is copying the CSS from the Sonner Github and putting it into your own project

### TmLev (2025-04-26T19:30:16Z)
> We've looked into it with @huozhi, but decided not to support it. Requiring users to import the styles manually is bad DX and there doesn't seem to be a good solution that would support both.

Bad DX is definitely not desirable, but with strict CSP policies the library doesn't work.
I'd say adding one import line is preferable over not being able to use Sonner at all.

### pleunv (2025-04-28T07:37:09Z)
I don't think there's a need for passive aggressiveness, Emil is maintaining this in his spare time and is in no way obliged to meet everyone's demands. Nobody's forcing you to use this particular library and you can also fork it.

And to make this a slightly more constructive post, for those in the same CSP boat as myself. When looking at alternatives I've found that many of the toast libraries have exactly the same (embedded) CSS setup as sonner. In that list:
- https://github.com/iamhosseindhv/notistack
- https://github.com/fkhadra/react-toastify
- https://github.com/timolins/react-hot-toast
- https://github.com/pheralb/toast

Of these 4, `react-toastify` provides a dedicated import path that _does not_ do an automatic embedding of the `css` file, see https://github.com/fkhadra/react-toastify/issues/1215. `notistack` and `react-hot-toast` are built on top of https://github.com/cristianbote/goober, which has a built-in CSP workaround that can be used by both libraries to make them work without an `unsafe-inline` CSP directive by basically predefining a `<style nonce="…" id="_goober"></style>` element (see https://github.com/cristianbote/goober/issues/471 and https://github.com/cristianbote/goober/issues/471#issuecomment-1981327546). https://github.com/pheralb/toast sadly has a very similar setup as sonner and cannot be worked around. Personally I'm currently sticking with `react-hot-toast` until `react-aria`'s [Toast](https://react-spectrum.adobe.com/react-aria/Toast.html) component comes out of alpha.

**edit:** I initially mixed up some library names, should be ok now.

### YagoGG (2025-06-29T19:35:09Z)
FYI, I was able to work around it by explicitly importing sonner's CSS:

```js
import 'sonner/dist/styles.css';
```

In my case (using Next.js with the App Router), just had to add it to the same `layout.tsx` where I had put the `<Toast>` component.

If your build system is set up correctly, it should inject the CSS with the nonce (as the rest of the CSS in your app). Hope that helps!

### kaifirschau (2025-09-03T14:27:45Z)
Anyone happen to have an update on this? Mabye the latest hashes that need to be added? :D

## emilkowalski/sonner#552 — Not working with React 19 error while updating dependencies: · Issue #552 · emilkowalski/sonner · GitHub
- URL: https://github.com/emilkowalski/sonner/issues/552

### khanakia (2025-02-04T14:09:56Z)
The moment i include the Toaster in my React Router project it breaks the whole project. The app works fine when I uncomment the component `<Toaster />`.

I am using REACT 19 and also the error it says is related to Zustand but it's not some how react-router and Vite errors are messed up.

```tsx
import { Toaster } from 'sonner';
<Toaster />
```


```
7:37:21 PM [vite] (client) error while updating dependencies:
Error: ENOENT: no such file or directory, open '/test/node_modules/.pnpm/zustand@5.0.3_@types+react@19.0.2_react@19.0.0_use-sync-external-store@1.4.0_react@19.0.0_/node_modules/zustand/esm/index.mjs'
    at open (node:internal/fs/promises:638:25)
    at Object.readFile (node:internal/fs/promises:1238:14)
    at extractExportsData (file:///test/node_modules/.pnpm/vite@6.0.11_@types+node@22.10.5_jiti@2.4.2_less@4.2.0_lightningcss@1.29.1_sass@1.83.1_stylus@_yx2ayoi4vbaglmpbjgfocgx2iq/node_modules/vite/dist/node/chunks/dep-M1IYMR16.js:19213:24)
    at file:///test/node_modules/.pnpm/vite@6.0.11_@types+node@22.10.5_jiti@2.4.2_less@4.2.0_lightningcss@1.29.1_sass@1.83.1_stylus@_yx2ayoi4vbaglmpbjgfocgx2iq/node_modules/vite/dist/node/chunks/dep-M1IYMR16.js:18959:27
    at async Promise.all (index 27)
    at prepareEsbuildOptimizerRun (file:///test/node_modules/.pnpm/vite@6.0.11_@types+node@22.10.5_jiti@2.4.2_less@4.2.0_lightningcss@1.29.1_sass@1.83.1_stylus@_yx2ayoi4vbaglmpbjgfocgx2iq/node_modules/vite/dist/node/chunks/dep-M1IYMR16.js:18956:3) (x2)

```

## emilkowalski/sonner#713 — [a11y] SVG element has no accessible name · Issue #713 · emilkowalski/sonner · GitHub
- URL: https://github.com/emilkowalski/sonner/issues/713

### fred-codesphere (2025-11-24T18:09:23Z)
We are improving our a11y currently. For testing the accessibility we are using the [IBM Equal Access Accessibility Checker](https://chromewebstore.google.com/detail/ibm-equal-access-accessib/lkcagbfjnkomcinoddgooolagloogehp). 

**Problem:**
The IBM checker fails for us when the test runs while the toast is shown (see logs below).

**Possible Solution:**
We suspect that the SVG from the `Close toast` button is missing either an `aria-label`, an `aria-describedby` or an `aria-hidden` (see img). 

**DOM:**
<img width="1101" height="299" alt="Image" src="https://github.com/user-attachments/assets/88c5a003-5971-4c91-9799-c9c4f541c65e" />

**IBM Equal Access Accessibility Checker Logs: **
```
Error:   [✖] The SVG element has no accessible name (violation)
XPath:   /html[1]/body[1]/div[5]/main[1]/section[1]/ol[1]/li[1]/button[1]/svg[1]
Snippet: <svg stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5" stroke="currentColor" fill="none" viewBox="0 0 24 24" height="12" width="12" xmlns="http://www.w3.org/2000/svg">
Help:    https://able.ibm.com/rules/archives/2025.02.10/doc/en-US/svg_graphics_labelled.html#%7B%22message%22%3A%22The%20SVG%20element%20has%20no%20accessible%20name%22%2C%22snippet%22%3A%22%3Csvg%20stroke-linejoin%3D%5C%22round%5C%22%20stroke-linecap%3D%5C%22round%5C%22%20stroke-width%3D%5C%221.5%5C%22%20stroke%3D%5C%22currentColor%5C%22%20fill%3D%5C%22none%5C%22%20viewBox%3D%5C%220%200%2024%2024%5C%22%20height%3D%5C%2212%5C%22%20width%3D%5C%2212%5C%22%20xmlns%3D%5C%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%5C%22%3E%22%2C%22value%22%3A%5B%22VIOLATION%22%2C%22FAIL%22%5D%2C%22reasonId%22%3A%22fail_acc_name%22%2C%22ruleId%22%3A%22svg_graphics_labelled%22%2C%22msgArgs%22%3A%5B%5D%7D

Summary:✖ 1 violation
```
