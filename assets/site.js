/* ============================================================
   The only JavaScript this site needs: the theme toggle.

   All page content is real HTML, so the site works fully with
   JavaScript off — which is how search engines see it.

   Dark is the default. Clicking switches to light and the choice
   is remembered. The button's visible text is handled by CSS, so
   it is already correct before this file runs; this only wires up
   the click and keeps the screen-reader label in sync.
   ============================================================ */

(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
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
      localStorage.setItem("theme", next);
    } catch (e) {
      /* private browsing — the toggle still works for this visit */
    }
    label();
  });

  label();
})();

/* A looping demo is motion the visitor did not ask for. If their system says
   they would rather not have it, stop it and hand them the controls instead. */
(function () {
  try {
    if (!window.matchMedia) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var vids = document.querySelectorAll("video[autoplay]");
    for (var i = 0; i < vids.length; i++) {
      vids[i].removeAttribute("autoplay");
      vids[i].setAttribute("controls", "");
      vids[i].pause();
    }
  } catch (e) {}
})();

/* Project cards: a card with a demo video plays it while the pointer is over
   it or it has keyboard focus, and goes back to the still picture after.
   preload="none" in the HTML means the video downloads only on first hover.
   Skipped for visitors who asked for reduced motion. */
(function () {
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cards = document.querySelectorAll("a.card");
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var v = card.querySelector("video.card-video");
        if (!v) return;
        function on() {
          var p = v.play();
          card.classList.add("playing");
          if (p && p.catch) p.catch(function () { card.classList.remove("playing"); });
        }
        function off() {
          card.classList.remove("playing");
          v.pause();
        }
        card.addEventListener("mouseenter", on);
        card.addEventListener("mouseleave", off);
        card.addEventListener("focus", on);
        card.addEventListener("blur", off);
      })(cards[i]);
    }
  } catch (e) {}
})();
