---
layout: ../../layouts/GuideLayout.astro
title: "Help and support"
description: "Troubleshoot network extension approval, missing locations and connection filtering, or contact GateRook support."
lang: en
page: support
updated: December 12, 2026
---

New to GateRook? Start with the [setup guide](/gaterook-site/en/guide/) or [email support](mailto:szlab.ai@outlook.com).

## The shield still shows no protection

- Click the shield at the top of the window to see the next step. If System Settings opens on its home page, go to **General › Login Items & Extensions › Network Extensions**.
- Match the switch to the name of the installed app. For instance, if you installed “GateRook 2”, enable that entry. Return to GateRook, click **Retry** if prompted, then allow network filtering.
- If the switch is on and GateRook keeps trying to connect, send us a screenshot of the status message with the app and system versions.

## Why are some locations missing?

Names and locations come from different sources. If macOS provides no hostname, you may only see an IP address. Private addresses have no public location. Some public addresses are also missing from the built-in database.

Proxies, VPNs and content delivery networks can affect the destination you see. Check the shield and recent activity to confirm filtering is working, even if a location is missing.

## Why does filtering continue after I quit?

macOS can run the network extension independently. Open **Settings › Advanced** in GateRook and choose **Pause Protection**. You can also remove the system extension there.

## Contact us

[szlab.ai@outlook.com](mailto:szlab.ai@outlook.com) · [Telegram group](https://t.me/sz_lab)

Include the app version and build, macOS version, steps to reproduce the issue and the result you expected. Hide IP addresses, domains, usernames and other sensitive details in screenshots or logs. Other members can see group messages. Keep diagnostics out of the group.
