---
layout: default
title: "Using macSVG with other software"
permalink: /user-guide/using-macsvg-with-wordpress/
---

### Using macSVG with WordPress

By default, WordPress does not display SVG documents.  However, it is possible to install WordPress plug-ins to allow SVG documents to be displayed and managed like standard image files.

One WordPress plug-in used on this site is the [SVG Support](https://wordpress.org/plugins/svg-support/) plug-in.  The “Restrict to Administrators” option is recommended.  It is advisable to analyze security issues before allowing non-administrators to upload SVG documents to your WordPress.  If in doubt, it is safer to use the “Restrict to Administrators” option.

The Google Chrome web browser may have problems displaying SVG documents in some situations, particularly on setting the height of the SVG document.  A possible workaround for this problem is to embed the SVG document in an HTML5 \<iframe\> element, perhaps with JavaScript set the iframe’s height attribute accordingly.

### Using macSVG with Inkscape

Inkscape is a high-quality open-source application for SVG design, and it is useful with macSVG.  Inkscape provides many import and drawing capabilities that macSVG currently lacks, and macSVG can be used to add animation to SVG documents created with SVG.

Inkscape has some notes on SVG at <https://inkscape.org/en/learn/animation/>.
