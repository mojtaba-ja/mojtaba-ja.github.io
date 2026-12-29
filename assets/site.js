/* ============================================================
   The site's small script: the theme toggle, the films, the Cite
   buttons and the enlarged figures.

   All page content is real HTML, so the site works fully with
   JavaScript off — which is how search engines see it.

   The page opens light or dark after the visitor's own device
   setting (the short script in the head) and follows it when it
   changes. The button switches to the other one and that choice is
   remembered; switching back to the device's own setting forgets it.
   The button's sign is handled by CSS; this wires up the click and
   keeps the screen-reader label in sync.
   ============================================================ */

(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  var system = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function device() {
    return system && system.matches ? "dark" : "light";
  }

  function label() {
    btn.setAttribute(
      "aria-label",
      current() === "light" ? "Switch to dark mode" : "Switch to light mode"
    );
  }

  btn.addEventListener("click", function () {
    var next = current() === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      if (next === device()) localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch (e) {
      /* private browsing — the toggle still works for this visit */
    }
    label();
  });

  if (system && system.addEventListener)
    system.addEventListener("change", function () {
      var saved = null;
      try { saved = localStorage.getItem("theme"); } catch (e) {}
      if (saved === "light" || saved === "dark") return;
      root.setAttribute("data-theme", device());
      label();
    });

  label();
})();

/* Films. Motion a visitor did not ask for stays polite: a film in an entry
   plays only while it is on the screen, and its controls (pause, full screen)
   appear when the pointer or a finger is on it. A visitor who asked their
   system for less motion, or for less data, gets the still picture with the
   controls and nothing starts by itself. */
var calm = (function () {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !!(navigator.connection && navigator.connection.saveData);
  } catch (e) { return false; }
})();

function start(v, fail) {
  var p = v.play();
  if (p && p.catch) p.catch(fail || function () {});
}

(function () {
  var vids = document.querySelectorAll("video.demo");
  var phone = false;
  try { phone = window.matchMedia("(max-width: 640px)").matches; } catch (e) {}
  if (phone) Array.prototype.forEach.call(vids, function (v) {
    var s = v.getAttribute("data-small");
    if (!s) return;
    v.poster = v.getAttribute("data-small-poster");
    v.src = s;
  });
  if (calm || !vids.length || !("IntersectionObserver" in window)) return;
  var seen = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      var v = x.target;
      if (x.isIntersecting) {
        start(v, function () { v.controls = true; });
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.35 });
  Array.prototype.forEach.call(vids, function (v) {
    v.controls = false;
    v.tabIndex = 0;
    ["pointerenter", "pointerdown", "focus"].forEach(function (n) {
      v.addEventListener(n, function () { v.controls = true; });
    });
    ["pointerleave", "blur"].forEach(function (n) {
      v.addEventListener(n, function (e) {
        if (!v.paused && e.pointerType !== "touch") v.controls = false;
      });
    });
    seen.observe(v);
  });
})();

/* Project cards. With a mouse or a keyboard: the card's film plays while the
   pointer is over it or it has focus, and the still comes back after. A touch
   screen has no hover: there the card that is fully in view plays its film
   once, one card at a time, and returns to the still. preload="none" in the
   HTML means a film downloads only when it first plays. */
(function () {
  if (calm) return;
  var cards = [], now = null;
  Array.prototype.forEach.call(document.querySelectorAll("a.card"), function (card) {
    var v = card.querySelector("video.card-video");
    if (!v) return;
    cards.push({
      el: card,
      video: v,
      on: function () {
        start(v, function () {
          card.classList.remove("playing");
          if (now && now.video === v) now = null;
        });
        card.classList.add("playing");
      },
      off: function () {
        card.classList.remove("playing");
        v.pause();
      }
    });
  });
  if (!cards.length) return;
  var hover = true;
  try { hover = window.matchMedia("(hover: hover)").matches; } catch (e) {}

  cards.forEach(function (c) {
    if (hover) {
      c.el.addEventListener("mouseenter", c.on);
      c.el.addEventListener("mouseleave", c.off);
    }
    c.el.addEventListener("focus", function () {
      var keyboard = true;
      try { keyboard = c.el.matches(":focus-visible"); } catch (e) {}
      if (keyboard) c.on();
    });
    c.el.addEventListener("blur", c.off);
  });
  if (hover || !("IntersectionObserver" in window)) return;

  function next() {
    if (now) return;
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].visible && !cards[i].done) {
        now = cards[i];
        now.done = true;
        now.on();
        return;
      }
    }
  }
  function stop(c) {
    c.off();
    if (now === c) { now = null; next(); }
  }
  var seen = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        if (c.el !== x.target) continue;
        c.visible = x.intersectionRatio >= 0.8;
        if (!c.visible) {
          if (now === c) stop(c);
          c.done = false;
        }
      }
    });
    next();
  }, { threshold: [0, 0.8] });
  cards.forEach(function (c) {
    c.video.loop = false;
    c.video.addEventListener("ended", function () { stop(c); });
    seen.observe(c.el);
  });
})();

/* Cite: copies the BibTeX entry and says so on the button itself. */
(function () {
  var b = document.querySelectorAll("button.cite");
  for (var i = 0; i < b.length; i++) {
    if (!navigator.clipboard) { b[i].hidden = true; continue; }
    b[i].addEventListener("click", function () {
      var el = this;
      navigator.clipboard.writeText(el.getAttribute("data-cite")).then(
        function () { el.textContent = "BibTeX copied"; },
        function () { el.textContent = "Could not copy"; }
      ).then(function () { setTimeout(function () { el.textContent = "Cite"; }, 1800); });
    });
  }
})();

/* A click on a figure opens it at full size; a click anywhere or Esc closes it. */
(function () {
  var z = document.querySelectorAll("button.zoom");
  if (!z.length || !window.HTMLDialogElement) return;
  var d = document.createElement("dialog"), im = document.createElement("img");
  d.className = "lightbox"; d.setAttribute("aria-label", "Enlarged figure"); d.appendChild(im);
  document.body.appendChild(d);
  d.addEventListener("click", function () { d.close(); });
  for (var i = 0; i < z.length; i++) z[i].addEventListener("click", function () {
    var s = this.querySelector("img"); im.src = s.currentSrc || s.src; im.alt = s.alt; d.showModal();
  });
})();
