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
4. Click the button for your AI app and follow the steps. macSVG adds itself to that app's settings, keeping a backup of the old settings file. macOS asks you to choose the file or folder once.
5. Click “OK”, and keep macSVG open while the AI app works.

There are buttons for Claude Code, the Claude desktop app, Visual Studio Code, ChatGPT Codex (also used by the ChatGPT desktop app), Grok Build and Google Antigravity. macSVG has been used with Claude Code and Claude Desktop; setup for the other apps has not been confirmed with those apps. Quit Claude Desktop before setting it up. If macSVG cannot safely change a settings file, “Copy Instead” gives you the text to paste yourself.

*Trademarks.* Claude, Claude Code and Claude Desktop are trademarks of Anthropic, PBC. ChatGPT and Codex are trademarks of OpenAI. Grok is a trademark of xAI. Google and Antigravity are trademarks of Google LLC. Visual Studio Code is a trademark of Microsoft Corporation. Other names belong to their owners. They are used here only to name the apps that macSVG can connect to. macSVG is not affiliated with or endorsed by these companies.

While AI access is on, each document window's title bar shows “AI access: can edit”, “view only” or “not running”. Click it to open the settings.

## What the AI app can do

| Tool | What it does | Needs “change documents” |
|---|---|---|
| `list_documents` | Lists the open documents and their canvas sizes | No |
| `get_outline`, `get_elements`, `get_selection` | Reads the element tree, the SVG source and your selection | No |
| `render_preview` | Makes a picture of the document or one element, also at chosen times in an animation | No |
| `set_animation_state` | Plays, pauses or turns off animation in the document window | No |
| `set_export_duration` | Sets the [export length](/user-guide/macsvg-user-interface/animation-timeline/#export-length) for video and GIF export, or removes it. `list_documents` shows the stored length and macSVG's estimate | Yes |
| `add_elements`, `set_attributes`, `replace_element`, `delete_elements` | Changes the drawing | Yes |
| `new_document` | Opens a new, untitled SVG document, optionally at a given size and with an animation library (SVG.js, GSAP, D3, Anime.js or Snap.svg) and a starter script that animates the sample text | Yes |
| `save_document` | Asks you to save; macSVG shows a confirmation or the Save panel | Yes |

Each change is one step of Undo. To watch a drawing take shape, ask the AI app to work in small steps, the background first. A new document is opened at the size of the document that is already open, unless you ask for another size.

For example:

- “Draw a lighthouse on a cliff in the open macSVG document, one part at a time.”
- “Look at my selection and make its colors warmer.”
- “Animate the sun rising.” The AI app starts the animation playing as soon as it has checked it.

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

- The server accepts connections only from your Mac, and only with a private token that the setup buttons copy for you. “Reset Token…” disconnects every app until you set it up again.
- **Whatever the AI app reads from a document, including hidden text, is sent to its AI service.** Turn the settings off when working on documents that must stay private.
- SVG sent by the AI app is checked: scripts, event handlers and links to anything outside the document are refused. Content already in a file you open is not filtered.
