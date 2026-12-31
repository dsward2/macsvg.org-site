---
layout: default
title: "macSVG Menu Commands"
permalink: /user-guide/macsvg-user-interface/menu-commands/
---

### **macSVG menu**

<img src="/wordpress/wp-content/uploads/2016/11/macsvg_menu.png" width="191" height="220" alt="macsvg_menu" />

The macSVG menu contains the usual application menu items.

“Preferences…” has the settings for the [built-in HTTP server](/user-guide/rapid-testing-with-built-in-http-server/) and, in version 1.3 and later, for [AI apps](/user-guide/using-ai-apps-with-macsvg/).

------------------------------------------------------------------------

### **File menu**

<img src="/wordpress/wp-content/uploads/2016/11/file_menu.png" width="321" height="275" alt="file_menu" />

The File menu contains the standard macOS commands to create a new SVG document, open an existing document, and save documents.  Documents can also be opened and saved over a network connection.

*New in macSVG 1.4.* The Create New MacSVG Document window has an **Open Recent** menu, so you can reopen a document instead of creating one, and an **Animation library** menu. Choose SVG.js, GSAP, D3, Anime.js or Snap.svg, and the new SVG document links that library and includes a script that animates the sample text. No library is needed for SMIL animation. Tick **Embed a copy in the file (works offline)** *(new in macSVG 1.8)* to put the library inside the file instead of linking to it. See the [\<script\> element editor](/user-guide/macsvg-user-interface/plug-in-editors/script-element-editor/).

*New in macSVG 1.3.* “Reveal in Finder” selects the document's file in a Finder window.

*New in the [macSVG 2.0 test version](/prerelease/).* When you open a document from a server, select an SVG file in the file browser and click “Preview File” to see it first. The title of a document window shows the size of the SVG file, such as “drawing.svg (24 KB)”.

------------------------------------------------------------------------

### **Edit menu**

<img src="/wordpress/wp-content/uploads/2016/11/edit_menu.png" width="229" height="316" alt="edit_menu" />

The Edit menu contains the usual commands for Undo/Redo, Cut/Copy/Paste, Select All/Select None, etc.

*New in macSVG 1.3.* “Reveal Selected Items in Outline” shows the current selection in the document outline.

*New in the [macSVG 2.0 test version](/prerelease/).* “Find…” searches the elements of the document. See [Finding elements](/user-guide/macsvg-user-interface/svg-document-outline/#finding-elements).

------------------------------------------------------------------------

### **SVG menu**

<img src="/wordpress/wp-content/uploads/2016/11/svg_menu.png" width="301" height="475" alt="svg_menu" />

The Zoom In/Zoom Out commands apply a CSS style attribute to the \<svg\> element, setting the “zoom” value to double or half of the current zoom value.

The SVG menu also exports images and HTML5 video, and generates Core Graphics code.

*New in macSVG 1.3.* “Export Animated GIF…” records an animation as a looping GIF. It uses the same settings sheet as video export, with 25 frames per second by default (1 to 50), on a white background. Long or large animations can need a lot of memory; Cancel stops the export.

*New in macSVG 1.3.* “Set Export Length…”, “Set Export Length to Estimated Loop” and “Clear Export Length” choose how many seconds of an animation the video, GIF and image exports include. See [Export length](/user-guide/macsvg-user-interface/animation-timeline/#export-length) in the timeline page. “Estimated Loop” is dimmed when nothing in the document animates, and “Clear” when no length is stored.

*New in macSVG 1.3.* “Element ID Tools…” opens a sheet for the \<id\> attributes of elements. Choose what to change: the selected elements, the selected elements and everything inside them, or all elements in the document. Then choose an action:

- **Assign ids to elements that have none.**
- **Rename duplicate ids.** The first element in the document keeps its id.
- **Replace every id with a new one.** References in `url(#…)`, `href="#…"` and animation `begin` and `end` timing are updated to the new ids.

The new ids are made from the element name and a number, such as `rect1`, or from a name prefix that you type. A line in the sheet counts the elements in scope and how many ids will change, and each action is one step of Undo.

<img src="/wordpress/wp-content/uploads/2016/12/element_id_tools.png" width="498" height="253" alt="The Element ID Tools sheet" />

*New in macSVG 1.5.* **Utilities > Utility Scripts…** (Crop to Contents) resizes the document to its drawing. It sets the \<svg\> element’s `viewBox`, `width` and `height` to the bounds of the visible shapes, text and images, including half of each stroke width, so the drawing fits the document with no empty space around it. The elements keep their coordinates, and the `width` and `height` keep the document’s scale. A background rectangle that fills the document counts as part of the drawing, so delete it first if you want to crop to the other elements.

The sheet has two options:

- **Margin.** Empty space to leave around the drawing, in user units. The default is 0.
- **Use only the selected elements.** Crop to the selected elements and their children instead of the whole drawing. It is available when elements are selected.

Crop to Contents is one step of Undo. It is one of the [JavaScript utilities](/user-guide/javascript-utilities/) in the Utilities > Utility Scripts… window, which also has Round Numbers and Remove Unused IDs, and is where you write your own.

------------------------------------------------------------------------

### **Plug-ins menu**

<img src="/wordpress/wp-content/uploads/2016/11/plugins_menu.png" width="306" height="97" alt="plugins_menu" />

macSVG supports the loadable Cocoa bundle plug-in architecture described in Apple’s “Code Loading Programming Topics” –

[Loadable Bundles in Cocoa](https://developer.apple.com/library/content/documentation/Cocoa/Conceptual/LoadingCode/Concepts/CocoaBundles.html#//apple_ref/doc/uid/20001269-BAJCIAHA)

There are two kinds of macSVG plug-ins.  Most plug-ins operate in the document window, but some have a menu command instead.

The “Transform Elements Base Coordinates” demonstrates how a plug-in can operate on multiple selected elements.

------------------------------------------------------------------------

### **WebKit menu**

<img src="/wordpress/wp-content/uploads/2016/11/webkit_menu.png" width="241" height="177" alt="webkit_menu" />

macSVG uses the standard macOS WebKit framework, which provides access to the [WebKit Web Inspector](https://developer.apple.com/library/content/documentation/AppleApplications/Conceptual/Safari_Developer_Guide/Introduction/Introduction.html#//apple_ref/doc/uid/TP40007874-CH1-SW1).

macSVG includes menu commands to enable and disable JavaScript.  With JavaScript disabled, the scripts in the drawing stop running, which keeps them from changing shapes while you edit; selection handles and Element Info still work. If an editing tool misbehaves with JavaScript disabled, enable it again.

*New in macSVG 1.4.* Enabling JavaScript reloads the drawing, as the reload button in the timeline does, so scripts and animations start again without a manual reload. The [\<script\> element editor](/user-guide/macsvg-user-interface/plug-in-editors/script-element-editor/#stopping-scripts-while-you-edit) has a button for the same command.

------------------------------------------------------------------------

### **Window menu**

<img src="/wordpress/wp-content/uploads/2016/11/window_menu.png" width="199" height="108" alt="window_menu" />

macSVG has the standard Window menu.

------------------------------------------------------------------------

### **Help menu**

<img src="/wordpress/wp-content/uploads/2016/11/help_menu.png" width="358" height="395" alt="help_menu" />

The Help menu contains a variety of useful commands to access SVG documentation popular resources.

See the [Documentation and Resources](/documentation-and-resources/) section of the User’s Guide for additional information about the Help menu.
