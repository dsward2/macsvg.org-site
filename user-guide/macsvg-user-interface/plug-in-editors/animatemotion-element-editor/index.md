---
layout: default
title: "<animateMotion> Element Editor"
permalink: /user-guide/macsvg-user-interface/plug-in-editors/animatemotion-element-editor/
---

The \<animateMotion\> element is used to move an element along a motion path.  There are several ways to define the motion path, ranging from a simple pair of from/to coordinates, to a multi-segment SVG path containing lines, curves and arcs.

The animateMotion element editor provides a user interface for several attributes, including from, to, values, calcMode, begin, dur, and repeatCount.  Several of the controls are similar to the controls in the [animate element editor](/user-guide/macsvg-user-interface/plug-in-editors/animate-element-editor/).  Refer to that documentation for information about the calcMode, begin, dur, repeatCount, keyTimes, keySplines and keyPoints attribute controls.

### from/to

The “from”/”to” attributes editor in the animateMotion element editor is similar to the animate element editor, but the from and to attributes should each contain a pair of numeric values, x and y, separated by a space character, rather than a single value.  The from and to attributes define a simple motion path.

<img src="/wordpress/wp-content/uploads/2016/12/animateMotion_element_editor_from_to.png" width="309" height="333" alt="animatemotion_element_editor_from_to" />

### values

The “values” attribute controls in the animateMotion element editor is similar to the animate element editor, but the table contains separate columns for the x,y values for each row.  This method allows a series to straight paths to define the motion path.

<img src="/wordpress/wp-content/uploads/2016/12/animateMotion_element_editor_values.png" width="308" height="333" alt="animatemotion_element_editor_values" />

### path

The “path” attribute controls in the animateMotion element editor contains the data for an SVG path for the motion path, and a pop-up menu to set the rotate attribute to no value, “auto”, “auto-reverse” or “0” (zero).

<img src="/wordpress/wp-content/uploads/2016/12/animateMotion_element_editor_path.png" width="308" height="330" alt="animatemotion_element_editor_path" />

### mpath

The “mpath” controls in the animateMotion element editor can add an \<mpath\> element to the \<animationMotion\> element.  The mpath element contains a reference to a separately-defined path element for the motion path, and a pop-up menu to set the rotate attribute to no value, “auto”, “auto-reverse” or “0” (zero).

<img src="/wordpress/wp-content/uploads/2016/12/animateMotion_element_editor_mpath.png" width="307" height="329" alt="animatemotion_element_editor_mpath" />

The mpath element can be easier to use with animateMotion than the path attribute, since mpath uses a separate path that can be edited, and the animateMotion element can automatically follow it with no additional changes required.

This example demonstrates the use of an \<animateMotion\> element with a \<mpath\> element –

<iframe class="svg" style="aspect-ratio:480/360" src="/wordpress/wp-content/uploads/2016/12/animateMotion_on_path_element_with_auto-rotate_and_keySplines.svg" title=""></iframe>
