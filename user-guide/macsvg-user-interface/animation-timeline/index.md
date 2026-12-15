---
layout: default
title: "Animation Timeline View"
permalink: /user-guide/macsvg-user-interface/animation-timeline/
---

The Animation Timeline view is located in the lower area of the macSVG document window.  It provides a visual representation of SMIL animation events, sorted in chronological order.

[![](/wordpress/wp-content/uploads/2016/12/timeline-window.png)](/wordpress/wp-content/uploads/2016/12/timeline-window.png)

Controls are provided to enable and disable animation, pause and resume play of animation, and to rewind the animation to the beginning.  The current value of “currentTime()” is displayed next to the controls. When the document has an [export length](#export-length), it is shown after a slash, as in “15.37/20.4”.

<img src="/wordpress/wp-content/uploads/2017/01/animation_timeline_controls.png" width="190" height="33" alt="animation_timeline_controls" />

When the checkmark is removed from the “Animate” checkbox, all animation elements (\<animate\>, \<animateMotion\>, \<animateTransform\>, etc.) are temporarily removed from the web view, effectively disabling live SMIL animation.

The timeline includes a marker – <img src="/wordpress/wp-content/uploads/2017/01/PlayHeadSelected-Graphite.png" width="19" height="14" alt="playheadselected-graphite" /> – at the top of the timeline that shows the “currentTime()” value of the SVG document.  When animation is enabled, and usually with the animation paused, the timeline marker can be dragged (i.e. “scrubbed”) to any point in time in the timeline.

The order of the animation elements listed in the timeline view is based on the “begin” and “dur” attributes in the animation elements.

The “begin” attribute can specify multiple begin, based absolute times, and based on other animation events.

The “begin” attribute value can be like “0s” – zero seconds -the start of the document run time. In the timeline view, a period of time based on an absolute time is shaded green.

The “begin” attribute value can also based on another animation’s “begin” or “end” event.  This allows animation elements to be chained, so that when one animation element begins or ends, that event can trigger other animation elements to begin.

## Using the mouse

*New after macSVG 1.2.*

- **Drag** anywhere in the timeline to scroll it, like the hand tool in a web view. The time scale and the list of elements scroll along.
- **Click** a row to select its animation element in the elements outline.
- **Right-click** a row for a menu: select the animation element, select the element it animates, assign a unique id to either one (dimmed when it already has an id), scroll to the start, and the export length commands.

<img src="/wordpress/wp-content/uploads/2016/12/timeline_context_menu.png" width="313" height="294" alt="The menu shown by right-clicking in the timeline" />

Right-clicking a row in the list of animation elements, on the left, shows the same menu for that row.

<img src="/wordpress/wp-content/uploads/2016/12/elements_list_context_menu.png" width="380" height="305" alt="The same menu shown by right-clicking a row in the elements list" />

## Export length

*New after macSVG 1.2.*

The export length is the number of seconds of the animation that video, animated GIF and image exports include. It is stored in the document, as a `data-export-duration` attribute on the \<svg\> element, and the export sheets use it as the default End Time. A note beside the field says whether the number is the stored length or an estimate. If no length is stored, macSVG estimates one: the shortest time in which every repeating animation completes whole cycles, so that the exported loop is seamless. If the cycles do not line up within two minutes, macSVG uses the longest cycle and says that the loop cannot be seamless. With nothing to measure, the default is 5 seconds.

A red dashed marker in the timeline, labeled “Export end”, shows the stored length. Drag it to change the length. To set it, right-click the timeline, or use the [SVG menu](/user-guide/macsvg-user-interface/menu-commands/#svg-menu):

- “Set Export Length Here” uses the time where you clicked.
- “Set Export Length to Seamless Loop” (or “Estimated Loop”) uses the estimate.
- “Set Export Length…” asks for a number of seconds.
- “Clear Export Length” removes it.

Each change is one step of Undo. For a seamless loop, give each repeating animation a duration that divides evenly into the loop length, such as 4, 8 and 16 seconds in a 16 second loop.
