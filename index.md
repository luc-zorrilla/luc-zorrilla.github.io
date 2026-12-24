---
layout: default
title: Home
description: Computational physics, scientific software, and interactive simulation.
---

{% assign projects = site.projects | sort: "order" %}
{% assign flagship = projects | where: "featured", true | first %}
{% assign flagship_link = flagship.project_url | default: flagship.url %}

<section class="hero rf-grid-bg rf-glow-purple">
  <div class="rf-shell">
    <p class="rf-eyebrow">COMPUTATIONAL PHYSICS · SCIENTIFIC SOFTWARE</p>
    <h1>{{ site.title }}</h1>
    <p class="pitch">I model complex fluids and build scientific software that turns physics into interactive, browser-ready tools.</p>
    <p class="status-line"><span class="rf-dot" aria-hidden="true"></span> Open to roles in simulation, scientific computing, and research engineering.</p>
    <div class="actions">
      <a class="rf-btn rf-btn--primary" href="{{ flagship_link }}">Explore the RheoFlag walkthrough →</a>
      <a class="rf-btn" href="{{ flagship.gui }}" target="_blank" rel="noopener">Launch RheoFlag Lab ↗</a>
      <a class="rf-btn" href="{{ '/cv/' | relative_url }}">CV</a>
      <a class="rf-btn" href="{{ '/projects/' | relative_url }}">Projects</a>
    </div>
    <div class="rf-row" style="margin-top: 2rem; gap: .5rem;">
      <span class="rf-chip rf-chip--accent">Computational physics</span>
      <span class="rf-chip rf-chip--purple">Python · Julia · TypeScript</span>
      <span class="rf-chip rf-chip--orange">Pyodide · WebAssembly</span>
      <span class="rf-chip">Numerical methods</span>
    </div>
  </div>
</section>

<section class="rf-section">
  <div class="rf-shell">
    <div class="section-head">
      <h2>Selected work</h2>
      <p>Walkthroughs and live simulations.</p>
    </div>

    <article class="rf-card rf-card--glow featured">
      <div>
        <p class="rf-eyebrow">{{ flagship.eyebrow }}</p>
        <h3><a class="featured-title-link" href="{{ flagship_link }}">{{ flagship.title }}</a></h3>
        <p>{{ flagship.summary | strip }}</p>
        <div class="rf-row">
          <a class="rf-btn rf-btn--primary" href="{{ flagship_link }}">Read the walkthrough →</a>
          {% if flagship.gui %}
            <a class="rf-btn" href="{{ flagship.gui }}" target="_blank" rel="noopener">Launch live lab ↗</a>
          {% endif %}
        </div>
      </div>
      <div class="stat-row">
        {% for stat in flagship.stats %}
          <div class="stat"><strong>{{ stat.value }}</strong><span>{{ stat.label }}</span></div>
        {% endfor %}
      </div>
    </article>
  </div>
</section>

<section class="rf-section" style="padding-top: 0;">
  <div class="rf-shell">
    <div class="section-head">
      <h2>More projects</h2>
      <p><a class="rf-link" href="{{ '/projects/' | relative_url }}">All projects →</a></p>
    </div>
    <div class="card-grid">
      {% for project in projects %}
        {% unless project.url == flagship.url %}
          {% include project-card.html project=project %}
        {% endunless %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="rf-section" style="padding-top: 0;">
  <div class="rf-shell rf-row">
    <span class="rf-eyebrow">CONTACT</span>
    {% for link in site.data.links.contact %}
      <a class="rf-btn rf-btn--small" href="{{ link.url }}" {% if link.external %}target="_blank" rel="noopener"{% endif %}>{{ link.label }} ↗</a>
    {% endfor %}
  </div>
</section>
