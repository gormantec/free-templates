# Paper and Pine

![Paper and Pine](screenshot.png)

A quarterly journal's issue page for a phone: sharp editorial masthead with the issue strap, a cover image, the issue's contents with page numbers, and a subscribe form — settling into a quiet thank-you once you've subscribed.

## Features

- Contents list with page badges and hairline rules
- Subscribe form remembers your email in `localStorage` and confirms inline
- Flat black-and-white buttons, generous whitespace
- Installable PWA: works offline from the service-worker cache

## Run it

Live demo: <https://git.gormantec.com/free-templates/mobile/paper-pine/>

Or serve this folder over HTTP(S) and open `index.html` — on a phone browser you can also install it to the home screen.

## Files

- `index.html` — markup
- `styles.css` — editorial masthead, cover block, contents rows
- `app.js` — subscribe handling
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png` — PWA shell

License: MIT — see [../../LICENSE](../../LICENSE).
