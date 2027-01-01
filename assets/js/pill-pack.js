/* Width-aware ordering for pill/chip rows.
 *
 * Pills stay in their authored DOM order (so reading order is unchanged), while
 * CSS `order` arranges them visually so rows are packed tightly. Measurements
 * come from the rendered layout and are refreshed after fonts load, on resize,
 * and when a container's content or width changes.
 */
(function () {
  'use strict';

  var SELECTOR = '[data-pill-pack]';
  var FIT_EPSILON = 0.05;
  var SCORE_TOLERANCE = 0.5;
  var MAX_LOCAL_SEARCH_PASSES = 3;

  var states = new WeakMap();
  var resizeObserver = null;
  var mutationObserver = null;
  var scheduled = false;
  var initialized = false;
  var fontsEpoch = 0;
  var mutationEpoch = 0;

  function getState(element) {
    var state = states.get(element);
    if (!state) {
      state = { signature: '', observedWidth: null, observed: false };
      states.set(element, state);
    }
    return state;
  }

  function toNumber(value) {
    var parsed = parseFloat(value);
    return isFinite(parsed) ? parsed : 0;
  }

  function contentWidth(container, style) {
    var rect = container.getBoundingClientRect();
    var width = rect.width
      - toNumber(style.borderLeftWidth)
      - toNumber(style.borderRightWidth)
      - toNumber(style.paddingLeft)
      - toNumber(style.paddingRight);
    return width > 0 ? width : 0;
  }

  function horizontalGap(style) {
    var gap = toNumber(style.columnGap);
    if (!gap) gap = toNumber(style.gap);
    return gap;
  }

  function getVisibleItems(container) {
    var items = [];
    var children = container.children;
    for (var i = 0; i < children.length; i++) {
      var child = children[i];
      if (getComputedStyle(child).display === 'none') continue;
      items.push(child);
    }
    return items;
  }

  function itemWidth(item) {
    var style = getComputedStyle(item);
    var rect = item.getBoundingClientRect();
    return rect.width + toNumber(style.marginLeft) + toNumber(style.marginRight);
  }

  function measureTask(container) {
    var style = getComputedStyle(container);
    if (style.display.indexOf('flex') === -1 || style.flexWrap !== 'wrap') return null;

    var available = contentWidth(container, style);
    if (!(available > 0)) {
      getState(container).signature = '';
      return null;
    }

    var items = getVisibleItems(container);
    var state = getState(container);
    state.observedWidth = available;

    if (items.length < 2) {
      state.signature = '';
      return { container: container, items: items, empty: true };
    }

    var widths = items.map(itemWidth);
    var gap = horizontalGap(style);
    var signature = available.toFixed(2) + '|' + gap.toFixed(2) + '|'
      + fontsEpoch + '|' + mutationEpoch + '|'
      + widths.map(function (width) { return width.toFixed(2); }).join(',');

    if (state.signature === signature) return null;
    state.signature = signature;

    return {
      container: container,
      items: items,
      widths: widths,
      available: available,
      gap: gap,
      empty: false
    };
  }

  function simulate(order, widths, available, gap) {
    var rows = [];
    var current = [];
    var currentWidth = 0;

    for (var i = 0; i < order.length; i++) {
      var index = order[i];
      var width = widths[index];
      if (current.length === 0) {
        current = [index];
        currentWidth = width;
      } else if (currentWidth + gap + width <= available + FIT_EPSILON) {
        current.push(index);
        currentWidth += gap + width;
      } else {
        rows.push({ items: current, width: currentWidth });
        current = [index];
        currentWidth = width;
      }
    }
    if (current.length) rows.push({ items: current, width: currentWidth });
    return rows;
  }

  function inversionCount(order) {
    var inversions = 0;
    for (var i = 0; i < order.length; i++) {
      for (var j = i + 1; j < order.length; j++) {
        if (order[i] > order[j]) inversions++;
      }
    }
    return inversions;
  }

  function evaluate(order, widths, available, gap) {
    var rows = simulate(order, widths, available, gap);
    var weightedFree = 0;
    for (var i = 0; i < rows.length; i++) {
      var free = Math.max(0, available - rows[i].width);
      weightedFree += free * (rows.length - i);
    }
    return {
      order: order.slice(),
      rows: rows.length,
      weightedFree: weightedFree,
      inversions: inversionCount(order)
    };
  }

  function compareScores(a, b) {
    if (a.rows !== b.rows) return a.rows - b.rows;
    if (Math.abs(a.weightedFree - b.weightedFree) > SCORE_TOLERANCE) {
      return a.weightedFree - b.weightedFree;
    }
    if (a.inversions !== b.inversions) return a.inversions - b.inversions;
    for (var i = 0; i < a.order.length; i++) {
      if (a.order[i] !== b.order[i]) return a.order[i] - b.order[i];
    }
    return 0;
  }

  function range(count) {
    var result = [];
    for (var i = 0; i < count; i++) result.push(i);
    return result;
  }

  function sortedByWidth(widths, descending) {
    return range(widths.length).sort(function (a, b) {
      var diff = descending ? widths[b] - widths[a] : widths[a] - widths[b];
      return Math.abs(diff) > 0.01 ? diff : a - b;
    });
  }

  function binPackOrder(widths, available, gap, bestFit) {
    var entries = range(widths.length).map(function (index) {
      return { index: index, width: widths[index] };
    }).sort(function (a, b) {
      var diff = b.width - a.width;
      return Math.abs(diff) > 0.01 ? diff : a.index - b.index;
    });

    var bins = [];
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      var chosen = -1;
      for (var b = 0; b < bins.length; b++) {
        var bin = bins[b];
        var nextWidth = bin.width + (bin.items.length ? gap : 0) + entry.width;
        if (nextWidth > available + FIT_EPSILON) continue;
        if (!bestFit) {
          chosen = b;
          break;
        }
        if (chosen === -1) {
          chosen = b;
        } else {
          var chosenWidth = bins[chosen].width
            + (bins[chosen].items.length ? gap : 0) + entry.width;
          if (nextWidth > chosenWidth) chosen = b;
        }
      }
      if (chosen === -1) {
        bins.push({ width: 0, items: [] });
        chosen = bins.length - 1;
      }
      var target = bins[chosen];
      target.width += (target.items.length ? gap : 0) + entry.width;
      target.items.push(entry.index);
    }

    return bins.reduce(function (order, bin) {
      return order.concat(bin.items);
    }, []);
  }

  function improveOrder(score, widths, available, gap) {
    var order = score.order.slice();
    var n = order.length;
    if (n < 2 || n > 80) return score;

    var current = score;
    for (var pass = 0; pass < MAX_LOCAL_SEARCH_PASSES; pass++) {
      var improved = false;

      for (var from = 0; from < n; from++) {
        for (var to = 0; to < n; to++) {
          if (from === to) continue;
          var moved = order.slice();
          var item = moved.splice(from, 1)[0];
          moved.splice(to, 0, item);
          var movedScore = evaluate(moved, widths, available, gap);
          if (compareScores(movedScore, current) < 0) {
            order = moved;
            current = movedScore;
            improved = true;
          }
        }
      }

      for (var i = 0; i < n; i++) {
        for (var j = i + 1; j < n; j++) {
          var swapped = order.slice();
          var temp = swapped[i];
          swapped[i] = swapped[j];
          swapped[j] = temp;
          var swappedScore = evaluate(swapped, widths, available, gap);
          if (compareScores(swappedScore, current) < 0) {
            order = swapped;
            current = swappedScore;
            improved = true;
          }
        }
      }

      if (!improved) break;
    }
    return current;
  }

  function bestOrder(widths, available, gap) {
    var n = widths.length;
    var authored = range(n);
    var best = evaluate(authored, widths, available, gap);
    var candidates = [
      sortedByWidth(widths, true),
      sortedByWidth(widths, false),
      binPackOrder(widths, available, gap, false),
      binPackOrder(widths, available, gap, true)
    ];

    for (var i = 0; i < candidates.length; i++) {
      var candidate = evaluate(candidates[i], widths, available, gap);
      if (compareScores(candidate, best) < 0) best = candidate;
    }

    best = improveOrder(best, widths, available, gap);
    return best;
  }

  function clearOrder(items) {
    for (var i = 0; i < items.length; i++) {
      if (items[i].style.order !== '') items[i].style.removeProperty('order');
    }
  }

  function applyOrder(items, score) {
    var authored = true;
    for (var i = 0; i < score.order.length; i++) {
      if (score.order[i] !== i) {
        authored = false;
        break;
      }
    }

    if (authored) {
      clearOrder(items);
      return;
    }

    var rankByItem = new Array(items.length);
    for (var rank = 0; rank < score.order.length; rank++) {
      rankByItem[score.order[rank]] = rank;
    }
    for (var itemIndex = 0; itemIndex < items.length; itemIndex++) {
      var value = String(rankByItem[itemIndex]);
      if (items[itemIndex].style.order !== value) {
        items[itemIndex].style.order = value;
      }
    }
  }

  function observeContainer(container) {
    var state = getState(container);
    if (!resizeObserver || state.observed) return;
    state.observed = true;
    resizeObserver.observe(container);
  }

  function run() {
    var containers = document.querySelectorAll(SELECTOR);
    var tasks = [];

    for (var i = 0; i < containers.length; i++) {
      observeContainer(containers[i]);
      var task = measureTask(containers[i]);
      if (task) tasks.push(task);
    }

    for (var j = 0; j < tasks.length; j++) {
      var current = tasks[j];
      if (current.empty) {
        clearOrder(current.items);
        continue;
      }
      var score = bestOrder(current.widths, current.available, current.gap);
      applyOrder(current.items, score);
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    var requestFrame = window.requestAnimationFrame || function (callback) {
      return window.setTimeout(callback, 16);
    };
    requestFrame(function () {
      scheduled = false;
      run();
    });
  }

  function markFontsChanged() {
    fontsEpoch++;
    schedule();
  }

  function init() {
    if (initialized) return;
    initialized = true;

    if (typeof window.ResizeObserver === 'function') {
      resizeObserver = new window.ResizeObserver(function (entries) {
        var changed = false;
        for (var i = 0; i < entries.length; i++) {
          var entry = entries[i];
          var width = entry.contentRect.width;
          var state = getState(entry.target);
          if (state.observedWidth === null) {
            state.observedWidth = width;
            changed = true;
          } else if (Math.abs(state.observedWidth - width) > 0.5) {
            state.observedWidth = width;
            changed = true;
          }
        }
        if (changed) schedule();
      });
    }

    if (typeof window.MutationObserver === 'function' && document.body) {
      mutationObserver = new window.MutationObserver(function () {
        mutationEpoch++;
        schedule();
      });
      mutationObserver.observe(document.body, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('load', markFontsChanged);
    window.addEventListener('pageshow', function () {
      fontsEpoch++;
      schedule();
    });

    if (document.fonts) {
      if (document.fonts.ready && typeof document.fonts.ready.then === 'function') {
        document.fonts.ready.then(markFontsChanged);
      }
      if (typeof document.fonts.addEventListener === 'function') {
        document.fonts.addEventListener('loadingdone', markFontsChanged);
        document.fonts.addEventListener('loadingerror', markFontsChanged);
      }
    }

    var containers = document.querySelectorAll(SELECTOR);
    for (var i = 0; i < containers.length; i++) observeContainer(containers[i]);
    schedule();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
