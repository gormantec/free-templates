# Atlas Reading Circle

![Atlas Reading Circle](screenshot.png)

A reading circle's phone home screen on warm paper tones: the circle's name and meeting rhythm, a host row, a shelf of recently-read book covers, this month's pick with a request button, and quiet member stats.

## Features

- Book-shelf row of cover cards with titles
- "Request this book" toggle that persists in `localStorage` and confirms inline
- Books/reviews/members stats row — no streaks or badges to earn
- Installable PWA: works offline from the service-worker cache

## Run it

Live demo: <https://git.gormantec.com/free-templates/mobile/atlas-reading/>

Or serve this folder over HTTP(S) and open `index.html` — on a phone browser you can also install it to the home screen.

## Files

- `index.html` — markup
- `styles.css` — warm paper palette, shelf covers, pick card
- `app.js` — request state
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png` — PWA shell

License: MIT — see [../../LICENSE](../../LICENSE).
