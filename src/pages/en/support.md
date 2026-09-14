---
layout: ../../layouts/GuideLayout.astro
title: Support
description: How to get help with GateRook, and what to include so the answer is useful.
lang: en
page: support
updated: 14 September 2026
---

## Getting in touch

Write to **[szlab.ai@outlook.com](mailto:szlab.ai@outlook.com)**. One person reads that mailbox, in English or Simplified Chinese, and usually answers within a couple of days.

GateRook reports nothing about itself to anyone, so a problem you do not describe is a problem nobody knows about. When something goes wrong, what you write is all there is.

## What to include

- Your macOS version, and whether the Mac is Apple silicon or Intel.
- GateRook's version and build number, from **GateRook ▸ About GateRook**.
- What you expected to happen, and what happened instead.
- Whether the shield in the toolbar said protection was on at the time.

Please do not send screenshots of the connection list unless you have looked at what is in them. They name the applications you run and the addresses they reached.

## Common situations

### macOS never asked me to approve the system extension

The request appears once, as a notification, and it is easy to miss. Open **System Settings ▸ General ▸ Login Items & Extensions ▸ Network Extensions** and allow GateRook there. Until it is allowed, GateRook can neither watch connections nor block them.

### The list is empty under "Now"

"Now" is a rolling five-minute window of connections that were opened while GateRook was running. A quiet Mac is genuinely empty there. Switch to **Last hour** or **Today** to read from history instead.

### An application shows as unidentified

That means macOS could not give GateRook a stable code-signing identity for the process. It is usually an unsigned or ad-hoc-signed binary. Connections from it are still shown, but a rule cannot be attached to an identity that is not stable.

### I blocked something by accident

Every decision is reversible from the same control that made it, and a first-connection notice carries its own undo. Blocking affects new connections; anything already open stays open.

## Uninstalling

Quit GateRook, then drag it to the Trash. macOS removes the filter extension with it, and the history database goes with the application's container. Nothing is left on a server, because nothing was ever put on one.

## Privacy

See the [privacy policy](/gaterook-site/en/privacy/) for what GateRook processes and where it stays.
