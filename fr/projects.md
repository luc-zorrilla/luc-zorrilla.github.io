---
layout: default
lang: fr
alternate: /en/projects/
title: Projets
description: Projets sélectionnés et simulations interactives.
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
{% assign projects = site.projects | where: "lang", lang | sort: "order" %}
<section class="rf-section">
  <div class="rf-shell">
    <div class="section-head">
      <h1>{{ t.projects.title }}</h1>
      <p>{{ t.projects.lede }}</p>
    </div>

    <div class="skill-legend" aria-label="{{ t.projects.legend_aria }}">
      <span class="skill-legend-title">{{ t.projects.skill_groups }}</span>
      {% for group in site.data.fr.cv.skill_groups %}
        {% assign group_present = false %}
        {% for project in projects %}
          {% for tag in project.tags %}
            {% if tag.tone == group.tone %}
              {% assign group_present = true %}
            {% endif %}
          {% endfor %}
        {% endfor %}
        {% if group_present %}
          <span class="skill-legend-item"><span class="skill-legend-swatch skill-legend-swatch--{{ group.tone }}" aria-hidden="true"></span>{{ group.label }}</span>
        {% endif %}
      {% endfor %}
    </div>

    <div class="card-grid">
      {% for project in projects %}
        {% include project-card.html project=project heading_level=2 %}
      {% endfor %}
    </div>
  </div>
</section>
