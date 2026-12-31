/* Reorder project-card pills so they wrap into as few rows as possible. */
(function () {
  "use strict";

  var containers = Array.prototype.slice.call(
    document.querySelectorAll(".rf-card .card-meta")
  );
  if (!containers.length) return;

  var originals = new WeakMap();
  var lastWidths = new WeakMap();

  function getChips(container) {
    var chips = originals.get(container);
    if (!chips) {
      chips = Array.prototype.slice
        .call(container.children)
        .filter(function (child) {
          return child.classList.contains("rf-chip");
        });
      originals.set(container, chips);
    }
    return chips;
  }

  function findOrder(widths, available, gap) {
    var n = widths.length;
    var order = [];
    for (var i = 0; i < n; i++) order.push(i);
    if (n < 2) return order;

    var tolerance = 0.01;

    function score(perm) {
      var unusedRows = [];
      var rowWidth = 0;

      for (var i = 0; i < n; i++) {
        var width = widths[perm[i]];
        if (rowWidth === 0) {
          rowWidth = width;
        } else if (rowWidth + gap + width <= available + tolerance) {
          rowWidth += gap + width;
        } else {
          unusedRows.push(Math.max(0, available - rowWidth));
          rowWidth = width;
        }
      }

      unusedRows.push(Math.max(0, available - rowWidth));

      var inversions = 0;
      for (var a = 0; a < n; a++) {
        for (var b = a + 1; b < n; b++) {
          if (perm[a] > perm[b]) inversions++;
        }
      }

      return {
        rows: unusedRows.length,
        unusedRows: unusedRows,
        inversions: inversions,
      };
    }

    function isBetter(candidate, best) {
      if (!best) return true;
      if (candidate.rows !== best.rows) return candidate.rows < best.rows;

      /* Fill earlier rows first so pills only spill onto later lines. */
      for (var i = 0; i < candidate.rows; i++) {
        if (Math.abs(candidate.unusedRows[i] - best.unusedRows[i]) > 0.01) {
          return candidate.unusedRows[i] < best.unusedRows[i];
        }
      }

      return candidate.inversions < best.inversions;
    }

    /* Exhaustive search is fast for the handful of pills on a project card. */
    if (n <= 8) {
      var used = new Array(n);
      var perm = new Array(n);
      var bestScore = null;
      var bestOrder = null;

      (function search(depth) {
        if (depth === n) {
          var nextScore = score(perm);
          if (isBetter(nextScore, bestScore)) {
            bestScore = nextScore;
            bestOrder = perm.slice();
          }
          return;
        }

        for (var i = 0; i < n; i++) {
          if (used[i]) continue;
          used[i] = true;
          perm[depth] = i;
          search(depth + 1);
          used[i] = false;
        }
      })(0);

      return bestOrder;
    }

    /* Fallback for unusually long tag lists: longest pills first. */
    order.sort(function (a, b) {
      if (Math.abs(widths[b] - widths[a]) > 0.01) return widths[b] - widths[a];
      return a - b;
    });
    return order;
  }

  function repack(container, force) {
    var available = container.getBoundingClientRect().width;
    if (available <= 0) return;

    if (!force) {
      var previousWidth = lastWidths.get(container);
      if (
        previousWidth !== undefined &&
        Math.abs(previousWidth - available) < 0.25
      ) {
        return;
      }
    }
    lastWidths.set(container, available);

    var chips = getChips(container);
    if (chips.length < 2) return;

    var widths = chips.map(function (chip) {
      return chip.getBoundingClientRect().width;
    });
    if (
      widths.some(function (width) {
        return width <= 0;
      })
    ) {
      return;
    }

    var gap = parseFloat(window.getComputedStyle(container).columnGap);
    if (!isFinite(gap)) gap = 0;

    var order = findOrder(widths, available, gap);
    var current = Array.prototype.slice.call(container.children);
    var unchanged =
      current.length === order.length &&
      order.every(function (index, position) {
        return current[position] === chips[index];
      });
    if (unchanged) return;

    var fragment = document.createDocumentFragment();
    for (var i = 0; i < order.length; i++) {
      fragment.appendChild(chips[order[i]]);
    }
    container.appendChild(fragment);
  }

  function repackAll(force) {
    containers.forEach(function (container) {
      repack(container, force);
    });
  }

  repackAll(true);

  var timer = null;
  function scheduleRepack(force) {
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      repackAll(force);
    }, 80);
  }

  window.addEventListener("resize", function () {
    scheduleRepack(false);
  });

  if ("ResizeObserver" in window) {
    var observer = new ResizeObserver(function () {
      scheduleRepack(false);
    });
    containers.forEach(function (container) {
      observer.observe(container);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      repackAll(true);
    });
  }

  window.addEventListener("load", function () {
    repackAll(true);
  });
})();
