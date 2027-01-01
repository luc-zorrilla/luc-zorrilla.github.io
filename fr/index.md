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
        <p class="pitch">Je suis chercheur postdoctoral au <a class="hero-inline-link" href="https://www.epfl.ch/labs/lpl/" target="_blank" rel="noopener">Living Patterns Lab de l’EPFL</a>, à l’intersection de la physique computationnelle, du logiciel scientifique et de la science des données. J’analyse des données bruitées et de grande dimension pour modéliser les systèmes vivants — et je construis des outils interactifs qui transforment les méthodes numériques en expériences que chacun peut explorer.</p>
        <p class="status-line"><span class="rf-dot" aria-hidden="true"></span> Ouvert aux postes en modélisation mathématique, calcul scientifique, ingénierie logicielle, recherche et science des données.</p>
      </div>

      <figure class="hero-media">
        <img src="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }}" srcset="{{ '/assets/media/hero/luc-hiking-800.webp' | relative_url }} 800w, {{ '/assets/media/hero/luc-hiking.webp' | relative_url }} 1400w" sizes="(max-width: 900px) 100vw, 50vw" alt="Luc Zorrilla debout sur une colline herbeuse surplombant un lac et des montagnes, les bras levés en pouce" width="1400" height="1050" fetchpriority="high" decoding="async">
      </figure>
    </div>

    <div class="hero-pills" data-pill-pack aria-label="{{ t.home.skills_aria }}">
      <button type="button" class="hero-pill hero-pill--orange skill-project-trigger" data-skill-pill data-skill="Systèmes dynamiques" aria-pressed="false" aria-describedby="skill-projects-hint">Systèmes dynamiques</button>
      <button type="button" class="hero-pill hero-pill--teal skill-project-trigger" data-skill-pill data-skill="Plan d’expériences" aria-pressed="false" aria-describedby="skill-projects-hint">Plan d’expériences</button>
      <button type="button" class="hero-pill hero-pill--orange skill-project-trigger" data-skill-pill data-skill="Inférence bayésienne" aria-pressed="false" aria-describedby="skill-projects-hint">Inférence bayésienne</button>
      <button type="button" class="hero-pill hero-pill--orange skill-project-trigger" data-skill-pill data-skill="Théorie de l’information" aria-pressed="false" aria-describedby="skill-projects-hint">Théorie de l’information</button>
      <button type="button" class="hero-pill hero-pill--orange skill-project-trigger" data-skill-pill data-skill="Problème inverse" aria-pressed="false" aria-describedby="skill-projects-hint">Problème inverse</button>
      <button type="button" class="hero-pill hero-pill--blue skill-project-trigger" data-skill-pill data-skill="Apprentissage profond" aria-pressed="false" aria-describedby="skill-projects-hint">Apprentissage profond</button>
      <button type="button" class="hero-pill hero-pill--teal skill-project-trigger" data-skill-pill data-skill="Analyse d’images" aria-pressed="false" aria-describedby="skill-projects-hint">Analyse d’images</button>
      <button type="button" class="hero-pill hero-pill--blue skill-project-trigger" data-skill-pill data-skill="Apprentissage automatique contraint par la physique" aria-pressed="false" aria-describedby="skill-projects-hint">Apprentissage automatique contraint par la physique</button>
      <button type="button" class="hero-pill hero-pill--purple skill-project-trigger" data-skill-pill data-skill="Python" aria-pressed="false" aria-describedby="skill-projects-hint">Python</button>
      <button type="button" class="hero-pill hero-pill--rose skill-project-trigger" data-skill-pill data-skill="Travail d’équipe et collaboration" aria-pressed="false" aria-describedby="skill-projects-hint">Travail d’équipe et collaboration</button>
      <button type="button" class="hero-pill hero-pill--rose skill-project-trigger" data-skill-pill data-skill="Respect des délais et livrables" aria-pressed="false" aria-describedby="skill-projects-hint">Respect des délais et livrables</button>
      <button type="button" class="hero-pill hero-pill--rose skill-project-trigger" data-skill-pill data-skill="Communication" aria-pressed="false" aria-describedby="skill-projects-hint">Communication</button>
    </div>
    <p class="skill-projects-hint" id="skill-projects-hint">{{ t.skill_projects.hint }}</p>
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
