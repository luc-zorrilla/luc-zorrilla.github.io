---
layout: default
title: Projects
description: Selected projects and interactive simulations.
---

<section class="rf-section">
  <div class="rf-shell">
    <div class="section-head">
      <h2>Projects</h2>
      <p>Walkthroughs of the work, with live simulations where available.</p>
    </div>

    <div class="skill-legend" aria-label="Skill group color key">
      <span class="skill-legend-title">Skill groups</span>
      {% for group in site.data.cv.skill_groups %}
        <span class="skill-legend-item"><span class="skill-legend-swatch skill-legend-swatch--{{ group.tone }}" aria-hidden="true"></span>{{ group.label }}</span>
      {% endfor %}
    </div>

    <div class="card-grid">
      {% assign projects = site.projects | sort: "order" %}
      {% for project in projects %}
        {% include project-card.html project=project %}
      {% endfor %}
    </div>
  </div>
</section>
