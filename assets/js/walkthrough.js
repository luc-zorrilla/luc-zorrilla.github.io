/* Walkthrough pages: build in-page TOC and load GUI embeds on demand. */
(function () {
  "use strict";

  /* ---- Table of contents ---------------------------------------------- */
  var body = document.querySelector("[data-walkthrough-body]");
  var toc = document.querySelector("[data-walkthrough-toc]");

  if (body && toc) {
    var headings = Array.prototype.slice.call(body.querySelectorAll("h2, h3"));
    if (headings.length) {
      var links = new Map();

      headings.forEach(function (heading, index) {
        if (!heading.id) {
          var slug = heading.textContent
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
          heading.id = slug || "section-" + (index + 1);
        }

        var link = document.createElement("a");
        link.href = "#" + heading.id;
        link.textContent = heading.textContent;
        link.className = "toc-" + heading.tagName.toLowerCase();
        toc.appendChild(link);
        links.set(heading.id, link);
      });

      if ("IntersectionObserver" in window) {
        var visible = new Map();

        var setActive = function (id) {
          links.forEach(function (link, key) {
            link.classList.toggle("is-active", key === id);
          });
        };

        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            visible.set(entry.target.id, entry.isIntersecting);
          });

          var activeId = null;
          headings.forEach(function (heading) {
            if (!activeId && visible.get(heading.id)) activeId = heading.id;
          });

          if (!activeId) {
            var scrollPos = window.scrollY + 130;
            headings.forEach(function (heading) {
              if (heading.offsetTop <= scrollPos) activeId = heading.id;
            });
          }

          if (activeId) setActive(activeId);
        }, { rootMargin: "-72px 0px -60% 0px", threshold: [0, 1] });

        headings.forEach(function (heading) { observer.observe(heading); });
      }
    } else {
      var aside = toc.closest(".walkthrough-toc");
      if (aside) aside.remove();
    }
  }

  /* ---- Deferred GUI embeds -------------------------------------------- */
  document.querySelectorAll("[data-gui-embed]").forEach(function (root) {
    var button = root.querySelector("[data-gui-load]");
    var frameHost = root.querySelector("[data-gui-frame]");
    var src = root.getAttribute("data-src");
    if (!button || !frameHost || !src) return;

    button.addEventListener("click", function () {
      if (root.classList.contains("is-loading") || root.classList.contains("is-loaded")) return;

      root.classList.add("is-loading");
      button.disabled = true;
      button.textContent = "Loading simulation…";

      var iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = root.getAttribute("data-title") || "Interactive simulation";
      iframe.className = "gui-embed-iframe";
      iframe.loading = "lazy";
      iframe.setAttribute("allow", "fullscreen");

      iframe.addEventListener("load", function () {
        root.classList.remove("is-loading");
        root.classList.add("is-loaded");
        button.hidden = true;
      });

      frameHost.appendChild(iframe);
    });
  });
})();
