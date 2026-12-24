---
layout: default
title: "Using AI Apps With macSVG (MCP)"
permalink: /user-guide/using-ai-apps-with-macsvg/
---

*New in macSVG 1.3.*

macSVG includes a [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server. An AI app that supports MCP can look at your open documents and, if you allow it, draw and change them while you watch. macSVG does not include an AI service of its own: you use your AI app and its account.

The server is off until you turn it on.

## Setting it up

1. Choose “Settings…” in the macSVG menu (“Preferences…” on older versions of macOS).
2. Turn on “Allow AI apps to view documents (MCP)”.
3. If the AI app may edit your drawings, also turn on “Allow AI apps to change documents”.
4. If the AI app may suggest JavaScript, also turn on “Allow AI apps to propose scripts, which you approve” *(new in macSVG 1.7)*. See [Scripts from AI apps](#scripts-from-ai-apps).
5. Click the button for your AI app and follow the steps. macSVG adds itself to that app's settings, keeping a backup of the old settings file. macOS asks you to choose the file or folder once.
6. Click “OK”, and keep macSVG open while the AI app works.

There are buttons for Claude Code, the Claude desktop app, Visual Studio Code, ChatGPT Codex (also used by the ChatGPT desktop app), Grok Build and Google Antigravity. macSVG has been used with Claude Code and Claude Desktop; setup for the other apps has not been confirmed with those apps. Quit Claude Desktop before setting it up. If macSVG cannot safely change a settings file, “Copy Instead” gives you the text to paste yourself.

### AI apps without a button

*New in macSVG 1.7.1.* For any other AI app that supports MCP and runs on your Mac, or if an app asks for macSVG's token, click “Show Token…” in the settings. It shows the token, command and arguments, and has two buttons:

- **Copy Token** copies only the token.
- **Copy Setup** copies the complete setup as JSON, to paste into the app's MCP settings, or into its chat if the app offers to set up macSVG for you.

If the app has no place for environment values, use `/usr/bin/env` as the command, and these arguments, with your token in place of `your-token`:

    MACSVG_MCP_TOKEN=your-token /Applications/macSVG.app/Contents/MacOS/macSVG --mcp-stdio

The token is private. Anything you paste into an AI app's chat is sent to its AI service, so share the token only with apps you want to use macSVG. If an app reports that macSVG refused the token, copy the current one again.

*Trademarks.* Claude, Claude Code and Claude Desktop are trademarks of Anthropic, PBC. ChatGPT and Codex are trademarks of OpenAI. Grok is a trademark of xAI. Google and Antigravity are trademarks of Google LLC. Visual Studio Code is a trademark of Microsoft Corporation. Other names belong to their owners. They are used here only to name the apps that macSVG can connect to. macSVG is not affiliated with or endorsed by these companies.

While AI access is on, each document window's title bar shows “AI access: can edit”, “view only” or “not running”. Click it to open the settings.

## What the AI app can do

| Tool | What it does | Needs “change documents” |
|---|---|---|
| `list_documents` | Lists the open documents and their canvas sizes | No |
| `get_outline`, `get_elements`, `get_selection` | Reads the element tree, the SVG source and your selection | No |
| `render_preview` | Makes a picture of the document or one element, also at chosen times in an animation. With `run_scripts` it plays the drawing's scripts first, for up to 20 seconds, while JavaScript is on in the document window | No |
| `set_animation_state` | Plays, pauses or turns off animation in the document window | No |
| `set_export_duration` | Sets the [export length](/user-guide/macsvg-user-interface/animation-timeline/#export-length) for video and GIF export, or removes it. `list_documents` shows the stored length and macSVG's estimate | Yes |
| `add_elements`, `set_attributes`, `replace_element`, `delete_elements` | Changes the drawing | Yes |
| `list_utilities` | Lists the [JavaScript utilities](/user-guide/javascript-utilities/), built-in and your own, with their options. *New in macSVG 1.9.* | No |
| `run_utility` | Runs one of those utilities on the whole drawing or on chosen elements. See [Utilities](#utilities) | Yes |
| `propose_script` | Shows you a script to approve. Also needs “propose scripts” | Yes |
| `get_script_status` | Reports your answer, and any run-time errors and blocked requests | No |
| `new_document` | Opens a new, untitled SVG document, optionally at a given size and with an animation library (SVG.js, GSAP, D3, Anime.js or Snap.svg) and a starter script that animates the sample text | Yes |
| `save_document` | Asks you to save; macSVG shows a confirmation or the Save panel | Yes |

Each change is one step of Undo. To watch a drawing take shape, ask the AI app to work in small steps, the background first. A new document is opened at the size of the document that is already open, unless you ask for another size.

For example:

- “Draw a lighthouse on a cliff in the open macSVG document, one part at a time.”
- “Look at my selection and make its colors warmer.”
- “Merge the letters of the logo into one path.”
- “Animate the sun rising.” The AI app starts the animation playing as soon as it has checked it.

## Utilities

*New in macSVG 1.9.* An AI app can use the [JavaScript utilities](/user-guide/javascript-utilities/) in macSVG, such as Merge Paths, Align and Distribute or Round Numbers, instead of working out the same change by itself. It can also run the utilities you wrote.

- No sheet appears. The AI app chooses the options, and macSVG refuses values that do not fit them.
- Each run is one step of Undo, with a name such as “AI Merge Paths”.
- With these tools the AI app cannot see, add or change the code of a utility.
- During the run, the utility can load only addresses that the drawing itself links to. The results are checked like other changes from an AI app: scripts, event handlers and outside links are refused.
- If you change the drawing while the utility runs, its result is not used.

A utility of your own that never ends freezes macSVG, also when an AI app runs it.

## Scripts from AI apps

*New in macSVG 1.7.* An AI app cannot put JavaScript into a drawing by itself. It can propose a script, and you decide. Turn on “Allow AI apps to propose scripts, which you approve” in the settings, then ask for something like “Propose a GSAP script that makes the ball bounce.”

A sheet shows the complete code with line numbers, any library link it would add, the web addresses it asks to use, and the AI app's own description. Read the code first. If JavaScript is off in the window and the drawing has other scripts, the sheet says that Insert and Run will start them too *(new in macSVG 1.9)*. Then choose:

- **Decline**: nothing changes.
- **Insert with JavaScript Off**: the script is added, and JavaScript is turned off in that window so you can look first. This is a setting of the window, not of the file: the script runs when the file is opened again, exported or shown in a browser.
- **Insert and Run**: the script is added and runs.

Exactly the code you saw is inserted, as one step of Undo. macSVG points out some things to look for, such as network use or a loop that may never end, but this is a reading aid and not a guarantee. An endless loop can freeze macSVG, so save your work first.

### Network limits

In macSVG, a drawing that contains a script from an AI app can load only:

- the addresses the drawing itself links to, such as a library or a picture, and
- the addresses you approved with the script. Up to five can be proposed, `https` only. An address that ends in `/` includes everything below it.

The limits cover the whole drawing, including scripts you wrote yourself. An approval belongs to exactly that code, so any change to the code ends it. Blocked requests are listed with the run-time errors in the [Script Element Editor](/user-guide/macsvg-user-interface/plug-in-editors/script-element-editor/).

**Approved Scripts…** in the settings lists the scripts that may use the network. **Withdraw** removes a script's addresses at once.

Two things to know: a site you approve can receive data in the address of a request, so approve only sites you trust, and **the limits apply only in macSVG**. In a web browser the script can use the network like any other.

## Prompts, resources and instructions

AI apps that show MCP prompts offer three from macSVG: “Animate a scene”, “Draw step by step” and “Explain this drawing”. Open documents are also offered as MCP resources, for AI apps that let you attach them.

The “Instructions for AI apps” box in the settings holds the guidance macSVG gives the AI app. You can edit it, and “Restore Default” puts the original text back.

## Claude's view

Turn on “Show what AI apps preview in a floating window” in the settings (it is available while AI access is on) to watch what the AI app sees. Each preview it makes appears in a small window titled “Claude's view”, with a caption (document, time in the animation, size) and a strip of the last 18 pictures to click through. The window never takes the keyboard focus or changes your documents. Turning the setting off closes it.

<img src="/wordpress/wp-content/uploads/2016/12/claudes_view_panel.png" width="540" height="444" alt="The Claude's view window showing five previews of an animation" />

## Pictures

An AI app cannot add links to the web, and it cannot practically type out a picture's data. To add a sample picture it sets `xlink:href="macsvg:sample-image"` on an \<image\> or \<feImage\> element, and macSVG replaces that with embedded Mona Lisa data (JPEG, or PNG if you chose it).

Your [settings for new image elements](/user-guide/svg-image-elements/#settings-for-new-image-elements) are added to the instructions macSVG gives the AI app: an embed choice asks for embedded pictures, and “Image in defs, shown by use” asks for \<image\> in \<defs\> with \<use\> elements. These are requests that the AI app may or may not follow. Reconnect the AI app after changing them.

## Privacy and safety

- The server accepts connections only from your Mac, and only with a private token that the setup buttons and “Show Token…” copy for you. “Reset Token…” disconnects every app until you set it up again.
- **Whatever the AI app reads from a document, including hidden text, is sent to its AI service.** Turn the settings off when working on documents that must stay private.
- The names, descriptions and options of your own utilities are sent too when the AI app lists the utilities, but not their code. *New in macSVG 1.9.*
- SVG sent by the AI app is checked: scripts, event handlers and links to anything outside the document are refused. Scripts can only be proposed, and go in when you approve them. Content already in a file you open is not filtered.
