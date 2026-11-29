/* Playbook interactive search, category filter, and theme/print controls */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var saved = null;
    try { saved = localStorage.getItem("nutripulse_theme"); } catch (e) {}
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }

    var themeBtn = document.getElementById("btnThemeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        var next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("nutripulse_theme", next); } catch (e) {}
      });
    }

    var printBtn = document.getElementById("btnPrintGuide");
    if (printBtn) {
      printBtn.addEventListener("click", function () { window.print(); });
    }

    var activeCat = "all";
    var searchInput = document.getElementById("qaSearchInput");
    var catBtns = document.querySelectorAll("[data-qa-cat]");
    var cards = document.querySelectorAll(".qa-item");
    var countEl = document.getElementById("qaVisibleCount");

    function applyFilter() {
      var q = ((searchInput && searchInput.value) || "").trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-cat") || "";
        var text = (card.textContent || "").toLowerCase();
        var okCat = activeCat === "all" || cat === activeCat;
        var okText = !q || text.indexOf(q) !== -1;
        var show = okCat && okText;
        card.style.display = show ? "" : "none";
        if (show) visible += 1;
      });
      if (countEl) countEl.textContent = String(visible);
    }

    catBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-qa-cat") || "all";
        catBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }
    applyFilter();
  });
})();
