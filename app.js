(function () {
  "use strict";

  // --- Dynamic copyright year -------------------------------------------
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // --- Lightweight toast ------------------------------------------------
  var toastTimer;
  function toast(message) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    // reflow so the animation restarts if toast is already showing
    void el.offsetWidth;
    el.classList.add("toast--show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("toast--show");
    }, 2200);
  }

  // --- Share ------------------------------------------------------------
  var shareBtn = document.getElementById("shareBtn");
  if (shareBtn) {
    var shareData = {
      title: "We Go Unplanned",
      text: "Follow We Go Unplanned across every platform.",
      url: (document.querySelector('link[rel="canonical"]') || {}).href || location.href,
    };

    shareBtn.addEventListener("click", function () {
      if (navigator.share) {
        navigator.share(shareData).catch(function () {
          /* user dismissed the share sheet — no-op */
        });
        return;
      }
      copyToClipboard(shareData.url);
    });
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          toast("Link copied to clipboard");
        },
        function () {
          legacyCopy(text);
        }
      );
    } else {
      legacyCopy(text);
    }
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      toast("Link copied to clipboard");
    } catch (e) {
      toast("Copy this link: " + text);
    }
  }

  // --- Service worker (offline support) ---------------------------------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {
        /* registration failed — page still works fully online */
      });
    });
  }
})();
