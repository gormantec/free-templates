# Juniper Profile

![Juniper Profile](screenshot.png)

A calm maker profile for a phone: the maker's name and craft up top, a wide photograph of their work, then a flat card with avatar row, pieces/collections/saves stats, follow and message actions, and a recent-pieces list with prices.

## Features

- Follow toggle that persists in `localStorage`
- Message button opens a pre-filled email
- Left-aligned masthead, photo card and plain stats row
- Installable PWA: works offline from the service-worker cache

## Run it

Live demo: <https://git.gormantec.com/free-templates/mobile/juniper-profile/>

Or serve this folder over HTTP(S) and open `index.html` — on a phone browser you can also install it to the home screen.

## Files

- `index.html` — markup
- `styles.css` — forest palette, photo block, stats
- `app.js` — follow state
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png` — PWA shell

License: MIT — see [../../LICENSE](../../LICENSE).
