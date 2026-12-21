---
layout: default
title: "JavaScript Utilities"
permalink: /user-guide/javascript-utilities/
---

# JavaScript Utilities

*New in macSVG 1.5.*

**Utilities > Utility Scripts…** opens a window for JavaScript utilities: small programs, written in JavaScript, that change the whole document or the selected elements. macSVG includes a starter set, and you can write your own in the window.

- [The starter utilities](#the-starter-utilities)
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
- **Convert Shapes to Paths.** Replaces rect, circle, ellipse, line, polyline and polygon elements with paths that draw the same shape, in the same place in the document and with the same id, style and transform. Shapes whose size or position is animated are left alone.
- **Remove Unused IDs.** Deletes `id` attributes that nothing refers to through `url(#id)`, `href`, a style rule or animation timing. It stops with a message if the document has scripts, which might use the ids, unless you allow it.

Choose a utility from the menu, set its options in the sheet, and click Run. Each utility is one step of Undo, and a utility that has nothing to change says so.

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

Because the utility sees a copy, the selection handles and other editing overlays are not in the way, and a utility that fails cannot leave the document half changed. A utility that runs for more than 20 seconds is stopped.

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
- `message`: text shown in an alert after the utility finishes.

If `run` throws an error, the message is shown and nothing is changed. Every element in the copy has a `macsvgid` attribute that macSVG added, and `macsvg.targetOf(element)` returns the right `target` for an element.

## The macsvg helper functions

| Function | Result |
|---|---|
| `macsvg.contentBounds(svg, {onlyIds})` | The bounds `{x, y, width, height}` of the visible drawing in the root element's user units, including half the stroke width, or `null`. |
| `macsvg.elementsInScope(ids)` | The elements with those `macsvgid` values and their children, or all elements if `ids` is empty. |
| `macsvg.allElements()` | Every element, in document order. |
| `macsvg.targetOf(element)` | The `target` string for the change list. |
| `macsvg.formatNumber(value)` | A number as text with at most 3 decimals and no trailing zeros. |
| `macsvg.parseLength(text)` | `{value, unit}` for text like `120px`, or `null`. |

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
