---
layout: default
title: "Overview of macSVG"
permalink: /user-guide/overview/
---

macSVG is a [MIT-licensed](https://en.wikipedia.org/wiki/MIT_License) open-source macOS application for designing Scalable Vector Graphics (SVG) content for [HTML5 web pages](https://en.wikipedia.org/wiki/HTML5), mobile apps, animation design, and general graphics usage.  The source code is available on GitHub at <https://github.com/dsward2/macsvg>.

macSVG can produce dynamic, high-quality graphics and animation for HTML5 web views that work on most major desktop and mobile platforms, including iOS, Android, macOS, Microsoft Windows and Linux.

<iframe class="svg" style="aspect-ratio:1366/768" src="/wordpress/wp-content/uploads/2016/12/hello-macsvg-animated-screenshot.svg" title="macSVG animation"></iframe>

 

## macSVG Features

- An open-source app with permissive [MIT licensing](https://en.wikipedia.org/wiki/MIT_License) terms.
- [WebKit](https://webkit.org)-based user interface, including the [Web Inspector](https://developer.apple.com/library/content/documentation/AppleApplications/Conceptual/Safari_Developer_Guide/Introduction/Introduction.html#//apple_ref/doc/uid/TP40007874).
- [Outline view](https://developer.apple.com/reference/appkit/nsoutlineview) of SVG XML document structure.  Elements can be imported and reordered in the structure with drag-and-drop actions.
- [SVG multi-segment path](https://www.w3.org/TR/SVG/paths.html) editing, with support for text on a path, path shape animation, and other path functions.
- [Plug-in architecture](https://developer.apple.com/library/content/documentation/Cocoa/Conceptual/LoadingCode/Concepts/Plugins.html) for adding new custom editors for SVG elements and attributes.  Current plug-ins can assist users in setting attribute values such as colors, color gradients, patterns, transforms, text paths, animation, path shape animations, etc.
- JPEG and PNG images can be [embedded](https://en.wikipedia.org/wiki/Base64) in the SVG document, or referenced externally with a URL.  SVG documents can contain embedded SVG documents.
- Support for [Google Web Fonts](https://fonts.google.com) and [TrueType fonts](https://en.wikipedia.org/wiki/TrueType).
- A visual timeline graph for [SMIL animation](https://www.w3.org/TR/SVG/animate.html), with pause, play and restart controls.  The time marker can be dragged (i.e., scrubbed) on the timeline to see the state of the animation at any point in time.
- The [SVG XML DTD](https://www.w3.org/TR/SVG/svgdtd.html) is used to comply with SVG document rules, and provide convenient menus for setting predefined attribute values.
- The built-in [HTTP server](https://github.com/robbiehanson/CocoaHTTPServer/wiki) provides instant live previews on other clients and devices, such as desktop web browsers, mobile devices, the iPhone/iPad Simulator, other PCs on the local network, etc.
- Convert SVG graphics to native code for iOS and macOS with the [Core Graphics](https://developer.apple.com/reference/coregraphics) code generator.
- Network support for [SFTP transfer](https://github.com/thebsdbox/DFSSHWrapper) of SVG document files.
- Optional [access for AI apps](/user-guide/using-ai-apps-with-macsvg/) through the Model Context Protocol, to view, draw and edit documents (new after version 1.2).
- Export SVG animation to animated GIF (new after version 1.2).
- Export SVG animation to MPEG-4 for [HTML5 web video](https://developer.apple.com/library/content/documentation/AudioVideo/Conceptual/Using_HTML5_Audio_Video/Introduction/Introduction.html).

## 
