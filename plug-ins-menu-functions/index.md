---
layout: default
title: "Plug-Ins Menu Functions"
permalink: /plug-ins-menu-functions/
---

The Plug-Ins menu contains tools that create new elements or change the coordinates of existing ones. Choose a command, set its options in the dialog, then click the button that applies it, or click Cancel.

**In macSVG 2.0 beta 7,** the [JavaScript utilities](/user-guide/javascript-utilities/) Pie Chart and Bezier Circle replace the Pie Chart Generator and the Bezier Circle Path Generator, and Edit Multiple Elements does what Convert Selected Paths did. The three plug-ins are described here for macSVG 1.9 and earlier.

| Command | What it does |
|---|---|
| [Pie Chart Generator](#pie-chart-generator) | Draws a pie chart from a list of numbers (until version 1.9) |
| [Convert Selected Paths](#convert-selected-paths) | Rewrites path data in absolute coordinates (until version 1.9) |
| [Transform Elements Base Coordinates](#transform-elements-base-coordinates) | Moves, scales or rotates elements by changing their coordinates |
| [Bezier Circle Path Generator](#bezier-circle-path-generator) | Draws a circle as a path made of Bezier curves (until version 1.9) |
| [Path Text Generator](#path-text-generator) | Converts text to path outlines |
| [Polygon Generator](#polygon-generator) | Creates polygons, stars, gears and other shapes (in version 1.3 and later) |

## Pie Chart Generator

*Until macSVG 1.9. Later: the [Pie Chart utility](/user-guide/javascript-utilities/#information).*

<img src="/assets/images/plugins/pie-chart-generator.jpg" width="452" height="256" alt="Pie Chart Generator dialog">

1. Enter the values, separated by commas, spaces, semicolons or line breaks.
2. Set the center (X and Y) and the radius.
3. Click “Generate Pie Chart”.

The chart is a group (`<g id="pieChart">`) containing one \<path\> element for each value. Each slice is sized in proportion to its share of the total. The slices start at the three o’clock position and run clockwise.

- Values that are zero, negative or not numbers are ignored.
- Slices are colored red, green and blue in turn, so with four values the first and last slices are both red. Each has a thin black outline. Change the `fill` and `stroke` attributes to restyle them.

## Convert Selected Paths

*Until macSVG 1.9. Later: the [Edit Multiple Elements utility](/user-guide/javascript-utilities/#editing-utilities).*

<img src="/assets/images/plugins/convert-selected-paths.jpg" width="327" height="167" alt="Convert Selected Paths dialog">

1. Select one or more \<path\> elements.
2. Choose “Convert to Absolute Coordinates”, currently the only conversion offered.
3. Click “Apply”.

Path commands written in lower case give positions relative to the previous point. This command rewrites them as upper case commands with absolute positions. The shape is unchanged, and the numbers become easier to read and edit. Other selected elements are left alone.

For further path conversions, see the [\<path\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/path-element-editor/).

## Transform Elements Base Coordinates

<img src="/assets/images/plugins/transform-elements.jpg" width="327" height="315" alt="Transform Elements Base Coordinates dialog">

This command changes the coordinate attributes of the selected elements, such as `x`, `cx`, `points` or `d`. It does not add a `transform` attribute. To add or edit transforms instead, use the [transform Attribute Editor](/user-guide/macsvg-user-interface/plug-in-editors/transform-attribute-editor/).

1. Select the elements. To include the contents of a group, expand the group in the document outline before selecting it.
2. Choose the operation: Translate, Scale or Rotate.
3. Enter the values and click “Apply”.

| Operation | Values | Elements changed |
|---|---|---|
| Translate | Distances in x and y | path, rect, circle, ellipse, line, polyline, polygon, text, image, foreignObject |
| Scale | Factors for x and y (1.0 means no change) | path, rect, circle, ellipse, line, polyline, polygon, text, image, foreignObject |
| Rotate | Center of rotation and angle in degrees | path, rect, circle, ellipse, line, polyline, polygon |

- **Scale** is measured from the document's origin (0, 0), so scaled elements also move. The x factor is applied to `stroke-width`, to a text element's `font-size`, and to a circle's radius.
- **Rotate** proposes the center of the selected elements. It converts \<rect\> and \<ellipse\> elements to \<path\> elements, and does not rotate text or images.

**In macSVG 1.2:** Translate can distort paths that contain elliptical arcs or relative (lower case) commands. This is fixed in the macSVG source code for later versions. In 1.2, choose Undo if a shape changes unexpectedly, and move such paths with the arrow tool or a `transform` attribute instead.

## Bezier Circle Path Generator

*Until macSVG 1.9. Later: the [Bezier Circle utility](/user-guide/javascript-utilities/#mathematical-shapes).*

<img src="/assets/images/plugins/bezier-circle-path-generator.jpg" width="391" height="223" alt="Bezier Circle Path Generator dialog">

1. Set the center (X and Y) and the radius.
2. Set the number of segments. The default is 4.
3. Click “Generate Bezier Circle Path”.

The result is a \<path\> element made of cubic Bezier curves, with a black outline and no fill. Unlike a \<circle\> element, its points and curves can be edited individually, which makes it a useful starting shape for [path shape animation](/user-guide/macsvg-user-interface/plug-in-editors/path-element-shape-animation-editor/). Four segments give an accurate circle; use four or more.

## Path Text Generator

<img src="/assets/images/plugins/path-text-generator.jpg" width="572" height="513" alt="Path Text Generator dialog">

1. Enter the text.
2. Choose a font. The tabs offer fonts from the “Browser” list, from “Google” web fonts, and fonts added with “Import”. The preview shows the result.
3. Set the font size and the origin, which is the position of the start of the text's baseline.
4. Choose “Single Path” or “One Path Per Character”.
5. Click “Generate path”.

Paths are also the way to animate many pieces of text at once. Rotating many `<text>` elements every frame can make the web view stall, and paths do not. See [Many rotating text elements](/user-guide/animation-and-special-effects/#many-rotating-text-elements).

The text becomes path outlines inside a group (`<g id="textToPathGroup">`): either one \<path\> element for the whole text, or one for each character, which lets you style or animate the characters separately. The paths are filled black with no stroke.

The outlines look the same on every computer, without needing the font. They can no longer be edited as text, so use a [\<text\> element](/user-guide/svg-text-and-font-elements/) when the words may change or should be searchable.

## Polygon Generator

*New in macSVG 1.3.*

1. Choose a shape.
2. Set its size fields, which change with the shape, then the center, rotation, fill, stroke and stroke width.
3. Click “Generate”. The center starts in the middle of the canvas, and Undo removes the new shape.

| Shape | Settings | Creates |
|---|---|---|
| Polygon | Sides (3 to 360), radius | `<polygon>` |
| Star | Points (3 to 360), radius, inner radius | `<polygon>` |
| Gear | Teeth, outer, root and hole radius | `<path>` |
| Spiral | Turns, outer and start radius | Open `<path>` with no fill |
| Hexagon Grid | Columns, rows, cell radius, gap (up to 2500 hexagons) | Group of polygons |
| Arrow, Double Arrow | Length, head length, shaft width, head width | `<polygon>` |
| Cross | Radius, arm width | `<polygon>` |
| Heart | Width, height | `<path>` |

*New in macSVG 2.0 beta 7.* Below the preview, macSVG shows how many path commands or points the shape has.

## Where new elements are placed

The generators add new elements in or near the group that holds the selected element. With nothing selected, new elements are added at the end of the document.
