---
layout: default
title: "macSVG Release Notes"
permalink: /macsvg-release-notes/
---

### macSVG 1.9 – Released December 23, 2026

[Download macSVG 1.9](https://github.com/dsward2/macSVG/releases/tag/v1.9.0). It requires macOS 14.6 or later.

**New**

- JavaScript utilities can show a live preview beside their settings, with sliders for numbers. Spirograph, Randomize Colors, Duplicate in Grid, Transform Around Center and the new utilities below, except Merge Paths, do. The preview follows a slider as you move it, and your drawing does not change until you click Run. "Whole Drawing" shows the result in place, and "Changes Only" shows just the new or changed elements on gray. A value beyond a slider's range can still be typed. Your own utilities can use both, with `preview: true` and `slider: [from, to, step]`.
- Combine Shapes, a new utility, makes one path from the areas of the selected shapes: unite, subtract, intersect or exclude. Curves stay curves.
- Duplicate Around Circle, a new utility, copies the selected elements around a circle or part of one.
- Scale Document, a new utility, makes the whole drawing and its canvas larger or smaller, by percent or to a new width.
- Clean Up Attributes, a new utility, deletes empty attributes and those that only repeat SVG's defaults, without changing how the drawing looks.
- Merge Paths, a new utility, puts the selected paths into one path element. The lowest path keeps its place, id and look. An option cuts holes where the paths overlap.
- AI apps can list and run the JavaScript utilities, the built-in ones and your own, if "Allow AI apps to change documents" is on. Each run is one Undo step. With these tools they cannot add or change the code of a utility.
- Utilities can delete elements, by returning `delete` with a list of `macsvgid` values.

**Changed**

- Spirograph draws smooth curves instead of short straight lines, and most patterns make smaller files.
- The Filter Generator opens the filter that the selected element uses. If you have unsaved work in the window, it stays, and a message says so.
- The Filter Generator preview zooms to the selected elements, and opens with them instead of the sample artwork. Elements that move are still shown in the whole drawing.
- In the JavaScript Utilities window, hold the mouse over a name in the list to see all of it.
- When JavaScript is off, the sheet for a script from an AI app says if other scripts in the drawing will also run.

**Fixed**

- The outline no longer folds up after several edits in a row by a utility or an AI app.
- Running a utility could turn JavaScript on in a document window where it was off, and reloading a drawing could turn it off for a utility that was running.
- Filter Generator: the preview no longer applies a filter twice when it is set in the style of an element.

### macSVG 1.8 – Released December 23, 2026

[Download macSVG 1.8](https://github.com/dsward2/macSVG/releases/tag/v1.8.0). It requires macOS 14.6 or later.

**New**

- The Filter Generator can edit filters that are already in the drawing, including their animations. Choose one from the new Edit menu, or select the filter before you open the window. "Update Filter" changes it as one Undo step, and "Save as New Filter" leaves the original alone. Effects that the window cannot edit are kept as they are, and can still be moved or removed.
- The Create New MacSVG Document window can put the animation library inside the new file, instead of linking to it, so the drawing works without an internet connection. Tick "Embed a copy in the file (works offline)". macSVG downloads a library the first time you embed it, checks it, and keeps it for later documents.
- The Filter Generator preview plays more kinds of filter animation, such as those with several steps or a set number of repeats.

**Changed**

- The Snap.svg starter code has a comment that explains which animations do not work with Snap.svg's `element.animate`, and what to use instead.

**Fixed**

- Look Up keeps names with hyphens whole, such as `stroke-width`. Before, it offered only `stroke` or `width`.
- Look Up marks the right library with "(used here)" when a library is embedded in the drawing, and no longer offers MDN pages that do not exist.
- Debug in WebKit Inspector no longer changes how scripts run. Before, a script could not see names that an earlier script made with `let`, `const` or `class`, or in strict mode, and scripts that hold data, such as JSON, were run as code. Saved files were not affected.
- The Script Element Editor says that the drawing is still loading while it waits for a linked library. Before, it could say that the script ran without errors.
- Filter Generator: animating Levels / Alpha Curve from its neutral setting works.

### macSVG 1.7.1 – Released December 22, 2026

[Download macSVG 1.7.1](https://github.com/dsward2/macSVG/releases/tag/v1.7.1). It requires macOS 14.6 or later.

**New**

- Settings has a new "Show Token…" button, for AI apps that have no setup button in macSVG or that ask you for the token. It shows the private token, command and arguments. "Copy Token" copies only the token, and "Copy Setup" copies the complete setup to paste into the AI app.

**Fixed**

- AI apps can connect as soon as macSVG opens. Before, they could not connect until you closed the "Create New MacSVG Document" window that appears at startup.
- When macSVG refuses an AI app's token, the message now says where to find the current one.

### macSVG 1.7 – Released December 22, 2026

[Download macSVG 1.7](https://github.com/dsward2/macSVG/releases/tag/v1.7.0). It requires macOS 14.6 or later.

**New**

- AI apps can propose scripts. When the new setting "Allow AI apps to propose scripts, which you approve" is on, an AI app connected to macSVG can suggest JavaScript for a drawing. A sheet shows the complete code, and you choose Decline, Insert with JavaScript Off, or Insert and Run. The script is inserted as one Undo step, and the AI app can read its run-time errors to correct it. The setting is off by default.
- Scripts from AI apps have limited network access. In macSVG, a drawing that contains one can load only the addresses the drawing itself links to and the https addresses you approved with the script. Changing the code ends its approval. These limits do not apply when the file is opened in a web browser.
- Settings > Approved Scripts… lists the scripts you gave network access, with their addresses, and can withdraw that access.
- AI apps can ask for previews that play the drawing's scripts, so they can check scripted motion. These previews always have the network limits.
- The Filter Generator can animate color settings, in addition to numbers.
- The Filter Generator has a Scrub slider under the preview, to step through an animated filter by hand.

**Changed**

- SVG > Export Images no longer has the iOS and macOS icon set options. Apple's Icon Composer, which comes with Xcode, makes app icons from SVG files.
- macSVG no longer lets drawings look up host names in advance (DNS prefetch), because a script could use that to send data out. Links and images load as before.

**Fixed**

- Video, GIF and image exports show CSS animations and JavaScript animation at the right time in each frame. Before, they could stay at their start or run at the wrong speed.
- SVG > Export Images: "Animation Images" saves every frame as its own numbered file in a new folder. Before, only the last frame was left.
- SVG > Export Images: Width and Height resize the drawing, and are kept when you change another option. Sizes in cm, mm, in, pt and pc are understood.
- SVG > Export Images suggests a file name with the right extension for the chosen format.
- The HTML5 video and GIF export suggests the right size for drawings sized in units such as cm.

### macSVG 1.6 – Released December 21, 2026

[Download macSVG 1.6](https://github.com/dsward2/macSVG/releases/tag/v1.6.0). It requires macOS 14.6 or later.

**New**

- Utilities > SMIL Animation Helper… helps you get started with animation. Choose a preset (fade, pulse, blink, grow and shrink, spin, wiggle, bounce, slide in, move along a path, color change) or build your own list of animations, watch them in a live preview, and add them to the selected elements as one Undo step. Spin and scale can be about each element's own center, a point you choose, or the center of a selected element.
- The helper works on an outline of a working copy of your selection: group and ungroup rows, drag rows into groups, and attach animations to any highlighted rows, so nested groups can move like a jointed arm. Hover a row to see its element as XML. Pivots can be dragged in the preview (Rest pose shows the artwork without its animations), and test sliders preview rotation, movement, scale and opacity values and copy them into an animation. Two jointed-arm examples can be loaded, one of them already animated.
- The Filter Generator can animate filters. Tick any slider setting to make it move to a second value, and set the duration, delay, repeat, easing and back-and-forth. Every element using the filter animates.
- The previews in both windows have the timeline's controls: go to start, previous frame, pause or resume, next frame, and the current time in seconds.
- Type a time: click the current time in the main window, the SMIL Animation Helper or the Filter Generator, enter a number of seconds and press Return. The animation goes there and pauses.
- Loop playback: in the timeline options, tick "Loop playback at the export length" to start again from zero at the export length (or the estimated loop length).

**Fixed**

- When the drawing is zoomed in and the web view reloads, for example when the Animate checkbox is turned on or off, or the timeline Restart button is pressed, the drawing stays scrolled to the same place instead of jumping back to the top left corner.

### macSVG 1.5.1 – Released December 20, 2026

[Download macSVG 1.5.1](https://github.com/dsward2/macSVG/releases/tag/v1.5.1). It requires macOS 14.6 or later.

**New**

- Filter Generator: drag an effect up or down in the Effects list to change the order, in addition to the Up and Down buttons.

### macSVG 1.5 – Released December 20, 2026

[Download macSVG 1.5](https://github.com/dsward2/macSVG/releases/tag/v1.5.0). It requires macOS 14.6 or later.

**New**

- Utilities > Utility Scripts…: a window for JavaScript utilities, small programs that change the whole document or the selected elements. macSVG includes Crop to Contents, Round Numbers, Remove Unused IDs, Align and Distribute, Transform Around Center (scale, rotate, flip), Randomize Colors, Duplicate in Grid, Convert Shapes to Paths and Spirograph, which draws spirograph-like paths. The window lists the built-in utilities and the `.js` files in your Utilities folder, with a search field, and creates (New), edits (code editor with line numbers, syntax colors and a validity check), duplicates, deletes (to the Trash), shows in Finder and runs them. A file with an error stays in the list so it can be fixed. The "Use only the selected elements" box is checked by default when something is selected. A utility runs on a script-free copy of the document in a hidden web view and returns a list of changes that is applied as one Undo step (GitHub issue 14).
- Crop to Contents sets the document's viewBox, width and height to the bounds of its drawing, including stroke widths, with an optional margin and an option to use only the selected elements.
- The macsvg.org website shows animated pictures as still images when the visitor's system has Reduce Motion turned on (GitHub issue 13).
- Utilities > Polygon Generator shows a live preview of the shape beside the fields, drawn over the drawing area in the document's own coordinates so you can see where it lands, even outside the page. It redraws as you change the shape or any value, explains what is wrong when a value is not valid yet, and has Zoom Out, Zoom In, Pan (hand) and Fit buttons. The numeric fields have steppers, and Fill and Stroke have color wells.
- The Plug-Ins menu is now called Utilities. Utility Scripts… is its first item, followed by the plug-ins. Fixed menu plug-ins running the wrong plug-in, and a spelling error in the Transform Elements dialog.
- The animation timeline has Go to Start, Previous Frame and Next Frame buttons and a frames per second field, for stepping through an animation picture by picture (GitHub issue 11). The frame rate is remembered and is the starting value in the image, video and GIF export dialogs. Restart, Go to Start, Previous Frame, Play/Pause and Next Frame form one row of matching buttons, and Pause, Play and the frame buttons also hold and step CSS animations and JavaScript animation (requestAnimationFrame, timers, Date).
- Timeline breakpoints: right-click the timeline to add a breakpoint, and the animation pauses exactly there. Drag a marker to move it. Breakpoints last while the document is open.
- Utilities > Filter Generator… builds SVG filters from a pipeline of effects (blur, shadow, color, noise, warp, lighting and more) with sliders and a live preview, 12 presets, and applies the filter to the selected elements as one Undo step.
- The timeline has a Timeline options popover (frame rate, export length, horizontal zoom with Fit), so its left side is narrower and shows more of the timeline. The list of animation elements fills its pane and shows the full text as a tooltip.

**Fixed**

- SVG > Export Images writes images of exactly the width and height chosen, instead of twice that size on a Retina display (GitHub issue 25).
- Printing uses the orientation and scale chosen in File > Page Setup (issue 17).
- Edit > Cut, Edit > Copy and Command-C work in the Edit XML Text sheet and in editor windows such as the Script Element Editor, not only with the right-click menu (issue 26).
- The About panel's scrolling text no longer says macSVG 1.3, and its text can be copied with Edit > Copy and Command-C (issue 5).

### macSVG 1.4 – Released December 19, 2026

[Download macSVG 1.4](https://github.com/dsward2/macSVG/releases/tag/v1.4.0). It requires macOS 14.6 or later.

**New**

- Script Element Editor plug-in for `script` elements. Edit JavaScript with syntax colors and a syntax check, insert snippets and element ids, link a library (SVG.js, D3, GSAP, Anime.js, Snap.svg or another URL) by name and version, check that it loaded, and embed a verified copy of it in the file for offline use.
- Script Element Editor window: open the code in its own resizable window with line numbers, wrap lines, text size, go to line, matching bracket highlight, auto-indent, indent and outdent, comment and uncomment, and find.
- Script Element Editor shows run-time errors from the script, such as a misspelled library method, after Apply, Run Again or selecting the script.
- Script Element Editor window: Debug in WebKit Inspector opens the Inspector with its debugger on and lists each inline script by name in Sources, with its own line numbers, to pause at errors and breakpoints.
- The Create New MacSVG Document window has an Open Recent button (the same list as File > Open Recent, plus Open Other…), so you can reopen a document instead of creating one.
- Script Element Editor: the message lines in the panel and the editor window wrap to fit their width instead of being cut off.
- Help > JavaScript Library Documentation links to the official documentation of SVG.js, GSAP, D3, Anime.js and Snap.svg, and to the MDN JavaScript and SVG references.
- Script Element Editor: right-click a word in the code for Look Up, which searches the documentation of SVG.js, GSAP, D3, Anime.js and Snap.svg (those used in the drawing first), the MDN JavaScript reference, and the MDN SVG element or attribute page when the word is one.
- Edit XML Text: the same right-click Look Up menu is available in the Edit XML Text sheet.
- JavaScript editor window: the "Line 1 of 21, column 1" position label no longer clips; the window's minimum width is a little larger.
- The Create New MacSVG Document window has an Animation library choice (None, SVG.js, GSAP, D3, Anime.js or Snap.svg). A new SVG document then links the library from the jsDelivr CDN and includes a script that animates the sample text, as a starting point.
- MCP: the new_document tool takes an optional animation_library (none, SVG.js, GSAP, D3, Anime.js or Snap.svg), which does what the Animation library menu of the New window does.
- Help > macSVG User Guide (was macSVG Help) opens the User Guide on macsvg.org. The unfinished built-in Help Book, which only showed a placeholder page, has been removed from the app.
- Help > Browse SVG Examples… includes a new example, a roulette wheel animated with the SVG.js library.
- Help menu: removed the W3C SVG Specification PDF (it was disabled), O'Reilly Commons, W3Schools and Clker.com commands.
- Settings: the AI app buttons are named Set Up Grok Build, Set Up ChatGPT Codex and Set Up Google Antigravity, and a note names the trademark owners.
- Script Element Editor: a Disable JavaScript / Enable JavaScript button, in the panel and in the editor window, does what WebKit > Disable JavaScript does, so scripts stop changing shapes while you edit. Enabling JavaScript, by the button or the WebKit menu, now reloads the drawing as the timeline's reload button does, so the animation restarts without a manual reload.
- The buttons below the Elements outline (add, delete, duplicate, edit XML text, info) are dimmed when no element is selected.

**Fixed**

- The Script Element Editor's menus no longer overlap when the editor panel is resized.

### macSVG 1.3.1 – Released December 16, 2026

[Download macSVG 1.3.1](https://github.com/dsward2/macSVG/releases/tag/v1.3.1). It requires macOS 14.6 or later.

**Fixed**

- Generate Core Graphics Code: paths with arcs, smooth curves and closed subpaths, paint set by style or inherited from a group, opacity, linear and radial gradients, stroke widths under transforms, and text are now generated correctly, and the contents of `defs` are no longer drawn.
- Spaces in text, such as those around entities, are kept when opening SVG files.
- The [transform Attribute Editor](/user-guide/macsvg-user-interface/plug-in-editors/transform-attribute-editor/) places new operations in the order translate, rotate, skew, scale, and its buttons are in the same order.
- The share button beside the preview server address opens the share menu.

### macSVG 1.3 – Released December 16, 2026

[Download macSVG 1.3](https://github.com/dsward2/macSVG/releases/tag/v1.3.0). It requires macOS 14.6 or later; for older versions of macOS, use [macSVG 1.2](https://github.com/dsward2/macSVG/releases/tag/v1.2.0).

**New**

- [AI apps can view and edit documents](/user-guide/using-ai-apps-with-macsvg/) through a built-in MCP server.
- [Magnifier, hand, freehand and transform tools](/user-guide/macsvg-user-interface/tools-and-elements/) in the tool palette.
- [More path functions](/user-guide/macsvg-user-interface/plug-in-editors/path-element-editor/): split, join, close, duplicate, transform points, and use a path as a clip path or motion path.
- [Polygon Generator](/plug-ins-menu-functions/#polygon-generator) plug-in.
- [Settings for new image elements](/user-guide/svg-image-elements/#settings-for-new-image-elements): link or embed the picture, and keep it in `defs` with `use` elements.
- The Settings window is laid out in two columns.
- Animated GIF export, and an [export length](/user-guide/macsvg-user-interface/animation-timeline/#export-length) for video and GIF: stored in the document, estimated from the animations as a seamless loop, set in the timeline or the SVG menu, and shown beside the current time.
- [Timeline mouse controls](/user-guide/macsvg-user-interface/animation-timeline/#using-the-mouse): drag to scroll, click to select, and a right-click menu on the timeline and the list of animation elements.
- [Element ID Tools](/user-guide/macsvg-user-interface/menu-commands/#svg-menu) in the SVG menu: assign missing ids, rename duplicate ids, or replace every id.
- AI apps: a new `set_export_duration` tool, animations that start playing by themselves, a new document that takes the size of the open one, and an optional “Claude's view” window that shows the pictures an AI app previews.
- Right-click menu on the drawing, Reveal Selected Items in Outline, and Reveal in Finder.
- [Jump to a referenced element](/user-guide/macsvg-user-interface/svg-document-outline/#jumping-to-referenced-elements): right-click in the outline, the drawing or the attributes table and choose “Go to #id”.
- The SVG 2 `href` and `paint-order` attributes are recognized.
- The HTTP server accepts other devices only when you allow it.

**Fixed**

- Selection handles for `<use>` elements, animated text and lines, and `animateMotion` with `mpath`.
- Closed paths losing their closing segment.
- Pasting elements that use `xlink:href`.
- Scaling in exported HTML5 video.
- Crashes opening some animation durations, selecting some animated elements and editing text paths.
- A save failure caused by a repeated namespace declaration.
- The Image Element Editor showing “Link to Image” for embedded pictures.
- Placement of new pie charts, and the layout of the web color table.
- Negative positions in the Coordinates Attribute Editor, and units being lost from negative values such as `-4px`.

For earlier versions, see the [full release notes on GitHub](https://github.com/dsward2/macSVG/blob/master/RELEASE-NOTES.md).

------------------------------------------------------------------------

### macSVG 1.0.1 – Released April 3, 2017

A path editing bug was fixed for cubic curve segments. The bug caused some incorrect path editing handles to be drawn in the web view.

------------------------------------------------------------------------

### macSVG 1.0.0 – Released March 30, 2017

Initial release.
