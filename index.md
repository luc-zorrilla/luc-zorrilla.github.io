---
layout: default
title: Home
description: Computational physics, scientific software, data science, and interactive simulation.
walkthrough_js: true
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
        <p class="status-line"><span class="rf-dot" aria-hidden="true"></span> Open to roles in mathematical modelling, scientific computing, software engineering, and research and data science.</p>
      </div>

      <figure class="hero-media">
        <img src="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }}" srcset="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }} 800w, {{ '/assets/media/hero/luc-hiking.webp' | relative_url }} 1400w" sizes="(max-width: 900px) 100vw, 50vw" alt="Luc Zorrilla standing on a grassy hillside overlooking a lake and mountains, arms raised in thumbs-up" width="1400" height="1050" fetchpriority="high" decoding="async">
      </figure>
    </div>
  </div>
</section>

<section class="rf-section selected-work-section" id="selected-work">
  <div class="rf-shell">
    <article class="rf-card rf-card--glow sw-panel">
      <div class="sw-main">
        <div class="sw-heading">
          <h2>Selected Work</h2>
          <span class="sw-sep" aria-hidden="true">—</span>
          <h3><a class="sw-title-link" href="{{ flagship_link }}">{{ flagship.title }}</a></h3>
          <p class="rf-eyebrow sw-tag">{{ flagship.eyebrow }}</p>
          <p class="sw-question">{{ flagship.question }}</p>
        </div>
        <p class="sw-summary">{{ flagship.summary | strip }}</p>
      </div>

      <figure class="sw-media">
        <video
          controls
          muted
          loop
          playsinline
          preload="metadata"
          poster="{{ '/assets/media/projects/rheoflag/selected-work-preview-poster.jpg' | relative_url }}"
          data-autoplay
          aria-label="Animated RheoFlag filament sweep under oscillatory cross-flow with tip trajectory">
          <source src="{{ '/assets/media/projects/rheoflag/selected-work-preview.mp4' | relative_url }}" type="video/mp4">
        </video>

        <nav class="sw-loop" aria-label="RheoFlag forward and inverse showcases">
          <div class="sw-loop-pane sw-loop-pane--params">
            <span class="sw-loop-pane-label">Parameters</span>
            <svg class="sw-loop-glyph" viewBox="0 0 160 90" aria-hidden="true" focusable="false">
              <ellipse cx="80" cy="45" rx="62" ry="37" fill="none" stroke="#8b5cf6" stroke-opacity=".16" stroke-width="1.2"/>
              <ellipse cx="80" cy="45" rx="41" ry="24" fill="none" stroke="#8b5cf6" stroke-opacity=".28" stroke-width="1.2"/>
              <ellipse cx="80" cy="45" rx="21" ry="12" fill="none" stroke="#8b5cf6" stroke-opacity=".48" stroke-width="1.2"/>
              <path d="M 45 29 C 54 29, 67 36, 80 45" fill="none" stroke="#c4b5fd" stroke-opacity=".75" stroke-width="1.7" stroke-dasharray="3 4" stroke-linecap="round"/>
              <circle cx="45" cy="29" r="4.2" fill="#0b1424" stroke="#c4b5fd" stroke-width="1.7"/>
              <circle cx="80" cy="45" r="11" fill="#05df72" fill-opacity=".13"/>
              <circle cx="80" cy="45" r="5.4" fill="#05df72"/>
              <circle cx="80" cy="45" r="5.4" fill="none" stroke="#ffffff" stroke-opacity=".8" stroke-width="1"/>
            </svg>
          </div>

          <a class="sw-loop-route sw-loop-route--forward" href="{{ flagship_link }}">
            <span class="sw-loop-label">Forward showcase →</span>
            <span class="sw-loop-arrow" aria-hidden="true"></span>
          </a>

          <div class="sw-loop-pane sw-loop-pane--filament">
            <span class="sw-loop-pane-label">Filament</span>
            <svg class="sw-loop-glyph" viewBox="0 0 160 90" aria-hidden="true" focusable="false">
              <g stroke="#26b8ff" stroke-opacity=".10" stroke-width="1">
                <path d="M 22 8 V 82 M 48 8 V 82 M 74 8 V 82 M 100 8 V 82 M 126 8 V 82 M 148 8 V 82"/>
              </g>
              <g fill="none" stroke="#ff9d3c" stroke-width="1.1" stroke-linecap="round">
                <path d="M 24 52 Q 72 52 126 82" stroke-opacity=".14"/>
                <path d="M 24 52 Q 72 52 136 72" stroke-opacity=".18"/>
                <path d="M 24 52 Q 72 52 143 61" stroke-opacity=".20"/>
                <path d="M 24 52 Q 72 52 145 50" stroke-opacity=".16"/>
                <path d="M 24 52 Q 72 52 142 39" stroke-opacity=".20"/>
                <path d="M 24 52 Q 72 51 135 28" stroke-opacity=".23"/>
                <path d="M 24 52 Q 70 51 124 18" stroke-opacity=".16"/>
              </g>
              <path d="M 24 52 Q 71 50 134 26" fill="none" stroke="#ff9d3c" stroke-opacity=".16" stroke-width="7" stroke-linecap="round"/>
              <path d="M 24 52 Q 71 50 134 26" fill="none" stroke="#ffd9a1" stroke-width="2.8" stroke-linecap="round"/>
              <circle cx="24" cy="52" r="2.8" fill="#f3f7f5"/>
              <circle cx="134" cy="26" r="8" fill="#ff9d3c" fill-opacity=".16"/>
              <circle cx="134" cy="26" r="4.2" fill="#ff9d3c"/>
              <circle cx="134" cy="26" r="4.2" fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width=".9"/>
            </svg>
          </div>

          <a class="sw-loop-route sw-loop-route--inverse" href="{{ flagship.gui }}" target="_blank" rel="noopener">
            <span class="sw-loop-label">Inverse showcase ↗</span>
            <span class="sw-loop-arrow" aria-hidden="true"></span>
          </a>
        </nav>
      </figure>
    </article>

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
