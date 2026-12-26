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

  function updateButtonLabel(button) {
    if (!button) return;
    button.textContent = getActiveTheme() === "dark" ? "Light" : "Dark";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;

    updateButtonLabel(button);

    button.addEventListener("click", function () {
      var next = getActiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      updateButtonLabel(button);
    });
  });
})();
