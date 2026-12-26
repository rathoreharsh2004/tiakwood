// Tiak Wood — The Art Gallery : small interactions, no dependencies
(function () {
  "use strict";

  // mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // current year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // scroll reveal
  var targets = document.querySelectorAll(
    ".intro-grid, .section-head, .card, .feature-img, .feature-copy, .craft figure, .masonry a, .steps li, .quote blockquote, .contact-grid > *"
  );
  if ("IntersectionObserver" in window && targets.length) {
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
