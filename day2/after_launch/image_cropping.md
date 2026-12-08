# Image cropping: feedback after launch

Launch date: 2024-10-21 (main PR #8613 merged). Everything below was written after that.
28 records from 15 people, across 12 issues. 14 are from maintainers and are marked **[maintainer]**.
Read these yourself and fill in `../complaints_template.md` BEFORE looking at any tool output.

---

## Issue #4236

**comment, 2024-10-22** · [link](https://github.com/excalidraw/excalidraw/issues/4236#issuecomment-2428820386) · id `comment-2428820386`

> +1

**comment, 2024-10-29** · [link](https://github.com/excalidraw/excalidraw/issues/4236#issuecomment-2443149715) · id `comment-2443149715`

> I see that this feature has been released. We should be good to close this issue.
> To see right click on a selected image and select 'Crop Image' for the options

**comment, 2024-11-25** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/4236#issuecomment-2497323769) · id `comment-2497323769`

> fixed via https://github.com/excalidraw/excalidraw/pull/8613

**comment, 2024-11-25** · [link](https://github.com/excalidraw/excalidraw/issues/4236#issuecomment-2498049318) · id `comment-2498049318`

> @ryan-di @dwelle thanks for the image cropper in #8613 🎉

---

## Issue #8729

**issue, 2024-10-28** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8729) · id `issue-2619474773`

> @dwelle, legacy drawings that include SVGs without the width and height attribute get scaled incorrectly. Here's an example: [Untitled-2024-10-28-2103.excalidraw.zip](https://github.com/user-attachments/files/17548411/Untitled-2024-10-28-2103.excalidraw.zip)
> 
> Load this excalidraw to https://staging.excalidraw.com and resize the svg.
> 
> re: #8710

**comment, 2024-10-28** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8729#issuecomment-2442741681) · id `comment-2442741681`

> Will take a look tomorrow. But it doesn't seem related to #8710, rather the #8613 itself as it can be reproduced there already: https://excalidraw-gfa5xk5ry-excalidraw.vercel.app/#json=OgEtPh49zeqt6__0Zfsk7,QB_FZ3u4noVBAeLYa6MXSA

---

## Issue #8821

**issue, 2024-11-18** · [link](https://github.com/excalidraw/excalidraw/issues/8821) · id `issue-2669427452`

> By starting cropping an image it gets us a rectangle that has a sharp blue sign at every corner so we can resize this rectangle to determine what area of the image is going to be in the cropped image. We can resize this area with mouse and the properties pan shows the exact width and height of the crop area, but when we want to change its Dimensions directly in the properties pan it changes the original image dimensions, not the crop area rectangle.
> https://github.com/user-attachments/assets/51a749e3-1f0a-4ee4-9056-58d163a24115

**comment, 2024-11-21** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8821#issuecomment-2490776599) · id `comment-2490776599`

> cc @ryan-di

**comment, 2024-11-21** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8821#issuecomment-2490785887) · id `comment-2490785887`

> Hey @imanzaker, it's a planned feature that, in crop mode, we'll use the stats panel to control the crop area, rather than the underlying image. Coming soon.

---

## Issue #9016

**issue, 2025-01-16** · [link](https://github.com/excalidraw/excalidraw/issues/9016) · id `issue-2792340758`

> Hello,
> 
> I’m currently developing a 2D game and often use Excalidraw to visualize my ideas before diving into coding. While working with spritesheets for animations and tilesets to create maps, I realized that a cropping feature would be incredibly helpful. Specifically, the ability to select and crop a single block from a tileset would streamline my workflow significantly.
> 
> I look forward to seeing this feature implemented!
> 
> Thank you!

**comment, 2025-01-16** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/9016#issuecomment-2596259581) · id `comment-2596259581`

> Hi, image cropping is already supported! Hit enter with a selected image, or double click.

---

## Issue #9610

**issue, 2025-06-03** · [link](https://github.com/excalidraw/excalidraw/issues/9610) · id `issue-3113721419`

> Currently, when you paste an image in obsidian and go to annotate it with excalidraw, it prepends the prefix "annotated_" on to the excalidraw.md filename. This is the default option under the obsidian plugin, even when the field is left blank. 
> 
> However, it would be nice if the user had the option to disable the prepending of any prefixes to allow for better attachment management

**comment, 2025-06-04** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/9610#issuecomment-2938585873) · id `comment-2938585873`

> /cc @zsviczian

**comment, 2025-06-04** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/9610#issuecomment-2938647578) · id `comment-2938647578`

> @tommybobberson, can I ask you to raise this in the Obsidian-Excalidraw github so your feature request does not get lost?https://github.com/zsviczian/obsidian-excalidraw-plugin/issues

**comment, 2025-06-04** · [link](https://github.com/excalidraw/excalidraw/issues/9610#issuecomment-2939052793) · id `comment-2939052793`

> > [@tommybobberson](https://github.com/tommybobberson), can I ask you to raise this in the Obsidian-Excalidraw github so your feature request does not get lost?https://github.com/zsviczian/obsidian-excalidraw-plugin/issues
> 
> Will do thanks!

---

## Issue #10386

**issue, 2025-11-22** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/10386) · id `issue-3654663030`

> https://excalidraw.com/#json=88vQ7bYWfHJ6NRZ3eTqz_,TDRavBJP0yuh0gv0xKywAw
> 
> This is the scene:
> 
> <img width="804" height="1008" alt="Image" src="https://github.com/user-attachments/assets/535d414a-e572-4d1f-b287-a5a07717f4c9" />
> 
> This is the export SVG result:
> 
> ![Image](https://github.com/user-attachments/assets/dc945960-e9ed-46b2-9122-3564b23d111c)

---

## Issue #10628

**issue, 2026-01-08** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/10628) · id `issue-3793990128`

> (regressed in https://github.com/excalidraw/excalidraw/commit/c141960ada4869ee6a3bb8a665e75c0c18ad7f19)
> 
> 1. crop image
> 2. try move move the crop area to a different position
> 3. doesn't work

---

## Issue #11256

**issue, 2026-04-29** · [link](https://github.com/excalidraw/excalidraw/issues/11256) · id `issue-4348457281`

> <img width="1918" height="856" alt="Image" src="https://github.com/user-attachments/assets/4d11c026-3789-4c64-b014-9bcd470484eb" />
> Problem
> 
> Currently, when exporting an image in Excalidraw, the exported file includes the entire canvas area or the full bounding area of all visible elements.
> 
> In many cases, I only want to export a specific section of the drawing without needing to manually move or delete other elements.
> 
> For example:
> 
> I create multiple diagrams on the same canvas.
> I only want to export one diagram.
> The current export includes unnecessary whitespace or other unrelated content.
> Expected Behavior
> 
> There should be an option to:
> 
> Select a specific area / crop region before exporting.
> Export only the selected/cropped portion of the canvas.
> Ignore elements outside that crop region.
> 
> Possible UX ideas:
> 
> “Crop before export” toggle in the export modal.
> Drag-to-select export region.
> Export selected frame / selected area only.
> Current Behavior
> 
> Exporting includes the whole visible scene / bounding area, making it harder to export only the relevant part.
> 
> Why this would help
> 
> This would make Excalidraw more convenient for:
> 
> Sharing focused diagrams/screenshots
> Documentation
> Presentations
> Avoiding extra editing in external tools
> Additional Context
> 
> A cropping feature during export would remove the need to use external image editors just to trim the exported image.

**comment, 2026-05-06** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/11256#issuecomment-4392245630) · id `comment-4392245630`

> Hi. You *can* already export selected frame, which in many ways is more versatile (you can set its dimensions specifically, it's a persistent element etc.).
> 
> Though I can see the allure of having a temporary way to export selected area (I wanted to do something similar, except with a box selection with a shortcut).
> 
> Will think about this.

**comment, 2026-05-09** · [link](https://github.com/excalidraw/excalidraw/issues/11256#issuecomment-4412972168) · id `comment-4412972168`

> I've noticed you can lock elements, that way you won't have to delete or move the elements you don't want to export.

---

## Issue #11308

**issue, 2026-05-08** · [link](https://github.com/excalidraw/excalidraw/issues/11308) · id `issue-4409017203`

> When resizing a square shape, the bounding box defaults to a rectangular (free) resize. To maintain the aspect ratio, you have to hold Shift.
> 
> However, when cropping an image, the behavior is the opposite — cropping is constrained by default, and you need to hold Shift to crop freely.
> 
> It would be great if both interactions followed the same convention. Ideally, free resize/crop should be the default in both cases, with Shift used to constrain the aspect ratio — or vice versa, as long as it's consistent.

**comment, 2026-05-09** · [link](https://github.com/excalidraw/excalidraw/issues/11308#issuecomment-4411784373) · id `comment-4411784373`

> Excalidraw doesn't have a dedicated square shape, a "square" is just a rectangle drawn with Shift held. So on resize, defaulting to free resize makes sense since the app treats it as a rectangle. For images however, there's a real aspect ratio to preserve, which is why crop defaults to constrained.

**comment, 2026-05-09** · [link](https://github.com/excalidraw/excalidraw/issues/11308#issuecomment-4412965499) · id `comment-4412965499`

> I understand, but it is confusing from a UX perspective. Just my two cents.

**comment, 2026-05-16** · [link](https://github.com/excalidraw/excalidraw/issues/11308#issuecomment-4467272765) · id `comment-4467272765`

> Yeah it's a bit confusing — I had to try it a few times to figure out which way it worked. Consistent Shift behavior across all elements would make things much easier to learn.

**comment, 2026-10-11** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/11308#issuecomment-6109748123) · id `comment-6109748123`

> Cropping already follows the shapes' convention: a crop handle crops freely, and Shift keeps the aspect ratio. #12260 also makes Shift and Alt act exactly as they do when resizing, including pressing them mid-drag. What keeps the aspect ratio by default is resizing an image outside the crop editor, which is intentional since images have a real aspect ratio (Shift frees it).

---

## Issue #8427

**comment, 2026-09-26** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/8427#issuecomment-5848314332) · id `comment-5848314332`

> Crop is available in the command palette now ("Crop image", with an image selected).

---

## Issue #7769

**comment, 2026-09-26** **[maintainer]** · [link](https://github.com/excalidraw/excalidraw/issues/7769#issuecomment-5848603698) · id `comment-5848603698`

> Implemented in #8613: images can be cropped now; double-click an image or press Enter to crop it.

---

## Issue #12910

**issue, 2026-12-08** · [link](https://github.com/excalidraw/excalidraw/issues/12910) · id `issue-6864335603`

> <html>
> <body>
> <!--StartFragment--><h2><span>Description</span></h2><p><span>When editing the numeric Y coordinate in the Image cropping section of the Properties panel, vertically flipped images use the original image's Y offset instead of the displayed, flip-adjusted coordinate.</span></p><p><span>This causes the crop position to move in the opposite direction from the entered value.</span></p><h2><span>Steps to reproduce</span></h2><ol start="1"><li><p><span>Insert an image into Excalidraw.</span></p></li><li><p><span>Crop the image vertically so that the crop height is smaller than the original image height.</span></p></li><li><p><span>Exit crop mode and flip the image vertically using </span><code><span>Shift+V</span></code><span>.</span></p></li><li><p><span>Re-enter crop mode and open the Properties panel.</span></p></li><li><p><span>Under Image cropping, enter </span><code><span>0</span></code><span> in the Y input and press Enter.</span></p></li></ol><h2><span>Actual behavior</span></h2><p><span>For an uncropped image height of 200 and crop height of 100:</span></p>
> Entered Y | Resulting Y
> -- | --
> 0 | 100
> 25 | 75
> 
> <p><span>The crop position is inverted relative to the entered coordinate.</span></p><h2><span>Expected behavior</span></h2><p><span>The numeric Y input should respect the vertically flipped image's visual coordinate system, consistent with how numeric Crop X behaves on horizontally flipped images.</span></p><h2><span>Environment</span></h2><ul><li><p><span>Application: </span><a href="https://excalidraw.com/"><span>https://excalidraw.com/</span></a></p></li><li><p><span>Version: </span><code><span>4ad1c82</span></code></p></li><li><p><span>Browser: Chromium</span></p></li><li><p><span>OS: Windows</span></p></li></ul><h2><span>Possible cause</span></h2><p><span>The numeric Y handler in </span><code><span>packages/excalidraw/components/Stats/Position.tsx</span></code><span> does not account for </span><code><span>isFlippedByY</span></code><span>, while the corresponding X handler accounts for horizontal flipping.</span></p><p><span>I have prepared a focused fix with regression tests and would like to contribute it.</span></p><!--EndFragment-->
> </body>
> </html>
