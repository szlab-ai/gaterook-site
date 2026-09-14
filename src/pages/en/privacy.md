---
layout: ../../layouts/GuideLayout.astro
title: Privacy Policy
description: What GateRook processes, where it is kept, and why none of it can leave your Mac.
lang: en
page: privacy
updated: 14 September 2026
---

## The short version

Connections, rules and history are stored only on this Mac. GateRook has no account and no analytics, and it resolves locations from a database on this Mac.

GateRook is an application firewall. To do its job it necessarily sees which of your applications opened a network connection and where that connection went. That is precisely why it is built so that none of it can go anywhere else.

## What GateRook processes on your Mac

When one of your applications opens an outbound connection, GateRook records:

- **Which application** — its name, bundle identifier and code-signing identifier as the kernel reports them.
- **Where it went** — the destination address and port, the protocol, and the hostname when the system supplies one.
- **When** — the time the connection was opened.
- **What you decided** — the allow or block rule you set for that application, and when you changed it.

GateRook does **not** see the contents of your connections. Its system extension implements only the callback that fires when a flow is opened; it never registers to receive connection data, so the bytes your applications send and receive are never handed to it and never leave the kernel's path.

## Where it is kept

All of it stays in GateRook's own sandbox container on this Mac, in a local SQLite database. Nothing is copied to iCloud, to a server, or to any other device.

History is swept on a schedule you choose in Settings: 1 day, 7 days, 30 days, 90 days or a year. The default is 30 days. Records older than the window are deleted automatically. Deleting the application removes its container and everything in it.

## What GateRook sends

Nothing.

- There is no account and no sign-in.
- There is no GateRook server, and the application does not contact one.
- There is no analytics, no usage measurement, no crash or diagnostics reporting, and no advertising identifier.
- There are no third-party SDKs.
- Geolocation is answered by a database shipped inside the application bundle, so placing a destination on the globe does not itself make a network request.

The only network activity GateRook can cause is a link you click yourself in the About window, which opens in your browser.

## Permissions GateRook asks for

- **A network filter system extension.** macOS asks you to approve this the first time. Without it GateRook can watch nothing and block nothing.
- **Notifications.** Optional, and used only to tell you once when an application reaches the network for the first time. Declining costs you nothing else.

GateRook does not ask for Location Services, Contacts, Photos, Full Disk Access, or access to any file outside its own container.

## Apple

If you obtained GateRook from the Mac App Store, your purchase and download are handled by Apple under [Apple's privacy policy](https://www.apple.com/legal/privacy/). GateRook receives no information about you from that transaction.

## Children

GateRook is a developer and power-user utility. It is not directed at children and collects nothing from anyone.

## Changes

If this policy changes, the date at the top of this page changes with it, and the previous text stays in the page's history in the site repository.

## Contact

Questions about this policy: [szlab.ai@outlook.com](mailto:szlab.ai@outlook.com).
