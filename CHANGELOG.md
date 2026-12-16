# Changelog

## v1.0.0 (2026-11-22)

- First release of the free Vimeo GTM listener (uses Vimeo's official player.js, checked with @vimeo/player 2.30.4).
- Fires `vimeo_video` on start, at 10, 25, 50 and 75% and on complete, once per video per page view.
- Finds every player.vimeo.com embed, also players added later, lazy-loaded iframes and popups. Skips background videos.
- A jump past a milestone does not count. Replays and loops do not send a second complete.
- One copy only when the tag fires twice. Private videos do not throw errors.
