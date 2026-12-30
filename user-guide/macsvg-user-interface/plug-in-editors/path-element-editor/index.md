---
layout: default
title: "<path> Element Editor"
permalink: /user-guide/macsvg-user-interface/plug-in-editors/path-element-editor/
---

The \<path\> Element Editor contains several controls for creating and editing SVG path elements.  It supports all of the SVG path segment types, such as lines, curves and arcs.

The panel contains three tabs: Drawing, Segments and Functions.

### Path Drawing

When the path tool is selected in the SVG tools palette, the path Element Editor will be displayed.  The Drawing tab contains the controls for setting the path segment types, and each segment can use a different type.  The path segment types are:

- Move To
- Line To
- Horizontal Line
- Vertical Line
- Cubic Curve
- Smooth Cubic Curve
- Quadratic Curve
- Smooth Quadratic Curve
- Elliptical Arc
- Close Path

When a \<path\> element is created and a new path segment is ready to be drawn in the web view, the path segment type will be determined by the current setting of the “Segment:” menu.  In this example, the next drawn path segment will be a cubic curve segment:

<img src="/wordpress/wp-content/uploads/2016/12/path_element_editor_drawing.png" width="342" height="585" alt="path_element_editor_drawing" />

The current path segment can be changed by clicking on the “Segment:” menu in the “Drawing” panel.

<img src="/wordpress/wp-content/uploads/2017/01/page_element_segment_popup.png" width="290" height="403" alt="page_element_segment_popup" />

SVG path segments can be represented with absolute or relative coordinates.  Set a checkmark in the “Relative Path Coordinates” checkbox to draw a segment with relative coordinates.

The “Close Path Automatically” option is not currently implemented.

The “Curve Segment Continuity” checkbox is used when drawing and editing cubic curves to automatically draw smooth curves.  This option is enabled by default.  If you need to draw or edit a cubic curve segment to make a sharp angle or different curve shape, remove the checkmark for this option.

### Path Segments

The Segments tab of the path Element Editor shows a table of the path segments contained in the “d” attribute in the path element.

<img src="/wordpress/wp-content/uploads/2016/12/path_element_editor_segments.png" width="342" height="585" alt="path_element_editor_segments" />

Click the “Edit” or “Add” button to edit an existing path segment or insert a new segment.  This popover window will appear to edit the values for the segment.  Click the “Apply” button to modify the values in the segment.

<img src="/wordpress/wp-content/uploads/2016/12/path_element_editor_segments_edit.png" width="460" height="262" alt="path_element_editor_segments_edit" />

In the 2.0 test version, “Edit”, “Delete” and “Subdivide” are dimmed until you select a segment. “Add” is always available. Without a selection, it adds the new segment at the end of the path.

The “Subdivide” button will divide a selected path segment into two separate segments of equal length (in most cases).

The Segments tab includes an option to highlight the segment currently highlighted in the table.  Set the “Highlight selected segment” checkbox to enable this option (in version 1.3 and later, it starts checked and remembers your choice).  The highlighted segment will be displayed with the specified color and stroke-width.  In this example, the third path segment – a cubic curve – is highlighted with a bold red line, and an arrow marker indicating the direction of the path:

<img src="/wordpress/wp-content/uploads/2016/12/path_element_editor_segments_highlight.png" width="300" height="216" alt="path_element_editor_segments_highlight" />

### Path Functions

The Path Element Functions menu contains several useful commands for managing path data for the selected \<path\> element.  The available commands are listed below.

<img src="/wordpress/wp-content/uploads/2016/12/path_element_editor_functions.png" width="342" height="345" alt="path_element_editor_functions" />

Choose a function, set any options shown below the menu, then perform it.

**Converting and rearranging**

- Convert to Absolute Coordinates
- Convert to Relative Coordinates (new in 1.3): every command after the opening move becomes relative
- Convert Curves to Absolute Cubic Bezier
- Convert Path to Absolute Cubic Bezier (except elliptical arcs)
- Scale Path Coordinates
- Rotate Path Coordinates
- Reverse Path
- Flip Path Horizontally
- Flip Path Vertically
- Mirror Path Horizontally
- Mirror Path Vertically
- Rotate Path Segments Left and Right: move the segments one place earlier or later in the path

These functions operate on the base coordinate data in the path element’s “d” attribute.  No transform attributes are added to the path element.

### Functions added in macSVG 1.3

| Function | What it does |
|---|---|
| Join Paths | Adds the path chosen in “Join with” to this one. Where one starts where the other ends, they usually become one continuous line. Refused if the two have different transforms, or if removing the other path would lose child elements or break a reference. |
| Split Path | Starts a second path at the segment selected in the Segments table. |
| Close Path | Closes the last subpath without moving any point. |
| Radial Duplicate Path | Places copies around a center, over a sweep angle. |
| Linear Duplicate Path | Places copies in a line, with a direction and spacing. You can pick where the next copy goes on the canvas. |
| Transform Path Points | Translates, scales, rotates or skews the path data, or applies the path's `transform` attribute to its points (stroke width is not rescaled). |
| Multi-Vertex Select | Click points or drag a box on the canvas. Perform it again to finish. |
| Transform Selected Path Points | Translates, scales, rotates or skews the points selected with Multi-Vertex Select. |
| Use Path in Clip-Path | Clips the chosen element to the shape of this path. |
| Use Path in AnimateMotion | Moves the chosen element along this path, for a set number of seconds. |

The duplicate functions can make separate paths, `<use>` references to the original, or one combined path.

For Rotate, Scale and Skew of path points, you can enter a center, or leave it empty to use the center of the affected points. “Set center on canvas” picks it with a click, snapping to nearby points, and a crosshair shows the center that will be used.

For more information about using the path Element editor, see these pages:

[\<path\> Element Shape Animation Editor](/user-guide/macsvg-user-interface/plug-in-editors/path-element-shape-animation-editor/)

[SVG \<path\> Element](/user-guide/svg-path-elements/)
