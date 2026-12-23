---
layout: default
title: Projects
description: Selected projects and interactive simulations.
---

<section class="rf-section rf-grid-bg">
  <div class="rf-shell">
    <div class="section-head">
      <h2>Projects</h2>
      <p>Code and simulations, kept concise.</p>
    </div>

    <div class="card-grid">
      {% for project in site.data.projects %}
        <article class="rf-card {% if project.accent %}rf-card--glow{% else %}rf-card--accent-bar{% endif %}">
          <p class="rf-eyebrow">{{ project.eyebrow }}</p>
          <h3 class="card-title">{{ project.title }}</h3>
          <p class="card-desc">{{ project.summary }}</p>
          <div class="card-meta">
            {% for tag in project.tags %}
              <span class="rf-chip{% if tag.tone %} rf-chip--{{ tag.tone }}{% endif %}">{{ tag.label }}</span>
            {% endfor %}
          </div>
          <div class="card-foot">
            <a class="rf-btn rf-btn--small {% if project.accent %}rf-btn--primary{% endif %}" href="{{ project.url }}" target="_blank" rel="noopener">{{ project.cta }} ↗</a>
          </div>
        </article>
      {% endfor %}
    </div>
  </div>
</section>
