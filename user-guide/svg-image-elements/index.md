---
layout: default
title: "SVG <image> Elements"
permalink: /user-guide/svg-image-elements/
---

# SVG \<image\> Elements

The SVG \<image\> element places a picture in an SVG document. The picture is usually a PNG or JPEG file, and it can also be another SVG document. It can be positioned, sized, transformed, clipped, filtered and animated like other graphics elements.

## Creating an image element

1. Select the image tool (the camera icon) in the SVG tool palette.
2. Click and drag in the web view.

The new element uses the picture currently shown in the [\<image\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/image-element-editor/). Until you choose another one, that is a default picture of the Mona Lisa, linked from Wikimedia Commons unless the [settings below](#settings-for-new-image-elements) say to embed it. The new element starts at the picture's own size, and you can resize it afterwards.

You can also import pictures by dragging them from the Finder or a web browser into the web view or the document outline. See [Importing Resources into the SVG Document](/user-guide/importing-graphics-elements/).

## Settings for new image elements

*New after macSVG 1.2: not in the 1.2 download. Build from the [source code](https://github.com/dsward2/macSVG) to use it.*

Two choices in the macSVG Settings window (“Settings…” in the macSVG menu, “Preferences…” on older versions of macOS) decide how new image elements are made. Both start on the earlier behavior.

| Setting | Choice | Result |
|---|---|---|
| New image elements | Link to web address (default) | `xlink:href` holds the picture's URL |
| | Embed JPEG data | The picture is stored in the document; PNG pictures stay PNG to keep their transparency |
| | Embed PNG data | The picture is stored in the document as PNG |
| Image placement | Image on the canvas (default) | An \<image\> element where you click |
| | Image in defs, shown by use | The \<image\> goes into \<defs\>, and a \<use\> element shows it |

SVG pictures are linked whichever you choose. With an embed choice, the \<image\> Element Editor also preselects the matching button when you load a picture. Embedded PNG photographs can be many times larger than JPEG.

<img src="/wordpress/wp-content/uploads/2016/12/macsvg_preferences_window.png" width="880" height="532" alt="The macSVG Settings window with the new image element choices" />

The image placement setting applies to the image tool. Picture files that you drag or paste in are placed on the canvas.

## Keeping pictures in defs

With “Image in defs, shown by use”, the picture's data is stored once. Drawing the same picture again at the same size adds only another \<use\>:

```xml
<defs>
  <image id="image1" width="250" height="373" xlink:href="data:image/jpeg;base64,…"/>
</defs>
<use xlink:href="#image1" x="48" y="47"/>
<use xlink:href="#image1" x="388" y="47"/>
```

<img src="/wordpress/wp-content/uploads/2016/12/image_defs_use.png" width="1234" height="776" alt="Two use elements showing one image kept in defs, with the Image Element Editor open" />

- Moving a \<use\> moves only that copy.
- Resizing one with its handles, or changing its picture in the [\<image\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/image-element-editor/), changes every copy, because both belong to the shared \<image\>.
- After a resize, drawing the picture again adds a second \<image\> to \<defs\>.
- Deleting the last \<use\> leaves the \<image\> in \<defs\>; delete it in the document outline if you no longer need it.

## Main attributes

| Attribute | Purpose |
|---|---|
| `xlink:href` | The picture: either a URL, or the picture data embedded in the document |
| `xlink:role` | Used by macSVG to remember the picture's URL, so you can switch between linking and embedding |
| `x`, `y` | The upper left corner of the area for the picture |
| `width`, `height` | The size of that area |
| `preserveAspectRatio` | How the picture fits the area when their proportions differ |
| `transform` | Translation, rotation, scaling and skewing |

Edit these values in the attributes table, or move and resize the element in the web view with the arrow tool.

## Fitting a picture to its area

New image elements use `preserveAspectRatio="xMidYMid meet"`.

| Value | Result |
|---|---|
| `xMidYMid meet` | The whole picture is shown, centered, without distortion. Some of the area may be left empty. |
| `xMidYMid slice` | The picture fills the area without distortion, and the overflow is cut off. |
| `none` | The picture is stretched to fill the area exactly. |

## Linking or embedding

The [\<image\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/image-element-editor/) offers three choices. Select one, then click “Set xlink:href and xlink:role”.

| Choice | Result | Consider |
|---|---|---|
| Link to Image | The document stores the picture's URL | A small document, but the picture must stay available at that address |
| Embed PNG | The picture is stored in the document | Lossless and supports transparency; photographs can become large |
| Embed JPEG | The picture is stored in the document, compressed | Usually smaller for photographs; no transparency |

For web publishing, use an `https` address for linked pictures, because browsers may block `http` content on a secure page.

**Embed pictures if the SVG will be shown with an HTML `<img>` tag** or as a CSS background. Browsers do not load linked files from an SVG displayed that way.

## Reusing and styling pictures

A \<use\> element shows another copy of a picture without repeating its data. In this example, two \<use\> elements refer to one \<image\>, and one of them has a blur filter:

```xml
<use xlink:href="#image3" x="41" y="101" width="161" height="240"/>
<use xlink:href="#image3" x="277" y="101" width="161" height="240" filter="url(#blur)"/>
```

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/gaussian_blur_filter_element.svg" title="Gaussian blur"></iframe>

[Open the Gaussian blur example](/wp-content/uploads/2016/12/gaussian_blur_filter_element.svg)

A picture can also be cut to any shape with a clipping path:

<iframe class="svg" style="aspect-ratio:480/360" src="/wp-content/uploads/2016/12/clipPath_element_and_clip-path_attribute.svg" title="clipping path"></iframe>

[Open the clipping path example](/wp-content/uploads/2016/12/clipPath_element_and_clip-path_attribute.svg)

For more about filters and clipping, see [Animation and Special Effects](/user-guide/animation-and-special-effects/).
