/* Productions by AG — interactions for the one-page site. Content comes from content.js. */
(function () {
  "use strict";

  var C = window.CONTENT || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var TONES = {
    amber: "rgba(242,162,58,.6)", ember: "rgba(214,84,42,.6)", teal: "rgba(34,120,122,.6)",
    rose: "rgba(150,62,74,.6)", steel: "rgba(74,98,132,.62)", moss: "rgba(96,112,58,.6)",
  };
  var TONE_KEYS = Object.keys(TONES);

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function isVideo(s) { return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(s); }

  /* A labelled placeholder that turns into the real file once `src` is filled in. */
  function slot(o) {
    var media = "";
    if (o.src) {
      media = isVideo(o.src)
        ? '<video src="' + esc(o.src) + '" ' + (o.controls ? "controls" : "autoplay muted loop") + ' playsinline preload="metadata"></video>'
        : '<img src="' + esc(o.src) + '" alt="' + esc(o.alt || o.title) + '" loading="lazy">';
    }
    return '<div class="slot" data-tone="' + esc(o.tone || "amber") + '"' + (o.ar ? ' style="--ar:' + o.ar + '"' : "") + ">" +
      '<span class="slot__kind">' + esc(o.kind) + "</span>" +
      '<span class="slot__title">' + esc(o.title) + "</span>" +
      (o.spec ? '<span class="slot__spec">' + esc(o.spec) + "</span>" : "") + media + "</div>";
  }

  function embed(url) {
    var m;
    if ((m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/))) {
      return '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&enablejsapi=1" title="Film" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    }
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
      return '<iframe src="https://player.vimeo.com/video/' + m[1] + '?autoplay=1&title=0&byline=0&portrait=0&dnt=1" title="Film" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    }
    return '<video src="' + esc(url) + '" controls playsinline preload="metadata"></video>';
  }

  /* Minimal Vimeo player bridge: play / pause / progress over postMessage, no extra script. */
  function player(frame, on) {
    function send(method, value) {
      if (!frame.contentWindow) return;
      frame.contentWindow.postMessage(JSON.stringify(value === undefined ? { method: method } : { method: method, value: value }), "https://player.vimeo.com");
    }
    function hear(e) {
      if (!frame.isConnected && frame.dataset.was) { window.removeEventListener("message", hear); return; }
      if (e.origin !== "https://player.vimeo.com" || e.source !== frame.contentWindow) return;
      var d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (x) { return; }
      frame.dataset.was = "1";
      if (d.event === "ready") {
        ["play", "pause", "timeupdate", "ended"].forEach(function (n) { send("addEventListener", n); });
        if (on.ready) on.ready();
      } else {
        // the player answers with its older names for these two
        var name = { playProgress: "timeupdate", finish: "ended" }[d.event] || d.event;
        if (on[name]) on[name](d.data || {});
      }
    }
    window.addEventListener("message", hear);
    return send;
  }

  /* ---------- Phone menu ---------- */
  function menu() {
    var top = $("#top-bar"), btn = $("#menu-btn"), label = $("#menu-label");
    function set(open) {
      top.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Close" : "Menu";
    }
    btn.addEventListener("click", function () { set(!top.classList.contains("is-open")); });
    $("#menu").addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("click", function (e) { if (!e.target.closest("#top-bar")) set(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && top.classList.contains("is-open")) { set(false); btn.focus(); }
    });
  }

  /* ---------- Only show sections that have something in them ---------- */
  function sections() {
    var show = { clients: (C.quotes || []).some(function (q) { return q.quote; }), stills: (C.stills || []).filter(function (s) { return s.src; }).length >= 3,
      reels: (C.reels || []).some(function (r) { return r.src || r.vimeo; }) };
    Object.keys(show).forEach(function (id) {
      $("#" + id).hidden = !show[id];
      if (!show[id]) $$('a[href="#' + id + '"]').forEach(function (a) { a.remove(); });
    });
    var n = 0;
    $$("main > section").forEach(function (sec) {
      var b = $(".tagbar b, .num", sec);
      if (b && !sec.hidden) b.textContent = "/" + pad(++n) + "/";
    });
  }

  function about() {
    $("#about-photo").innerHTML = '<img src="' + esc(C.portrait) + '" alt="Portrait of ' + esc(C.person) + '" width="900" height="1200">' +
      '<figcaption class="mono"><span>' + esc(C.person) + "</span><span>" + esc(C.city) + "</span></figcaption>";
    $("#about-text").innerHTML = (C.about || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
    $("#timeline").innerHTML = (C.timeline || []).map(function (t) { return "<li><b>" + esc(t.year) + "</b><span>" + esc(t.text) + "</span></li>"; }).join("");
  }

  /* ---------- Hero ---------- */
  function hero() {
    var box = $("#hero-reel");
    if (!box) return;
    var R = C.showreel || {};
    box.innerHTML = '<div class="slot">' +
      (R.poster ? '<img src="' + esc(R.poster) + '" alt="" fetchpriority="high">' : "") +
      (R.src ? '<video src="' + esc(R.src) + '" autoplay muted loop playsinline preload="metadata"></video>' : "") + "</div>";
    // the Vimeo showreel loads after the page, muted, and never on data-saver or reduced motion
    var saver = navigator.connection && navigator.connection.saveData;
    if (R.vimeo && !R.src && !reduced && !saver) {
      var start = function () {
        var f = document.createElement("iframe");
        f.className = "hero__vimeo"; f.title = "Showreel"; f.tabIndex = -1; f.allow = "autoplay";
        f.src = "https://player.vimeo.com/video/" + encodeURIComponent(R.vimeo) + "?background=1&autoplay=1&loop=1&muted=1&dnt=1";
        player(f, { play: function () { f.classList.add("is-on"); } });
        $(".slot", box).appendChild(f);
      };
      if (document.readyState === "complete") start(); else window.addEventListener("load", start);
    }

    $("#hero-person").textContent = C.person;
    $("#hero-tags").innerHTML = (C.disciplines || []).map(function (t, k) {
      return "<li><b>/" + pad(k + 1) + "</b>" + esc(t) + "</li>";
    }).join("");

    // the role beside the name fades through the list
    var roles = C.roles || [], role = $("#hero-role"), i = 0;
    if (roles.length) role.textContent = roles[0];
    if (!reduced && roles.length > 1) {
      setInterval(function () {
        if (document.hidden) return;
        role.style.opacity = 0;
        setTimeout(function () { i = (i + 1) % roles.length; role.textContent = roles[i]; role.style.opacity = 1; }, 360);
      }, 3200);
    }
  }

  /* ---------- Services ---------- */
  function services() {
    $("#services-list").innerHTML = (C.services || []).map(function (v, i) {
      var href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Enquiry: " + v.title);
      return '<li><span class="mono">' + pad(i + 1) + "</span><div><h3>" + esc(v.title) + "</h3><p>" + esc(v.text) + "</p></div>" +
        '<ul class="services__facts">' + v.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        '<a class="services__ask" href="' + esc(href) + '" aria-label="Ask about ' + esc(v.title) + '">Ask about this</a></li>';
    }).join("");
  }

  /* ---------- Archive ---------- */
  function archive() {
    var shelf = $("#shelf");
    if (!shelf) return;
    var screen = $("#monitor-screen"), info = $("#archive-info"), osd = $("#monitor-osd"),
        work = (C.work || []).filter(function (w) { return !w.hidden; });
    // tapes lie flat in a slightly uneven stack, so every name reads left to right
    var nudge = [0, 14, 5, 20, 8, 16];

    shelf.innerHTML = work.map(function (w, i) {
      return '<button class="tape" type="button" role="tab" aria-selected="false" data-i="' + i + '" data-tone="' + esc(w.tone) + '" style="--nudge:' + nudge[i % nudge.length] + 'px">' +
        '<span class="tape__n">' + pad(i + 1) + '</span><span class="tape__t">' + esc(w.spine || w.title) + "</span>" +
        ((w.films || []).length ? '<span class="tape__play"><i aria-hidden="true">▶</i>' + w.films.length + (w.films.length > 1 ? " films" : " film") + "</span>" : "") + "</button>";
    }).join("");

    var tapes = $$(".tape", shelf), current = -1, watching = false;

    // the buttons sit below the screen, so bring it back into view when it has scrolled away
    function showMonitor() {
      var top = $(".monitor").getBoundingClientRect().top;
      if (top < 84) window.scrollTo({ top: window.scrollY + top - 96, behavior: reduced ? "auto" : "smooth" });
    }

    function play(k) {
      var f = work[current].films[k];
      watching = true;
      document.dispatchEvent(new Event("film:start"));   // one thing at a time: the reels pause
      $(".monitor").classList.add("is-watching");
      screen.innerHTML = '<div class="slot" data-tone="' + esc(work[current].tone) + '">' + embed(f.url).replace('title="Film"', 'title="' + esc(f.title) + '"') + "</div>";
      $$("[data-film]", info).forEach(function (b, n) { b.setAttribute("aria-pressed", String(n === k)); });
    }

    function select(i) {
      if (i === current) return;
      current = i; watching = false;
      var w = work[i], films = w.films || [];
      $(".monitor").classList.remove("is-watching");
      osd.hidden = !films.length;   // a timecode only makes sense on a film
      $(".monitor").classList.toggle("has-film", !!films.length);
      tapes.forEach(function (s, k) { s.setAttribute("aria-selected", String(k === i)); });
      screen.innerHTML = '<div class="slot slot--film" data-tone="' + esc(w.tone) + '"' + (w.coverBg ? ' style="background:' + esc(w.coverBg) + '"' : "") + ">" +
        (w.cover ? '<img src="' + esc(w.cover) + '" alt="' + esc(w.title) + '"' + (w.coverFit ? ' style="object-fit:' + esc(w.coverFit) + '"' : "") + ">"
                 : '<span class="slot__name">' + esc(w.title) + "</span>") +
        (films.length ? '<button class="playfilm" type="button" data-film="0" aria-label="Play ' + esc(films[0].title) + '"><span>▶</span></button>' : "") + "</div>";
      var facts = [["Type", w.type], ["Year", w.year], ["Role", w.role]].filter(function (f) { return f[1]; });
      info.innerHTML =
        "<div><h3>" + esc(w.title) + '</h3><p class="body">' + esc(w.text) + "</p>" +
          (films.length ? '<div class="films">' + films.map(function (f, k) {
            return '<button class="film" type="button" data-film="' + k + '" aria-pressed="false"><i aria-hidden="true">▶</i>' + esc(f.title) + "<span>" + esc(f.length) + "</span></button>";
          }).join("") + "</div>" : "") +
          '<button class="nextproject" type="button">Next project: <b>' + esc(work[(i + 1) % work.length].spine) + '</b><span aria-hidden="true">→</span></button>' +
          (w.result ? '<p class="result"><span class="mono">Result</span><b>' + esc(w.result) + "</b></p>" : "") +
        '</div><dl class="facts">' + facts.map(function (f) { return '<div><dt class="mono">' + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>";
    }

    $(".archive").addEventListener("click", function (e) {
      var b = e.target.closest("[data-film]");
      if (b) { play(+b.getAttribute("data-film")); showMonitor(); }
      if (e.target.closest(".nextproject")) {
        select((current + 1) % work.length);
        $(".nextproject", info).focus({ preventScroll: true });
        showMonitor();
      }
    });
    shelf.addEventListener("click", function (e) {
      var b = e.target.closest(".tape");
      if (b) { select(+b.getAttribute("data-i")); showMonitor(); }
    });
    // hovering previews a tape, but never interrupts a film that is playing
    if (canHover) {
      tapes.forEach(function (s) { s.addEventListener("pointerenter", function () { if (!watching) select(+s.getAttribute("data-i")); }); });
    }
    // …and a reel pauses the film
    document.addEventListener("reel:start", function () {
      var f = $("iframe", screen), v = $("video", screen);
      if (v) v.pause();
      if (f) f.contentWindow.postMessage(f.src.indexOf("vimeo") > -1 ? '{"method":"pause"}' : '{"event":"command","func":"pauseVideo","args":[]}', "*");
    });
    // old case-study links arrive as /?tape=<slug>#work
    var want = (location.search.match(/[?&]tape=([\w-]+)/) || [])[1], at = 0;
    work.forEach(function (w, i) { if (w.slug === want) at = i; });
    if (work.length) select(at);
  }

  /* ---------- Reels ----------
     Every reel plays silently while it is on screen. "Play with sound" swaps that one
     for the full player, and only one thing on the page has sound at a time. */
  function reels() {
    var row = $("#reels-row"), list = (C.reels || []).filter(function (r) { return r.src || r.vimeo; });
    if (!row || !list.length) return;
    var spin = $("#minireel"), saver = navigator.connection && navigator.connection.saveData, silent = !reduced && !saver;
    $("#reels-in").classList.toggle("reels--few", list.length < 3);

    row.innerHTML = list.map(function (r, i) {
      return '<figure class="reel"><div class="phone"><div class="slot slot--film" data-tone="' + TONE_KEYS[i % TONE_KEYS.length] + '">' +
        (r.poster ? '<img class="reel__poster" src="' + esc(r.poster) + '" alt="" loading="lazy">' : "") +
        '<button class="reel__play" type="button" aria-label="Play ' + esc(r.title) + ' with sound"><span><i aria-hidden="true">▶</i>Play with sound</span></button></div></div>' +
        "<figcaption><b>" + esc(r.title) + "</b><span>" + esc(r.text || r.tag) + "</span></figcaption></figure>";
    }).join("");

    var cards = $$(".reel", row).map(function (el, i) {
      var r = list[i], box = $(".slot", el), card = { el: el, visible: false, loud: false, media: null };

      function mount(loud) {
        if (card.media) card.media.node.remove();
        card.loud = loud;
        el.classList.toggle("is-loud", loud);
        el.classList.remove("is-live");
        var on = {
          play: function () { el.classList.add("is-live"); if (loud) spin.classList.add("is-on"); },
          pause: function () { if (loud) spin.classList.remove("is-on"); },
          ended: function () { if (loud) card.quiet(); },
        };
        if (r.src) {
          var v = document.createElement("video");
          v.src = r.src; v.playsInline = true; v.muted = !loud; v.loop = !loud; v.controls = loud;
          v.onplaying = on.play; v.onpause = on.pause; v.onended = on.ended;
          card.media = { node: v, play: function () { v.play().catch(function () {}); }, pause: function () { v.pause(); } };
          box.appendChild(v); card.media.play();
        } else {
          var f = document.createElement("iframe");
          f.title = r.title; f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true;
          if (!loud) { f.tabIndex = -1; f.setAttribute("aria-hidden", "true"); }
          f.src = "https://player.vimeo.com/video/" + encodeURIComponent(r.vimeo) +
            (loud ? "?autoplay=1&title=0&byline=0&portrait=0&dnt=1" : "?background=1&autoplay=1&loop=1&muted=1&dnt=1" + (r.previewFrom ? "#t=" + r.previewFrom + "s" : ""));
          var send = player(f, on);
          card.media = { node: f, play: function () { send("play"); }, pause: function () { send("pause"); } };
          box.appendChild(f);
        }
      }
      card.quiet = function () {          // back to the silent preview (or just the cover)
        if (card.media) { card.media.node.remove(); card.media = null; }
        card.loud = false; el.classList.remove("is-loud", "is-live"); spin.classList.remove("is-on");
        if (card.visible && silent) mount(false);
      };
      card.see = function (visible) {
        card.visible = visible;
        if (visible) { if (card.media) { if (!card.loud) card.media.play(); } else if (silent) mount(false); }
        else if (card.media) card.media.pause();
      };
      $(".reel__play", el).addEventListener("click", function () {
        cards.forEach(function (c) { if (c.loud) c.quiet(); });
        document.dispatchEvent(new Event("reel:start"));
        mount(true);
      });
      return card;
    });

    document.addEventListener("film:start", function () { cards.forEach(function (c) { if (c.loud) c.quiet(); }); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { cards.forEach(function (c) { if (c.el === e.target) c.see(e.isIntersecting); }); });
      }, { threshold: 0.35 });
      cards.forEach(function (c) { io.observe(c.el); });
    }
  }

  /* ---------- Stills book ---------- */
  function book() {
    var el = $("#book");
    if (!el) return;
    var S = (C.stills || []).filter(function (s) { return s.src; }), n = S.length, k = 0;
    if (n < 3) return;

    function textPage(s, i, cls) {
      return '<div class="page ' + cls + '">' +
        '<p class="mono page__top"><span>No ' + pad(i + 1) + "</span><span>" + esc(C.name) + "</span></p>" +
        '<div class="page__num"><div><b>' + pad(i + 1) + '</b><span class="mono">Chapter</span></div></div>' +
        "<h3>" + esc(s.title) + "</h3>" +
        '<p class="page__kind">' + esc(s.kind) + "</p>" +
        (s.caption ? '<p class="page__cap">' + esc(s.caption) + "</p>" : "") + "</div>";
    }
    function photoPage(s, i, cls) {
      return '<div class="page ' + cls + '"><div class="page__photo">' +
        slot({ kind: "Photo", title: s.title, spec: "", tone: TONE_KEYS[i % TONE_KEYS.length], src: s.src, alt: s.title }) +
        '</div><p class="mono page__foot"><span>' + esc(s.kind) + "</span><span>" + pad(i + 1) + " / " + pad(n) + "</span></p></div>";
    }
    var endLeft = '<div class="page page--l page--back page--end"><p class="hand" style="font-size:clamp(1rem,2.4vw,1.9rem)">that\'s the last page —</p><h3>for now.</h3></div>';
    var endRight = '<div class="page page--r page--end"><p class="mono" style="font-size:clamp(.42rem,.8vw,.6rem);opacity:.7">More stills</p><h3>See the rest on Instagram</h3><a class="btn" data-fill="instagram" href="#" target="_blank" rel="noopener">Open Instagram</a></div>';

    el.innerHTML = textPage(S[0], 0, "page--l") + endRight + S.map(function (s, i) {
      return '<div class="leaf" data-i="' + i + '">' + photoPage(s, i, "page--r") +
        (i < n - 1 ? textPage(S[i + 1], i + 1, "page--l page--back") : endLeft) + "</div>";
    }).join("");

    var leaves = $$(".leaf", el), count = $("#book-count"), prev = $("#book-prev"), next = $("#book-next");
    function settle() {
      leaves.forEach(function (leaf, i) { leaf.style.zIndex = i < k ? i + 1 : n - i; });
    }
    function go(to) {
      to = clamp(to, 0, n);
      if (to === k) return;
      var moving = leaves[to > k ? k : k - 1];
      moving.style.zIndex = n + 5;
      k = to;
      leaves.forEach(function (leaf, i) { leaf.classList.toggle("is-flipped", i < k); });
      count.textContent = k >= n ? "The end" : pad(k + 1) + " / " + pad(n);
      prev.disabled = k === 0; next.disabled = k === n;
      setTimeout(settle, reduced ? 0 : 1000);
    }
    settle(); prev.disabled = true; count.textContent = "01 / " + pad(n);

    next.addEventListener("click", function () { go(k + 1); });
    prev.addEventListener("click", function () { go(k - 1); });
    el.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      var leaf = e.target.closest(".leaf");
      if (!leaf) return;
      var i = +leaf.getAttribute("data-i");
      if (i === k) go(k + 1); else if (i === k - 1) go(k - 1);
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") go(k + 1);
      if (e.key === "ArrowLeft") go(k - 1);
    });
  }

  /* ---------- Proof strip, client quotes, principles ---------- */
  function proof() {
    var ul = $("#proof-grid");
    if (!ul) return;
    ul.innerHTML = (C.proof || []).map(function (p) {
      return "<li><b>" + esc(p.value) + "</b><span>" + esc(p.label) + "</span></li>";
    }).join("");
  }

  function clients() {
    var box = $("#quotes"), ol = $("#principles");
    if (box) {
      box.innerHTML = (C.quotes || []).filter(function (q) { return q.quote; }).map(function (q) {
        return '<figure class="quote"><span class="quote__mark" aria-hidden="true">“</span>' +
          "<blockquote>" + esc(q.quote) + "</blockquote>" +
          "<figcaption><b>" + esc(q.name) + "</b><span>" + esc(q.title) + "</span></figcaption></figure>";
      }).join("");
    }
    if (ol) {
      ol.innerHTML = (C.principles || []).map(function (p, i) {
        return '<li><span class="mono">' + pad(i + 1) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></li>";
      }).join("");
    }
  }

  /* ---------- Partners ---------- */
  function partners() {
    $("#partners").innerHTML = (C.partners || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
    var more = C.partnersMore || [];
    $("#partners-more").textContent = more.length ? "Also worked with " + more.join(", ") + "." : "";
  }

  /* ---------- Contact ---------- */
  function extras() {
    var box = $("#contact-extras");
    if (!box) return;
    box.innerHTML =
      (C.calendar ? '<a class="link" href="' + esc(C.calendar) + '" target="_blank" rel="noopener">Book a 20-minute call</a>' : "") +
      (C.profile ? '<a class="link" href="' + esc(C.profile) + '" target="_blank" rel="noopener">Download the company profile (PDF)</a>' : "");
    if (!box.innerHTML) box.remove();
  }

  function fill() {
    var mail = "mailto:" + C.email, wa = "https://wa.me/" + String(C.whatsapp || "").replace(/\D/g, "") +
      "?text=" + encodeURIComponent("Hi AG, I saw your portfolio and I'd like to talk about a project.");
    var brief = mail + "?subject=" + encodeURIComponent("Project enquiry") +
      "&body=" + encodeURIComponent("Hi AG,\n\nWhat I'm making:\nWho it's for:\nWhen I need it:\n\n");
    $$("[data-row]").forEach(function (li) { if (!C[li.getAttribute("data-row")]) li.remove(); });
    $$("[data-fill]").forEach(function (el) {
      var k = el.getAttribute("data-fill");
      if (k === "email") { el.href = mail; el.textContent = C.email; }
      else if (k === "email-btn") el.href = brief;
      else if (k === "phone") { el.href = "tel:" + (C.phoneIntl || C.phone); el.textContent = C.phone; }
      else if (k === "whatsapp-btn") el.href = wa;
      else if (C[k]) {
        el.href = C[k];
        if (el.hasAttribute("data-auto")) el.textContent = k === "instagram" ? C.handle : "LinkedIn profile";
      }
    });
  }

  function timecode() {
    var els = $$("[data-timecode], #monitor-tc");
    if (!els.length) return;
    var t0 = performance.now();
    setInterval(function () {
      var f = Math.floor(((performance.now() - t0) / 1000) * 24), s = Math.floor(f / 24);
      var txt = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60) + ":" + pad(f % 24);
      els.forEach(function (el) { el.textContent = txt; });
    }, 84);
  }

  function reveals() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  }

  menu();
  sections();
  hero();
  about();
  services();
  archive();
  reels();
  book();
  proof();
  clients();
  partners();
  extras();
  fill();
  timecode();
  reveals();
})();
