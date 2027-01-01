---
layout: default
lang: en
alternate: /fr/
title: Home
description: Computational physics, scientific software, data science, and interactive simulation.
walkthrough_js: true
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
{% assign projects_path = "/" | append: lang | append: "/projects/" %}
{% assign projects = site.projects | where: "lang", lang | sort: "order" %}
{% assign flagship = projects | where: "featured", true | first %}
{% assign flagship_link = flagship.project_url | default: flagship.url %}
{% assign selected_skills_id = "selected-work-skills-" | append: lang %}

<section class="hero rf-grid-bg rf-glow-purple">
  <div class="rf-shell">
    <div class="hero-top">
      <div class="hero-copy">
        <h1>{{ site.title }}</h1>
        <p class="pitch">I'm a Data Scientist at <a class="hero-inline-link" href="https://www.epfl.ch/labs/lpl/" target="_blank" rel="noopener">EPFL's Living Patterns Lab</a>, working at the intersection of computational physics, scientific software, and data science. I analyze noisy high-dimensional data to model living systems — and build interactive tools that turn numerical methods into experiments anyone can explore.</p>
        <p class="status-line"><span class="rf-dot" aria-hidden="true"></span> Open to roles in mathematical modelling, scientific computing, software engineering, research and data science.</p>
        <div class="rf-row hero-actions">
          <a class="rf-btn rf-btn--primary" href="{{ '/assets/cv/luc-zorrilla-cv.pdf' | relative_url }}" download>{{ t.cv.download_pdf }}</a>
          <a class="rf-btn" href="mailto:luc.zorrilla@epfl.ch">luc.zorrilla@epfl.ch</a>
        </div>
      </div>

      <figure class="hero-media">
        <img src="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }}" srcset="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }} 800w, {{ '/assets/media/hero/luc-hiking.webp' | relative_url }} 1400w" sizes="(max-width: 900px) 100vw, 50vw" alt="Luc Zorrilla standing on a grassy hillside overlooking a lake and mountains, arms raised in thumbs-up" width="1400" height="1050" fetchpriority="high" decoding="async">
      </figure>
    </div>

  </div>
</section>

<section class="rf-section selected-work-section" id="selected-work">
  <div class="rf-shell">
    <article class="rf-card rf-card--glow sw-panel" data-project-card data-project-title="{{ flagship.title | escape }}" data-project-tags="{{ flagship.tags | map: 'label' | jsonify | escape }}">
      <div class="sw-main">
        <div class="sw-heading">
          <h2>{{ t.home.selected_work }}</h2>
          <span class="sw-sep" aria-hidden="true">—</span>
          <h3><a class="sw-title-link" href="{{ flagship.url | relative_url }}">{{ flagship.title }}</a></h3>
          <p class="rf-eyebrow sw-tag">{{ flagship.eyebrow }}</p>
          <p class="sw-question">{{ flagship.question }}</p>
        </div>
        <p class="sw-summary">{{ flagship.summary | strip }}</p>
        <p class="sw-hint"><strong>{{ t.home.play_with_showcases }}</strong></p>
        {% include rheoflag-loop.html forward_url=flagship_link inverse_url=flagship.gui lang=lang %}
        {% include project-skills.html tags=flagship.tags id=selected_skills_id label=t.cv.skills_toggle class="sw-skills" %}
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
          aria-label="{{ t.home.video_aria }}">
          <source src="{{ '/assets/media/projects/rheoflag/selected-work-preview.mp4' | relative_url }}" type="video/mp4">
        </video>
      </figure>
    </article>

  </div>
</section>

<section class="rf-section" style="padding-top: 0;">
  <div class="rf-shell">
    <div class="section-head">
      <h2>{{ t.home.other_projects }}</h2>
      <p><a class="rf-link" href="{{ projects_path | relative_url }}">{{ t.home.all_projects }}</a></p>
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
