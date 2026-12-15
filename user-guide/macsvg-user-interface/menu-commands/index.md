---
layout: default
title: "macSVG Menu Commands"
permalink: /user-guide/macsvg-user-interface/menu-commands/
---

### **macSVG menu**

<img src="/wordpress/wp-content/uploads/2016/11/macsvg_menu.png" width="191" height="220" alt="macsvg_menu" />

The macSVG menu contains the usual application menu items.

“Preferences…” has the settings for the [built-in HTTP server](/user-guide/rapid-testing-with-built-in-http-server/) and, after version 1.2, for [AI apps](/user-guide/using-ai-apps-with-macsvg/).

------------------------------------------------------------------------

### **File menu**

<img src="/wordpress/wp-content/uploads/2016/11/file_menu.png" width="321" height="275" alt="file_menu" />

The File menu contains the standard macOS commands to create a new SVG document, open an existing document, and save documents.  Documents can also be opened and saved over a network connection.

*New after macSVG 1.2:* “Reveal in Finder” selects the document's file in a Finder window.

------------------------------------------------------------------------

### **Edit menu**

<img src="/wordpress/wp-content/uploads/2016/11/edit_menu.png" width="229" height="316" alt="edit_menu" />

The Edit menu contains the usual commands for Undo/Redo, Cut/Copy/Paste, Select All/Select None, etc.

*New after macSVG 1.2:* “Reveal Selected Items in Outline” shows the current selection in the document outline.

------------------------------------------------------------------------

### **SVG menu**

<img src="/wordpress/wp-content/uploads/2016/11/svg_menu.png" width="301" height="475" alt="svg_menu" />

The Zoom In/Zoom Out commands apply a CSS style attribute to the \<svg\> element, setting the “zoom” value to double or half of the current zoom value.

The SVG menu also exports images and HTML5 video, and generates Core Graphics code.

*New after macSVG 1.2:* “Export Animated GIF…” records an animation as a looping GIF. It uses the same settings sheet as video export, with 25 frames per second by default (1 to 50), on a white background. Long or large animations can need a lot of memory; Cancel stops the export.

*New after macSVG 1.2:* “Set Export Length…”, “Set Export Length to Estimated Loop” and “Clear Export Length” choose how many seconds of an animation the video, GIF and image exports include. See [Export length](/user-guide/macsvg-user-interface/animation-timeline/#export-length) in the timeline page. “Estimated Loop” is dimmed when nothing in the document animates, and “Clear” when no length is stored.

*New after macSVG 1.2:* “Element ID Tools…” opens a sheet for the \<id\> attributes of elements. Choose what to change: the selected elements, the selected elements and everything inside them, or all elements in the document. Then choose an action:

- **Assign ids to elements that have none.**
- **Rename duplicate ids.** The first element in the document keeps its id.
- **Replace every id with a new one.** References in `url(#…)`, `href="#…"` and animation `begin` and `end` timing are updated to the new ids.

The new ids are made from the element name and a number, such as `rect1`, or from a name prefix that you type. A line in the sheet counts the elements in scope and how many ids will change, and each action is one step of Undo.

<img src="/wordpress/wp-content/uploads/2016/12/element_id_tools.png" width="498" height="253" alt="The Element ID Tools sheet" />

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

macSVG includes menu commands to enable and disable JavaScript.  *It is important to note that when JavaScript is disabled, some of macSVG’s interactive editing tools will not operate correctly.*

------------------------------------------------------------------------

### **Window menu**

<img src="/wordpress/wp-content/uploads/2016/11/window_menu.png" width="199" height="108" alt="window_menu" />

macSVG has the standard Window menu.

------------------------------------------------------------------------

### **Help menu**

<img src="/wordpress/wp-content/uploads/2016/11/help_menu.png" width="358" height="395" alt="help_menu" />

The Help menu contains a variety of useful commands to access SVG documentation popular resources.

See the [Documentation and Resources](/documentation-and-resources/) section of the User’s Guide for additional information about the Help menu.
