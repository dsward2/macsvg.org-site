---
layout: default
title: "Sharing a Document Live"
permalink: /user-guide/sharing-documents/
---

*New in the [macSVG 2.0 test version](/prerelease/). It is not in macSVG 1.9.*

You can share an open document with up to five people, on the same local network or over the internet. Everyone sees the changes as they are made. For each person, you decide:

- **View Only:** this person can look at the document and copy from it, but not change it.
- **Can Edit:** this person can change the document too, at the same time as you.

Everyone needs a Mac with macSVG 2.0 beta 3 or later. In 2.0 beta 1, others can only watch, and it cannot join a document shared from a later version. If the versions do not match, macSVG says which Mac needs an update.

The connection is encrypted, and there is no account. The document goes directly from your Mac to theirs, unless you choose to use a [relay](#over-the-internet).

## Sharing your document

1. Open the document and choose File > Share Document….
2. Check your name. People on the network can see it, but not the name of the document. If someone is not on your network, also turn on “Allow people on the internet”. See [Over the internet](#over-the-internet).
3. Click “Start Sharing”. If macOS asks whether macSVG may find devices on your local network, click “Allow”.
4. Send the invitation. “Invite…” sends a link with AirDrop, Messages or Mail. You can also copy the invitation code and tell people the code yourself.
5. When someone asks to join, click “View Only”, “Can Edit” or “Decline”. Nobody sees the document before you agree.

To change your mind later, use the menu beside the person's name in the sharing window. It works at once.

Send the link or the code only to people you want to invite. “New Code” makes the old code and link stop working, and people who have joined stay. “Remove” disconnects one person and also makes a new code.

“Stop Sharing” disconnects everyone. Each person keeps the copy they have. Changes made after that are not combined again.

## Over the internet

Turn on “Allow people on the internet” in the sharing window before you click “Start Sharing”, and choose one of three ways. It is off each time you share a document. While you share, you can still turn on the first way. For the other two, click “Stop Sharing” and start again.

- **macSVG opens a port in the router.** This needs no preparation if your router allows it. macSVG closes the port when you stop sharing or quit.
- **I have opened a port in the router myself.** Use this if the first way fails. In the router's settings, pass a TCP port, such as 8475, on to your Mac. Type the same number in macSVG.
- **Use a relay.** Use this if your router cannot open a port at all, for example because your internet provider shares one address among several customers.

When it works, the sharing window shows your internet address, and the invitation link contains it. **Send the link after that.** An older link works only on your own network.

When someone asks to join from the internet, macSVG shows the address they come from. If you do not expect anyone, click “Decline”. After ten wrong codes, or three requests that you declined, macSVG ignores that address for 10 minutes.

## Setting up a relay

A relay is a small program on a computer that everyone can reach, such as a rented server. It passes on what the Macs send, but cannot read it. Only the person who shares needs to know about the relay. The others just use the link.

1. Copy [macsvg-relay.py](https://github.com/dsward2/macSVG/blob/master/relay/macsvg-relay.py) to that computer. It needs Python 3.8 or later, and nothing else.
2. Open the TCP ports 8475 to 8495 in its firewall. If the computer is behind a router, such as a server at home, pass the same ports on to it in the router too.
3. Start the relay with `python3 macsvg-relay.py`. The first time, it makes an access key and prints it.
4. In the sharing window, choose “Use a relay”, and type the relay's address and the access key.

Type the address that people outside can reach. For a server at home, that is your public internet address or its name, not an address such as `192.168.1.20`.

Give the access key only to people who share documents with your relay. The [instructions of the relay](https://github.com/dsward2/macSVG/tree/master/relay) explain how to keep it running.

## Joining a document

Click the invitation link, or choose File > Join Shared Document…. There are three ways to find the document:

- **List:** choose the other Mac and type the invitation code.
- **Address:** type an address shown in the owner's sharing window, such as `192.168.1.20:50123`, and the invitation code.
- **Link:** paste the invitation link. It already contains the code. This is the easiest way over the internet.

Enter your name and click “Join”. The document opens when the owner agrees. Below its name, the window says who shares it, and “View Only” if you cannot change it. Zoom and scrolling are your own. You can save your copy as a file of your own.

## Working together

**Names and colors.** Circles in the title bar show who has the document open, one color for each person. Point at a circle to see the name. What someone has selected has an outline in that color, with the name beside it. The outlines are only on your screen, never in the drawing or in exported pictures. You also see them with View Only.

**Pointers.** While someone's mouse pointer is over the drawing, everyone else sees an arrow with their name at the same place, at any zoom. To hide the arrows of the others, turn off “Show where others point” in the chat.

**Chat.** Click the speech bubble in the title bar, or choose File > Show Chat. Everyone who has the document open can read and write, also with View Only. If the chat is closed, a new message appears at the bottom of the drawing for a few seconds, and the speech bubble shows how many you have not read. People who join later see only new messages. macSVG does not save the chat.

**One person at a time for each element.** While someone drags an element, or has its XML text open, nobody else can change it. Its outline then says “changing”. If you try anyway, a line above the attributes says who is changing it, and your change is not kept. Everything else in the drawing can be changed as usual. The element is free again when the drag ends or the XML text is closed. If that person loses the connection, it is free after about 6 seconds.

**The same path.** Two people can drag different points of the same path, polyline or polygon at the same time. Both changes are kept. Two people can also change different properties in the same `style` attribute.

**Two changes at the same moment.** If two people set the same attribute at nearly the same time, the later change counts. If they change the same text, the first one counts, and the other person is told and can copy their own text. Everyone always ends up with the same drawing.

**What you are typing stays.** Changes by others do not interrupt you. If someone changes the value you are typing, macSVG tells you, and your text replaces it only when you apply it. If your text has no place anymore, for example because the element was deleted, “Copy My Text” keeps it for you.

**Undo takes back only your own changes.** A change is undone on the Mac where it was made. If someone is changing the element right now, Undo waits: try it again in a moment.

If someone has changed the same thing after you, Undo asks first:

- **Leave It** changes nothing. The step stays on your Undo list, so you can decide later.
- **Go Back** returns to how it was before your change. This also takes back the other person's change.
- **Skip** takes the step off your list and changes nothing, so that you can undo earlier changes. If a part of your change can still be undone, the button is **Undo the Rest**.

Redo works the same way. What someone else has deleted cannot be brought back by your Undo.

**Saving.** Each person saves their own copy. The file on the owner's Mac changes only when the owner saves it.

## Without a connection

If a Mac that joined loses the connection, the person can go on editing, if they have “Can Edit”. The window shows “Offline”, and how many changes wait to be sent. macSVG keeps trying for up to 24 hours. When the connection is back, it sends the changes and brings the copy up to date. The owner does not have to agree again.

If others changed the same thing meanwhile, their version stays. All your other changes are added. macSVG then lists what did not fit, and “Open My Version” opens the drawing as you had it, as a separate document.

- **Keep the document open until the connection is back.** Changes that wait are not sent after you close it or quit.
- **If the owner stops sharing meanwhile,** your changes cannot be sent. You can still save your copy.
- **To make room for someone else,** the owner can remove a person who is offline. Until then, that person keeps their place.

## Scripts and internet links

**In a document you joined.** A document from someone else could contain scripts. In a joined document, scripts do not run and nothing loads from the internet until you allow it in the WebKit menu, with “Enable JavaScript…” or, in a document without scripts, “Load Internet Links…”. macSVG asks first. Allow only what you trust. Linked video, sound and frames stay off.

**In a document you share.** Your own scripts and links keep working at first. If someone with “Can Edit” adds a link to the internet, it does not load on your Mac until you allow it. If someone adds or changes a script, all scripts and internet links in your window stop, and macSVG asks whether to allow them.

“Keep Off” does not remove anything from the document. The script is saved with it, and can run when you open the file again. If you do not want it, delete it before you save.

## Using a VPN

If both Macs are on the same VPN, you do not need “Allow people on the internet”. This has been tried with WireGuard.

- **Use the address or the link.** The list is usually empty on a VPN.
- **Run the VPN on the Mac itself.** An iPhone does not share its VPN with a Mac that uses its Personal Hotspot.
- **The VPN must reach the owner's Mac.** If the VPN server is on the owner's network, the other Mac's VPN settings must include that network. In WireGuard this is “Allowed IPs”, for example `192.168.1.0/24`.
- **The two networks need different addresses.** If both use `192.168.1.x`, for example, the connection may not go through the VPN.

## If joining does not work

- **The list is empty:** guest and office networks often block it. Use the address or the link.
- **The Mac cannot be reached:** check that both Macs are on the same network or VPN, or that the owner allows people on the internet, and that the owner is still sharing. The number after the colon in the address can change each time, so use the current one.
- **macOS blocks the connection:** in System Settings, check that macSVG is allowed under Privacy & Security > Local Network (macOS 15 and later), and in the firewall if it is on.
- **It works at home, but not from outside:** the link was probably made before “Allow people on the internet” was on. Send a new one.
- **The relay cannot be reached:** check that it is running, and that TCP ports 8475 to 8495 are open. Some servers have more than one firewall, such as `ufw` and `firewalld`. Each of them must allow the ports, and so must the router if there is one.
- **The code is refused:** ask the owner for the current code.
- **macSVG says that a Mac needs an update:** install the same version on all Macs.
