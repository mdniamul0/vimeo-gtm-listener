# Vimeo GTM Event Listener

**Free Google Tag Manager listener for Vimeo video tracking.** It fires a `vimeo_video` event when a Vimeo video starts, passes 10, 25, 50 and 75%, and completes, so you can track Vimeo videos in GA4, Google Ads and Meta.

![Vimeo GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/vimeo-gtm-listener/

---

## What it does

GTM's built-in video trigger only works with YouTube. This listener loads Vimeo's official `player.js`, connects to every Vimeo player on the page and listens to the player's own `play`, `timeupdate` and `ended` events.

```js
{
  event: 'vimeo_video',
  video_status: 'progress', // start, progress or complete
  video_provider: 'Vimeo',
  video_title: 'Product Demo',
  video_url: 'https://vimeo.com/123456789',
  video_duration: 120,
  video_current_time: 60,
  video_percent: 50,
  page_path: '/demo/'
}
```

Built-in safety:

- Every `player.vimeo.com` embed, also players added later, lazy-loaded iframes and popups
- Background videos (autoplay loops) are skipped
- A jump past a milestone does not count as watching it
- Replays and loops send one complete, not one per loop
- One copy only when the tag fires twice
- Private videos track without errors (their link stays empty)

## Install in 6 steps

1. Keep your normal Vimeo embeds (iframes from `player.vimeo.com`).
2. **GTM → Tags → New → Custom HTML.** Paste [`vimeo-gtm-listener.html`](vimeo-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `vimeo_video`.
4. **Variables → New → Data Layer Variable**: `video_status`, `video_percent`, `video_title`, `video_url`, `video_duration`, `video_current_time`.
5. **GA4 Event tag** with the event name `video_{{DLV - video_status}}` (gives `video_start`, `video_progress`, `video_complete`) and the video variables as parameters.
6. **Preview**, play, jump ahead and finish a video, check Tag Assistant, then **Publish**.

## Files

| File | What it is |
|---|---|
| `vimeo-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `vimeo-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/vimeo-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/vimeo-gtm-listener/#advanced

## Need more data? Advanced version

The free code tells you how far people watched. The **advanced version** also sends the video ID, real watch time (jumps not counted), the share of the video really watched, playback speed, volume, pauses and jumps, UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location (hashed for Conversions API) and a unique `event_id`. Ready for GA4 audiences, Google Ads, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/vimeo-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want it done for you? See my [GA4 tracking specialist](https://mdniamul.com/ga4-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages, or check your events with the free [GA4 event checker](https://mdniamul.com/free-ga4-event-checker/).

## Troubleshooting

- **No event:** GTM does not load on the page, an ad blocker or a Content Security Policy blocks `player.vimeo.com/api/player.js`, or the video is a background video (skipped on purpose).
- **No 25% or 50%:** the viewer jumped past it. Only milestones that were really played count.
- **Two events per milestone:** an older Vimeo script is still live. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Vimeo is a trademark of Vimeo.com, Inc. This project is not made by Vimeo.
