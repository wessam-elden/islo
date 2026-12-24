---
title: "Islo privacy policy"
description: "What Islo reads on your PC, what it keeps, and the few things that go over the internet: no account, no ads, no tracking."
lang: en
twin: /ar/privacy/
---

<p class="other" lang="ar" dir="rtl"><a href="../ar/privacy/">اقرأ هذه الصفحة بالعربية</a></p>

# Islo privacy policy

*Last updated: 24 December 2026*

Islo is a live island at the top of your Windows screen, made by WE & MO Studio. This page says what
it reads on your PC, what it keeps, and the few things that go over the internet.

## In short {#section-1}

- **No account, no ads, no tracking.** Islo has no servers of its own, and collects nothing about you.
- **What it shows you stays on your PC**: your notifications, what you copy, your notes, your prayer times.
- **Two things come from the internet**: the weather (its service gets your approximate place) and song
  lyrics (their service gets the song's title and artist). Nothing else about you goes with them.
- **Nothing reaches us unless you email it to us yourself.**
- **Uninstalling Islo from the Microsoft Store deletes everything it kept.**

This policy is about the Microsoft Store version. A few early testers have a version we gave them
directly, with features the Store version doesn't have yet: they're [at the end](#direct-version).

- [What Islo reads and keeps on your PC](#section-2)
- [What goes over the internet](#section-3)
- [When you write to us](#section-4)
- [The Microsoft Store](#section-5)
- [Children](#section-6)
- [The version we gave testers directly](#direct-version)
- [Changes](#section-8)
- [Contact](#section-9)
{: .toc}

## What Islo reads and keeps on your PC {#section-2}

- **Notifications** from your apps are read from Windows' notification list
  to show them on the island. Windows asks you first, and Islo reads them only
  while you allow it; you can turn it off in Windows' Settings (Privacy,
  Notifications). Their text is never saved to disk or sent anywhere. While
  you're away from the PC or in a focus session, what came is kept in memory for
  the card that greets you when you're back, at most 12 hours, and it's gone when
  Islo closes. The names under "While you were busy" (who wrote while their card
  couldn't show, and which groups) are in memory only too, until you open the app,
  clear them or close Islo, and at most two hours after you've seen them, or twelve
  after the last message if you haven't. A verification code is copied only when you
  press Copy, and marked so Windows' clipboard history and cloud clipboard
  skip it.
- **Pinned people**: the people and groups you pin are saved in `pinned.dat`
  in Islo's folder (below), encrypted with Windows' encryption for your account.
- **What you copy** shows on the island for a moment. It's never saved to disk or
  sent anywhere. In version 1.0.3 the last 20 things you copied also stay in Islo's
  memory until it closes, even with this card turned off; from version 1.0.4 they
  don't. What a password manager copies (it marks it as a secret) is skipped, and
  from version 1.0.4 so is a password you copy in Chrome or Edge.
- **Notes, your settings and your focus sessions** are saved in Islo's folder, with
  your approximate place for the weather (so it isn't looked up again each time).
- **Your location**: when you haven't typed a city, Islo asks Windows' location
  service where your PC is, for prayer times and the weather. Windows asks you
  first. Islo rounds it to about a kilometre and names it from a list of cities
  inside Islo, on your PC. It goes nowhere else, except as those coordinates to
  MET Norway for the weather (below). If location is off, type your city in
  Settings → Weather.
- **Music**: what's playing comes from Windows' media controls. Lyrics found
  for a song are saved in the `lyrics` folder inside Islo's (with the song's title
  and artist), so a song heard before shows them at once; at most 10 MB, the
  songs not heard for longest go first. When a browser or Spotify names the
  wrong song or video, Islo looks for the right one in the titles of the open
  windows. They're compared there and then, never saved or sent.
- **Downloads**: Islo watches your Downloads folder for files that are downloading
  or have just finished: their names and sizes, to show how much is left and tell
  you when one is done. It doesn't open them. For a download in Edge, Chrome, Brave
  or Opera, it reads from the browser's own files (its history, and its list of
  running downloads) only the downloads still in progress (each one's file and
  size); never the pages you visit. When the browser hasn't named a download yet,
  Islo takes the name from the web address kept with the file. The address is never
  saved or sent.
- **Camera, microphone, battery and devices**: Islo only notices that they changed
  (for example, "the microphone is in use", and by which app). It never records sound or video.
- **Your PC's state**: for the System page Islo reads how busy the processor, memory,
  disk and network are, and the names of the apps using them most. Shown on the
  island only, never saved or sent.
- **Screenshots**: when you take one, Islo opens that new picture to show it
  small on the island, ready to drag. A screenshot that is only on the
  clipboard (no file) gets a file in the `Screenshots` folder inside Islo's when
  you drag it; the newest 20 are kept. Of your other files, Islo opens only a
  sound you choose for the prayer times, and your desktop picture when the island
  takes its colour from it. It never uploads any file.
- **The keyboard**: Islo is never told which keys you press. For its Caps
  Lock and keyboard-language cards it asks Windows a few times a second
  whether Caps Lock or Num Lock is on and which language the window in front
  types in. It can't see or record what you type. It also asks how long ago the
  keyboard or mouse was last used, and whether the PC is locked or asleep, to
  know whether you're at it. While something plays or fills the screen, it also asks
  whether an app is keeping the screen on, as a video does: so a film you watch
  without touching anything doesn't count as being away.
- **The app in front**: Islo looks at which app is in front, to step aside
  for apps that fill the screen, and to clear "While you were busy" once you
  open the app those messages came from. It also checks whether Telegram is
  running: Telegram shows its own pop-ups unless you turn on Windows notifications
  in it, and Islo tells you so, once.
- **A log** (`islo.log`) in Islo's folder helps fix problems. It never
  contains notification text, codes, who wrote to you, what you copied, or your
  notes. It does contain names: the apps and sites that sent notifications, the
  apps that filled the screen, your city, USB drives and headphones, and the places of
  files it uses on your PC (from version 1.0.4 without your Windows user name). It stays on
  your PC unless you send it yourself.
- **If Islo crashes or stops responding**, it saves `islo-crash.dmp` or
  `islo-hang.dmp` in the same folder, to find out why. It can hold bits of what
  Islo had in memory at that moment, and it stays on your PC unless you send it
  yourself.

**Islo's folder** is its own, inside Windows' folder for the app
(`%LOCALAPPDATA%\Packages\WEMOStudio.Islo_...\LocalCache\Local\Islo`). Settings → General →
"Open data folder" opens it. Uninstalling Islo deletes it with everything in it.

## What goes over the internet {#section-3}

Islo talks to these services, and only for the features below. Each is
sent only what it needs:

| Service | What for | What it receives |
|---|---|---|
| [MET Norway](https://api.met.no) (the Norwegian Meteorological Institute) | Weather | Approximate coordinates of your city (to about a kilometre), and your internet address (every website sees it). A city you type is found in a list inside Islo, on your PC: its name is not sent anywhere. |
| [LRCLIB](https://lrclib.net) | Synced lyrics for the song playing | The song's title, artist and length, and your internet address (every website sees it). You can turn lyrics off in Settings → Music. |
| Microsoft (`msftconnecttest.com`) | Opened only if you click "Sign in" on a card that says the network needs a sign-in page (e.g. hotel Wi-Fi) | What any browser sends when opening a page |

Prayer times are worked out on your PC. Islo doesn't send your notifications,
your clipboard, your notes, or anything else over the internet.

## When you write to us {#section-4}

"Send feedback" (Settings → General) opens your own mail app with an email to
us, with Islo's version and your Windows version already written. You see
all of it, and nothing goes unless you press Send.

"Send a problem report" (Settings → General, or the card Islo shows once after it
closed unexpectedly) puts Islo's log, the technical records of the last crash
and freeze if there are any (all above), and your Islo and Windows versions and
Islo's language in one file on your Desktop, then opens your mail app with an email to us. Islo sends
nothing itself: you attach the file and send it, or don't. You can open the file
first to see what's in it.

**What we do with it**: your email reaches our mailbox, islo.support@gmail.com (Gmail, so Google
keeps it as it keeps any email). Only we at WE & MO Studio read it, only to answer you and fix the
problem, and we give it to no one. We delete a report's file once its problem is fixed, and within
90 days at most. Ask us at any time and we delete it, and your emails, at once.

## The Microsoft Store {#section-5}

Microsoft delivers Islo and its updates under Microsoft's own privacy statement. Microsoft
shows us totals only, such as how many installs and how often a version crashed, never
who you are.

## Children {#section-6}

Islo collects no personal information from anyone, including children.

## The version we gave testers directly {#direct-version}

This part is only for the early version some testers got from us as a file, not from the Microsoft
Store. All of the above holds for it too, except:

- **Its folder** is `%LOCALAPPDATA%\Islo`, and it stays after you remove Islo: delete it yourself.
- **Notifications** are read from Windows' own list of them, without Windows asking you first.
- **Your location** follows Windows' "Let desktop apps access your location".
- **What you copy** is also kept in memory for the Clipboard page, until Islo closes.
- **The shelf** (files and text you put there) is saved in Islo's folder.
- **Dev servers**: it sees which programs on this PC are waiting for connections (a development
  server) and the project folder each was started from. Shown on the island only, never sent.
- **The log** can also hold the names of your dev projects, your home network, and files sent to or
  from your phone.
- **Distracting apps and sites**: during a focus session only, to warn you about the ones you
  chose, it also looks at the title of the window in front (a browser's shows the page's title). It's
  compared with your list there and then, never saved or sent.
- **Your calendar**, only if you add it in Settings → Calendar: Islo reads it from the calendar's
  secret iCal address, which you copy from Google Calendar or Outlook. The address is saved only in
  `settings.ini` on your PC and never written to the log. Every 15 minutes Islo downloads it directly
  from Google or Microsoft over https, from that address and nowhere else. Today's and tomorrow's
  events are kept in `calendar-events.tsv` in the same folder for the island to show; nothing about
  your calendar is sent anywhere.

### Your phone (on your home Wi-Fi only)

If you use the shelf's "Send to phone", "Share once", or link a phone on the
Phone page, Islo runs a small web server on your PC so your phone's browser can
open a page Islo serves. Nothing goes over the internet, and nothing is
installed on the phone.

- **Where**: only on networks Windows calls private (or a work domain), never
  public ones (cafés, airports), and only on that network's own address.
  Windows' firewall asks you the first time.
- **When**: only while a code is on screen, a one-time link is open (it closes
  10 minutes after the last activity), or a phone is linked. You can turn it
  off in Settings → Pages → Phone. Unlinking a phone stops its key at once;
  Islo still answers that phone with "unlinked" for 7 days, then stops
  listening if no other phone is linked.
- **What's stored on your PC**: the linked phone's
  name, its key (protected with Windows' encryption for your user account),
  when it was last seen, the list of what's waiting for it (file names and
  where they are; text and links in plain text; kept 7 days), and the last 20
  things sent and received (names and sizes). Files from the phone are saved
  in `Downloads\Islo` and put on the shelf.
- **Text from the phone** shows on the island. It reaches your clipboard only
  if you click Copy.
- **How it travels**: plain http, as devices on a home network do (there's no
  certificate for a home address). Files, text and short-lived session codes
  travel unencrypted on your Wi-Fi, so someone who can watch your Wi-Fi's
  traffic could see them. The phone's key itself is never sent: the phone
  proves it has it instead, and the key changes every time the phone opens
  Islo. A device that pretends to be your PC on your Wi-Fi could take the
  current key; the next time your phone opens Islo, Islo notices and tells you
  on the island. Use it on a Wi-Fi you trust.

## Changes {#section-8}

If this policy changes, the new version will be published here with a new date.

## Contact {#section-9}

WE & MO Studio: islo.support@gmail.com
