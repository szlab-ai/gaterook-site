---
layout: ../../layouts/GuideLayout.astro
title: User Guide
description: Installing GateRook, approving its filter, reading the workbench, and deciding what your applications may reach.
lang: en
page: guide
updated: 14 September 2026
---

## Before you start

GateRook needs **macOS 13 Ventura or later** and runs natively on Apple silicon and Intel. It installs a network filter system extension, which macOS will ask you to approve once. Nothing works until you do.

## First run

1. Open GateRook. A three-step introduction explains what it will watch and what it will keep.
2. macOS asks you to allow a network extension. Approve it. If you miss the prompt, go to **System Settings ▸ General ▸ Login Items & Extensions ▸ Network Extensions** and allow GateRook there.
3. Optionally allow notifications. They are used only for first-connection notices, once per application.

The shield in the toolbar tells you the truth about protection at any moment. Click it for the detail, including a link straight into the right Settings pane when something needs your attention.

## Reading the window

One window, three columns.

- **The sidebar** is the list of applications — one list, not three tabs showing the same one.
- **The canvas** is the globe, a summary line, and a timeline along the bottom.
- **The detail column** shows the overview, or a selected application, or a selected place.

Selecting an application dims every arc but its own and focuses the globe on where it went. Selecting a place on the globe filters the sidebar to the applications that reached it. **Esc** clears the selection.

## Time is a control, not a tab

<div class="table-scroll">

| Range | What it means | Where it comes from |
| --- | --- | --- |
| Now | A rolling five-minute window | The live event stream, plus history |
| Last hour | The past 60 minutes | The local history database |
| Today | Local midnight until now | The local history database |
| 7 days | The past seven days | The local history database |

</div>

"Active" only means something inside **Now** — an application that started a new connection in the last 40 seconds. Outside Now, the word does not appear, because outside Now it would not be true.

## Allowing and blocking

Each application is allowed or blocked from one control, in the detail column. There is no second place to do it and no per-row menu to hunt through.

A decision applies to **new connections immediately**. Connections already open are left alone — macOS does not tear down an established flow because a rule changed, and GateRook does not pretend otherwise.

Every change can be undone from the same control, and a first-connection notice carries its own undo for the few seconds it is on screen.

## The globe

Arcs run from your own timezone to where each connection landed. Locations are resolved from a database inside the application, never from a lookup service, so drawing the globe costs no network traffic of its own.

Two things the globe deliberately does not do: it draws no national borders or other political geography, and it never invents a location. When a destination cannot be placed — a private address, a local proxy, an address the database does not cover — it says so instead of guessing.

If your traffic goes through a proxy on this Mac, most destinations will legitimately resolve to your own machine. GateRook detects that case and tells you, rather than drawing an empty globe.

## Settings

- **History retention** — 1 day, 7 days, 30 days, 90 days or a year. The default is 30 days; anything older is swept automatically.
- **Appearance** — follow the system, or pin light or dark. The globe follows whatever you choose.
- **Notifications** — turn first-connection notices on or off.

## The menu bar

GateRook keeps a menu bar item for the protection state and a way back to the window without hunting for it in Mission Control.

## Uninstalling

Quit GateRook and drag it to the Trash. The filter extension goes with it and the history database goes with the application's container.
