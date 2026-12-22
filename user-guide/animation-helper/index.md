---
layout: default
title: "SMIL Animation Helper"
permalink: /user-guide/animation-helper/
---

# SMIL Animation Helper

*New in macSVG 1.6.* **Utilities > SMIL Animation Helper…** helps you get started with SMIL animation. You choose what you want to happen, see it play in a live preview, and the helper writes the animation elements into your drawing. You can then adjust them in the timeline or in the attribute editor.

## Using it

1. Select the element or elements to animate in the drawing.
2. Open the helper and choose a preset under *Start from*: Fade in, Fade out, Pulse, Blink, Grow and shrink, Pop in, Spin, Wiggle, Bounce, Slide in from the left, Slide in and fade in, Move along a path, Color change, or Change color when clicked.
3. Change any of the settings. The preview replays as you change them. The buttons above the preview go to the start, step back a frame, pause or resume, and step forward a frame, like the timeline's buttons, with the current time in seconds beside them. To go to a particular moment, click the time, type the number of seconds and press Return. Choose **Selected elements** in the Preview menu to see the animation on your own artwork instead of the sample.
4. Click **Add to Selection**. The animation elements are added inside each selected element as one step of Undo. Turn on the **Animate** checkbox in the document window to watch them play.

**Copy Animation Code** copies the animation elements to the clipboard instead, to paste into an element yourself.

## The list of animations

A preset can contain more than one animation, for example Slide in and fade in moves and fades together. Use **Add Animation** to add another and **Remove** to delete the selected one. All the animations in the list run together on each selected element. The four kinds are:

| Kind | Writes | Use it for |
| --- | --- | --- |
| Animate an attribute | `animate` | Changing a number or color over time: opacity, fill, stroke, radius, position and size, stroke width and others. |
| Transform | `animateTransform` | Rotate (spin), scale, translate (move) and skew. |
| Move along a path | `animateMotion` | Moving an element along a path, optionally turning to follow it. |
| Set a value at a time | `set` | Changing an attribute at once, for example the fill when the element is clicked. |

## Settings

- **Around the center of the element** (rotate and scale): each selected element turns or grows about its own middle instead of the top left corner of the drawing. Scaling about a point is written as a translate and a scale that play together.
- **Add to the element's own transform**: keeps the element's existing `transform` attribute and adds the animation to it. Turn it off to replace the transform while the animation runs.
- **Starts**: when the drawing loads, when the element is clicked, or when the pointer enters it, plus an optional **delay**.
- **Duration** and **Repeat**: how long one run takes and how many times it runs, or forever.
- **When it ends**: go back to the start, or hold the final value.
- **Easing**: steady, start slowly, end slowly, start and end slowly, overshoot a little, or jump with no in-between values. Easing is written with `calcMode="spline"`.
- **Go back and forth**: after reaching the end value, return to the start value within the same run.

## The working copy: groups, pivots and hierarchies

The middle column of the window holds a **working copy** of the elements selected in the drawing, shown as an outline. Nothing in the drawing changes until you click **Apply to Drawing**, so you can rearrange and animate freely and see the result in the preview first.

- **Use Selection** loads the elements now selected in the drawing. The window also loads the selection when you switch to it, as long as you have not changed the working copy.
- **Group** wraps the highlighted rows, which must share a parent, in a new `g` group with the id you give it. **Ungroup** moves a group's contents back out. A group with its own animations, or with attributes its contents inherit (such as a fill), is not ungrouped, so nothing changes silently. A group's `transform` is passed on to its contents.
- **Drag rows** onto a group to move them inside it, or between rows to reorder.
- **Attach Animations to Highlighted Rows** adds the animations from the list on the left to every highlighted row, each aimed at its own pivot. Animation rows appear under their element, marked with an arrow, and **Delete Animation** removes them.
- **Apply to Drawing** puts the working copy back in the drawing in place of the original elements, as one step of Undo. The working copy stays loaded, so you can keep refining and apply again.

Each group carries its own animation, which gives hierarchical motion: a hand that turns at the wrist inside a group that turns at the elbow, inside a group that turns at the shoulder. Group the hand, attach its spin; group that with the forearm, attach another; and so on.

**Pivot** is the point that spin and scale turn or grow about: the center of each element, **a point I choose** in the coordinates of the elements' parent, or **the center of one element** in the working copy. A pivot shared by several elements, such as a joint, keeps them together. The preview marks a chosen pivot with a red crosshair. The pivot is worked out when you click Attach, from where the elements are at that moment.

The **Preview** menu chooses what is shown: sample artwork, the working copy with the animations about to be attached on the highlighted rows, or the working copy as it will be.

## Example: a jointed arm

**Load Example** above the Attach button fills the working copy with an arm built as a hierarchy of groups: `shoulder` holds the upper arm and the `elbow` group, which holds the forearm and the `wrist` group, which holds the palm and four finger groups. Each group already has its pivot at its joint. Highlight a group, add an animation on the left, and click Attach: the group turns about its own joint, carrying everything inside it. Apply to Drawing adds the arm to the drawing as one Undo step.

A second example, **Swinging arm**, is the same arm with its animation elements already in place: a slow sway at the shoulder, a swing at the elbow, a delayed swing at the wrist, and the four fingers curling one after another. Each animation is the ↻ row under its group. Load it to see how the pieces fit, drag a marker or attach more animations to change it, or apply it to the drawing and edit the animation elements there.

## Moving a pivot

Choose **Each row's own pivot** to use the pivot saved with each row, or **A point I choose** for one shared point. Either way a red marker shows the pivot in the preview, and you can **drag the marker** to move it. A row's pivot is kept in the working copy and used by animations you attach afterwards; animations already attached keep the pivot they were made with. Pivots are not written to the drawing.

Tick **Rest pose** beside the Pivot menu before you drag a marker. The preview then shows the artwork without its animations, so every marker sits exactly on its joint and nothing moves while you place it. Untick it to bring the animations back, now using the new pivot.

## Testing a pose

Turn on **Test a pose on the highlighted rows** and use the sliders, or type values, for Rotate, Move x, Move y, Scale and Opacity. The highlighted rows move in the preview about their pivot, with animations paused, so you can find good values. **Use as From** and **Use as To** copy the matching value into the selected animation in the list: Rotate for a spin, Move for a move, Scale for a scale, Opacity for an opacity animation. **Reset** returns the sliders to normal. Slider values are rounded to a tenth (a hundredth for scale and opacity).

## Limits

The helper adds animations. It does not yet open the animations already in a drawing for editing; use the timeline and the attribute editor for that. Paths for motion are typed in as path data, and the path is in the element's own coordinates, relative to where the element is now.
