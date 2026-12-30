---
layout: default
title: "SVG Tools and Elements"
permalink: /user-guide/macsvg-user-interface/tools-and-elements/
---

The Tools and Elements panel in macSVG provide several modes for adding elements to the SVG document.

The panel contains two tabs, labeled “Tools” and “Elements”.  Click on the tabs to select one of these views – the SVG tool palette, or the SVG elements list.

<img src="/wordpress/wp-content/uploads/2016/12/macsvg-tools-and-elements.png" width="614" height="228" alt="macsvg-tools-and-elements" />

The tools palette contains buttons for drawing new SVG elements into the web view, and buttons for selecting an editing mode for existing elements.

### The SVG Tools Palette

The SVG tool palette contains three buttons for cursor selection and nine for drawing SVG shapes in the web view. Version 1.3 and later have four more: magnifier, hand, freehand and transform. In the 2.0 test version, the third row is text, image, freehand and path, and the fourth row is magnifier, hand, plugin and transform.

The palette also contains controls for setting the stroke width, and the stroke and fill colors, for drawing new elements in the web view.

#### The arrow cursor, crosshair cursor and plugin-cursor

<img src="/wordpress/wp-content/uploads/2016/12/arrow_cursor.png" width="138" height="115" alt="arrow_cursor" />  <img src="/wordpress/wp-content/uploads/2016/12/crosshair_cursor.png" width="138" height="115" alt="crosshair_cursor" /> <img src="/wordpress/wp-content/uploads/2016/12/plugin_cursor.png" width="138" height="115" alt="plugin_cursor" />

See the [macSVG WebView](/user-guide/macsvg-user-interface/macsvg-webview/) section for details about using these cursor tools.

#### The rect, circle and ellipse element tools

<img src="/wordpress/wp-content/uploads/2016/12/rect_tool.png" width="138" height="115" alt="rect_tool" /> <img src="/wordpress/wp-content/uploads/2016/12/circle_tool.png" width="138" height="115" alt="circle_tool" /> <img src="/wordpress/wp-content/uploads/2016/12/ellipse_tool.png" width="138" height="115" alt="ellipse_tool" />

These tools allow new elements to be drawn into the web view with click-and-drag operations.  The initial click sets the top-left rectangular origin of the object, and dragging sets the location of the bottom-right location.

After a rect, circle or ellipse element is drawn in the web view, it can be edited with the arrow cursor to be resized or moved.

#### The polyline and polygon element tools

<img src="/wordpress/wp-content/uploads/2016/12/polyline_tool.png" width="138" height="115" alt="polyline_tool" /> <img src="/wordpress/wp-content/uploads/2016/12/polygon_tool.png" width="138" height="115" alt="polygon_tool" />

The polyline and polygon tools can draw those elements with a series of clicks in the web view.  The final point can be set by double-clicking the mouse – or pressing the “esc” key on the keyboard after setting the final point.

After a rect, circle or ellipse element is drawn in the web view, it can be edited with the arrow cursor to move the element, or with the crosshair cursor to move the individual points.

#### The line element tool

<img src="/wordpress/wp-content/uploads/2016/12/line_tool.png" width="138" height="115" alt="line_tool" />

The line tool draws in the web view with a click-and-drag operation.  The initial click sets the initial point for the line, then drag-and-release to set the location of the second point.

After a line element is drawn in the web view, it can be edited with the arrow cursor to move the element, or with the crosshair cursor to move the individual points.

#### The text element tool

<img src="/wordpress/wp-content/uploads/2016/12/text_tool.png" width="138" height="115" alt="text_tool" />

The text tool is used to compose and place text in the web view.  See the [SVG Text and Font Elements](/user-guide/svg-text-and-font-elements/) section for more information about using this tool.

#### The image element tool

<img src="/wordpress/wp-content/uploads/2016/12/image_tool.png" width="139" height="115" alt="image_tool" />

The image tool is used to place images in the web view.  See the [SVG Image Elements](/user-guide/svg-image-elements/) section for more information about using this tool,

#### The path element tool

<img src="/wordpress/wp-content/uploads/2016/12/path_tool.png" width="138" height="115" alt="path_tool" />

The path tool is used to draw path segments in the web view.  See the [SVG Path Elements](/user-guide/svg-path-elements/) section for more information about using this tool

#### The magnifier, hand, freehand and transform tools

*New in macSVG 1.3.*

- **Magnifier:** click the drawing to zoom in 2x at the pointer. Option-click to zoom out.
- **Hand:** drag to move the view around a drawing that is larger than the window. The magnifier and hand tools change the view only; they never select or edit elements.
- **Freehand:** drag to draw, and release to create a smooth \<path\> element made of cubic Bezier curves. It uses the current stroke color and width, with no fill. A click without dragging draws nothing.
- **Transform:** select an element, then click this tool to edit its `transform` attribute with the mouse in the [transform Attribute Editor](/user-guide/macsvg-user-interface/plug-in-editors/transform-attribute-editor/). Click the active tool again to cycle through translate, scale, rotate, skewX and skewY; the icon shows the current one.

### The SVG Elements List

The SVG Elements List is a list of all valid SVG elements that can be inserted into an SVG document.

An item in this list can be inserted into an SVG document by a drag-and-drop operation from the list into the SVG document outline view.

An additional way to insert an element from this list is by clicking the “+” button at the bottom of the SVG document outline view.  The current selection in the outline view will act as the insertion point for the new element.

This video demonstrates both methods for inserting an element from the Elements list into a SVG document:

<video width="286" height="580" loop autoplay preload="auto" controls="controls"><source type="video/mp4" src="/wordpress/wp-content/uploads/2016/12/element-drag-and-drop.mp4"></video>

 

To access the official SVG documentation for any element, select the element in the list, then click the “Help” button.
