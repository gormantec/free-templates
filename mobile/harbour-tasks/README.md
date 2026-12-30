# Harbour Tasks

![Harbour Tasks](screenshot.png)

A plain studio checklist for a phone: today's jobs with where they happen and when they're due, a progress bar, and counters for done versus remaining. Tapping a task marks it done; new tasks are added from the form at the bottom; "Clear completed" tidies the list.

## Features

- Add, tick off and clear tasks, with Due/Done status badges
- Progress bar and done-count update as you work
- Tasks persist in `localStorage` between visits
- Installable PWA: works offline from the service-worker cache

## Run it

Live demo: <https://git.gormantec.com/free-templates/mobile/harbour-tasks/>

Or serve this folder over HTTP(S) and open `index.html` — on a phone browser you can also install it to the home screen.

## Files

- `index.html` — markup
- `styles.css` — ocean palette, cards, progress bar
- `app.js` — task state, rendering, add/clear handlers
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png` — PWA shell

License: MIT — see [../../LICENSE](../../LICENSE).
