---
layout: default
title: "Animation Timeline View"
permalink: /user-guide/macsvg-user-interface/animation-timeline/
---

The Animation Timeline view is located in the lower area of the macSVG document window.  It provides a visual representation of SMIL animation events, sorted in chronological order.

[![](/wordpress/wp-content/uploads/2016/12/timeline-window.png)](/wordpress/wp-content/uploads/2016/12/timeline-window.png)

Controls are provided to enable and disable animation, pause and resume play of animation, and to rewind the animation to the beginning.  The current value of “currentTime()” is displayed beside the “Animate” checkbox. The playback buttons are at the bottom of the window, below the list of animation elements. (Until macSVG 2.0 beta 6 they were above the list, to the right of the time.) When the document has an [export length](#export-length), it is shown after a slash, as in “15.37/20.4”.

<img src="/wordpress/wp-content/uploads/2017/01/animation_timeline_controls.png" width="190" height="33" alt="animation_timeline_controls" />

When the checkmark is removed from the “Animate” checkbox, all animation elements (\<animate\>, \<animateMotion\>, \<animateTransform\>, etc.) are temporarily removed from the web view, effectively disabling live SMIL animation.

The timeline includes a marker – <img src="/wordpress/wp-content/uploads/2017/01/PlayHeadSelected-Graphite.png" width="19" height="14" alt="playheadselected-graphite" /> – at the top of the timeline that shows the “currentTime()” value of the SVG document.  When animation is enabled, and usually with the animation paused, the timeline marker can be dragged (i.e. “scrubbed”) to any point in time in the timeline.

The order of the animation elements listed in the timeline view is based on the “begin” and “dur” attributes in the animation elements.

The “begin” attribute can specify multiple begin, based absolute times, and based on other animation events.

The “begin” attribute value can be like “0s” – zero seconds -the start of the document run time. In the timeline view, a period of time based on an absolute time is shaded green.

The “begin” attribute value can also based on another animation’s “begin” or “end” event.  This allows animation elements to be chained, so that when one animation element begins or ends, that event can trigger other animation elements to begin.

## Timeline options

*New in macSVG 1.5.* The button at the right end of the transport buttons (the one with sliders) opens a popover with settings that are used less often, which keeps the left side of the timeline narrow:

- **Frame rate**, for the frame buttons and the export dialogs (see below).
- **Export length**: shows the stored length, and sets it by typing seconds, by *Use Loop Length*, or by *Clear*. These are the same commands as in the SVG menu.
- **Breakpoints**: *Remove All Breakpoints*, with the number of breakpoints in the document.
- **Timeline zoom**: a slider and minus and plus buttons scale the timeline horizontally, from 10 to 400 pixels per second, and *Fit to Export Length* fits the export length (or the estimated loop) to the width of the view. The numbered ticks on the scale change with the zoom.

The text in the list of animation elements is cut off when the pane is narrow; hold the pointer over a row to see all of it.

## Stepping through frames

*New in macSVG 1.5.* Three buttons next to the time, and the frame rate setting, step through the animation one frame at a time:

- **Go to start** moves the animation to time 0.
- **Previous frame** and **Next frame** pause the animation, if it is playing, and move it back or forward by one frame. The time and the playhead update, so you can check an animation picture by picture.

An SVG animation has no frame rate of its own, so the frame rate is a setting of macSVG: one frame is 1/*fps* seconds, counted from time zero. The default is 30 and the field accepts 1 to 50. The same rate is the starting value in the Export Images, Generate HTML5 Video and Export Animated GIF dialogs, so the frames you step through are the frames you export. macSVG remembers the rate for the next document.

The buttons also work on animation that is not SMIL. **Pause**, **Play** and the frame buttons hold and advance CSS animations and Web Animations, and, in a drawing that has scripts, the script clocks: `requestAnimationFrame`, `setTimeout`, `setInterval`, `Date` and `performance.now()`. This is done in macSVG's view of the drawing only; the saved file is not changed. Two limits: scripts can step forward but not back, and animation that keeps its own clock (some animation libraries, video, audio) cannot be paused. **Restart** reloads the view, so scripts run again from the beginning.

## Breakpoints

*New in macSVG 1.5.* A breakpoint is a time at which the animation pauses by itself, so you can look at an exact moment while it plays. Breakpoints are marked on the timeline with a red dot and line.

- **Add** one by right-clicking the timeline, or the ruler where the seconds are shown, which has the same breakpoint commands: *Add Breakpoint Here* uses the time you clicked, and *Add Breakpoint at Current Time* uses the time shown beside the Animate checkbox.
- **Move** one by dragging its marker.
- **Remove** one by right-clicking its marker and choosing *Remove Breakpoint*, or choose *Remove All Breakpoints*.

When the animation reaches a breakpoint it pauses exactly there, and the play button changes to Play. Press Play to continue; it runs past that breakpoint. Times are the document's running time, which keeps counting as a repeating animation loops, so a breakpoint is reached once per run. Restart, and playing again from the beginning, reach it again. Breakpoints are not saved in the document: they last until the document is closed.

## Using the mouse

*New in macSVG 1.3.*

- **Drag** anywhere in the timeline to scroll it, like the hand tool in a web view. The time scale and the list of elements scroll along.
- **Click** a row to select its animation element in the elements outline.
- **Right-click** a row for a menu: select the animation element, select the element it animates, assign a unique id to either one (dimmed when it already has an id), scroll to the start, and the export length commands.

<img src="/wordpress/wp-content/uploads/2016/12/timeline_context_menu.png" width="313" height="294" alt="The menu shown by right-clicking in the timeline" />

Right-clicking a row in the list of animation elements, on the left, shows the same menu for that row.

<img src="/wordpress/wp-content/uploads/2016/12/elements_list_context_menu.png" width="380" height="305" alt="The same menu shown by right-clicking a row in the elements list" />

## Export length

*New in macSVG 1.3.*

The export length is the number of seconds of the animation that video, animated GIF and image exports include. It is stored in the document, as a `data-export-duration` attribute on the \<svg\> element, and the export sheets use it as the default End Time. A note beside the field says whether the number is the stored length or an estimate. If no length is stored, macSVG estimates one: the shortest time in which every repeating animation completes whole cycles, so that the exported loop is seamless. If the cycles do not line up within two minutes, macSVG uses the longest cycle and says that the loop cannot be seamless. With nothing to measure, the default is 5 seconds.

A red dashed marker in the timeline, labeled “Export end”, shows the stored length. Drag it to change the length. To set it, right-click the timeline, or use the [SVG menu](/user-guide/macsvg-user-interface/menu-commands/#svg-menu):

- “Set Export Length Here” uses the time where you clicked.
- “Set Export Length to Seamless Loop” (or “Estimated Loop”) uses the estimate.
- “Set Export Length…” asks for a number of seconds.
- “Clear Export Length” removes it.

Each change is one step of Undo. For a seamless loop, give each repeating animation a duration that divides evenly into the loop length, such as 4, 8 and 16 seconds in a 16 second loop.
