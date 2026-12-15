---
layout: default
title: "Rapid Testing With Built-in HTTP Server"
permalink: /user-guide/rapid-testing-with-built-in-http-server/
---

macSVG includes a built-in HTTP server, which allows a document to be quickly previewed with standard Mac web browsers like Safari, Chrome and Firefox, and other devices on the local area network, including iOS devices, PCs, etc.

By default, the HTTP server is not enabled.  To enable or disable the HTTP server, choose “Settings…” in the macSVG menu (“Preferences…” on older versions of macOS), and set the checkbox labeled “Enable HTTP Server” accordingly.  The port number for the HTTP server can also be set in the macSVG Settings window.  The default port number is 8080.

<img src="/wordpress/wp-content/uploads/2016/12/macsvg_preferences_window.png" width="880" height="532" alt="The macSVG Settings window" />

*New after macSVG 1.2:* the server accepts connections only from your own Mac unless you also turn on “Allow access from other devices”, which is off by default. While it is off, the preview address uses `localhost` and the share button is disabled. Turn it on before connecting from phones, tablets or other computers as described below.

When the HTTP server is activated for the first time, macOS will request permission for the application to accept incoming network connections –

<img src="/wordpress/wp-content/uploads/2016/12/accept-connections.png" width="420" height="178" alt="accept-connections" />

Click “Allow” to enable macSVG’s built-in HTTP server to receive connections, or “Deny” to to block incoming network connection requests.

The easiest way to test the HTTP server is to click on the button in the SVG tools palette labeled with the URL of the server –

<img src="/wordpress/wp-content/uploads/2016/12/tool_palette_and_controls.png" width="300" height="248" alt="tool_palette_and_controls" />

In this case, the button is labeled “https://192.168.10.8:8080”.  In most cases, a different URL will be displayed on your Mac.

Clicking on that button will launch the default web browser on your Mac, such as Safari, and navigate the browser to the specified URL.

It is also possible to manually enter the URL into other web browsers on your Mac.

The Xcode iOS Simulator app can also connect to the macSVG HTTP server.  Launch a web browser like Safari Mobile, and enter the URL as usual.

Other devices on your local area network can also connect to the macSVG HTTP server, so it is easy to get an instant view of an open macSVG document on external hardware like iPhones, iPads, Android devices, other Macs, Windows PCs, etc.

Another way to test macSVG designs for Android browsers is to install the “Andy” emulator on the Mac.  It will emulate an Android device, and web browsers like Google Chrome and Firefox for Android can be installed for testing purposes.  The Andy simulator is available as a free download at <https://andyroid.net>.
