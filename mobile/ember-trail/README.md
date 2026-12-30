# Ember Trail Club

![Ember Trail Club](screenshot.png)

A hiking club's phone home screen: a full-bleed trail photograph with the club's greeting anchored over it, the walk leader's introduction, upcoming walks with Join buttons, and a photo strip from last season.

## Features

- Join buttons toggle per walk and persist in `localStorage`
- Hero photo with bottom-left overlay text and meeting-point details
- Upcoming-walk list with day, time and distance
- Installable PWA: works offline from the service-worker cache

## Run it

Live demo: <https://git.gormantec.com/free-templates/mobile/ember-trail/>

Or serve this folder over HTTP(S) and open `index.html` — on a phone browser you can also install it to the home screen.

## Files

- `index.html` — markup
- `styles.css` — ember palette, hero, walk rows, photo strip
- `app.js` — join state
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png` — PWA shell

License: MIT — see [../../LICENSE](../../LICENSE).
