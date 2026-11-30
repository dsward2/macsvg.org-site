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

The new element uses the picture currently shown in the [\<image\> Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/image-element-editor/). Until you choose another one, that is a default picture of the Mona Lisa, linked from Wikimedia Commons. The new element starts at the picture's own size, and you can resize it afterwards.

You can also import pictures by dragging them from the Finder or a web browser into the web view or the document outline. See [Importing Resources into the SVG Document](/user-guide/importing-graphics-elements/).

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
