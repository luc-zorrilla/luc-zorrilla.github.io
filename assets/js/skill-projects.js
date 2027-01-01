/* CV entry skill collapse + shared skill-to-project highlighting.
 *
 * Skills are buttons with [data-skill-pill] and data-skill. Project cards
 * ([data-project-card]) and CV project links ([data-project-link]) expose
 * their project tags through data-project-tags (JSON array produced by
 * Liquid). Selecting a skill highlights any matching projects, expands any
 * hidden ancestors needed to reveal them, and scrolls the first match into
 * view when necessary.
 */
(function () {
  'use strict';

  var activeTrigger = null;
  var activeTargets = [];
  var tagCache = typeof WeakMap === 'function' ? new WeakMap() : null;
  var refreshScheduled = false;
  var initialized = false;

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

  function ensureInView(target) {
    if (!target || typeof target.scrollIntoView !== 'function') return;
    var rect = target.getBoundingClientRect();
    var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
    if (rect.top < 0 || rect.bottom > viewport) {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'nearest'
      });
    }
  }

  function getStatusUI() {
    return document.querySelector('[data-skill-projects-ui]');
  }

  function readMessage(ui, key) {
    var attr = 'data-msg-' + key;
    if (ui && ui.hasAttribute(attr)) return ui.getAttribute(attr);
    var fallbacks = {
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
    if (text) text.textContent = message;
    ui.hidden = false;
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

  function clearSelection(restoreFocus) {
    var triggerToRestore = activeTrigger;
    if (activeTrigger) {
      activeTrigger.setAttribute('aria-pressed', 'false');
      activeTrigger.classList.remove('is-skill-selected');
    }
    clearStaleTargets();
    activeTrigger = null;
    activeTargets = [];
    hideStatus();
    if (restoreFocus && triggerToRestore && document.contains(triggerToRestore)) {
      triggerToRestore.focus();
    }
  }

  function selectSkill(trigger) {
    if (activeTrigger === trigger) {
      clearSelection(false);
      return;
    }

    clearSelection(false);

    activeTrigger = trigger;
    trigger.setAttribute('aria-pressed', 'true');
    trigger.classList.add('is-skill-selected');

    var skill = trigger.getAttribute('data-skill') || trigger.textContent.trim();
    var scope = getScope(trigger);
    var candidates = getTargets(scope);
    var matches = [];
    var ui = getStatusUI();
    var matchLabel = ui && ui.hasAttribute('data-match-label')
      ? ui.getAttribute('data-match-label')
      : 'Match';

    for (var i = 0; i < candidates.length; i++) {
      var tags = parseTags(candidates[i]);
      var found = false;
      for (var j = 0; j < tags.length; j++) {
        if (labelsMatch(skill, tags[j])) {
          found = true;
          break;
        }
      }
      if (found) matches.push(candidates[i]);
    }

    for (var k = 0; k < matches.length; k++) {
      var target = matches[k];
      revealAncestors(target);
      target.classList.add('is-skill-match');
      if (scope.mode === 'cards') {
        target.setAttribute('data-skill-match-label', matchLabel);
      }
    }

    activeTargets = matches;

    if (matches.length > 0) {
      ensureInView(matches[0]);
    }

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
      if (activeTrigger) clearSelection(false);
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
