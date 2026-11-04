// Theme toggle
(function () {
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  function current() { return root.dataset.theme || (media.matches ? "dark" : "light"); }
  function label() { if (btn) btn.textContent = current() === "dark" ? "Light" : "Dark"; }
  label();
  media.addEventListener && media.addEventListener("change", label);
  if (btn) btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
})();

// Highlight the section in view
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".topbar nav a"));
  if (!("IntersectionObserver" in window) || !links.length) return;
  var map = {};
  links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) map[s.id] = a; });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(function (a) { a.classList.remove("is-current"); });
        map[e.target.id].classList.add("is-current");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  Object.keys(map).forEach(function (id) { obs.observe(document.getElementById(id)); });
})();

// Live Chess.com ratings (stays hidden if the API is unavailable)
(function () {
  var box = document.querySelector("[data-chess]");
  if (!box || !window.fetch) return;
  fetch("https://api.chess.com/pub/player/tzuweiw/stats", { headers: { Accept: "application/json" } })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (stats) {
      var shown = 0;
      box.querySelectorAll("[data-r]").forEach(function (n) {
        var v = stats[n.dataset.r] && stats[n.dataset.r].last && stats[n.dataset.r].last.rating;
        if (Number.isFinite(v)) { n.textContent = v; shown++; }
      });
      if (shown === 2) box.hidden = false;
    })
    .catch(function () {});
})();
