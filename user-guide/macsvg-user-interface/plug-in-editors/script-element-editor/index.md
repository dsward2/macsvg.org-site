---
layout: default
title: "<script> Element Editor"
permalink: /user-guide/macsvg-user-interface/plug-in-editors/script-element-editor/
---

*New in macSVG 1.4.* The \<script\> element editor edits the JavaScript in a `script` element: the code written in the file, or a link to a JavaScript library such as SVG.js. It appears in the plug-in editor panel when a `script` element is selected in the Elements outline.

This is the tool for scripted animation. SMIL animation, made with the [animate](/user-guide/macsvg-user-interface/plug-in-editors/animate-element-editor/) and [animateTransform](/user-guide/macsvg-user-interface/plug-in-editors/animatetransform-element-editor/) editors, works in every SVG viewer and appears in the animation timeline. Script-driven motion runs only where the viewer runs JavaScript, such as macSVG's own drawing view and web browsers, and the timeline does not show it.

<iframe class="svg" style="aspect-ratio:480/360" src="/wordpress/wp-content/uploads/2026/12/svgjs-demo.svg" title="A ball and a square animated by SVG.js code in a script element"></iframe>

This example has two `script` elements. One links the SVG.js library, and the other holds the code that animates the ball and the square by their `id` attributes. [Download svgjs-demo.svg](/wordpress/wp-content/uploads/2026/12/svgjs-demo.svg) and open it in macSVG to try the editor.

### Adding a script element

**Starting from a new document.** The Create New MacSVG Document window has an **Animation library** menu. Choose SVG.js, GSAP, D3, Anime.js or Snap.svg, and the new SVG document links that library from the jsDelivr CDN and includes a `script` element, with the `id` `animation-script`, that animates the sample text: its colour and size change back and forth forever. Edit that code, or replace the sample text, to start your own animation. Choose **None** for a plain document.

If the drawing must work offline, tick **Embed a copy in the file (works offline)** *(new in macSVG 1.8)* under the menu. macSVG then puts the library inside the file instead of linking to it. It downloads a library the first time you embed it, checks that the file is the expected one, and keeps it for later documents. To embed a library in a drawing you already have, see [Embedding a copy for offline use](#embedding-a-copy-for-offline-use).

To add a script to a drawing you already have:

macSVG's drawing tools do not create `script` elements. Select the element that should contain it, usually the `svg` element, click the “+” button below the Elements outline, and choose `script` from the list, as described in [Tools and Elements](/user-guide/macsvg-user-interface/tools-and-elements/). Then select the new element to edit it. A `script` element is not drawn, so it has no selection handles.

### Inline code

Inline code mode shows the code in a monospaced editor.

<img src="/wordpress/wp-content/uploads/2026/12/script-element-editor-inline.png" width="310" height="360" alt="The Script Element Editor in Inline code mode, showing colored JavaScript" style="max-width:100%;height:auto" />

- **Apply** writes the code into the document, as one step that Undo can reverse, and reloads the drawing so the script runs from the start. **Revert** discards unapplied edits.
- **Run Again** reloads the drawing without changing the document, so the script starts again from the beginning. Unapplied edits are not run.
- Keywords, strings, numbers and comments are colored.
- **Syntax looks fine** appears under the buttons, or the first error with its line number, such as `SyntaxError: Unexpected identifier 'and' (line 7)`. This checks the grammar only, while you type, and never runs the code.
- After Apply, Run Again, or selecting a script, macSVG shows any error the script raised when it ran, in red, such as `Run-time error: TypeError: ball.rotat is not a function`. This finds misspelled methods and wrong ids, which are valid grammar. If there is none, the message says the script ran without errors. While the drawing waits for a linked library, it says that the drawing is still loading. If more than one error occurred, the first is shown with a count. The message has no line number, and errors inside a linked library may appear only as `Script error.`, because the browser hides the details of code from another site.
- **Insert Snippet** adds ready-made code at the cursor: starter scripts, and examples for libraries linked in the document, such as SVG.js.
- **Insert Element ID** lists the `id` values in the document and inserts the one you pick. Typing the start of an id and pressing Esc also completes it.

The code is stored as `CDATA`, so characters like `<` and `&` stay readable in the file.

### Editor window

The code view in the panel is small. **Open in JavaScript Editor Window** opens the same script in its own window, which you can resize and move to another display.

<img src="/wordpress/wp-content/uploads/2026/12/script-element-editor-window.png" width="500" height="335" alt="The Script Element Editor window, showing line numbers, colored JavaScript and the toolbar" style="max-width:100%;height:auto" />

- Line numbers run down the left side, and the current line's number is darker.
- The window has the same Apply, Revert, Run Again, Insert Snippet and Insert Element ID controls, and the same syntax message.
- **Wrap lines** turns line wrapping on or off. **A−** and **A+** change the text size. Both settings are remembered.
- **Go to Line…** (⌘L) jumps to a line number. The caret position, such as "Line 7 of 21, column 12", is shown at the right.
- Next to a bracket, `(`, `[` or `{`, the matching bracket is highlighted.
- Return keeps the indentation of the line above, and adds one level after an opening bracket. Tab inserts two spaces, or indents every selected line; Shift-Tab removes one level. ⌘] and ⌘[ also indent and outdent, and ⌘/ turns `//` comments on or off for the selected lines.
- ⌘F opens the find bar for searching and replacing.
- **Debug in WebKit Inspector** opens macSVG's WebKit Inspector with its debugger on, and runs the applied script again. Each inline script is listed in the Inspector's **Sources** tab by name, as `macsvg-` plus its element id and `.js`, such as `macsvg-animation-script.js`. Choose **By Path** to find it. Its lines are numbered from 1, so they match the line numbers in the editor. Click a line number to set a breakpoint, then press **Run Again**. If a short script is missing from the list, it had already finished when the Inspector opened; press **Run Again** and it appears. Turn on **All Exceptions** (or **Uncaught Exceptions**) to pause at the statement that fails, with the call stack and variables. A `debugger;` statement in your code pauses there too. Errors show as a red mark on the failing line. The names are given only to the copy shown in the web view, never to your saved file. The same Inspector is in the SVG menu as Show WebKit Inspector.

While the window is open, the panel shows a note in place of its small code view. Edits are shared, so closing the window leaves the code in the panel with any unapplied edits. Opening a link or embedded library closes the window, and so does closing the document.

### Library link

Library link mode adds a `script` element that loads a JavaScript library from a web address, with no code of its own. Choose the library and version, and macSVG fills in the address.

<img src="/wordpress/wp-content/uploads/2026/12/script-element-editor-library.png" width="310" height="360" alt="The Script Element Editor in Library link mode, showing SVG.js version 3.2.4" style="max-width:100%;height:auto" />

The list includes SVG.js, D3, GSAP, Anime.js and Snap.svg, each with two or three pinned versions, and **Other URL…** for any other library. **Check Loaded** tests whether the library is available to scripts, for example "Loaded: SVG is available to scripts." A library must come before the scripts that use it, so put its `script` element above them in the Elements outline.

macSVG itself downloads nothing when you link a library. The page that displays the file does, so a linked file works only while the viewer is online and the address still exists.

### Scripts from AI apps

*New in macSVG 1.7.* An AI app can [propose a script](/user-guide/using-ai-apps-with-macsvg/#scripts-from-ai-apps), which goes in only when you approve it. You can edit it here like any other script, but changing the code ends the network access you approved. Requests that macSVG blocked are shown with the run-time errors.

### Stopping scripts while you edit

A running script can keep changing a shape's attributes while you try to edit it. Click **Disable JavaScript** in the panel or the editor window, or choose **WebKit > Disable JavaScript**, to stop the drawing's scripts. Selection handles and the other editing tools keep working. The button then reads **Enable JavaScript**. Click it to run the scripts again: macSVG reloads the drawing, as the reload button in the timeline does, so the animation starts from the beginning.

### Library documentation

**Look up a word in the code.** Right-click a word in the script, in the panel or the editor window (or in the Edit XML Text sheet), and choose **Look Up "word"**. The submenu offers:

- a search of the documentation of each library macSVG can insert, with the libraries your drawing uses listed first and marked "(used here)". macSVG finds them from the script's addresses and from calls such as `SVG(`, `gsap.`, `d3.`, `anime(` and `Snap(`.
- a search of the MDN JavaScript and Web API documentation, for plain JavaScript and the DOM.
- the MDN page for the SVG element or attribute of the same name, when there is one. Names with hyphens, such as `stroke-width`, are looked up whole. For example, `animate` offers the SVG `<animate>` element, and `rotate` offers the SVG `rotate` attribute.

The library searches open your web browser on a search of that library's documentation site for the word, so the word you looked up is sent to the search engine (DuckDuckGo). The Anime.js entry opens its version 3.2 documentation page, because the Anime.js site now covers version 4. Right-click the word itself, not the space beside it.


The **Help** menu has a **JavaScript Library Documentation** submenu with links to the official documentation of the libraries macSVG can insert: SVG.js 3.2, GSAP 3, D3, Anime.js 3.2 (the version macSVG inserts, whose documentation is on GitHub because the Anime.js site now covers version 4), and Snap.svg. It also links to the MDN JavaScript and SVG references. The links open in your web browser.

### Embedding a copy for offline use

Tick **Embed a copy in this file (works offline)** and press Apply to store the library inside the SVG file instead of linking it.

1. macSVG asks first, naming the library, the download size and the host. It downloads nothing until you press **Download and Embed**.
2. It downloads the pinned file and compares it with a SHA-256 fingerprint stored in macSVG for that version. If the download fails or does not match, nothing is embedded and the message says why.
3. The library code replaces the link, after a comment line that names the library and version. The file grows by the library's size: about 17 KB for Anime.js, 72 to 82 KB for GSAP, SVG.js and Snap.svg, and 280 KB for D3.

Selecting an embedded script shows the library and version rather than 80 KB of minified code. To go back to a link, untick Embed and press Apply. Embedding is offered only for the listed libraries, not for Other URL.

### Limits

- Script-driven animation does not appear in the animation timeline, so use SMIL when you need it there. Image, video and GIF exports show scripted animation correctly from macSVG 1.7; earlier versions may not capture it.
- Many viewers and services do not run scripts in SVG files, or run them only when the file is opened directly in a browser. A file used as an `<img>` runs no scripts.
- Only add scripts and libraries you trust, and open files from other people with care: a script in an SVG file runs when the file is opened.
