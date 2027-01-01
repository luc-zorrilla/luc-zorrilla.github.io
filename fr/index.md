---
layout: default
lang: fr
alternate: /en/
title: Accueil
description: Physique computationnelle, logiciel scientifique, science des données et simulation interactive.
walkthrough_js: true
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
{% assign projects_path = "/" | append: lang | append: "/projects/" %}
{% assign projects = site.projects | where: "lang", lang | sort: "order" %}
{% assign flagship = projects | where: "featured", true | first %}
{% assign flagship_link = flagship.project_url | default: flagship.url %}

<section class="hero rf-grid-bg rf-glow-purple">
  <div class="rf-shell">
    <div class="hero-top">
      <div class="hero-copy">
        <h1>{{ site.title }}</h1>
        <div class="hero-pills" aria-label="{{ t.home.skills_aria }}">
          <div class="hero-pill-row">
            <span class="hero-pill hero-pill--accent">Physique computationnelle</span>
            <span class="hero-pill hero-pill--accent">Logiciel scientifique</span>
            <span class="hero-pill hero-pill--accent">Science des données</span>
          </div>
          <div class="hero-pill-row">
            <span class="hero-pill hero-pill--purple">Python · Julia · R · MATLAB</span>
          </div>
          <div class="hero-pill-row">
            <span class="hero-pill hero-pill--orange">Problèmes inverses</span>
            <span class="hero-pill hero-pill--orange">Inférence bayésienne</span>
          </div>
          <div class="hero-pill-row">
            <span class="hero-pill hero-pill--rose">Travail d’équipe et collaboration</span>
            <span class="hero-pill hero-pill--rose">Respect des délais et livrables</span>
            <span class="hero-pill hero-pill--rose">Communication</span>
          </div>
        </div>
        <p class="pitch">Je suis chercheur postdoctoral au <a class="hero-inline-link" href="https://www.epfl.ch/labs/lpl/" target="_blank" rel="noopener">Living Patterns Lab de l’EPFL</a>, à l’intersection de la physique computationnelle, du logiciel scientifique et de la science des données. J’analyse des données bruitées et de grande dimension pour modéliser les systèmes vivants — et je construis des outils interactifs qui transforment les méthodes numériques en expériences que chacun peut explorer.</p>
        <p class="status-line"><span class="rf-dot" aria-hidden="true"></span> Ouvert aux postes en modélisation mathématique, calcul scientifique, ingénierie logicielle, recherche et science des données.</p>
      </div>

      <figure class="hero-media">
        <img src="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }}" srcset="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }} 800w, {{ '/assets/media/hero/luc-hiking.webp' | relative_url }} 1400w" sizes="(max-width: 900px) 100vw, 50vw" alt="Luc Zorrilla debout sur une colline herbeuse surplombant un lac et des montagnes, les bras levés en pouce" width="1400" height="1050" fetchpriority="high" decoding="async">
      </figure>
    </div>
  </div>
</section>

<section class="rf-section selected-work-section" id="selected-work">
  <div class="rf-shell">
    <article class="rf-card rf-card--glow sw-panel">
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
