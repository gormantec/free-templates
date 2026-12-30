# Night Market News

![Night Market News](screenshot.png)

A dark culture magazine for a phone, lit like lanterns after dark: category chips up top, a featured story card with a wide evening image, and a latest-tonight list. Tapping a story opens its full text at reading width.

## Features

- Category chips (All / Food / Film / Music) filter the featured card and list
- In-page story reader with a back button — no navigation, no reload
- Lantern-amber accent on a near-black canvas
- Installable PWA: works offline from the service-worker cache

## Run it

Live demo: <https://git.gormantec.com/free-templates/mobile/night-market/>

Or serve this folder over HTTP(S) and open `index.html` — on a phone browser you can also install it to the home screen.

## Files

- `index.html` — markup
- `styles.css` — dark theme, chips, featured cover, story rows
- `app.js` — filtering and the story reader
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png` — PWA shell

License: MIT — see [../../LICENSE](../../LICENSE).
