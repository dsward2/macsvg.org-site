---
layout: default
title: "transform Attribute Editor"
permalink: /user-guide/macsvg-user-interface/plug-in-editors/transform-attribute-editor/
---

The transform Attribute Editor is used to edit the “transform” attribute of an element like \<rect\> or \<text\>.  The transform attribute adds basic operations to an element like translation, scaling and rotation.  (For animating the transform values, the \<animateTransform\> element is used separately.  See the [animateTransform Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/animatetransform-element-editor/) for more information.)

Five icons in the transform Attribute Editor create new transform operations: translate, rotate, skewX, skewY and scale.  The editor also contains a table of transform operations, where the transform operations can be added, deleted, and reordered.

This animation, made in macSVG, shows a shape being transformed one operation at a time, as each operation is added to the list and to the element’s `transform` attribute:

<img src="/wordpress/wp-content/uploads/2026/12/transform-attribute-editor.svg" width="480" height="360" alt="Animation of translate, rotate, skewX and scale operations being added to a shape’s transform attribute" style="max-width:100%;height:auto" />

The order of the operations matters. macSVG 1.3 adds a new operation next to the selected one and shows the icons in the order translate, scale, rotate, skewX, skewY. macSVG 1.3.1 and later place new operations in the order translate, rotate, skew, scale, and show the icons in that order.

Click one of the transform icons to add a new transform operation to the table.  The highlighted row in the table indicates the current selection.

<img src="/wordpress/wp-content/uploads/2016/12/transform_attribute_editor.png" width="342" height="585" alt="transform_attribute_editor" />

When a transform operation is selected in the table, the mouse can be used to interactively edit the transform values in the web view.  In order to transfer control of the mouse to the transform Attribute Editor, select the Plug-in Tool in the SVG tools palette:

<img src="/wordpress/wp-content/uploads/2016/12/plugin_cursor.png" width="138" height="115" alt="plugin_cursor" />

*New in macSVG 1.3.* The tool palette also has a Transform tool. With an element selected, it opens this editor and gives it the mouse in one step, adding a `transform` attribute if needed. It selects an existing operation of the chosen kind instead of adding another.

This video demonstrates adding three transform operations to an ellipse element – rotate, translate and scale.  In this example, the rotate and translate settings are made with the mouse, and the scale setting is made by entering values into text fields.

 

<video width="638" height="292" loop autoplay preload="metadata" controls="controls"><source type="video/mp4" src="/wordpress/wp-content/uploads/2017/01/transform_attribute_editor.mp4"></video>

 

The video also demonstrates the deletion of the transform operations, and the ellipse returns back to its original position.

When the Plug-in Tool is selected the cursor will be a pointing finger in the SVG tools palette.  Clicking on a transform icon will automatically switch the cursor to use the mouse in the web view.

For the rotate operation, the rotation point is automatically set to the center coordinates for the object at the time the rotate operation is created.  The mouse can then be used to click-and-drag the red handles to set to rotation interactively.

*New in the [macSVG 2.0 test version](/prerelease/).* For a `matrix(a b c d e f)` operation, the editor shows a small grid with its six numbers. Click a number to change it.
