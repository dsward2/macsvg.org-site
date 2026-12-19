---
layout: default
title: "macSVG Release Notes"
permalink: /macsvg-release-notes/
---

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
