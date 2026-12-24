---
layout: default
title: Projects
description: Selected projects and interactive simulations.
---

<section class="rf-section rf-grid-bg">
  <div class="rf-shell">
    <div class="section-head">
      <h2>Projects</h2>
      <p>Walkthroughs of the work, with live simulations where available.</p>
    </div>

    <div class="card-grid">
      {% assign projects = site.projects | sort: "order" %}
      {% for project in projects %}
        {% include project-card.html project=project %}
      {% endfor %}
    </div>
  </div>
</section>
