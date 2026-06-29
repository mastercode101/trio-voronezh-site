/* Trio Voronezh — language toggle, mobile menu, scroll reveal */
(function () {
  "use strict";

  // ---- bilingual EN/RU ----
  var nodes = document.querySelectorAll("[data-en]");
  var buttons = document.querySelectorAll(".lang button");

  function applyLang(lang) {
    if (lang !== "ru") lang = "en";
    document.documentElement.lang = lang;
    nodes.forEach(function (el) {
      var val = el.getAttribute("data-" + lang);
      if (val !== null) el.textContent = val;
    });
    buttons.forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("tv_lang", lang); } catch (e) {}
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      applyLang(b.getAttribute("data-lang"));
    });
  });

  var saved = "en";
  try { saved = localStorage.getItem("tv_lang") || "en"; } catch (e) {}
  applyLang(saved);

  // ---- dark / light theme ----
  var themeBtn = document.getElementById("themeBtn");
  function applyTheme(mode) {
    if (mode === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem("tv_theme", mode); } catch (e) {}
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("tv_theme"); } catch (e) {}
  if (!savedTheme) {
    savedTheme = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
  }
  applyTheme(savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  }

  // ---- mobile menu ----
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  // ---- video facades (load YouTube player only on click) ----
  document.querySelectorAll(".video-frame").forEach(function (f) {
    function load() {
      var id = f.getAttribute("data-id");
      if (!id || f.querySelector("iframe")) return;
      var ifr = document.createElement("iframe");
      ifr.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      ifr.title = f.getAttribute("aria-label") || "Video";
      ifr.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      ifr.setAttribute("allowfullscreen", "");
      f.innerHTML = "";
      f.appendChild(ifr);
    }
    f.addEventListener("click", load);
    f.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); load(); }
    });
  });

  // ---- scroll reveal ----
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
