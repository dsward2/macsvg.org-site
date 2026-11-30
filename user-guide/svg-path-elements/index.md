---
layout: default
title: "SVG <path> Elements"
permalink: /user-guide/svg-path-elements/
---

macSVG supports the interactive creation and editing of SVG \<path\> elements in the web view, and with several plug-in editor panels.  A path can be used to draw a shape, but is also useful for several other SVG features, such as aligning text on a path, used with an \<animate\> element for path shape morphing, used as a motion path with the \<animateMotion\> element, as a clipping boundary for elements and images,

The path Element Editor contains controls to edit each segment of the path, so it is possible to create a path that contains several different kinds of segments, as shown in this SVG document:

![path_segments](/wordpress/wp-content/uploads/2016/12/path_segments.svg)

(The “Close Path” segment type is not shown in the example, and the “Freehand” segment is actually a SVG Quadratic Curve.)

This video demonstrates drawing a \<path\> element based on cubic curve segments into the web view:

<video width="662" height="420" loop autoplay preload="metadata" controls="controls"><source type="video/mp4" src="/wordpress/wp-content/uploads/2017/01/path_element_drawing.mp4">[https://macsvg.org/wordpress/wp-content/uploads/2017/01/path_element_drawing.mp4](/wordpress/wp-content/uploads/2017/01/path_element_drawing.mp4)</video>

 

While drawing the SVG path segments, the segment kind can be modified with a pop-up menu:

<img src="/wordpress/wp-content/uploads/2017/01/page_element_segment_popup.png" width="290" height="403" alt="page_element_segment_popup" />

After a path element is created, it can be edited in the web view by selecting the Crosshair Cursor tool.

The path segments can also be viewed and edited in a table view:

<img src="/wordpress/wp-content/uploads/2016/12/path_element_editor_segments.png" width="361" height="404" alt="path_element_editor_segments" />

For more information about creating and editing SVG paths, see the [\<path\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/path-element-editor/) page.

For information about using paths for shape animation, see the [\<path\> Element Shape Animation Editor](/user-guide/macsvg-user-interface/plug-in-editors/path-element-shape-animation-editor/) page.

The path element can be used with some other plug-in editors, such as the [\<animate\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/animate-element-editor/) and the [\<animateMotion\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/animatemotion-element-editor/).
