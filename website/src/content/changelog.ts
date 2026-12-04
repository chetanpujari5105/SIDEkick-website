/**
 * Public changelog. Dates are those recorded in the project’s release documents. Mac 2.0.2, 2.1.1 and 2.1.2 are
 * public downloads; the earlier entries were internal builds. Internal defect numbers, paths and debugging detail are omitted.
 */
export const changelog = [
  {
    date: '2026-12-04',
    title: 'Mac build 2.1.2: fixes pairing on fresh installs',
    items: [
      'A fresh install pairs on the first scan with no Keychain password prompt (tested on a new macOS user account).',
      'macOS now asks for local network access as soon as the pairing code is on screen.',
      'Updating from 2.1.1 may ask for your Mac password once, to move the pairing key out of the Keychain. Choose Always Allow; choosing Deny keeps your pairing.',
      'If the Mac can’t reach the phone, the pairing screen says so, shows where to turn on Local Network access, and lists the other usual causes: same Wi-Fi, VPN off, firewall.',
      'A Copy diagnostics button saves a short report to send with a problem.',
      'Available from the download page. It isn’t notarized by Apple yet, so macOS warns before opening it; the page shows the steps.',
    ],
  },
  {
    date: '2026-12-01',
    title: 'Mac build 2.1.1: free public build',
    items: [
      'A free public build with no access token.',
      'A simpler menu bar: your phone’s name, Stop Mirroring and Clipboard Sync.',
      'A link-health status pill and guided reconnect when the phone can’t be reached.',
      'Send progress with speed and time left, and a Transfers list with cancel, reorder and pause.',
      'A full-window photo viewer, multi-select with Save to Mac, and dragging several files to Finder.',
      'Clipboard search, recording the mirror to a file, and notifications grouped by app.',
      'An interrupted file copy of up to 64 MB resumes instead of starting again.',
      'Available from the download page. It isn’t notarized by Apple yet, so macOS warns before opening it; the page shows the steps.',
    ],
  },
  {
    date: '2026-11-11',
    title: 'Mac build 2.0.2: no access token',
    items: [
      'The Mac app no longer asks for a beta access token. It opens and pairs with nothing to enter.',
      'Includes the pairing and network reachability fixes listed under 10 November.',
      'Available from the download page. It isn’t notarized by Apple yet, so macOS warns before opening it; the page shows the steps.',
    ],
  },
  {
    date: '2026-11-10',
    title: 'Mac build 2.0.1: pairing and network reachability fixes',
    items: [
      'A phone address typed on the Mac with its port — the way the phone displays it — now connects. Before, it was read as a name and never tried.',
      'When the Mac can’t reach the phone, the pairing screen now says which of several things happened and what to do next, instead of only “no answer”.',
      'The pairing screen points to macOS’s Local Network setting and has a button that opens it. Sidekick can’t read that setting, so it says when a block looks likely rather than claiming to know.',
      'A phone that is slow to finish the secure connection is given more time before the Mac gives up on it.',
      'The pairing code names the Mac’s Wi-Fi or Ethernet address rather than a VPN’s.',
      'Android, in source and not yet in a test build: after 15 seconds with no connection from the Mac, the phone says nothing has reached it and suggests the same Wi-Fi or the phone’s hotspot. The code stays valid.',
    ],
  },
  {
    date: '2026-10-12',
    title: 'Release candidate 2.0.0 for the invited beta',
    items: [
      'Beta access tokens: a signed, 45-day token entered on the Mac and checked offline. When it ends, Sidekick opens read-only and deletes nothing.',
      'The Android app now calls itself Sidekick throughout.',
    ],
  },
  {
    date: '2026-10-11',
    title: 'Send files from Overview',
    items: ['A Send files button on the Mac’s Overview shows what will be sent and where before anything moves, then the progress.'],
  },
  {
    date: '2026-10-08',
    title: 'Pairing-code scanner runs entirely on the phone',
    items: ['The QR scanner was replaced with one that has no network access and no Google services, so the phone app contains no third-party service that sends data anywhere.'],
  },
  {
    date: '2026-10-07',
    title: 'Safer clipboard and received files',
    items: [
      'Text shared from the phone as a selection waits on the Mac until you press Copy, instead of replacing your clipboard.',
      'Files received on the Mac are marked as downloaded, so macOS checks them as it does any download.',
      'Photos and Files now say when a very large file copied from the phone couldn’t be verified.',
    ],
  },
  {
    date: '2026-10-06',
    title: 'Stronger pairing',
    items: [
      'Pairing now has both devices prove they saw the same code, and every connection — control, video and file transfer — checks the paired key. Phones paired with earlier builds need to pair again.',
      'Dropping a file onto the Mac window asks for confirmation before anything is sent.',
    ],
  },
  {
    date: '2026-09-17',
    title: 'ConnectSuite becomes Sidekick',
    items: ['New name and visual identity for the Mac app. Because the app’s identity changed, existing phones need to scan a new pairing code.'],
  },
];
