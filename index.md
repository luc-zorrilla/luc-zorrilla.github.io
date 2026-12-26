---
layout: default
title: Home
description: Computational physics, scientific software, data science, and interactive simulation.
---

{% assign projects = site.projects | sort: "order" %}
{% assign flagship = projects | where: "featured", true | first %}
{% assign flagship_link = flagship.project_url | default: flagship.url %}

<section class="hero rf-grid-bg rf-glow-purple">
  <div class="rf-shell">
    <div class="hero-top">
      <div class="hero-copy">
        <h1>{{ site.title }}</h1>
        <div class="hero-pills" aria-label="Research areas and tools">
          <div class="hero-pill-row">
            <span class="hero-pill hero-pill--accent">Computational Physics</span>
            <span class="hero-pill hero-pill--accent">Scientific Software</span>
            <span class="hero-pill hero-pill--accent">Data Science</span>
          </div>
          <div class="hero-pill-row">
            <span class="hero-pill hero-pill--purple">Python · Julia · R · MATLAB</span>
            <span class="hero-pill hero-pill--purple">Inverse Problems</span>
            <span class="hero-pill hero-pill--purple">Bayesian Inference</span>
          </div>
        </div>
        <p class="pitch">I'm a postdoctoral researcher at <a class="hero-inline-link" href="https://www.epfl.ch/labs/lpl/" target="_blank" rel="noopener">EPFL's Living Patterns Lab</a>, working at the intersection of computational physics, scientific software, and data science. I model complex fluids and living systems — and build interactive tools that turn numerical methods into experiments anyone can explore.</p>
        <p class="status-line"><span class="rf-dot" aria-hidden="true"></span> Open to roles in mathematical modelling, scientific computing, research and data science.</p>
      </div>

      <figure class="hero-media">
        <img src="{{ '/assets/media/projects/rheoflag/simulation-preview.svg' | relative_url }}" alt="Illustrative placeholder of a viscoelastic filament simulation" decoding="async">
      </figure>
    </div>

    <article class="rf-card rf-card--glow sw-panel" id="selected-work">
      <div class="sw-main">
        <div class="sw-heading">
          <h2>Selected Work</h2>
          <span class="sw-sep" aria-hidden="true">—</span>
          <h3><a class="sw-title-link" href="{{ flagship_link }}">{{ flagship.title }}</a></h3>
          <span class="sw-sep" aria-hidden="true">—</span>
          <p class="rf-eyebrow sw-tag">{{ flagship.eyebrow }}</p>
        </div>
        <p class="sw-summary">{{ flagship.summary | strip }}</p>
        <div class="rf-row">
          <a class="rf-btn rf-btn--primary" href="{{ flagship_link }}">Read the walkthrough →</a>
          {% if flagship.gui %}
            <a class="rf-btn" href="{{ flagship.gui }}" target="_blank" rel="noopener">Online tool ↗</a>
          {% endif %}
        </div>
      </div>

      <div class="sw-stats">
        {% for stat in flagship.stats %}
          <div class="stat"><strong>{{ stat.value }}</strong><span>{{ stat.label }}</span></div>
        {% endfor %}
      </div>

      <figure class="sw-media">
        <img src="{{ '/assets/media/projects/rheoflag/selected-work-preview.svg' | relative_url }}" alt="Placeholder plot of viscoelastic filament relaxation curves" loading="lazy" decoding="async">
      </figure>
    </article>

    <div class="hero-secondary-actions">
      <a class="rf-btn rf-btn--small" href="{{ '/projects/' | relative_url }}">Other projects →</a>
      <a class="rf-btn rf-btn--small" href="{{ '/cv/' | relative_url }}">CV</a>
    </div>
  </div>
</section>

<!-- Placeholder bio and illustration — replace when ready. -->
<section class="rf-section about-section" id="about">
  <div class="rf-shell about-grid">
    <figure class="about-portrait">
      <img src="{{ '/assets/media/about/portrait-placeholder.svg' | relative_url }}" alt="Illustrated placeholder: a hiker looking out over an alpine landscape" loading="lazy" decoding="async">
    </figure>
    <div class="about-copy">
      <p class="about-label">About</p>
      <h2>Hi, I'm Luc.</h2>
      <p>I'm currently a postdoctoral researcher at <a href="https://www.epfl.ch/labs/lpl/" target="_blank" rel="noopener">EPFL's Living Patterns Lab</a>, where I study how collective motion and pattern formation emerge in living and soft-matter systems. My work sits between theory, simulation, and scientific software: I like building models and tools that make complex physics easier to explore, test, and share.</p>
      <p>Before moving to Lausanne, I completed my PhD in Physics at the University of the Balearic Islands, and I've been building numerical methods and interactive scientific tools ever since.</p>
      <p class="about-personal">Outside the lab, I'm happiest on a hiking trail — preferably somewhere with a long ridge, a good view, and no phone reception.</p>
    </div>
  </div>
</section>

<section class="rf-section" style="padding-top: 0;">
  <div class="rf-shell">
    <div class="section-head">
      <h2>Other projects</h2>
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
    <span class="rf-eyebrow">Contact</span>
    {% for link in site.data.links.contact %}
      <a class="rf-btn rf-btn--small" href="{{ link.url }}" {% if link.external %}target="_blank" rel="noopener"{% endif %}>{{ link.label }} ↗</a>
    {% endfor %}
  </div>
</section>
