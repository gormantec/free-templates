# Northwind Components

![Northwind Components](screenshot.png)

A dark component catalogue for a phone: filter chips over a two-column grid of small cards — buttons, badges with progress, list rows and a stat tile — plus an empty-state card explaining how retired controls are handled.

## Features

- Filter chips (All / Forms / Data / Status) highlight and filter the grid
- Dark ink canvas with sky-blue accents
- Compact cards showing real controls in both states
- Installable PWA: works offline from the service-worker cache

## Run it

Live demo: <https://git.gormantec.com/free-templates/mobile/northwind-components/>

Or serve this folder over HTTP(S) and open `index.html` — on a phone browser you can also install it to the home screen.

## Files

- `index.html` — markup
- `styles.css` — dark theme, chip row, component grid
- `app.js` — chip filtering
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png` — PWA shell

License: MIT — see [../../LICENSE](../../LICENSE).
