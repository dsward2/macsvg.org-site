---
layout: default
title: "Animation and Special Effects"
permalink: /user-guide/animation-and-special-effects/
---

# Animation and Special Effects

SVG documents can move and change over time without JavaScript, using SMIL animation elements. SVG also provides gradients, patterns, filters, clipping paths and markers. The examples on this page show these features; each one can be opened and studied.

- [Animation basics](#animation-basics)
- [Animation techniques](#animation-techniques)
- [Special effects](#special-effects)

## Animation basics

| Element | What it animates |
|---|---|
| \<animate\> | The value of an attribute, such as a position, color or path shape |
| \<animateTransform\> | A translation, scale, rotation or skew |
| \<animateMotion\> | The position of an element along a path |
| \<set\> | Sets an attribute to a value for a period of time |

An animation element is a child of the element it changes. To add one in macSVG, drag it from the Elements list into the document outline, inside the element to be animated. Then use the matching editor: [\<animate\>](/user-guide/macsvg-user-interface/plug-in-editors/animate-element-editor/), [\<animateTransform\>](/user-guide/macsvg-user-interface/plug-in-editors/animatetransform-element-editor/), [\<animateMotion\>](/user-guide/macsvg-user-interface/plug-in-editors/animatemotion-element-editor/) or [path shape animation](/user-guide/macsvg-user-interface/plug-in-editors/path-element-shape-animation-editor/).

The [Animation Timeline](/user-guide/macsvg-user-interface/animation-timeline/) shows when each animation runs. Use its controls to pause, rewind and scrub through the animation. Clear the “Animate” checkbox to stop animation while you edit.

### Timing

| Attribute | Meaning | Examples |
|---|---|---|
| `begin` | When the animation starts | `0s`, `2.5s`, `animate1.end`, `0s; animate1.end+5s` |
| `dur` | How long one pass takes | `5s` |
| `repeatCount` | How many times it runs | `3`, `indefinite` |
| `values` | The values to pass through, separated by semicolons | `100;190;100` |
| `fill` | What remains afterwards: `freeze` keeps the last value, `remove` restores the original | `freeze` |

## Animation techniques

### Rotation

An \<animateTransform\> of type `rotate` takes the angle and the center of rotation. Here the angle goes from 0 to 360 degrees around the middle of the ellipse:

```xml
<animateTransform attributeName="transform" type="rotate"
    values="0 235.5 120.5; 360 235.5 120.5"
    begin="0s" dur="6s" repeatCount="indefinite"/>
```

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/animate_rotation.svg" title="rotation"></iframe>

[Open the rotation example](/wp-content/uploads/2016/12/animate_rotation.svg)

### Motion along a path

\<animateMotion\> moves an element along a path. The \<mpath\> child refers to a path you can draw and edit separately. `rotate="auto"` turns the element to follow the direction of travel, and `keySplines` eases the start and end.

```xml
<animateMotion dur="3s" repeatCount="indefinite" rotate="auto"
    calcMode="spline" keyTimes="0;1" keySplines="0.5 0 0.5 1">
    <mpath xlink:href="#path1"/>
</animateMotion>
```

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/animateMotion_on_path_element_with_auto-rotate_and_keySplines.svg" title="motion path"></iframe>

[Open the motion path example](/wp-content/uploads/2016/12/animateMotion_on_path_element_with_auto-rotate_and_keySplines.svg)

### Shape morphing

Animating the `d` attribute of a path changes its shape. Every path in the `values` list must have the same number of segments, with matching segment types in the same order. The [path Element Shape Animation Editor](/user-guide/macsvg-user-interface/plug-in-editors/path-element-shape-animation-editor/) helps assemble compatible paths.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/path_animation_and_shape_morphing.svg" title="shape morphing"></iframe>

[Open the shape morphing example](/wp-content/uploads/2016/12/path_animation_and_shape_morphing.svg)

Shifting the segments of a duplicated path by one position is a simple way to make shapes that appear to travel. This example was made with elliptical arc segments:

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2017/03/animate_path_of_elliptical_arc_segments.svg" title="elliptical arc animation"></iframe>

[Open the elliptical arc animation example](/wp-content/uploads/2017/03/animate_path_of_elliptical_arc_segments.svg)

### Drawing a line

To make a path appear to be drawn, animate `stroke-dasharray` from no visible dash to a dash as long as the path:

```xml
<animate attributeName="stroke-dasharray" values="0,1739; 1739,0"
    dur="5s" begin="0s; animate1.end+5s" fill="freeze"/>
```

The number 1739 is the length of this example's path; use the length of your own.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/animate_stroke-dasharray_on_path.svg" title="line drawing"></iframe>

[Open the line drawing example](/wp-content/uploads/2016/12/animate_stroke-dasharray_on_path.svg)

### Moving text

Text can follow a path with a \<textPath\> element. Animating its `startOffset` slides the text along the path:

```xml
<textPath xlink:href="#pathForText">macSVG
    <animate attributeName="startOffset" values="564; 96"
        dur="5s" repeatCount="indefinite"/>
</textPath>
```

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/animated_text_on_a_continuous_loop.svg" title="text on a loop"></iframe>

[Open the text on a loop example](/wp-content/uploads/2016/12/animated_text_on_a_continuous_loop.svg)

Alternatively, animate the shape of the path itself, and the text moves with it:

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/text_on_an_animated_path.svg" title="text on an animated path"></iframe>

[Open the text on an animated path example](/wp-content/uploads/2016/12/text_on_an_animated_path.svg)

### Many rotating text elements

*New in the release after macSVG 1.3.1.* A drawing with many `<text>` elements that rotate or move on every frame can play unevenly in the macSVG web view and in Safari. In one test, 37 numbers on a spinning roulette wheel made the animation stall for a fraction of a second every few seconds, and the stalls grew longer as it ran. The same drawing with the numbers turned into one path ran smoothly.

If a drawing animates many pieces of text, convert them to paths with the [Path Text Generator](/plug-ins-menu-functions/#path-text-generator). Choose “Single Path” to make one path for a whole group of labels. Keep live `<text>` elements for labels that do not move, because text is easier to edit and is read by search and screen readers. The [roulette wheel example](/examples/) uses paths for its numbers.

### Panning and zooming

Animating the `viewBox` attribute of the \<svg\> element pans and zooms the whole document. Each value lists the left edge, top edge, width and height of the visible area.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/viewbox_pan_and_zoom_animation.svg" title="pan and zoom"></iframe>

[Open the pan and zoom example](/wp-content/uploads/2016/12/viewbox_pan_and_zoom_animation.svg)

### Chaining and repeating

A `begin` value can refer to another animation by its `id`, so one starts when another begins or ends:

```xml
<animate id="first" begin="0s" dur="2s" ... />
<animate id="second" begin="first.end" dur="2s" ... />
```

To repeat an animation, use `repeatCount="indefinite"`. A chain which leads back to its own start may play only once in some browsers. For a pause within each repetition, repeat a value and set its share of the time with `keyTimes`. In this example, a shape and a label stay still for one second, then move for five seconds:

```xml
<animate attributeName="d" values="shape1; shape1; shape2; shape1"
    keyTimes="0; 0.166667; 0.583333; 1" dur="6s" repeatCount="indefinite"/>
```

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/path_segments.svg" title="repeating animation"></iframe>

[Open the repeating animation example](/wp-content/uploads/2016/12/path_segments.svg)

## Special effects

Gradients, patterns, filters, clipping paths and markers are defined once, given an `id`, and then referred to with `url(#id)`. They are conventionally placed inside the \<defs\> element. In macSVG, drag them from the Elements list into the document outline, then set attributes in the attributes table.

### Gradients

A \<linearGradient\> or \<radialGradient\> contains \<stop\> elements, each with a position (`offset`) and a color (`stop-color`). Apply it with the `fill` or `stroke` attribute.

```xml
<linearGradient id="fade" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0" stop-color="#f22"/>
    <stop offset="1" stop-color="#22f"/>
</linearGradient>

<rect fill="url(#fade)" ... />
```

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/linearGradient_element.svg" title="linear gradient"></iframe>

[Open the linear gradient example](/wp-content/uploads/2016/12/linearGradient_element.svg)

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/radialGradient_element.svg" title="radial gradient"></iframe>

[Open the radial gradient example](/wp-content/uploads/2016/12/radialGradient_element.svg)

### Patterns

A \<pattern\> is a tile that repeats to fill a shape. With `patternUnits="userSpaceOnUse"`, its `width` and `height` are measured in the document's coordinates.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/pattern_example2.svg" title="pattern"></iframe>

[Open the pattern example](/wp-content/uploads/2016/12/pattern_example2.svg)

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/pattern_example.svg" title="brick wall pattern"></iframe>

[Open the brick wall pattern example](/wp-content/uploads/2016/12/pattern_example.svg)

### Filters

A \<filter\> processes the appearance of an element. Apply it with `filter="url(#id)"`. A blur needs one step, where `stdDeviation` sets its strength:

```xml
<filter id="blur" x="-10%" y="-10%" width="120%" height="120%">
    <feGaussianBlur stdDeviation="10"/>
</filter>
```

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/gaussian_blur_filter_element.svg" title="Gaussian blur"></iframe>

[Open the Gaussian blur example](/wp-content/uploads/2016/12/gaussian_blur_filter_element.svg)

Steps can be chained: each names its output with `result`, and the next reads it with `in`. This drop shadow offsets a copy of the element, darkens it, blurs it, and places the original on top:

```xml
<filter id="dropShadowFilter" width="200%" height="200%">
    <feOffset in="SourceGraphic" dx="10" dy="10" result="offOut"/>
    <feColorMatrix in="offOut" type="matrix" result="matrixOut"
        values="0.2 0 0 0 0  0 0.2 0 0 0  0 0 0.2 0 0  0 0 0 1 0"/>
    <feGaussianBlur in="matrixOut" stdDeviation="10" result="blurOut"/>
    <feBlend in="SourceGraphic" in2="blurOut" mode="normal"/>
</filter>
```

The enlarged `width` and `height` leave room for the shadow, which would otherwise be cut off.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/drop_shadow_filter.svg" title="drop shadow"></iframe>

[Open the drop shadow example](/wp-content/uploads/2016/12/drop_shadow_filter.svg)

### Clipping paths

A \<clipPath\> contains the shapes that remain visible. Apply it with `clip-path="url(#id)"`.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/clipPath_element_and_clip-path_attribute.svg" title="clipping path"></iframe>

[Open the clipping path example](/wp-content/uploads/2016/12/clipPath_element_and_clip-path_attribute.svg)

### Markers

A \<marker\> draws a symbol, such as an arrowhead, on a path, line or polyline. Apply it with `marker-start`, `marker-mid` and `marker-end`. With `orient="auto"` the symbol turns to follow the line.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/path_markers_example.svg" title="path markers"></iframe>

[Open the path markers example](/wp-content/uploads/2016/12/path_markers_example.svg)

### Holes in shapes

A path can contain more than one subpath. With `fill-rule="evenodd"`, an inner subpath cuts a hole in the outer one.

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2017/03/path_element_with_subpath.svg" title="subpath"></iframe>

[Open the subpath example](/wp-content/uploads/2017/03/path_element_with_subpath.svg)

### HTML inside SVG

A \<foreignObject\> element holds HTML, for example a paragraph that wraps onto several lines:

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/multi-line_text_with_foreignobject_and_html.svg" title="multi-line text"></iframe>

[Open the multi-line text example](/wp-content/uploads/2016/12/multi-line_text_with_foreignobject_and_html.svg)

It can also hold video. Browsers usually require a video to be muted before it may start automatically:

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/embedded_video_in_svg_document.svg" title="embedded video"></iframe>

[Open the embedded video example](/wp-content/uploads/2016/12/embedded_video_in_svg_document.svg)

Test HTML content in each browser you need to support. In particular, Safari may ignore SVG transforms applied to some HTML content, such as an iframe.

## Learn more

- [All macSVG examples](/examples/)
- [SVG animation specification](https://www.w3.org/TR/SVG11/animate.html)
- [SVG filter effects specification](https://www.w3.org/TR/SVG11/filters.html)

## Exporting an animation

The SVG menu's “Generate HTML5 Video…” records an animation as a video.

*New in macSVG 1.3.* “Export Animated GIF…” records it as a GIF that loops forever. Choose the start and end times and the frame rate; the frame at the end time is left out, so that a loop does not show the same picture twice.

*New in macSVG 1.3.* The End Time starts as the document's [export length](/user-guide/macsvg-user-interface/animation-timeline/#export-length): the length you stored, or an estimate of one seamless loop, or 5 seconds when nothing animates.
