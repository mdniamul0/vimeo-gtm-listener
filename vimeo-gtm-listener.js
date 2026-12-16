/* Vimeo listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnVimeoListener) return; // tag fired twice: keep one copy
  window.__mdnVimeoListener = true;

  var EVENT = 'vimeo_video';
  var MILESTONES = [10, 25, 50, 75];
  var API = 'https://player.vimeo.com/api/player.js';
  var VIMEO_SRC = /^(https?:)?\/\/player\.vimeo\.com\/video\/\d+/;
  var waiting = [];

  function push(status, s, seconds, percent) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: EVENT,
      video_status: status,
      video_provider: 'Vimeo',
      video_title: s.title,
      video_url: s.url,
      video_duration: Math.round(s.duration || 0),
      video_current_time: Math.round(seconds || 0),
      video_percent: percent,
      page_path: location.pathname
    });
  }

  // Load Vimeo's player.js once (or use the copy the site already has)
  function withApi(cb) {
    if (window.Vimeo && window.Vimeo.Player) return cb();
    waiting.push(cb);
    if (waiting.length > 1) return;
    var s = document.createElement('script');
    s.src = API; s.async = true;
    s.onload = function () { var q = waiting; waiting = []; q.forEach(function (f) { try { f(); } catch (e) {} }); };
    (document.head || document.documentElement).appendChild(s);
  }

  function track(iframe) {
    if (iframe.__mdnVimeo) return; // one set of listeners per player
    iframe.__mdnVimeo = true;
    withApi(function () {
      var player = new window.Vimeo.Player(iframe);
      var s = { title: '', url: '', duration: 0, started: false, done: {}, completed: false, range: 2 };
      player.getVideoTitle().then(function (t) { s.title = t || ''; }).catch(function () {});
      player.getVideoUrl().then(function (u) { s.url = u || ''; }).catch(function () {}); // private videos refuse this
      player.on('play', function (d) {
        d = d || {};
        if (s.started) return;
        s.started = true;
        s.duration = d.duration || s.duration;
        if (s.duration && s.duration < 30) s.range = 6;
        push('start', s, 0, 0);
      });
      player.on('timeupdate', function (d) {
        d = d || {};
        s.duration = d.duration || s.duration;
        var pct = (d.percent || 0) * 100;
        MILESTONES.forEach(function (m) {
          // a jump past a milestone does not count as watching it
          if (!s.done[m] && pct >= m && pct <= m + s.range) {
            s.done[m] = true;
            push('progress', s, d.seconds, m);
          }
        });
      });
      player.on('ended', function (d) {
        d = d || {};
        if (s.completed) return; // loops and replays count once
        s.completed = true;
        s.duration = d.duration || s.duration;
        push('complete', s, d.seconds, 100);
      });
    });
  }

  function scan(node) {
    if (!node || node.nodeType !== 1) return; // skip text and comment nodes
    if (node.tagName === 'IFRAME') {
      var src = node.getAttribute('src') || '';
      // background videos autoplay muted on a loop: not a real view
      if (VIMEO_SRC.test(src) && !/[?&]background=(1|true)/.test(src)) track(node);
      return;
    }
    var list = node.getElementsByTagName('iframe');
    for (var i = 0; i < list.length; i++) scan(list[i]);
  }

  // Players added later (popups, sliders, lazy loading, click-to-play)
  new MutationObserver(function (records) {
    records.forEach(function (r) {
      if (r.type === 'attributes') scan(r.target);
      else for (var i = 0; i < r.addedNodes.length; i++) scan(r.addedNodes[i]);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });

  scan(document.documentElement);
})();
