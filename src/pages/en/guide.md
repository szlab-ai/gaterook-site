---
layout: ../../layouts/GuideLayout.astro
title: "User guide"
description: "Set up protection, inspect connections, manage app rules and clear history on your Mac."
lang: en
page: guide
updated: December 12, 2026
---

GateRook runs on Apple silicon and Intel Macs with macOS 26 or later. You can get started without an account.

## Enable protection

1. Open GateRook and choose **Open Network Extensions**. If you skipped setup, click the shield at the top of the window to continue.
2. In **System Settings › General › Login Items & Extensions › Network Extensions**, enable the switch matching your installed copy of GateRook. Confirm the system prompt.
3. Return to GateRook. When macOS asks whether **GateRook Network Filter** can filter network content, choose **Allow**. If you previously cancelled, click **Retry**.

Load a new page in a browser. Check the shield for protection status and look for fresh connections in the sidebar. If you still see no activity, follow the [troubleshooting steps](/gaterook-site/en/support/).

## Explore connections

Select an app in the sidebar or search for a domain or IP address. Pick a destination on the globe to filter the list. Use the timeline to see past activity.

Locations are estimates from an offline IP database. Even without a location, you can inspect the recorded address, port and rule decision.

## Pro

Live monitoring and the last 24 hours of history are free. Pro adds blocking, rules and up to 30 days of history. Open **Settings › Pro** for monthly, yearly and lifetime options. All include the same features.

Subscriptions renew automatically until cancelled in your App Store subscription settings. Lifetime is a one-time purchase. On another Mac, sign in to the App Store with the Apple Account used to purchase Pro, then choose **Settings › Pro › Restore purchases**. [Terms of use](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)

## Block or allow an app

With Pro, select an app and choose **Block**. This prevents new connections and closes existing connections tracked by GateRook. The app can reconnect when you lift the block. Connections through a local proxy may appear under the proxy process.

Try this first with an app that can easily reconnect, such as a browser. Blocking a file sync app can interrupt a transfer.

## Manage history

Open **Settings › History** to set a retention period and a storage limit. Clearing connection history leaves your rules in place.

## Pause or remove protection

Monitoring and filtering can continue after you quit GateRook. To stop temporarily, choose **Settings › Advanced › Pause Protection**.

**Remove System Extension** stops filtering and preserves your rules and history. You’ll need to install and approve the extension again to resume protection.
