---
layout: default
lang: fr
alternate: /en/publications/
title: Publications
description: Publications et prépublications.
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
{% assign rheoflag_project = site.projects | where: "lang", lang | where: "title", "RheoFlag" | first %}
<section class="rf-section">
  <div class="rf-shell">
    <div class="section-head">
      <h2>{{ t.publications.title }}</h2>
    </div>

    {% assign groups = site.data.publications | group_by: "year" | sort: "name" | reverse %}
    <div class="pub-timeline">
      {% for group in groups %}
        <section class="pub-year-group">
          <div class="pub-year-head">
            <span class="pub-year-dot" aria-hidden="true"></span>
            <h3 class="pub-year">{{ group.name }}</h3>
          </div>
          <div class="pub-list">
            {% for pub in group.items %}
              {% assign pub_has_media = false %}
              {% if pub.key == "zorrilla2026rheoflag" or pub.key == "zorrilla2025hydrodynamics" %}
                {% assign pub_has_media = true %}
              {% endif %}
              <article class="pub-item{% if pub_has_media %} pub-item--media{% endif %}">
                <span class="pub-index">{{ forloop.index | prepend: "0" | slice: -2, 2 }}</span>
                <div class="pub-content">
                  <h3>{{ pub.title }}</h3>
                  <p class="pub-authors">{{ pub.author }}</p>
                  {% assign pub_note = pub.note | strip %}
                  <p class="pub-venue">{{ pub.venue }}{% if pub_note != "" %} · <span class="rf-chip rf-chip--orange">{{ pub_note }}</span>{% endif %}</p>
                  <div class="pub-links">
                    {% if pub.doi %}<a class="rf-link" href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener">{{ t.publications.doi }}</a>{% endif %}
                    {% if pub.url %}<a class="rf-link" href="{{ pub.url }}" target="_blank" rel="noopener">{{ t.publications.preprint }}</a>{% endif %}
                    {% if pub.pdf %}<a class="rf-link" href="{{ pub.pdf }}" target="_blank" rel="noopener">{{ t.publications.pdf }}</a>{% endif %}
                    {% unless pub.doi or pub.url or pub.pdf %}<span class="rf-muted">{{ t.publications.no_links }}</span>{% endunless %}
                    <details>
                      <summary style="cursor: pointer; color: var(--rf-muted);">{{ t.publications.bibtex }}</summary>
                      <pre class="rf-mono" style="white-space: pre-wrap; color: var(--rf-text-soft);">{{ pub.bibtex }}</pre>
                    </details>
                  </div>
                </div>
                {% if pub.key == "zorrilla2026rheoflag" %}
                  <div class="pub-media pub-media--diagram">
                    <div class="card-showcase">
                      {% include rheoflag-loop.html forward_url=rheoflag_project.project_url inverse_url=rheoflag_project.gui lang=lang %}
                    </div>
                  </div>
                {% elsif pub.key == "zorrilla2025hydrodynamics" %}
                  <div class="pub-media pub-media--image">
                    <img src="{{ '/assets/media/projects/flagsync/card-cantilever.webp' | relative_url }}" alt="Cellule de Chlamydomonas avec ses deux flagelles et un fin microlevier bloquant l’écoulement entre eux" width="1450" height="460" loading="lazy" decoding="async">
                  </div>
                {% endif %}
              </article>
            {% endfor %}
          </div>
        </section>
      {% endfor %}
    </div>
  </div>
</section>
