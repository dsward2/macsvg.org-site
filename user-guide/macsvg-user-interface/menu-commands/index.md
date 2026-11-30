---
layout: default
title: "macSVG Menu Commands"
permalink: /user-guide/macsvg-user-interface/menu-commands/
---

### **macSVG menu**

<img src="/wordpress/wp-content/uploads/2016/11/macsvg_menu.png" width="191" height="220" alt="macsvg_menu" />

The macSVG menu contains the usual application menu items.

The Preferences menu command is not implemented yet, so it is currently disabled.   A Preferences panel will be added in a future release.

------------------------------------------------------------------------

### **File menu**

<img src="/wordpress/wp-content/uploads/2016/11/file_menu.png" width="321" height="275" alt="file_menu" />

The File menu contains the standard macOS commands to create a new SVG document, open an existing document, and save documents.

------------------------------------------------------------------------

### **Edit menu**

<img src="/wordpress/wp-content/uploads/2016/11/edit_menu.png" width="229" height="316" alt="edit_menu" />

The Edit menu contains the usual commands for Undo/Redo, Cut/Copy/Paste, Select All/Select None, etc.

------------------------------------------------------------------------

### **SVG menu**

<img src="/wordpress/wp-content/uploads/2016/11/svg_menu.png" width="269" height="335" alt="svg_menu" />

The Zoom In/Zoom Out commands apply a CSS style attribute to the \<svg\> element, setting the “zoom” value to double or half of the current zoom value.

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
