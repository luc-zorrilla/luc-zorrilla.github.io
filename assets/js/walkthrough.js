/* Walkthrough pages: build in-page TOC and play visible preset clips. */
(function () {
  "use strict";

  /* ---- Sticky header offset for in-page anchors ---------------------- */
  var siteHeader = document.querySelector(".site-header");
  if (siteHeader && document.documentElement) {
    var updateHeaderHeight = function () {
      var height = siteHeader.getBoundingClientRect().height;
      if (height > 0) {
        document.documentElement.style.setProperty("--site-header-height", height + "px");
      }
    };

    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(updateHeaderHeight).observe(siteHeader);
    }
  }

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
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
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

  /* ---- Visible preset clips ------------------------------------------ */
  var videos = Array.prototype.slice.call(document.querySelectorAll("video[data-autoplay]"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (videos.length && !reduceMotion) {
    var play = function (video) {
      var attempt = video.play();
      if (attempt && attempt.catch) attempt.catch(function () {});
    };

    if ("IntersectionObserver" in window) {
      var videoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) play(entry.target);
          else entry.target.pause();
        });
      }, { threshold: 0.35 });

      videos.forEach(function (video) { videoObserver.observe(video); });
    } else {
      videos.forEach(play);
    }
  }
})();
