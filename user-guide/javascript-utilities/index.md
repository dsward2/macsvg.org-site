---
layout: default
title: "JavaScript Utilities"
permalink: /user-guide/javascript-utilities/
---

# JavaScript Utilities

*New in macSVG 1.5.*

**Utilities > Utility Scripts…** opens a window for JavaScript utilities: small programs, written in JavaScript, that change the whole document or the selected elements. macSVG includes a set of them, which are also in the Utilities menu, and you can write your own in the window.

- [Editing utilities](#editing-utilities)
- [Artwork generators](#artwork-generators)
- [Preview and sliders](#preview-and-sliders)
- [The Utilities window](#the-utilities-window)
- [How a utility runs](#how-a-utility-runs)
- [The utility file](#the-utility-file)
- [The macsvg helper functions](#the-macsvg-helper-functions)
- [Example](#example)

## Editing utilities

Choose a utility from the menu, set its options in the sheet, and click Run. Each utility is one step of Undo, and a utility that has nothing to change says so.

- **Crop to Contents.** Sets the `viewBox`, `width` and `height` of the \<svg\> element to the bounds of the visible shapes, text and images, including half of each stroke width. Options: a margin, and using only the selected elements.
- **Round Numbers.** Rounds the numbers in path data, points, transforms, the `viewBox` and the position, size and stroke attributes to a chosen number of decimals, to make files smaller.
- **Align and Distribute.** Aligns the selected elements by their left, right, top or bottom edges or their centers, or spaces three or more of them evenly across or down. Each element is moved with a `transform`.
- **Transform Around Center.** Scales (percent), rotates (degrees) and optionally flips the selection, or the whole drawing, about the center of its bounds.
- **Randomize Colors.** Gives each shape a random fill, stroke or both. Saturation and lightness keep the colors in range, and the same seed always gives the same colors.
- **Duplicate in Grid.** Copies the selected elements into columns and rows with a horizontal and vertical gap. The copies get new unique ids.
- **Duplicate Around Circle.** *New in macSVG 1.9.* Copies the selected elements around a circle, for petals, spokes or the marks of a clock. Options: the number, the radius, where on the circle the original is, how many degrees to fill, and whether the copies turn.
- **Scale Document.** *New in macSVG 1.9.* Makes the whole drawing and its canvas larger or smaller, by percent or to a new width. It can change only the size the drawing is shown at, or the coordinates too.
- **Clean Up Attributes.** *New in macSVG 1.9.* Deletes empty attributes and attributes that only repeat SVG's defaults, such as `fill-opacity="1"`. The drawing looks the same: an attribute stays if a group, a style rule, an animation or a \<use\> element could make it matter.
- **Convert Shapes to Paths.** Replaces rect, circle, ellipse, line, polyline and polygon elements with paths that draw the same shape, in the same place in the document and with the same id, style and transform. Shapes whose size or position is animated are left alone.
- **Merge Paths.** *New in macSVG 1.9.* Puts the selected paths into one path element without changing their outlines. The lowest path keeps its place, id and look, and the others are deleted. An option cuts holes where the paths overlap. To join the areas themselves, use Combine Shapes.
- **Combine Shapes.** *New in macSVG 1.9.* Makes one path from the filled areas of the selected shapes. **Unite** joins them, **Subtract** cuts all the others out of the lowest one, **Intersect** keeps the area they all share, and **Exclude** the area without the overlaps. Curves stay curves. The width of strokes does not count, and text cannot be combined.
- **Remove Unused IDs.** Deletes `id` attributes that nothing refers to through `url(#id)`, `href`, a style rule or animation timing. It stops with a message if the document has scripts, which might use the ids, unless you allow it.
- **Edit Multiple Elements.** *New in macSVG 2.0 beta 7.* Does the same to every selected element, or to the whole drawing: moves, scales, rotates or flips them, each around its own center, all together, or around a point. It can change the coordinates or the `transform` attribute. For paths, it also converts to absolute or relative coordinates or to cubic Bezier curves, reverses the direction, or adds a mirror image to the end of the path.

## Artwork generators

Most of these are new in macSVG 2.0 beta 7. Each adds new elements to the drawing. Many sizes are in percent of the page, so the result fits a drawing of any size.

<img src="/wordpress/wp-content/uploads/2027/01/utility_generators.png" width="872" height="744" alt="Examples from sixteen generators, such as a badge, a border of hearts, a tree, a chart, a gauge, a QR code, a calendar and gears" />

Several generators have a **Seed**. Each number gives another picture, and the same number always gives the same one.

### Backgrounds and patterns

- **Pattern Generator.** Fills the selected shapes with a repeating pattern: dots, stripes, a grid, a checkerboard, bricks, hexagons, waves or crosshatching. With nothing selected, it adds a rectangle with the pattern behind the drawing.
- **Blob and Wave Generator.** Adds a blob, a wave along one edge of the page, or a cloud, with one or more layers. The ends of a wave meet, so it can be repeated side by side.
- **Sky Background.** Goes from the sky at the top to the ground at the bottom: eight skies, from a clear day to night, and six kinds of ground. The colors can be changed later in the [gradient editor](/user-guide/macsvg-user-interface/plug-in-editors/color-attribute-editor/).
- **Mosaics and Mazes.** Fills the page or the selected shapes with seeds in the spiral of a sunflower, with cells like those of a leaf, or with a mosaic of triangles. It also draws mazes with exactly one way through, and can show that way.

### Decoration

- **Badges and Banners.** Adds a starburst, seal, shield, rosette, ribbon or speech bubble with text that is made to fit. Put `|` between the lines of a text. **Open Badge** makes the picture for a digital badge; the service that issues the badge adds the data of the person who earned it.
- **Borders and Frames.** Draws a border around the page from your selected elements, or from one of twelve designs such as dots, hearts, leaves, waves or a Greek key. Repeated pieces all show the first one, so a change to it shows everywhere.
- **Kaleidoscope and Mandala.** Repeats the selected elements, or the whole drawing, around a center. Kaleidoscope cuts out a wedge and mirrors it again and again. Mandala turns whole copies, in one or more rings. You can go on drawing in the first part, and the others follow. It can also turn slowly.

### Mathematical shapes

- **Spirograph.** Adds a path drawn like a spirograph: a pen on a small gear that rolls inside or outside a fixed ring. Options: inside or outside, the ring radius (R), the gear radius (r), the pen distance from the gear's center (d), the size as a percent of the document, and the stroke color and width. Whole-number radii with no common factor, such as 105 and 44, give the most petals.
- **Math Curves.** Draws a Lissajous curve, a rose, a superformula shape, a spiral, a heart or a butterfly as one smooth path. With more than one copy, smaller and turned copies go inside the first one.
- **Fractals.** Draws a Koch snowflake, a dragon or Hilbert curve, a Sierpinski triangle or carpet, or a branching tree. Each step adds finer detail and makes the path several times longer.
- **Bezier Circle.** Adds a circle made of curves. Unlike a \<circle\> element it is a path, so you can move its points or [animate its shape](/user-guide/macsvg-user-interface/plug-in-editors/path-element-shape-animation-editor/). Use more than four segments to have more points to edit.

### Information

- **Charts.** Adds a chart with columns, bars, lines or areas. Separate values with commas, and series with semicolons: `North: 12, 15, 9; South: 8, 11, 14`. Leave a place empty where a value is missing.
- **Pie Chart.** Adds a group with one path for each value. The slices run clockwise from three o'clock, or from the angle you set. A hole makes it a donut chart.
- **Scales and Dials.** Adds a ruler, graph paper, a clock face or a gauge. Rulers and graph paper in centimeters or inches have their real size when the drawing is printed at 100 percent, with 96 pixels to an inch. The clock can run, starting at the time you set.
- **QR Codes and Barcodes.** Adds a QR code with a text, a web address or the access to a Wi-Fi network, or a barcode: Code 128, Code 39, EAN-13, EAN-8 or UPC-A. Try a finished code with a phone before you print it. Everyone who scans a Wi-Fi code can read its password. EAN and UPC codes are for numbers that were assigned to a book or product.
- **Calendars and Tables.** Adds the calendar of a month or a year, or a table. Mark days like this: `1, 14, 24-26`, or with a note: `14: Party`. In a table, commas separate the columns and semicolons the rows. The names of months and days follow the language you enter, such as `en`, `de` or `fr`.

### Animation

These use animation elements and no script, so they also play where a web page shows the drawing as a picture.

- **Loading Spinner.** Adds a turning or stretching ring, spokes, dots, bars or pulsing rings. All parts repeat after one cycle, so a [video or GIF](/user-guide/macsvg-user-interface/animation-timeline/#export-length) as long as one cycle repeats without a jump.
- **Motion Generator.** Adds rising bubbles, falling snow, twinkling stars, drifting dust, waves, or a train of gears that fit together. **Self-drawing lines** makes the selected shapes draw themselves.

## Preview and sliders

*New in macSVG 1.9.* Spirograph, Randomize Colors, Duplicate in Grid, Duplicate Around Circle, Transform Around Center, Combine Shapes, Scale Document and Clean Up Attributes show a live preview beside their options, and most have sliders for their numbers. In macSVG 2.0 beta 6 and later, all the built-in utilities have a preview. The preview follows a slider as you move it. Your drawing does not change until you click Run, and Cancel leaves it as it was.

<img src="/wordpress/wp-content/uploads/2026/12/utility_preview.png" width="792" height="522" alt="The options of the Spirograph utility, with sliders on the left and a preview of the pattern on gray on the right" />

- **Whole Drawing** shows your drawing with the changes in place.
- **Changes Only** shows just the elements that the utility adds or changes, on light gray. macSVG remembers your choice.
- You can type a value beyond the range of a slider.
- Messages from the utility appear under the preview. Animations are paused at the time shown in the document window, except in the utilities that make animations.
- *New in macSVG 2.0 beta 7.* Every number has stepper buttons, and only the options that matter for your choices are shown.

### Colors

*New in macSVG 2.0 beta 7.* A color option has a swatch beside its text field. Click it to choose the color in the color panel; the preview follows. You can still type a color, such as `red`, `#36c` or `rgb(51, 102, 204)`.

- An option with several colors, such as the series of a chart, has one swatch for each.
- The crossed-out circle beside some swatches sets the color to `none`.
- The color panel has an opacity slider. A see-through color is written in the field as `#rrggbbaa`. In the drawing it usually becomes a plain color with `fill-opacity` or `stroke-opacity`, which older programs understand too. The dark color of QR codes and barcodes has no opacity, because a faint code may not scan.

To use these in your own utility, see [Adding a preview and sliders](#adding-a-preview-and-sliders).

## The Utilities window

The list on the left shows every utility, the **Built-in** ones in the app and **Mine**, the `.js` files in your Utilities folder. It is read from the folders each time the window opens or comes forward, so there is no separate database: you can also add, rename or delete files in the folder with the Finder. The search field filters the list by name and description. A file that cannot be read as a utility stays in the list in red, marked **Error**, so you can open it and fix it.

Select a utility to see its description and, below it, one of two views:

- **Examples** *(new in macSVG 2.0 beta 7)* shows typical results, with the settings that made them. Utilities that change a drawing show it before and after.
- **Source** shows the code.

macSVG remembers which one you chose.

<img src="/wordpress/wp-content/uploads/2027/01/utility_examples.png" width="800" height="645" alt="The JavaScript Utilities window with the list of utilities on the left, and on the right an example of Transform Around Center before and after" />

The code editor has line numbers and syntax colors, and under it a line says whether the text is a valid utility, with the line number of an error. Built-in utilities are read only.

- **New…** asks for a name and creates a file from a template in your Utilities folder.
- **Duplicate** makes a copy with a new name, the way to start from a built-in utility.
- **Delete…** moves your file to the Trash. Built-in utilities cannot be deleted.
- **Show in Finder** reveals the file.
- **Revert** and **Save** (Command-S) discard or keep your edits to the code. You are asked about unsaved edits when you select another utility or close the window.
- **Run…** (or double-click a row) runs the text in the editor, saved or not, on the frontmost document window, after a sheet asks for its options. Each run is one step of Undo.
- **Guide** opens this page.
- **Done** closes the window (Escape does the same).

## How a utility runs

A utility does not edit your document directly. macSVG makes a copy of the document, removes its scripts and event handlers, and loads the copy into a hidden web view that is the same size as the document window. The utility runs there, where it can measure shapes with `getBBox()` and `getScreenCTM()` and read computed styles, and returns a list of changes. macSVG applies the changes to your document as one Undo step. Animations in the copy are paused at the time shown in the document window.

Because the utility sees a copy, the selection handles and other editing overlays are not in the way, and a utility that fails cannot leave the document half changed. macSVG cannot stop a utility that is running, so one with a loop that never ends freezes macSVG. Save your drawing before you try new code.

## The utility file

A utility file calls `macsvgUtility()` once, with an object:

```javascript
macsvgUtility({
    name: 'Menu title',               // required
    description: 'Shown in the sheet', // optional
    usesSelection: true,              // adds "Use only the selected elements"
    parameters: [                     // optional, one row in the sheet for each
        {name: 'margin', label: 'Margin', type: 'number', default: 0},
        {name: 'keep',   label: 'Keep it', type: 'boolean', default: true},
        {name: 'style',  label: 'Style', type: 'choice', options: ['a', 'b'], default: 'a'},
        {name: 'text',   label: 'Text', type: 'string', default: ''},
        {name: 'color',  label: 'Color', type: 'color', default: '#3366cc'}   // from 2.0 beta 7
    ],
    run: function (context) {
        // return {changes: [...], message: '...'}
    }
});
```

The `run` function receives a `context` object:

| Property | Meaning |
|---|---|
| `svg` | The root \<svg\> element of the copy. |
| `document` | The document of the copy. |
| `selectedIds` | The `macsvgid` values of the selected elements, or an empty array when the whole document is in scope. |
| `parameters` | The values from the sheet, by parameter name. |
| `time` | The animation time of the document window, in seconds. |
| `hasScripts` | `true` if the document had script elements. |

It returns an object with any of:

- `changes`: an array of `{target, set, remove}`. `target` is `'root'` for the \<svg\> element or an element's `macsvgid` attribute, `set` is an object of attribute names and new values, and `remove` is an array of attribute names to delete.
- `add`: an array of `{parent, svg}` that adds new elements. `parent` is `'root'` or a `macsvgid`, and `svg` is the text of one or more elements, such as `'<path d="M0,0 L10,10"/>'`. The elements are added at the end of the parent, and macSVG gives them ids and renames an id that is already used. To put them in front of an element in the file, and so behind it in the drawing, add `before` with the `macsvgid` of that element in the same parent. *(`before` is new in macSVG 2.0 beta 7.)*
- `replace`: an array of `{target, svg}` that replaces the element with that `macsvgid` by one new element. It keeps the old element's place in the document and, unless the new element has its own, its `id`.
- `delete`: *New in macSVG 1.9.* An array of `macsvgid` values of elements to delete, with everything inside them. The \<svg\> element cannot be deleted.
- `message`: text shown in an alert after the utility finishes.

If `run` throws an error, the message is shown and nothing is changed. Every element in the copy has a `macsvgid` attribute that macSVG added, and `macsvg.targetOf(element)` returns the right `target` for an element.

### Adding a preview and sliders

*New in macSVG 1.9.* Both are optional, and `run` stays the same:

```javascript
macsvgUtility({
    name: 'Set Corner Radius',
    description: 'Rounds the corners of the selected rectangles, or of all rectangles.',
    usesSelection: true,
    preview: true,                        // shows the result beside the options
    parameters: [
        {name: 'radius', label: 'Radius', type: 'number', default: 8,
            slider: [0, 50, 1]}           // from, to, step
    ],
    run: function (context) {
        var changes = macsvg.elementsInScope(context.selectedIds)
            .filter(function (element) { return element.localName === 'rect'; })
            .map(function (element) {
                return {target: macsvg.targetOf(element), set: {rx: context.parameters.radius}};
            });
        return {changes: changes, message: changes.length + ' rectangles changed.'};
    }
});
```

- `preview: true` runs the utility when the sheet opens and each time an option changes, on a copy of the drawing. Keep `run` quick, so that the preview can keep up. A loop that never ends freezes macSVG as soon as the sheet opens.
- `slider: [from, to, step]` adds a slider to a number. Without `step`, the slider has 100 steps. It does not limit what can be typed, so `run` should still check its values. A slider also works without a preview.

### More settings for parameters

*New in macSVG 2.0 beta 7.*

```javascript
    selectionLabel: 'Fill the selected shapes',  // instead of "Use only the selected elements"
    previewPlays: true,                          // the preview plays animations
    parameters: [
        {name: 'kind', label: 'Kind', type: 'choice', options: ['Dots', 'Stripes', 'Grid'], default: 'Dots'},
        {name: 'size', label: 'Dot size', type: 'number', default: 5, min: 1, max: 100,
            showIf: {kind: 'Dots'}},
        {name: 'width', label: 'Line width', type: 'number', default: 2, min: 0,
            showIf: {kind: ['Stripes', 'Grid']}},
        {name: 'color', label: 'Color', type: 'color', default: '#3366cc'},
        {name: 'back', label: 'Background (or none)', type: 'color', default: 'none', none: true},
        {name: 'paints', label: 'Colors', type: 'colors', default: '#4e79a7, #f28e2b, #59a14f'}
    ],
```

- `showIf` shows the parameter only when the parameters it names have that value, or one of the values in a list. `run` still gets the values of hidden parameters.
- `min` and `max` are the limits of the stepper buttons. They do not limit what can be typed.
- `type: 'color'` adds a swatch that opens the color panel. `none: true` adds a button for no color, and `alpha: false` leaves out the opacity. The value is the text in the field, so check it with `macsvg.isColor()`. In an older utility, a `'string'` parameter with a default such as `'#3366cc'` gets a swatch too.
- `type: 'colors'` adds a swatch for each color in a text, such as a list with commas.

### Adding examples

*New in macSVG 2.0 beta 7.* The `examples` list fills the Examples view of the Utilities window:

```javascript
    examples: [
        {title: 'Two shapes', parameters: {color: '#e15759'},
            drawing: '<circle cx="60" cy="75" r="40"/><rect x="115" y="40" width="70" height="70"/>'}
    ],
```

| Property | Meaning |
|---|---|
| `title` | The heading of the example. |
| `parameters` | Values by parameter name. The others have their defaults. |
| `drawing` | The elements the utility works on, or a whole \<svg\> element. Without it, the page is empty. |
| `size` | The page as `[width, height]`. Without it, 200 by 150. |
| `selected` | The ids of the selected elements, as a list. Without it, a utility with `usesSelection` gets all of them. |
| `before` | `false` hides the picture of the drawing before the change. |
| `show` | `'code'` shows the SVG code too, for changes that cannot be seen. |

All are optional. A utility without examples is shown once with its default settings. Examples run on drawings of their own, never on your document, and only while they are on the screen.

## The macsvg helper functions

| Function | Result |
|---|---|
| `macsvg.contentBounds(svg, {onlyIds})` | The bounds `{x, y, width, height}` of the visible drawing in the root element's user units, including half the stroke width, or `null`. |
| `macsvg.elementsInScope(ids)` | The elements with those `macsvgid` values and their children, or all elements if `ids` is empty. |
| `macsvg.allElements()` | Every element, in document order. |
| `macsvg.targetOf(element)` | The `target` string for the change list. |
| `macsvg.formatNumber(value)` | A number as text with at most 3 decimals and no trailing zeros. |
| `macsvg.parseLength(text)` | `{value, unit}` for text like `120px`, or `null`. |
| `macsvg.topLevelTargets(ids)` | The elements to move, scale or copy: the selected ones that are not inside another selected element, or, if `ids` is empty, the drawn children of the \<svg\> element. |
| `macsvg.prependTransform(element, text)` | A `transform` value with `text` in front of the element's own transform, so `text` is applied last. |
| `macsvg.offsetInParent(element, dx, dy)` | A distance in the root element's user units as `{x, y}` in the coordinates of the element's parent, for a `translate`. |
| `macsvg.pointInParent(element, x, y)` | A point in the root element's user units as `{x, y}` in the coordinates of the element's parent, for example the center of a `rotate`. |

### New elements and colors

*New in macSVG 2.0 beta 7.*

| Function | Result |
|---|---|
| `macsvg.pageBox()` | The page in user units, as `[x, y, width, height]`. |
| `macsvg.freeId(prefix, used)` | An id that the drawing does not have yet: `prefix` and a number. For several new elements, pass the same empty object as `used` each time. |
| `macsvg.groupOf(ids)` | The `parent` for a new element: the selected group, or the group around the first selected element, or `'root'`. |
| `macsvg.fillWith(ids, paintId, paint, prefix)` | Fills those elements with a new gradient or pattern, where `paint` is its SVG text and `paintId` its id. If `ids` is empty, it adds a rectangle behind the drawing, with an id made from `prefix`. Returns `{changes, add}` for the result, or `null` if nothing can be filled. |
| `macsvg.escapeAttribute(text)` | Text that is safe inside the double quotes of an attribute. |
| `macsvg.isColor(text)` | `true` if the text can be used as a fill, such as `red`, `#36c` or `none`. |
| `macsvg.colorParts(text)` | Red, green, blue and alpha of any color, each from 0 to 255, or `null` for `none`. |
| `macsvg.colorFromParts(parts)` | Such a list as `#rrggbb`, or as `#rrggbbaa` if it is see-through. |
| `macsvg.mixColors(first, second, share)` | A color between two such lists. A `share` of 0 gives the first and 1 the second. |
| `macsvg.splitAlpha(text)` | SVG text in which `fill="#ff000080"` is written as `fill="#ff0000" fill-opacity="0.502"`, where that looks the same. macSVG does this with everything in `add` and `replace`. |

### Working with paths

*New in macSVG 1.9.* These functions use path data as a list of segments, such as `[['M', 10, 10], ['L', 50, 10], ['Z']]`.

| Function | Result |
|---|---|
| `macsvg.parsePath(d)` | The segments of a `d` attribute, with absolute coordinates and only the commands M, L, C, Q, A and Z. |
| `macsvg.arcToCurves(x1, y1, arc)` | *New in macSVG 2.0 beta 7.* The cubic curves for an arc segment that starts at `x1`, `y1`. |
| `macsvg.transformPath(segments, matrix)` | The segments with a matrix applied, such as one from `getScreenCTM()`. |
| `macsvg.shapePathData(element, String)` | The path data of a rect, circle, ellipse, line, polyline or polygon, or `null` if it has no size. The second argument is a function that turns a number into text. |
| `macsvg.combinePaths(operation, shapes)` | Combines filled areas. `operation` is `'unite'`, `'subtract'` (the others from the first), `'intersect'` or `'exclude'`. `shapes` is an array of `{segments, evenOdd}`; set `evenOdd` to `true` for shapes with that fill rule. Returns segments, an empty array if nothing is left, or `null` if it did not work. |
| `macsvg.referencedIds()` | An object with a `true` entry for each `id` that something in the drawing refers to. |

This utility draws one outline around the selected shapes:

```javascript
macsvgUtility({
    name: 'Add Combined Outline',
    description: 'Adds one outline around the selected shapes.',
    usesSelection: true,
    run: function (context) {
        if (context.selectedIds.length === 0) {
            return {message: 'Select some shapes first.'};
        }
        var root = document.documentElement.getScreenCTM().inverse();
        var shapes = [];
        macsvg.elementsInScope(context.selectedIds).forEach(function (element) {
            var d = (element.localName === 'path') ? element.getAttribute('d') : macsvg.shapePathData(element, String);
            if (d) {
                var matrix = root.multiply(element.getScreenCTM());
                shapes.push({
                    segments: macsvg.transformPath(macsvg.parsePath(d), matrix),
                    evenOdd: window.getComputedStyle(element).fillRule === 'evenodd'
                });
            }
        });
        var result = macsvg.combinePaths('unite', shapes);
        if (!result || result.length === 0) {
            return {message: 'Select shapes with an area first.'};
        }
        var d = result.map(function (segment) {
            return segment[0] + segment.slice(1).map(macsvg.formatNumber).join(' ');
        }).join('');
        return {add: [{parent: 'root', svg: '<path id="outline" d="' + d + '" fill="none" stroke="black"/>'}],
            message: 'Added an outline around ' + shapes.length + ' shapes.'};
    }
});
```

The built-in utilities are inside the app bundle, in `macSVG.app/Contents/Resources`, with names ending in `.macsvgutility.js`. They are good examples to copy from.

## Example

This utility sets the `fill` of the selected elements, or of all shapes, to a color chosen in the sheet:

```javascript
macsvgUtility({
    name: 'Set Fill Color',
    description: 'Sets the fill of the selected shapes, or of all shapes.',
    usesSelection: true,
    parameters: [
        {name: 'color', label: 'Fill color', type: 'color', default: '#3366cc'}
    ],
    run: function (context) {
        var shapes = ['rect', 'circle', 'ellipse', 'path', 'polygon', 'polyline'];
        var changes = macsvg.elementsInScope(context.selectedIds)
            .filter(function (element) { return shapes.indexOf(element.localName) >= 0; })
            .map(function (element) {
                return {target: macsvg.targetOf(element), set: {fill: context.parameters.color}};
            });
        return {changes: changes, message: changes.length + ' shapes changed.'};
    }
});
```
