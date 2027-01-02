// Tiny script that handles the light / dark mode toggle
// and remembers your choice in the browser's localStorage.

(function () {
  var root = document.documentElement;
  var saved = null;

  try {
    saved = localStorage.getItem("theme");
  } catch (e) {}

  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  function getActiveTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") {
      return explicit;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  var firstIcon = document.querySelector('link[rel="icon"]');
  var iconHref = firstIcon ? firstIcon.getAttribute("href") || "" : "";
  var iconPrefix = iconHref.indexOf("../") === 0 ? "../" : "";

  function syncFavicon() {
    var isDark = getActiveTheme() === "dark";
    var targetHref =
      iconPrefix + (isDark ? "favicon-dark.png" : "favicon-light.png");
    var existing = document.querySelectorAll('link[rel="icon"]');
    var active = document.getElementById("site-favicon");

    existing.forEach(function (link) {
      if (link !== active) {
        link.parentNode.removeChild(link);
      }
    });

    if (!active) {
      active = document.createElement("link");
      active.id = "site-favicon";
      active.rel = "icon";
      active.type = "image/png";
      active.sizes = "256x256";
      active.href = targetHref;
      document.head.appendChild(active);
    } else if (active.getAttribute("href") !== targetHref) {
      active.href = targetHref;
      document.head.appendChild(active);
    }
  }

  syncFavicon();

  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var onSystemThemeChange = function () {
    syncFavicon();
    updateButton(document.getElementById("theme-toggle"));
  };
  if (darkQuery.addEventListener) {
    darkQuery.addEventListener("change", onSystemThemeChange);
  } else if (darkQuery.addListener) {
    darkQuery.addListener(onSystemThemeChange);
  }

  // One shared SVG whose center circle, mask cutout, and rays morph smoothly
  // between a sun (light mode) and a crescent moon (dark mode) via CSS.
  var MORPH_ICON =
    '<svg class="sun-moon-icon" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">' +
    '<defs>' +
    '<mask id="moon-mask">' +
    '<rect x="0" y="0" width="24" height="24" fill="white"/>' +
    '<circle class="moon-cutout" cx="26" cy="5" r="7.5" fill="black"/>' +
    '</mask>' +
    '</defs>' +
    '<circle class="sun-core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#moon-mask)"/>' +
    '<g class="sun-rays" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
    '<line x1="12" y1="2" x2="12" y2="4"/>' +
    '<line x1="12" y1="20" x2="12" y2="22"/>' +
    '<line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/>' +
    '<line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/>' +
    '<line x1="2" y1="12" x2="4" y2="12"/>' +
    '<line x1="20" y1="12" x2="22" y2="12"/>' +
    '<line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/>' +
    '<line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>' +
    '</g>' +
    '</svg>';

  function updateButton(button) {
    if (!button) return;
    var isDark = getActiveTheme() === "dark";
    button.setAttribute("aria-checked", String(isDark));
    var label = isDark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;

    button.setAttribute("role", "switch");
    button.innerHTML =
      '<span class="toggle-thumb" aria-hidden="true">' + MORPH_ICON + "</span>";
    updateButton(button);

    button.addEventListener("click", function () {
      var next = getActiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncFavicon();
      updateButton(button);
    });

    // Category filter tabs (shared by Writing and Reading pages)
    var filterButtons = document.querySelectorAll("[data-filter]");
    var filterItems = document.querySelectorAll("[data-category]");
    if (filterButtons.length && filterItems.length) {
      function applyFilter(selected, animate) {
        filterItems.forEach(function (item) {
          var cat = item.getAttribute("data-category");
          var show = selected === "all" || cat === selected;
          if (show) {
            item.classList.remove("is-hidden");
            if (animate) {
              // Restart the gentle fade-in animation
              item.classList.remove("is-entering");
              void item.offsetWidth;
              item.classList.add("is-entering");
            }
          } else {
            item.classList.add("is-hidden");
            item.classList.remove("is-entering");
          }
        });
      }

      var initialActive = document.querySelector('[data-filter][aria-pressed="true"]');
      if (initialActive) {
        var initialSelected = initialActive.getAttribute("data-filter");
        if (initialSelected !== "all") {
          applyFilter(initialSelected, false);
        }
      }

      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var selected = btn.getAttribute("data-filter");

          filterButtons.forEach(function (b) {
            b.setAttribute("aria-pressed", String(b === btn));
          });

          applyFilter(selected, true);
        });
      });
    }
  });
})();
