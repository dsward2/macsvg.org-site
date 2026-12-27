---
layout: default
title: "Sharing a Document Live"
permalink: /user-guide/sharing-documents/
---

*New in the [macSVG 2.0 test version](/prerelease/). It is not in macSVG 1.9.*

You can share an open document with up to five people on the same local network or VPN. They see your changes as you make them. They can look at the document and copy from it, but not edit it.

Everyone needs a Mac with this version of macSVG. The document goes directly from your Mac to theirs, over an encrypted connection. There is no account and no server in between.

## Sharing your document

1. Open the document and choose File > Share Document….
2. Check your name. People on the network can see it, but not the name of the document.
3. Click “Start Sharing”. If macOS asks whether macSVG may find devices on your local network, click “Allow”.
4. Send the invitation. “Invite…” sends a link with AirDrop, Messages or Mail. You can also copy the invitation code and tell people the code yourself.
5. When someone asks to join, click “View Only” or “Decline”. Nobody sees the document before you agree.

Send the link or the code only to people you want to invite. “New Code” makes the old code and link stop working, and people who have joined stay. “Remove” disconnects one person and also makes a new code.

“Stop Sharing” disconnects everyone. Each person keeps the copy they have.

## Joining a document

Click the invitation link, or choose File > Join Shared Document…. There are three ways to find the document:

- **List:** choose the other Mac and type the invitation code.
- **Address:** type the address shown in the owner's sharing window, such as `192.168.1.20:50123`, and the invitation code.
- **Link:** paste the invitation link. It already contains the code.

Enter your name and click “Join”. The document opens when the owner agrees. Zoom and selection are your own, and do not change what the others see.

If the connection is lost, macSVG keeps trying for up to 10 minutes, and brings your copy up to date when it is back. You can save your copy as a file of your own.

## Scripts and internet links

A document from someone else could contain scripts. In a joined document, scripts do not run and nothing loads from the internet until you allow it in the WebKit menu, with “Enable JavaScript…” or, in a document without scripts, “Load Internet Links…”. macSVG asks first. Allow only what you trust. Linked video, sound and frames stay off.

## Using a VPN

People in different places can share a document if both Macs are on the same VPN. It has been tried with WireGuard.

- **Use the address or the link.** The list is usually empty on a VPN.
- **Run the VPN on the Mac itself.** An iPhone does not share its VPN with a Mac that uses its Personal Hotspot.
- **The VPN must reach the owner's Mac.** If the VPN server is on the owner's network, the other Mac's VPN settings must include that network. In WireGuard this is “Allowed IPs”, for example `192.168.1.0/24`.
- **The two networks need different addresses.** If both use `192.168.1.x`, for example, the connection may not go through the VPN.

Do not open a port in your router for macSVG. Use a VPN instead.

## If joining does not work

- **The list is empty:** guest and office networks often block it. Use the address or the link.
- **The Mac cannot be reached:** check that both Macs are on the same network or VPN, and that the owner is still sharing. The number after the colon in the address can change each time, so use the current one.
- **macOS blocks the connection:** in System Settings, check that macSVG is allowed under Privacy & Security > Local Network (macOS 15 and later), and in the firewall if it is on.
- **The code is refused:** ask the owner for the current code.
