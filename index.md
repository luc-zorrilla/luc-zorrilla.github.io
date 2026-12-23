---
layout: default
title: Home
description: Computational physics, scientific software, and interactive simulation.
---

<section class="hero rf-grid-bg rf-glow-purple">
  <div class="rf-shell">
    <p class="rf-eyebrow">COMPUTATIONAL PHYSICS · SCIENTIFIC SOFTWARE</p>
    <h1>{{ site.title }}</h1>
    <p class="pitch">I model complex fluids and build scientific software that turns physics into interactive, browser-ready tools.</p>
    <p class="status-line"><span class="rf-dot" aria-hidden="true"></span> Open to roles in simulation, scientific computing, and research engineering.</p>
    <div class="actions">
      <a class="rf-btn rf-btn--primary" href="https://luc-zorrilla.github.io/RheoFlag/" target="_blank" rel="noopener">Launch RheoFlag Lab ↗</a>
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
      <p>One live demo. More to come.</p>
    </div>

    {% assign flagship = site.data.projects | first %}
    <article class="rf-card rf-card--glow featured">
      <div>
        <p class="rf-eyebrow">{{ flagship.eyebrow }}</p>
        <h3>{{ flagship.title }}</h3>
        <p>{{ flagship.summary }}</p>
        <div class="rf-row">
          <a class="rf-btn rf-btn--primary" href="{{ flagship.url }}" target="_blank" rel="noopener">{{ flagship.cta }} ↗</a>
          <a class="rf-btn rf-btn--small" href="{{ '/projects/rheoflag/' | relative_url }}">Details</a>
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
  <div class="rf-shell rf-row">
    <span class="rf-eyebrow">CONTACT</span>
    {% for link in site.data.links.contact %}
      <a class="rf-btn rf-btn--small" href="{{ link.url }}" {% if link.external %}target="_blank" rel="noopener"{% endif %}>{{ link.label }} ↗</a>
    {% endfor %}
  </div>
</section>
