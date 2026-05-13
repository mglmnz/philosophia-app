(function () {
  try {
    var KEY = "philosophia:theme-mode";
    var raw = localStorage.getItem(KEY);
    var mode = (raw === "light" || raw === "dark" || raw === "system" || raw === "auto") ? raw : "auto";
    var h = new Date().getHours();
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var dark =
      mode === "dark" ||
      (mode === "system" && prefersDark) ||
      (mode === "auto" && (h >= 18 || h < 6));
    var html = document.documentElement;
    if (dark) html.classList.add("dark");
    html.style.colorScheme = dark ? "dark" : "light";
  } catch (e) {}
})();
