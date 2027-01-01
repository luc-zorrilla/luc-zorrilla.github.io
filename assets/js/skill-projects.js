/* CV entry skill collapse + shared skill-to-project highlighting.
 *
 * Skills are buttons with [data-skill-pill] and data-skill. Project cards
 * ([data-project-card]) expose their tags as visible chips ([data-project-tag])
 * while CV project links ([data-project-link]) expose their project tags
 * through data-project-tags (JSON array produced by Liquid). Selecting a skill
 * highlights the matching chips inside every matching project card (or the
 * matching CV links), expands any hidden ancestors needed to reveal them, and
 * smoothly scrolls to the first match. On the CV page, selecting a core skill
 * in the skills band also reveals and highlights the matching skill chips in
 * each relevant entry's Skills panel.
 */
(function () {
  'use strict';

  var activeTrigger = null;
  var activeTargets = [];
  var autoOpenedPanels = [];
  var tagCache = typeof WeakMap === 'function' ? new WeakMap() : null;
  var refreshScheduled = false;
  var initialized = false;
  var scrollAnimation = null;
  var scrollToken = 0;

  function normalizeLabel(value) {
    var text = String(value || '');
    if (text.normalize) {
      text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return text
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function singularize(normalized) {
    return normalized.split(' ').map(function (token) {
      if (token.length > 3 && /s$/.test(token) && !/ss$/.test(token)) {
        return token.slice(0, -1);
      }
      return token;
    }).join(' ');
  }

  function labelsMatch(a, b) {
    var na = normalizeLabel(a);
    var nb = normalizeLabel(b);
    if (!na || !nb) return false;
    if (na === nb) return true;
    return singularize(na) === singularize(nb);
  }

  function parseTags(element) {
    if (tagCache && tagCache.has(element)) return tagCache.get(element);
    var raw = element.getAttribute('data-project-tags') || '';
    var tags = [];
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          tags = parsed.map(function (value) { return String(value); });
        }
      } catch (error) {
        tags = raw.split('|').map(function (value) { return value.trim(); });
      }
    }
    if (tagCache) tagCache.set(element, tags);
    return tags;
  }

  function getScope(trigger) {
    var cvPage = document.querySelector('.cv-page');
    if (cvPage && cvPage.contains(trigger)) {
      var card = trigger.closest ? trigger.closest('.cv-entry-card') : null;
      if (card && card.querySelector('[data-project-link]')) {
        return { mode: 'cv', root: card };
      }
      return { mode: 'cv', root: cvPage };
    }
    return { mode: 'cards', root: document };
  }

  function getTargets(scope) {
    var selector = scope.mode === 'cv' ? '[data-project-link]' : '[data-project-card]';
    return Array.prototype.slice.call(scope.root.querySelectorAll(selector));
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function refreshPillPack() {
    if (refreshScheduled) return;
    refreshScheduled = true;
    var requestFrame = window.requestAnimationFrame || function (callback) {
      return window.setTimeout(callback, 16);
    };
    requestFrame(function () {
      refreshScheduled = false;
      window.dispatchEvent(new Event('resize'));
    });
  }

  function revealAncestors(target) {
    var node = target;
    while (node && node !== document.body) {
      if (node.hasAttribute && node.hasAttribute('hidden')) {
        node.removeAttribute('hidden');
        var id = node.id;
        if (id) {
          var toggles = document.querySelectorAll('[aria-controls]');
          for (var i = 0; i < toggles.length; i++) {
            if (toggles[i].getAttribute('aria-controls') === id) {
              toggles[i].setAttribute('aria-expanded', 'true');
            }
          }
        }
        refreshPillPack();
      }
      if (node.tagName === 'DETAILS' && !node.open) node.open = true;
      node = node.parentElement;
    }
  }

  /* Smooth scrolling ------------------------------------------------------- */
  function currentScrollY() {
    return window.pageYOffset || document.documentElement.scrollTop || 0;
  }

  function maxScrollY() {
    var doc = document.documentElement;
    var body = document.body;
    var height = Math.max(
      doc ? doc.scrollHeight : 0,
      body ? body.scrollHeight : 0
    );
    var viewport = window.innerHeight || (doc ? doc.clientHeight : 0) || 0;
    return Math.max(0, height - viewport);
  }

  function restoreScrollBehavior(previous) {
    if (document.documentElement) {
      document.documentElement.style.scrollBehavior = previous;
    }
  }

  function cancelScrollAnimation() {
    if (!scrollAnimation) return;
    if (scrollAnimation.frame && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(scrollAnimation.frame);
    }
    restoreScrollBehavior(scrollAnimation.previousBehavior);
    scrollAnimation = null;
  }

  function jumpTo(targetY) {
    cancelScrollAnimation();
    var clamped = Math.max(0, Math.min(targetY, maxScrollY()));
    var root = document.documentElement;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, clamped);
    root.style.scrollBehavior = previous;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function scheduleAfterLayout(callback) {
    var token = ++scrollToken;
    var requestFrame = window.requestAnimationFrame;
    if (typeof requestFrame !== 'function') {
      callback();
      return;
    }
    requestFrame(function () {
      if (token !== scrollToken) return;
      requestFrame(function () {
        if (token !== scrollToken) return;
        callback();
      });
    });
  }

  function cancelPendingScroll() {
    scrollToken++;
    cancelScrollAnimation();
  }

  function animateScrollTo(targetY) {
    var startY = currentScrollY();
    var clampedTarget = Math.max(0, Math.min(targetY, maxScrollY()));
    var distance = Math.abs(clampedTarget - startY);
    if (distance < 1) {
      cancelScrollAnimation();
      return;
    }
    if (prefersReducedMotion() || typeof window.requestAnimationFrame !== 'function') {
      jumpTo(clampedTarget);
      return;
    }

    cancelScrollAnimation();
    var root = document.documentElement;
    var previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    var duration = Math.max(800, Math.min(1500, 650 + distance * 0.35));
    var startTime = null;
    var animation = {
      previousBehavior: previousBehavior,
      frame: null
    };

    function step(timestamp) {
      if (!scrollAnimation || scrollAnimation !== animation) return;
      if (startTime === null) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = duration > 0 ? Math.min(1, elapsed / duration) : 1;
      var nextY = startY + (clampedTarget - startY) * easeInOutCubic(progress);
      window.scrollTo(0, nextY);
      if (progress < 1) {
        animation.frame = window.requestAnimationFrame(step);
      } else {
        scrollAnimation = null;
        restoreScrollBehavior(previousBehavior);
      }
    }

    scrollAnimation = animation;
    animation.frame = window.requestAnimationFrame(step);
  }

  function getHeaderScrollOffset() {
    var header = document.querySelector('.site-header');
    var headerHeight = header ? header.getBoundingClientRect().height : 0;
    return headerHeight + 20;
  }

  function scrollCardToView(card) {
    if (!card) return;
    var rect = card.getBoundingClientRect();
    var targetY = rect.top + currentScrollY() - getHeaderScrollOffset();
    animateScrollTo(targetY);
  }

  function ensureLinkVisible(link) {
    if (!link) return;
    var rect = link.getBoundingClientRect();
    var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
    var headerOffset = getHeaderScrollOffset();
    if (rect.top >= headerOffset + 8 && rect.bottom <= viewport - 20) return;
    var targetY = rect.top + currentScrollY() - headerOffset - 24;
    animateScrollTo(targetY);
  }

  function isCoreSkillTrigger(trigger) {
    if (!trigger || typeof trigger.closest !== 'function') return false;
    return !!trigger.closest('.cv-skills-band') && !trigger.closest('.cv-entry-card');
  }

  function findPanelToggle(panel) {
    if (!panel || !panel.id) return null;
    var container = panel.closest
      ? panel.closest('.cv-entry-card, [data-project-card]')
      : null;
    var roots = container ? [container, document] : [document];
    for (var r = 0; r < roots.length; r++) {
      var toggles = roots[r].querySelectorAll('[data-skills-toggle][aria-controls]');
      for (var i = 0; i < toggles.length; i++) {
        if (toggles[i].getAttribute('aria-controls') === panel.id) return toggles[i];
      }
    }
    return null;
  }

  function revealSkillPanel(panel) {
    if (!panel) return false;
    var toggle = findPanelToggle(panel);
    var wasHidden = panel.hasAttribute('hidden');
    var wasExpanded = toggle ? toggle.getAttribute('aria-expanded') === 'true' : !wasHidden;
    if (!wasHidden && wasExpanded) return false;
    var recorded = false;
    for (var i = 0; i < autoOpenedPanels.length; i++) {
      if (autoOpenedPanels[i].panel === panel) {
        recorded = true;
        break;
      }
    }
    if (!recorded) {
      autoOpenedPanels.push({
        panel: panel,
        toggle: toggle,
        wasHidden: wasHidden,
        wasExpanded: wasExpanded
      });
    }
    if (wasHidden) panel.removeAttribute('hidden');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    return true;
  }

  function restoreAutoOpenedPanels(exceptPanel) {
    if (!autoOpenedPanels.length) return false;
    var changed = false;
    for (var i = autoOpenedPanels.length - 1; i >= 0; i--) {
      var entry = autoOpenedPanels[i];
      if (exceptPanel && entry.panel === exceptPanel) continue;
      if (entry.wasHidden) {
        entry.panel.setAttribute('hidden', '');
      } else {
        entry.panel.removeAttribute('hidden');
      }
      if (entry.toggle) {
        entry.toggle.setAttribute('aria-expanded', entry.wasExpanded ? 'true' : 'false');
      }
      changed = true;
    }
    autoOpenedPanels = [];
    return changed;
  }

  function isAutoOpenedToggle(toggle) {
    for (var i = 0; i < autoOpenedPanels.length; i++) {
      if (autoOpenedPanels[i].toggle === toggle) return true;
    }
    return false;
  }

  function collectSkillChipMatches(root, skill) {
    var chips = root.querySelectorAll('.cv-entry-skills [data-skill-pill]');
    var matchedChips = [];
    var revealed = false;
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i];
      var chipLabel = chip.getAttribute('data-skill') || chip.textContent || '';
      if (!labelsMatch(skill, chipLabel)) continue;
      chip.classList.add('is-skill-match');
      matchedChips.push(chip);
      if (revealSkillPanel(chip.closest ? chip.closest('.cv-entry-skills') : null)) {
        revealed = true;
      }
    }
    if (revealed) refreshPillPack();
    return matchedChips;
  }

  function firstInDocumentOrder(elements) {
    if (!elements.length) return null;
    var first = elements[0];
    for (var i = 1; i < elements.length; i++) {
      var candidate = elements[i];
      if (first === candidate) continue;
      if (typeof first.compareDocumentPosition === 'function' &&
          (first.compareDocumentPosition(candidate) & 2)) {
        first = candidate;
      }
    }
    return first;
  }

  function getStatusUI() {
    return document.querySelector('[data-skill-projects-ui]');
  }

  function readMessage(ui, key) {
    var attr = 'data-msg-' + key;
    if (ui && ui.hasAttribute(attr)) return ui.getAttribute(attr);
    var lang = (document.documentElement && document.documentElement.lang) || '';
    var fallbacks = /^fr/i.test(lang) ? {
      'selected-one': '1 projet correspondant à « {skill} ».',
      'selected-other': '{count} projets correspondant à « {skill} ».',
      'none': 'Aucun projet correspondant à « {skill} ».'
    } : {
      'selected-one': '1 matching project for “{skill}”.',
      'selected-other': '{count} matching projects for “{skill}”.',
      'none': 'No matching projects for “{skill}”.'
    };
    return fallbacks[key] || '';
  }

  function formatMessage(template, skill, count) {
    return String(template || '')
      .replace(/\{skill\}/g, skill)
      .replace(/\{count\}/g, String(count));
  }

  function showStatus(message) {
    var ui = getStatusUI();
    if (!ui) return;
    var text = ui.querySelector('[data-skill-projects-status-text]');
    ui.hidden = false;
    if (text) text.textContent = message;
  }

  function hideStatus() {
    var ui = getStatusUI();
    if (!ui) return;
    var text = ui.querySelector('[data-skill-projects-status-text]');
    if (text) text.textContent = '';
    ui.hidden = true;
  }

  function clearStaleTargets() {
    var stale = document.querySelectorAll('.is-skill-match');
    for (var i = 0; i < stale.length; i++) {
      stale[i].classList.remove('is-skill-match');
      stale[i].removeAttribute('data-skill-match-label');
    }
  }

  function clearSelection(restoreFocus, preservePanel) {
    var triggerToRestore = activeTrigger;
    cancelPendingScroll();
    if (activeTrigger) {
      activeTrigger.setAttribute('aria-pressed', 'false');
      activeTrigger.classList.remove('is-skill-selected');
    }
    clearStaleTargets();
    if (restoreAutoOpenedPanels(preservePanel)) refreshPillPack();
    activeTrigger = null;
    activeTargets = [];
    hideStatus();
    if (restoreFocus && triggerToRestore && document.contains(triggerToRestore)) {
      triggerToRestore.focus();
    }
  }

  function collectCardMatches(skill) {
    var cards = getTargets({ mode: 'cards', root: document });
    var matchedCards = [];
    var revealedPanels = false;
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var chips = card.querySelectorAll('[data-project-tag]');
      var cardMatched = false;
      for (var j = 0; j < chips.length; j++) {
        var chip = chips[j];
        var chipLabel = chip.getAttribute('data-project-tag') || chip.textContent || '';
        if (labelsMatch(skill, chipLabel)) {
          chip.classList.add('is-skill-match');
          cardMatched = true;
        }
      }
      if (cardMatched) {
        revealAncestors(card);
        var panels = card.querySelectorAll('[data-skills-panel], .cv-entry-skills');
        for (var p = 0; p < panels.length; p++) {
          if (revealSkillPanel(panels[p])) revealedPanels = true;
        }
        matchedCards.push(card);
      }
    }
    if (revealedPanels) refreshPillPack();
    return matchedCards;
  }

  function collectLinkMatches(scope, skill) {
    var links = getTargets(scope);
    var matchedLinks = [];
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var tags = parseTags(link);
      var found = false;
      for (var j = 0; j < tags.length; j++) {
        if (labelsMatch(skill, tags[j])) {
          found = true;
          break;
        }
      }
      if (found) {
        revealAncestors(link);
        link.classList.add('is-skill-match');
        matchedLinks.push(link);
      }
    }
    return matchedLinks;
  }

  function selectSkill(trigger) {
    if (activeTrigger === trigger) {
      clearSelection(false);
      return;
    }

    var preservePanel = null;
    if (typeof trigger.closest === 'function') {
      preservePanel = trigger.closest('.cv-entry-skills, [data-skills-panel]');
    }
    clearSelection(false, preservePanel);

    activeTrigger = trigger;
    trigger.setAttribute('aria-pressed', 'true');
    trigger.classList.add('is-skill-selected');

    var skill = trigger.getAttribute('data-skill') || trigger.textContent.trim();
    var scope = getScope(trigger);
    var matches = scope.mode === 'cv'
      ? collectLinkMatches(scope, skill)
      : collectCardMatches(skill);
    var chipMatches = scope.mode === 'cv' && isCoreSkillTrigger(trigger)
      ? collectSkillChipMatches(scope.root, skill)
      : [];

    activeTargets = matches.concat(chipMatches);

    var ui = getStatusUI();
    var message;
    if (matches.length === 0) {
      message = formatMessage(readMessage(ui, 'none'), skill, 0);
    } else if (matches.length === 1) {
      message = formatMessage(readMessage(ui, 'selected-one'), skill, 1);
    } else {
      message = formatMessage(readMessage(ui, 'selected-other'), skill, matches.length);
    }
    showStatus(message);
    refreshPillPack();

    if (activeTargets.length > 0) {
      if (scope.mode === 'cv') {
        var scrollTarget = firstInDocumentOrder(activeTargets) || matches[0] || chipMatches[0];
        scheduleAfterLayout(function () { ensureLinkVisible(scrollTarget); });
      } else {
        scheduleAfterLayout(function () { scrollCardToView(matches[0]); });
      }
    }
  }

  function toggleSkills(button) {
    var expanded = button.getAttribute('aria-expanded') === 'true';
    var panelId = button.getAttribute('aria-controls');
    var panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    var nextExpanded = !expanded;
    button.setAttribute('aria-expanded', String(nextExpanded));
    panel.hidden = !nextExpanded;
    if (nextExpanded) {
      refreshPillPack();
    }
  }

  function handleClick(event) {
    var target = event.target;
    if (!target || typeof target.closest !== 'function') {
      target = target && target.parentElement;
    }
    if (!target || typeof target.closest !== 'function') return;

    var toggle = target.closest('[data-skills-toggle]');
    if (toggle) {
      if (activeTrigger) {
        var wasAutoOpened = isAutoOpenedToggle(toggle);
        var wasExpanded = toggle.getAttribute('aria-expanded') === 'true';
        clearSelection(false);
        if (wasAutoOpened && wasExpanded) return;
      }
      toggleSkills(toggle);
      return;
    }

    var clearButton = target.closest('[data-skill-projects-clear]');
    if (clearButton) {
      clearSelection(true);
      return;
    }

    var pill = target.closest('[data-skill-pill]');
    if (pill) {
      selectSkill(pill);
      return;
    }

    if (target.closest('[data-skill-projects-ui]')) return;

    if (activeTrigger) clearSelection(false);
  }

  function handleKeydown(event) {
    if ((event.key === 'Escape' || event.key === 'Esc') && activeTrigger) {
      event.preventDefault();
      clearSelection(true);
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('wheel', cancelPendingScroll, { passive: true });
    window.addEventListener('touchstart', cancelPendingScroll, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
