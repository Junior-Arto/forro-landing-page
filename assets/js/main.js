(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var lang = (document.documentElement.lang || "pt").slice(0, 2).toLowerCase();
  var messages = cfg.messages || {};
  var text = messages[lang] || messages.pt || "";

  var waHref = cfg.whatsapp
    ? "https://wa.me/" + cfg.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "")
    : "#";

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    link.href = waHref;
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-instagram]").forEach(function (link) {
    if (cfg.instagram) link.href = cfg.instagram;
  });

  document.querySelectorAll("[data-facebook]").forEach(function (link) {
    if (cfg.facebook) link.href = cfg.facebook;
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  var reveals = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }
})();
