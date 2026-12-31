---
layout: default
title: "SVG Document Outline"
permalink: /user-guide/macsvg-user-interface/svg-document-outline/
---

The SVG document outline view allows the user to view and manage the hierarchical structure of the SVG XML data.

As an example, this simple SVG document contains several kinds of elements: a rect, a circle, an image, etc. –

<iframe class="svg" style="aspect-ratio:480/360" src="/wordpress/wp-content/uploads/2016/12/svg-document-outline-comparison.svg" title="svg-document-outline-comparison"></iframe>

Here is document outline for that example, and the corresponding text of the SVG file –

<img src="/wordpress/wp-content/uploads/2016/12/svg-document-outline-comparison.png" width="800" height="338" alt="svg-document-outline-comparison" />

Each row in the outline view represents an SVG XML element or text node.

A SVG element is visually represented as a row with a folder icon, the SVG tag name, such as “circle” or “polygon”, and the value of the element’s “id” attribute.

When one or more elements are selected in the outline view, a bullseye target will indicate the active target element for editing operations.  Multiple elements can be selected, but only one element can be the active target for some purposes, such as editing attributes.

<img src="/wordpress/wp-content/uploads/2016/12/svg-document-outline.png" width="300" height="332" alt="svg-document-outline" />

Elements can be expanded or collapsed by clicking on the disclosure triangles to reveal or hide the child elements and nodes.  In most cases, clicking on an element row to select it will automatically select all of the child element rows as well.

When visible SVG elements are selected or deselected in the outline view, the corresponding items in the web view will be selected, and vice-versa.

Text node rows are represented with a “T” symbol rather than a folder, and a brief excerpt of the text.

The standard Mac keyboard selection modifiers are available in the outline view.  Use the Shift key to extend a range when clicking, or the Command key to individually select or deselect items.  The up and down arrow keys on the keyboard can also navigate the outline view selection.

The buttons below the outline view provide functions to add, delete, duplicate, group and edit elements.

The outline view is also used to import data, and allows the user to control where the imported data will be placed in the document structure according to the drop location.

Some of the drag-and-drop operations supported by the outline view to import data are:

- Drag-and-drop outline view elements from one macSVG document window to another.
- Drag-and-drop SVG URLs from Safari’s location window to download and import the document.
- Paste SVG XML document fragment text from the clipboard into the document.
- Drag-and-drop SVG text from a text editor into the document.

### Right-click menu

*New in macSVG 1.3.* Right-click a row for Cut, Copy, Paste, Duplicate, Group, Delete and Element Documentation.

### Finding elements

*New in the [macSVG 2.0 test version](/prerelease/).* Choose **Edit > Find > Find…** to show a search field above the outline. Type a part of the element's name or of its attributes, such as `rect` or an id. macSVG selects the first element that matches while you type.

- **Edit > Find > Find Next** goes to the next match.
- Escape closes the search field. The element that was found stays selected.

### Locking elements

*New in the [macSVG 2.0 test version](/prerelease/).* Click the padlock checkbox of a row to lock that element, with everything in it. This is useful for a background, for example:

- You can select a locked element, on the canvas or in the outline. It then has a selection box, but no handles.
- Dragging, attributes, plug-ins, Delete and AI apps cannot change it. macSVG says that it is locked.
- The drawing tools draw over a locked element as usual.
- Click the padlock checkbox again to unlock it.

Lock and Unlock can be undone. The lock is saved in the file as `data-locked="true"`, which other apps ignore. macSVG also respects a lock made in Inkscape.

### Jumping to referenced elements

*New in macSVG 1.3.* Many attributes refer to another element by its id, as in this example:

```xml
<use id="image1" xlink:href="#mona" filter="url(#sepia)" />
```

Right-click that element and choose “Go to #mona” or “Go to #sepia”. The outline opens to the referenced element and selects it. The commands are in the right-click menu of:

- the outline view: all of the element’s references, or only one attribute’s on an attribute row;
- the [drawing](/user-guide/macsvg-user-interface/macsvg-webview/#right-click-menu): the references of the clicked element and of the groups around it;
- the [attributes table](/user-guide/macsvg-user-interface/svg-attributes-and-editors/): the reference in the clicked row.

In the outline:

<img src="/wordpress/wp-content/uploads/2016/12/outline_jump_menu.png" width="506" height="475" alt="The outline's right-click menu on a use element, with Go to #mona and Go to #sepia" />

In the drawing:

<img src="/wordpress/wp-content/uploads/2016/12/webview_jump_menu.png" width="527" height="484" alt="The drawing's right-click menu with Go to #mona and Go to #sepia" />

In the attributes table, after right-clicking the “filter” row:

<img src="/wordpress/wp-content/uploads/2016/12/attributes_jump_menu.png" width="282" height="203" alt="The attributes table's right-click menu with Go to #sepia" />

References are found in `href` and `xlink:href` (written `#id`), in `url(#id)` values such as fill, stroke, filter, clip-path, mask, markers and `style`, and in animation timing such as `begin="fade.end"`. A command is listed only when an element with that id exists. `url(#id)` is not valid in `href`; macSVG still offers the jump, and the menu item gives the correct form.

### Managing SVG document structure in the outline view

An important feature of the outline view is the ability to move elements to different locations within the document by using drag-and-drop operations with the mouse or trackpad.  This is especially important when the elements are overlapping, since the order of the elements will determine which elements get drawn over other elements.

In this example, note that the elements at the end of the document are drawn in front of the previous elements.  The “green_polygon” is the last element in the outline, so it is the frontmost element in the web view –

<img src="/wordpress/wp-content/uploads/2016/12/element-order-1.png" width="800" height="302" alt="element-order-1" />

After switching the positions of the “orange_circle” and “green_polygon” elements, the orange circle is now the last element in the outline structure, and the frontmost element in the web view –

<img src="/wordpress/wp-content/uploads/2016/12/element-order-2.png" width="800" height="302" alt="element-order-2" />

Long story short – the items at the end of a SVG document will be superimposed over the previous items.

### Drag-and-drop usage tips

The outline view will display an insertion point when items are dragged into the view, and it is helpful to verify that the cursor is at the correct row and level of indentation before releasing the mouse button for the drop.  It might take a little practice.

macSVG attempts to enforce some rules about moving and dropping elements, but sometimes it gets the rules wrong and a valid attempted drop will fail.  In that case, repeat the drag-and-drop operation while pressing the Option key on the keyboard.  That will override the rules checking.  Using the Option key during drag-and-drop operations can be especially useful when moving multiple elements.

To turn the rules checking off for the document window, uncheck “Validate Element Placement with SVG DTD Rules” on the Selection tab of the tool settings. The checkbox is not saved: the rules are on again in the next window that you open.

The Option key does not override a lock. To drop an element into a locked group, click its padlock checkbox to unlock it first.
