---
layout: default
title: "JavaScript Utilities"
permalink: /user-guide/javascript-utilities/
---

# JavaScript Utilities

*New in macSVG 1.5.*

**Utilities > Utility Scripts…** opens a window for JavaScript utilities: small programs, written in JavaScript, that change the whole document or the selected elements. macSVG includes a starter set, and you can write your own in the window.

- [The starter utilities](#the-starter-utilities)
- [Preview and sliders](#preview-and-sliders)
- [The Utilities window](#the-utilities-window)
- [How a utility runs](#how-a-utility-runs)
- [The utility file](#the-utility-file)
- [The macsvg helper functions](#the-macsvg-helper-functions)
- [Example](#example)

## The starter utilities

- **Crop to Contents.** Sets the `viewBox`, `width` and `height` of the \<svg\> element to the bounds of the visible shapes, text and images, including half of each stroke width. Options: a margin, and using only the selected elements.
- **Round Numbers.** Rounds the numbers in path data, points, transforms, the `viewBox` and the position, size and stroke attributes to a chosen number of decimals, to make files smaller.
- **Spirograph.** Adds a path drawn like a spirograph: a pen on a small gear that rolls inside or outside a fixed ring. Options: inside or outside, the ring radius (R), the gear radius (r), the pen distance from the gear's center (d), the size as a percent of the document, and the stroke color and width. Whole-number radii with no common factor, such as 105 and 44, give the most petals.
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

Choose a utility from the menu, set its options in the sheet, and click Run. Each utility is one step of Undo, and a utility that has nothing to change says so.

## Preview and sliders

*New in macSVG 1.9.* Spirograph, Randomize Colors, Duplicate in Grid, Duplicate Around Circle, Transform Around Center, Combine Shapes, Scale Document and Clean Up Attributes show a live preview beside their options, and most have sliders for their numbers. In macSVG 2.0 beta 6 and later, all the starter utilities have a preview. The preview follows a slider as you move it. Your drawing does not change until you click Run, and Cancel leaves it as it was.

<img src="/wordpress/wp-content/uploads/2026/12/utility_preview.png" width="792" height="522" alt="The options of the Spirograph utility, with sliders on the left and a preview of the pattern on gray on the right" />

- **Whole Drawing** shows your drawing with the changes in place.
- **Changes Only** shows just the elements that the utility adds or changes, on light gray. macSVG remembers your choice.
- You can type a value beyond the range of a slider.
- Messages from the utility appear under the preview. Animations are paused at the time shown in the document window.

To use these in your own utility, see [Adding a preview and sliders](#adding-a-preview-and-sliders).

## The Utilities window

The list on the left shows every utility, the **Built-in** ones in the app and **Mine**, the `.js` files in your Utilities folder. It is read from the folders each time the window opens or comes forward, so there is no separate database: you can also add, rename or delete files in the folder with the Finder. The search field filters the list by name and description. A file that cannot be read as a utility stays in the list in red, marked **Error**, so you can open it and fix it.

Select a utility to see its description and code. The code editor has line numbers and syntax colors, and under it a line says whether the text is a valid utility, with the line number of an error. Built-in utilities are read only.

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
        {name: 'text',   label: 'Text', type: 'string', default: ''}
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
- `add`: an array of `{parent, svg}` that adds new elements. `parent` is `'root'` or a `macsvgid`, and `svg` is the text of one or more elements, such as `'<path d="M0,0 L10,10"/>'`. The elements are added at the end of the parent, and macSVG gives them ids and renames an id that is already used.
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

### Working with paths

*New in macSVG 1.9.* These functions use path data as a list of segments, such as `[['M', 10, 10], ['L', 50, 10], ['Z']]`.

| Function | Result |
|---|---|
| `macsvg.parsePath(d)` | The segments of a `d` attribute, with absolute coordinates and only the commands M, L, C, Q, A and Z. |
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

The starter utilities are inside the app bundle, in `macSVG.app/Contents/Resources`, with names ending in `.macsvgutility.js`. They are good examples to copy from.

## Example

This utility sets the `fill` of the selected elements, or of all shapes, to a color chosen in the sheet:

```javascript
macsvgUtility({
    name: 'Set Fill Color',
    description: 'Sets the fill of the selected shapes, or of all shapes.',
    usesSelection: true,
    parameters: [
        {name: 'color', label: 'Fill color', type: 'string', default: '#3366cc'}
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
