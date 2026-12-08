# Font picker: feedback after launch

Launch date: 2024-07-25 (main PR #8012 merged). Everything below was written after that.
62 records from 32 people, across 27 issues. 24 are from maintainers and are marked **[maintainer]**.
Read these yourself and fill in `../complaints_template.md` BEFORE looking at any tool output.

---

## Issue #8290

**issue, 2024-07-28** · [link](https://github.com/excalidraw/excalidraw/issues/8290) · id `issue-2433855591`

> When I am using an adblocker that blocks requests to Google domains, the fonts no longer load, and everything is in a serif font.
> It looks like this is because the fonts are being loaded from Google Fonts domains.
> 
> This didn't use to be a problem until the last week or so.
> 
> Possible solutions:
> - Vendor the fonts (i.e., self-host them on your domain). This means that adblockers will allow them to load, even if only the three default fonts are vendored.
> - Include a keyword like `cursive`, `sans-serif` or `monospace` in the `font-family` for the three default fonts. This would mean that even if external fonts are blocked, it could fall back to a system font that's close enough.
> 
> Ideally, both proposed solutions would be implemented so that even if the self-hosted fonts don't load, a reasonable fallback is available.
> 
> 
> Browser: Firefox 128 (with uBlock origin configured to block requests to Google domains)
> OS: macOS 15 (beta) 
> 
> ![image](https://github.com/user-attachments/assets/c79b778a-e982-454f-aef9-686708b4c950)

**comment, 2024-07-28** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8290#issuecomment-2254464190) · id `comment-2254464190`

> Most of the fonts are now hosted on our digital ocean CDN, there is a [PR](https://github.com/excalidraw/excalidraw/pull/8286) adding a fallback to our excaldraw.com domain which should solve issues to the selected code font (Comic Shanns) in the screenshot, as well as most of the other fonts (new Excalifont and old Virgil, Helvetica & Cascadia).
> 
> Could you try https://excalidraw-git-mrazator-fonts-fallbacks-excalidraw.vercel.app/?
> 
> About the Google fonts (Nunito and Lilita One), could you confirm these are still not loaded on the above domain?
> 
> <img width="495" alt="image" src="https://github.com/user-attachments/assets/d773c769-c9f9-4049-b3ec-333d93c15444">

**comment, 2024-07-30** · [link](https://github.com/excalidraw/excalidraw/issues/8290#issuecomment-2257370686) · id `comment-2257370686`

> Yep, everything except Nunito and Lilita One work on the linked site!

**comment, 2024-07-30** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8290#issuecomment-2257762739) · id `comment-2257762739`

> @zadeviggers hi, you're stating:
> 
> > Browser: Firefox 128 (with uBlock origin configured to block requests to Google domains)
> 
> Do you also block domains from DigitalOcean such digitaloceanspaces.com?
> 
> > Yep, everything except Nunito and Lilita One work on the linked site!
> 
> These two fonts are served from Google fonts, and currently there isn't a fallback for them.

**comment, 2024-07-30** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8290#issuecomment-2257941222) · id `comment-2257941222`

> Reading https://github.com/gorhill/uBlock/wiki/Per-site-switches#no-remote-fonts:
> 
> > Keep in mind, though, that this rule blocks all first-party and third-party fonts. As a lighter alternative, you can also choose to allow first-party fonts and block only third-party fonts by adding the filter
> 
> Looks like `uBlock` by default blocks also first-party fonts, so fallbacks won't help unless users have specific filters to allow requests within the same domain.
> 
> Anyway, we've added the fallbacks for our self-hosted fonts (soon to be released), as it also solves other similar network-related issues.
> 
> For Google fonts, such as Nunito and Lilita One, we are not adding fallbacks for now. Although we will consider self-hosting them in the future.

---

## Issue #8394

**issue, 2024-08-19** · [link](https://github.com/excalidraw/excalidraw/issues/8394) · id `issue-2472507641`

> I suggest adding a font for Arabic/Persian. The current font doesn't match the styles of the english text.
> 
> The current font:
> 
> ![image](https://github.com/user-attachments/assets/d0ec3b99-49d9-4c18-ba66-1836d07f9022)
> 
> I suggest the font **Vazirmatn**.
> 
> [In Google Fonts](https://fonts.google.com/specimen/Vazirmatn?preview.text=%D8%B3%D9%84%D8%A7%D9%85)
> [In GitHub](https://github.com/rastikerdar/vazirmatn)
> [Website](https://rastikerdar.github.io/vazirmatn/en)
> 
> ![image](https://github.com/user-attachments/assets/178f2580-6f75-432f-b91d-c23ab14f27e9)

**comment, 2025-03-26** · [link](https://github.com/excalidraw/excalidraw/issues/8394#issuecomment-2754502711) · id `comment-2754502711`

> I also suffer from that. apart from adding a better built-in font for Persian/Arabic,  is there any way (at plugin level) to extend available fonts ?

**comment, 2025-04-27** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8394#issuecomment-2833666519) · id `comment-2833666519`

> @asgmojtaba not yet, but we might have that in the future! first we will need to establish a public API for loading custom fonts 
> 
> Anyway, feel free to suggest some Arabic fonts which would fit the Excalidraw handdrawn style.

**comment, 2025-04-28** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8394#issuecomment-2834892829) · id `comment-2834892829`

> Another suggestion: https://fonts.google.com/specimen/Aref+Ruqaa (#9447)
> 
> <img src=https://github.com/user-attachments/assets/b46c95f5-6064-477f-a251-b5a7ce601979 height="400px"/>

---

## Issue #8408

**issue, 2024-08-21** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8408) · id `issue-2478338546`

> In the first wave, we should add built-in support for Chinese (CJK*), after that, we could experiment with different languages (Japanese, Korean, Indian, Arabic, Hebrew, etc.) and their specifics (baseline alignments, text direction, substitutions, positioning, etc.).
> 
> > *After all we will be adding in the first wave support for the whole CJK as proposed in https://github.com/excalidraw/excalidraw/pull/8530
> 
> First things first, conceptually we should consider the following.
> 
> 1. Chinese fonts are huge, but we cannot rely on system fonts for inconsistency between OSes, hence
>    - they should be lazy loaded based on the used codepoints (~separation into independent FontFaces)
>    - we should embed just the used glyphs inside SVGs, not the whole font (~only browser options seems to be Harfbuzz wasm + consider quick exist based on specified unicode range)
>    - we should likely have a font family per each built-in family, to match their style (~one option is patching per each family as suggested in https://github.com/excalidraw/excalidraw/issues/5370#issuecomment-1181272316)
>      -  could we perhaps adjust the glyphs based on the base font? (looks like not yet)
>    - we should split the font into multiple font faces (based on our harfbuzz or a more elaborate splitter, like https://chinese-font.netlify.app/online-split)
>      - consider splitting our built in fonts as well
> 2. Chinese codepoints could overlap with Japanese
>    - we could normalize codepoints between languages or use a base font which does it already (Noto Sans CJK?)
>    - we might dynamically specify the order of fallback fonts based on the selected (prefer Japanese over Chinese when Japanese is the app language but it could be fragile)
>    - speaking of Japanese, something to keep in mind is that they combine different writing systems (kanji, hiragana, katakana)
> 3. Chinese has different variants (traditional / hong-kong, simplified), with top-down / left-right directions
>    - there are even more combinations of writing system / language
>    - we should likely aim at the simplified left-right variant first
>    
> 4. Wrapping algo might need to be tweaked to support Chinese fully
> 5. Vertical offset might need to be adjusted to eliminate LS
> 
> ```[tasklist]
> ### Tasks
> - [ ] https://github.com/excalidraw/excalidraw/issues/8300
> - [ ] https://github.com/excalidraw/excalidraw/issues/8258
> ```

---

## Issue #6679

**comment, 2024-10-14** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2412423146) · id `comment-2412423146`

> I hope for the support of Korean handwritten fonts.

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2416125776) · id `comment-2416125776`

> @mangteboy Actually we will be releasing support for the whole CJK (https://github.com/excalidraw/excalidraw/pull/8530) soonish!
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/

**comment, 2024-10-31** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2449276627) · id `comment-2449276627`

> @Mrazator thank you for support korean font.. I love Excalidraw.. really happy

**comment, 2024-12-10** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2530596352) · id `comment-2530596352`

> Hi there! I was wondering if there are any updates on this feature request from last year?

**comment, 2024-12-10** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2531268058) · id `comment-2531268058`

> @dustookk as mentioned in the previous comments, support for handwritten CJK was added recently, are you asking about something specific?

**comment, 2024-12-10** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2531311092) · id `comment-2531311092`

> @Mrazator Sorry, I didn't notice the previous reply, thank you for the reminder

**comment, 2025-04-15** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2803553501) · id `comment-2803553501`

> It would also be nice for more unicode character support as handwritten characters!

**comment, 2025-04-27** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/6679#issuecomment-2833665059) · id `comment-2833665059`

> @sambensim what kind of characters are you missing? For Excalifont we are gathering some missing characters in https://github.com/excalidraw/excalidraw/issues/8838, at one point we will hopefully release new Excalifont version with the most requested missing characters.

---

## Issue #5259

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/5259#issuecomment-2417799739) · id `comment-2417799739`

> We will be releasing support for the whole CJK soonish! (https://github.com/excalidraw/excalidraw/pull/8530)
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/
> 
> Closing as duplicate of https://github.com/excalidraw/excalidraw/issues/8408

---

## Issue #5370

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/5370#issuecomment-2417803132) · id `comment-2417803132`

> We will be releasing support for the whole CJK soonish! (https://github.com/excalidraw/excalidraw/pull/8530)
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/
> 
> Closing as duplicate of https://github.com/excalidraw/excalidraw/issues/8408

---

## Issue #1290

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/1290#issuecomment-2417809740) · id `comment-2417809740`

> We will be releasing support for the whole CJK soonish! (https://github.com/excalidraw/excalidraw/pull/8530)
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/
> 
> Closing as duplicate of https://github.com/excalidraw/excalidraw/issues/8408

---

## Issue #1615

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/1615#issuecomment-2417815612) · id `comment-2417815612`

> We will be releasing support for the whole CJK soonish! (https://github.com/excalidraw/excalidraw/pull/8530)
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/
> 
> Closing as duplicate of https://github.com/excalidraw/excalidraw/issues/8408
> 
> ---
> 
> The lacking-double-codepoint issue between Japenese and Chinese will be resolved in the future, likely with a separate Japanese font. As described in #8675.

---

## Issue #7998

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/7998#issuecomment-2417821306) · id `comment-2417821306`

> We've released a more readable version of Virgil named Excalifont!
> 
> https://x.com/excalidraw/status/1846205807068627155
> 
> Regarding CJK, the release will be soonish (https://github.com/excalidraw/excalidraw/pull/8530)!
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/

---

## Issue #4078

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/4078#issuecomment-2417826661) · id `comment-2417826661`

> We've recently introduced more fonts with https://github.com/excalidraw/excalidraw/pull/8012! Even more will be coming in the future.

---

## Issue #6095

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/6095#issuecomment-2417831192) · id `comment-2417831192`

> We will be releasing support for the whole CJK soonish! (https://github.com/excalidraw/excalidraw/pull/8530)
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/
> 
> Closing as duplicate of https://github.com/excalidraw/excalidraw/issues/8408
> 
> ---
> 
> Completely custom fonts are on the roadmap, but will likely take some time to implement.

---

## Issue #3510

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/3510#issuecomment-2417831809) · id `comment-2417831809`

> We will be releasing support for the whole CJK soonish! (https://github.com/excalidraw/excalidraw/pull/8530)
> 
> Feel free to give us early feedback, preview is available here:
> https://excalidraw-git-mrazator-first-class-support-chinese-excalidraw.vercel.app/
> 
> Closing as duplicate of https://github.com/excalidraw/excalidraw/issues/8408

---

## Issue #4206

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/4206#issuecomment-2417863272) · id `comment-2417863272`

> While probably not fully resolving your main issue, we've recently released a more readable version of the Virgil, called Excalifont - feel free to check it out https://x.com/excalidraw/status/1846205807068627155.
> 
> There are now also more fonts to choose from if one does not prefer the handwritten style https://x.com/excalidraw/status/1816545041973936587.

---

## Issue #3635

**comment, 2024-10-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/3635#issuecomment-2417884592) · id `comment-2417884592`

> Awesome idea, we shall def. revisit in the future!

---

## Issue #8656

**issue, 2024-10-17** · [link](https://github.com/excalidraw/excalidraw/issues/8656) · id `issue-2593992034`

> Team, excellent work on this tool! 👍🏼 
> Can you please provide the support to load and use system fonts or provision for more common fonts?
> 
> Thanks
> Srihari S
> I ❤ Excalidraw!

**comment, 2024-10-18** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8656#issuecomment-2423145815) · id `comment-2423145815`

> In the future we will add a support for custom fonts, for now closing as it's on our roadmap!

---

## Issue #8724

**comment, 2024-11-11** · [link](https://github.com/excalidraw/excalidraw/issues/8724#issuecomment-2468670003) · id `comment-2468670003`

> assign to me

**comment, 2024-11-14** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8724#issuecomment-2475878114) · id `comment-2475878114`

> As of now, we don't want to list all possible google fonts in the font picker, but instead keeping it minimal. I see a possibly by extending excalidraw with a plugin / configuration to load google fonts, but listing all fonts is non trivial (i.e. due to the current need of harcoding font metrics per font).

---

## Issue #9132

**issue, 2025-02-13** · [link](https://github.com/excalidraw/excalidraw/issues/9132) · id `issue-2849678190`

> When embedding this as an npm package in a repo, it would be nice if we could use custom fonts for the 3 categories instead of the defaults.
> 
> I took a look at the source and it looks like this is partially done, at least support for letting a user pick more than the initial 3 fonts. I can't tell if the interface is exposed to developers to inject their own fonts or not.

**comment, 2025-02-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/9132#issuecomment-2661622827) · id `comment-2661622827`

> >  I can't tell if the interface is exposed to developers to inject their own fonts or not.
> 
> Not yet, but should be there in the future!

---

## Issue #9368

**issue, 2025-04-10** · [link](https://github.com/excalidraw/excalidraw/issues/9368) · id `issue-2984902720`

> ![Image](https://github.com/user-attachments/assets/ecb03597-05c3-4014-82e5-8f3efe839011)
> 
> Is it good to use font families like Poppins or Roboto?

**comment, 2025-04-10** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/9368#issuecomment-2794536156) · id `comment-2794536156`

> Our goal is the simplicity, in order to remove the decision paralysis when choosing a font, so we won't be likely a lot of similarly looking fonts in the future.
> 
> I.e. at the moment we have these categories "hand-drawn", "normal", "code" and "display". In this case both Poppins and Roboto fall into the "normal" category, for which we have Nunito already. Though, I agree Nunito looks a bit more handdrawn than both, so one of those might be more useful for "professional" looking diagrams (less handrawn).
> 
> Additionally, we are planning to support adding custom fonts in plus.excalidraw.com, no ETA yet.

---

## Issue #7721

**comment, 2025-06-03** · [link](https://github.com/excalidraw/excalidraw/issues/7721#issuecomment-2934455854) · id `comment-2934455854`

> Maybe the horrible handwritten default font could also just be replaced with a good-looking one.

**comment, 2025-10-13** · [link](https://github.com/excalidraw/excalidraw/issues/7721#issuecomment-3397992716) · id `comment-3397992716`

> @i-am-the-slime First off, I love Excalifont and it looks amazing c: but I could understand how it is divisive. That being said, there are other fonts you can use right now by default. In the text box you can choose the style between `Hand-drawn`, `Normal`, `Code` and `Font Picker`, the latter being less "interesting".
> 
> Side note: would LOVE excalifont monospace so that I can copy text that is lined up with spaces while keeping the hand-drawn look

**comment, 2025-10-18** · [link](https://github.com/excalidraw/excalidraw/issues/7721#issuecomment-3417933561) · id `comment-3417933561`

> I created excalocal as a solution to this problem. After seeing Dawid's excellent article on [how to use custom fonts with Excalidraw](https://dev.to/dawidcodes/how-to-use-a-custom-font-on-excalidrawcom-4jl4), I realized we could take this concept further by creating a self-hosted local version that eliminates the need for browser extensions and script injections.
> 
> What excalocal provides:
> 
> - Built-in custom font support - No browser extensions or manual script injection needed
> - Offline-first - Works completely locally without internet dependency
> - Instance management - Run multiple named drawing sessions
> - Auto-save - Persistent storage using localStorage just like excalidraw.com
> - Privacy-focused - Everything stays on your machine
> 
> My script uses Dawid's font override technique but bakes it directly into a local Excalidraw server, making custom fonts "just work" out of the box.
> 
> You can read more at [this blog post](https://dev.to/mirzadeh/self-hosting-excalidraw-with-custom-fonts-no-extensions-no-cloud-2ell)
> 
> Thanks to @DawidWraga for the original solution
> 
> Source code: https://github.com/MahdiMirzadeh/excalocal

**comment, 2025-12-31** · [link](https://github.com/excalidraw/excalidraw/issues/7721#issuecomment-3701266153) · id `comment-3701266153`

> > I created excalocal as a solution to this problem. After seeing Dawid's excellent article on [how to use custom fonts with Excalidraw](https://dev.to/dawidcodes/how-to-use-a-custom-font-on-excalidrawcom-4jl4), I realized we could take this concept further by creating a self-hosted local version that eliminates the need for browser extensions and script injections.
> > 
> > What excalocal provides:
> > 
> > * Built-in custom font support - No browser extensions or manual script injection needed
> > * Offline-first - Works completely locally without internet dependency
> > * Instance management - Run multiple named drawing sessions
> > * Auto-save - Persistent storage using localStorage just like excalidraw.com
> > * Privacy-focused - Everything stays on your machine
> > 
> > My script uses Dawid's font override technique but bakes it directly into a local Excalidraw server, making custom fonts "just work" out of the box.
> > 
> > You can read more at [this blog post](https://dev.to/mirzadeh/self-hosting-excalidraw-with-custom-fonts-no-extensions-no-cloud-2ell)
> > 
> > Thanks to [@DawidWraga](https://github.com/DawidWraga) for the original solution
> > 
> > Source code: https://github.com/MahdiMirzadeh/excalocal
> 
> Hi, great work, can you make PR to excalidraw team? Later other dev can edit dockerfile to make ./font folder as volume, so that can load many custom fonts for docker users.

---

## Issue #9984

**issue, 2025-09-15** · [link](https://github.com/excalidraw/excalidraw/issues/9984) · id `issue-3418335582`

> please add Vazir font to support persian and arabic languages

**comment, 2025-09-16** · [link](https://github.com/excalidraw/excalidraw/issues/9984#issuecomment-3296849987) · id `comment-3296849987`

> The pr above will add Vazir as a font to the UI picker, thus supporting persian and arabic languages.

---

## Issue #10172

**issue, 2025-10-14** · [link](https://github.com/excalidraw/excalidraw/issues/10172) · id `issue-3512490248`

> The fancy font looks awful by default.
> It is impossible to understand what is written in the text.
> Also, with text recognition and others, it's a nightmare. If I share my drawing with AI or something else, it's just unreadable.
> 
> Now is there any way to change the default font of this app, entirely. Not just for some specific fields. Just entirely???
> 
> UPDATED (Just added an example):
> 
> <img width="3840" height="2160" alt="Image" src="https://github.com/user-attachments/assets/5daf03b5-1eb0-4ce2-a514-8e91266ac2f6" />
> 
> By another tool: https://github.com/ShareX/ShareX
> 
> <img width="3840" height="1907" alt="Image" src="https://github.com/user-attachments/assets/064f8184-b42d-47e4-8359-4eb968201a17" />

**comment, 2025-10-15** · [link](https://github.com/excalidraw/excalidraw/issues/10172#issuecomment-3404400139) · id `comment-3404400139`

> I would like to work on this issue

**comment, 2025-10-25** · [link](https://github.com/excalidraw/excalidraw/issues/10172#issuecomment-3446988487) · id `comment-3446988487`

> Here is an example of how ocr reads those texts @joshkehn @Arnav-Agarwal-01 
> 
> <img width="3840" height="2160" alt="Image" src="https://github.com/user-attachments/assets/9325a9a2-9bea-460e-9e04-75c8a9eb09e8" />
> 
> 
> By another tool: https://github.com/ShareX/ShareX
> 
> <img width="3840" height="1907" alt="Image" src="https://github.com/user-attachments/assets/064f8184-b42d-47e4-8359-4eb968201a17" />

**comment, 2026-06-15** · [link](https://github.com/excalidraw/excalidraw/issues/10172#issuecomment-4708955644) · id `comment-4708955644`

> Hey, I tried to see what the hype with Excalidraw is, but that "font"... it is not "awful" as you wrote, it is disgusting(and unusable). Worst thing is: I need to write something so the pallet icon appears, so I can change it to normal font, I need to look at it to change it. 
> 
>  I tried options, but there is like 50 positions with "font". Little steep for new user.  No "default font" that I can change. Sounds like humiliation ritual to me:). 
> Is there option to set it to "normal" font?

**comment, 2026-06-15** · [link](https://github.com/excalidraw/excalidraw/issues/10172#issuecomment-4709591552) · id `comment-4709591552`

> You can do ^A and change the font globably. next time when you type it will use the normal font

**comment, 2026-07-25** · [link](https://github.com/excalidraw/excalidraw/issues/10172#issuecomment-5077304515) · id `comment-5077304515`

> Hi, is this issue still open and can I work on it ?

---

## Issue #10184

**issue, 2025-10-16** · [link](https://github.com/excalidraw/excalidraw/issues/10184) · id `issue-3522888210`

> Hello, I'd like to know whether Excalidraw will support custom fonts (Noto Sans, IBM Plex, Inter, Roboto, Poppins, Montserrat...)
> 
> I work for a company which would be willing to pay for Excalidraw+, and I'd personally contribute to the project if I knew the feature could arrive soon (months?).
> I'd be willing to pay for it, but I really need the feature to switch all my workflow to Excalidraw, as I really love its simplicity and ease of use.
> 
> Hope someone can guide me and clarify the roadmap.
> 
> Thank you and keep up the good work!

**comment, 2025-11-04** · [link](https://github.com/excalidraw/excalidraw/issues/10184#issuecomment-3487979254) · id `comment-3487979254`

> I think, there is no support for custom fonts either in free and plus membership.

---

## Issue #6701

**comment, 2025-10-24** · [link](https://github.com/excalidraw/excalidraw/issues/6701#issuecomment-3444921942) · id `comment-3444921942`

> +1 I would like to underline fonts, bold fonts etc.

**comment, 2026-09-27** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/6701#issuecomment-5859576016) · id `comment-5859576016`

> Duplicate of #1126: bold/italic/underline/strikethrough and other per-word styling are tracked there as part of rich text support. The font picker (with previews) covers choosing the font family.

---

## Issue #10834

**issue, 2026-02-24** · [link](https://github.com/excalidraw/excalidraw/issues/10834) · id `issue-3985245894`

> Hi, I would like to add more font variety to Excalidraw, because I feel it would allow more flexibility. We could either bundle fonts manually by picking them individually or build a dynamic font loader similar to Figma or Canva. I noticed the roadmap already mentions supporting more handwritten fonts, and I would like to add more variety. I would be happy to discuss this approach with the maintainers before taking the task on.
> 
> I have attached a screenshot below from figma that is similar to my idea.
> 
> <img width="350" height="591" alt="Image" src="https://github.com/user-attachments/assets/595b4eb8-d6eb-4de2-b82d-96c0a8b6e8f7" />

---

## Issue #11373

**issue, 2026-05-21** · [link](https://github.com/excalidraw/excalidraw/issues/11373) · id `issue-4496622497`

> Hi, the application provides few fonts to use [only in English] I suggest that to provide a feature that allow using local fonts in user's device. especially that the provided fonts are for only English and no fonts for Chinese, Arabic, ..etc
> 
> Thanks

**comment, 2026-05-21** · [link](https://github.com/excalidraw/excalidraw/issues/11373#issuecomment-4512288214) · id `comment-4512288214`

> @dwelle Can i work on this .. it is my first time contributing but here is my solution kindly check 
> 
> ## Solution
> 
> Allow users to upload `.woff2`, `.woff`, or `.ttf` fonts from their device. Fonts are:
> - Validated (MIME type + magic bytes, ≤10 MB)
> - Registered via FontFace API
> - Persisted in IndexedDB
> - Available in font dropdown as `Local: [Name]`
> - Embedded in SVG exports (subsetted to used characters)
> 
> ## Changes
> 
> **New/Modified Files:**
> - `Fonts.ts` — extend registration for dynamic fonts
> - `FontUploader.tsx` (new) — upload UI component
> - `fontStorage.ts` (new) — IndexedDB persistence
> - `actionFontFamily.tsx` — add upload button
> - `exportToSvg.ts` — embed fonts in exports
> 
> **Security:**
> - File validation (magic bytes, size limits)
> - Browser-sandboxed (FontFace API)
> - Max 20 fonts, 10 MB each
> - No system font enumeration
> - Fonts subsetted on export

**comment, 2026-06-18** · [link](https://github.com/excalidraw/excalidraw/issues/11373#issuecomment-4742762036) · id `comment-4742762036`

> Correct me if I'm wrong, but to my knowledge, there is no single, widely supported cross-platform API for accessing local fonts installed _(for privacy reasons)_. What's your plan regarding this, just using `window.queryLocalFonts()` where you can?
> 
> I'm also unsure about the legal implications:
> - If the font **isn't embedded** - must be no licensing issues, but viewing experience may break for users/devices with no such font installed. 
> 
> - If the font **is embedded** _(including subsetting)_, I'm not sure it won't break distribution parts of licence agreement for some fonts, especially for the cloud version of the app.

**comment, 2026-06-20** · [link](https://github.com/excalidraw/excalidraw/issues/11373#issuecomment-4759702170) · id `comment-4759702170`

> Sir like we could split it into two separate problems that get solved independently
> 
> Problem one: Arabic/Chinese/etc. fonts we could just ship open-license multi-script fonts (Noto Sans/Noto Sans SC/Noto Naskh Arabic, etc. — SIL OFL licensed) alongside the existing Virgil/Excalifont/Cascadia/Nunito set. 
> 
> Problem two: Custom fonts  For this, the solution is upload, not enumeration. Give the user a file picker for .woff2/.ttf/.otf, load it with the standard FontFace API, and feed it into the Fonts.register() path that already exists in the codebase for host apps like the Obsidian plugin.
> 
> Sir kindly review it and inform anything it would just improve my knowledge .

**comment, 2026-06-25** · [link](https://github.com/excalidraw/excalidraw/issues/11373#issuecomment-4797059381) · id `comment-4797059381`

> Hi everyone,
> 
> I'm also very interested in adding local fonts in Excalidraw, especially as a language teacher. I don't know the technical details, but I can share a few references that might be useful.
> 
> On this website:
> z2h.cn/hanzi
> it's possible to add local fonts, including Pinyin fonts and Chinese stroke-order fonts, to generate and print worksheets.
> 
> For Pinyin fonts, I recommend:
> ToneOZ Font Pinyin Wenkai (GitHub)
> https://github.com/jeffreyxuan/toneoz-font-pinyin-wenkai
> 
> For stroke-order fonts, I recommend:
> Chinese Stroke Order Fonts by Richard Tegelberg
> https://rtega.be/chmn/index.php?subpage=68
> As far as I know, it's currently the only available option, even though it still lacks many characters.
> 
> warm regards,

---

## Issue #11629

**issue, 2026-07-08** · [link](https://github.com/excalidraw/excalidraw/issues/11629) · id `issue-4836148590`

> Hello,
> 
> I would like to suggest adding support for the open-source LXGW font family as built-in fonts, espacillay LXGW Wenkai.
> https://github.com/lxgw/LxgwWenKai
> 
> These fonts are widely appreciated in the CJK community, have excellent readability, and are released under the SIL Open Font License, making them suitable for inclusion in open-source projects.
> 
> Thank you for considering this suggestion, and thank you again for your great work on Excalidraw!

---

## Issue #12394

**issue, 2026-10-20** · [link](https://github.com/excalidraw/excalidraw/issues/12394) · id `issue-5950223208`

> ## Description
> When Excalidraw's language is set to Hebrew, the tip at the bottom of the font picker remains in English instead of being translated into Hebrew.
> 
> The untranslated text is:
> "Tip: drag any font onto your top picks to pin it"
> 
> Other labels in the font picker are displayed in Hebrew.
> 
> ## Steps to Reproduce
> 1. Open https://excalidraw.com/.
> 2. Change the interface language to Hebrew.
> 3. Create a text element and select it.
> 4. Open the font picker from the properties panel.
> 5. Look at the tip displayed at the bottom of the font picker.
> 
> ## Expected Behavior
> The tip should be displayed in Hebrew, consistently with the rest of the interface.
> 
> ## Actual Behavior
> The tip remains in English even though the interface language is set to Hebrew.
> 
> ## Screenshots
> - Hebrew interface: 
> 
> <img width="946" height="505" alt="Image" src="https://github.com/user-attachments/assets/3d0af7d1-98ac-4176-bcbf-b2aaae0ba58f" />
> 
> - English interface:
> 
> <img width="950" height="484" alt="Image" src="https://github.com/user-attachments/assets/49c5dfd7-f10a-41cd-819d-7527e25e4d9f" />
> 
> ## Additional Information
> I would like to work on fixing this issue.

**comment, 2026-10-21** · [link](https://github.com/excalidraw/excalidraw/issues/12394#issuecomment-6317442145) · id `comment-6317442145`

> @dwelle can you please assign this issue to me, you can check my profile to see my previous work

**comment, 2026-10-21** · [link](https://github.com/excalidraw/excalidraw/issues/12394#issuecomment-6317494056) · id `comment-6317494056`

> Hi! Thanks for your interest, but I'm already working on this issue. 😊
> 
> ‫בתאריך יום ד׳, 21 באוק׳ 2026 ב-16:36 מאת ‪Shubhanshu Singh‬‏ <‪
> ***@***.***‬‏>:‬
> 
> > *shubhanshu2006* left a comment (excalidraw/excalidraw#12394)
> > <https://github.com/excalidraw/excalidraw/issues/12394#issuecomment-6317442145>
> >
> > @dwelle <https://github.com/dwelle> can you please assign this issue to
> > me, you can check my profile to see my previous work
> >
> > —
> > Reply to this email directly, view it on GitHub
> > <https://github.com/excalidraw/excalidraw/issues/12394?email_source=notifications&email_token=B3BTNPAL7TOYC743PTD73XT5VC3VXA5CNFSNUABFM5UWIORPF5TWS5BNNB2WEL2JONZXKZKDN5WW2ZLOOQXTMMZRG42DIMRRGQ22M4TFMFZW63VGMF2XI2DPOKSWK5TFNZ2KYZTPN52GK4S7MNWGSY3L#issuecomment-6317442145>,
> > or unsubscribe
> > <https://github.com/notifications/unsubscribe-auth/B3BTNPBORT4UBCAMJL3DUB35VC3VXAVCNFSNUABFKJSXA33TNF2G64TZHMZDGMJSHAZTINJSHNEXG43VMU5TKOJVGAZDEMZSGA4KC5QC>
> > .
> > Triage notifications, keep track of coding agent tasks and review pull
> > requests on the go with GitHub Mobile for iOS
> > <https://github.com/notifications/mobile/ios/B3BTNPD6PTWEUI56PTE4ACT5VC3VXA5CNFSNUABFM5UWIORPF5TWS5BNNB2WEL2JONZXKZKDN5WW2ZLOOQXTMMZRG42DIMRRGQ22M4TFMFZW63VGMF2XI2DPOKSWK5TFNZ2KUZTPN52GK4S7NFXXG>
> > and Android
> > <https://github.com/notifications/mobile/android/B3BTNPHHUNB5GE4GX6CIO5D5VC3VXA5CNFSNUABFM5UWIORPF5TWS5BNNB2WEL2JONZXKZKDN5WW2ZLOOQXTMMZRG42DIMRRGQ22M4TFMFZW63VGMF2XI2DPOKSWK5TFNZ2K4ZTPN52GK4S7MFXGI4TPNFSA>.
> > Download it today!
> > You are receiving this because you authored the thread.Message ID:
> > <excalidraw/excalidraw/issues/12394/6317442145 ***@***.***
> > com>
> >
> 
> 
> -- 
> Love your life.
