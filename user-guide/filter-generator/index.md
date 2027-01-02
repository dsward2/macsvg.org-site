---
layout: default
title: "Filter Generator"
permalink: /user-guide/filter-generator/
---

# Filter Generator

*New in macSVG 1.5.* **Utilities > Filter Generator…** builds an SVG `<filter>` from a pipeline of effects, with sliders for each setting and a live preview, and then adds it to your drawing and applies it to the selected elements. You do not need to know the filter primitives to use it, but the code it writes is ordinary SVG that you can read and edit afterwards.

## Building a filter

1. Pick a **preset** under *Start from* to begin with a working pipeline (Drop Shadow, Soft Glow, Blur, Grayscale, Sepia, Invert Colors, Wavy Warp, Rough Edges, Bevel, Gooey, Outline, and [textures](#textures)), or add effects yourself with **Add Effect**.
2. The list shows the effects in the order they run. Select one to see its settings. Drag an effect up or down in the list, or use **Up** and **Down**, to change the order and **Remove** deletes the selected effect.
3. Each effect that takes a picture in has an **input** menu. By default it uses the effect before it, but it can also use the original graphic, the graphic's shape only (its alpha), or the result of any earlier effect. This is how the multi-step filters work: for example the Bevel preset blurs the shape, lights the blurred shape, cuts the light to the shape, and then adds it to the graphic.
4. The preview redraws as you move a slider.

## The effects

| Effect | What it does |
| --- | --- |
| Gaussian Blur | Blurs by a horizontal and a vertical amount. |
| Offset | Moves the picture. |
| Drop Shadow | A blurred, offset, colored shadow in one step. |
| Flood | Fills the filter area with a solid color. |
| Color Adjust | Saturation, hue rotation, brightness, contrast, sepia, invert, or luminance to alpha. |
| Levels / Alpha Curve | Linear slope and offset for the colors and for the alpha. A steep alpha slope after a blur gives a gooey effect. |
| Blend | Combines two pictures with a blend mode such as multiply or screen. |
| Composite | Combines two pictures with over, in, out, atop, xor or an arithmetic formula. |
| Fade Out | *New in macSVG 2.0 beta 7.* Makes the picture transparent toward the bottom, top, left or right. Set where the fade starts and where nothing is left, in percent. |
| Merge Layers | Stacks two pictures. |
| Grow / Shrink | Thickens (dilate) or thins (erode) shapes. |
| Turbulence | Generates noise, as fractal noise or turbulence, with its frequency, octaves and seed. |
| Displacement | Warps a picture using a second picture, such as turbulence, as the map. |
| Diffuse Lighting and Specular Lighting | Light a height map made from the alpha channel, for bevels, embossing and textures. |

## Textures

Paper Texture has been there from the start. The others are *new in macSVG 2.0 beta 7.*

- **Paper Texture, Fabric** and **Leather** keep the colors of the element.
- **Wood, Marble, Stone, Brushed Metal** and **Clouds** have colors of their own and use only the shape of the element.
- **Clouds over a Sky** adds only clouds, with no blue of its own. Use it for a shape in front of a sky, such as one made with the [Sky Background](/user-guide/javascript-utilities/#backgrounds-and-patterns) utility.

The clouds get fainter toward the bottom, as they do in the distance. To change that, select the Fade Out effect in the list, or remove it. For a different grain or different clouds, change the **Seed** of the Turbulence effect.

## Preview

The menu above the preview chooses what it shows: **Sample artwork**, or **Selected elements** to see the filter on the elements you have selected in the drawing, using the drawing's own gradients and styles. The preview does not include transforms from groups around the selected elements, so it can differ slightly from the final result.

*New in macSVG 1.9.* When you open the window with elements selected, the preview starts with them, and it zooms in to show them. It leaves some room around them, but a shadow or glow that reaches far can be cut off at the edge of the preview. This does not cut it off in the drawing. Elements that move are shown at their place in the whole drawing.

## Using it

- **Filter id** names the filter. If the name is taken, macSVG picks the next free one, such as `filter2`.
- **Margin** is how far outside the element the filter draws, as a percentage. Blurs, shadows and glows need room, and 20% is enough for most.
- **sRGB colors** adds `color-interpolation-filters="sRGB"`, which makes blurs and color changes look the way they do in most editors. SVG's own default is linearRGB.
- **Apply to Selection** adds the filter to the drawing's `<defs>` (creating `<defs>` if there is none) and sets `filter="url(#id)"` on each selected element, replacing any filter they had. It is one step of Undo.
- **Add to Defs Only** adds the filter without applying it, so you can use it by hand or in an animation.
- **Copy Filter Code** copies the `<filter>` element to the clipboard.

The window stays open while you work, so you can adjust the settings and apply again. Each application adds a new filter with a new id.

## Editing a filter in the drawing

*New in macSVG 1.8.* The **Edit** menu lists the filters already in the drawing, and marks the one that the selected element uses. Choose one to load its effects, settings and animations. You can also select the `<filter>` element in the outline before you open the window.

*New in macSVG 1.9.* You can also start from the element that uses the filter: select it and choose **Utilities > Filter Generator…**, and its filter opens. With several elements selected, the first one that uses a filter in the drawing decides. If the window is already open, choose the command again to switch to the new selection's filter. Unsaved work is never replaced: it stays, and a message points to the Edit menu. If the filter is on a group around the element, select the group.

- **Update Filter** replaces the filter in the drawing under the same id, so every element that uses it changes. It is one step of Undo.
- **Save as New Filter** adds your version as another filter and leaves the original alone.

The drawing does not change until you click one of these. macSVG asks before it discards changes you have not saved, and tells you if the filter was changed in the drawing in the meantime.

Some filters have effects this window has no controls for. They are marked “kept as it is”, and are written back unchanged. You can still move or remove them and choose their inputs. Animations that the window cannot edit, such as those with several steps, are listed under **Other animations** and are kept unless you remove them.

## Animating a filter

Under the settings of each effect is an **Animation** section. Tick any slider or color setting (a blur amount, a shadow color, an offset, a hue rotation, a light direction, a noise frequency) and it moves from the value you set above to the value shown beside its tick box. Set the **Duration**, a **Delay**, whether it repeats **Forever** or runs **Once, then stay**, the easing, and whether it goes back and forth. Several settings of one effect can be ticked, and they share the same timing.

The preview plays the animation as soon as you tick a setting. The buttons above the preview go to the start, step back a frame, pause or resume, and step forward a frame, with the current time in seconds beside them. To go to a particular moment, click the time, type the number of seconds and press Return. The **Scrub** slider under the preview *(new in macSVG 1.7)* steps through the animation by hand: drag it and the preview pauses at that moment. It covers one pass through the longest animation.

When you apply the filter, the animation elements are written inside the filter's effects in `<defs>`, so every element that uses the filter animates, and the animations show in macSVG's timeline.

The lists of numbers in a custom matrix cannot be animated yet. Animating colors needs macSVG 1.7.

## Limits in this version

The Filter Generator has no controls for the image, tile and convolve-matrix primitives, or for point and spot lights. In a filter you edit, it keeps them as they are.

The settings of one effect share the same timing. If a filter animates two settings of one effect at different speeds, you can edit the first, and the other is kept as it is.

Before macSVG 1.8, the Filter Generator could only create new filters.
