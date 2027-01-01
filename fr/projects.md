---
layout: default
lang: fr
alternate: /en/projects/
title: Projets
description: Projets sélectionnés et simulations interactives.
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
<section class="rf-section">
  <div class="rf-shell">
    <div class="section-head">
      <h2>{{ t.projects.title }}</h2>
      <p>{{ t.projects.lede }}</p>
    </div>

    <div class="skill-legend" aria-label="{{ t.projects.legend_aria }}">
      <span class="skill-legend-title">{{ t.projects.skill_groups }}</span>
      {% for group in site.data.fr.cv.skill_groups %}
        <span class="skill-legend-item"><span class="skill-legend-swatch skill-legend-swatch--{{ group.tone }}" aria-hidden="true"></span>{{ group.label }}</span>
      {% endfor %}
    </div>

    <div class="card-grid">
      {% assign projects = site.projects | where: "lang", lang | sort: "order" %}
      {% for project in projects %}
        {% include project-card.html project=project %}
      {% endfor %}
    </div>
  </div>
</section>
