---
layout: default
lang: fr
alternate: /en/about/
title: À propos
description: À propos de Luc Zorrilla — scientifique des données au Living Patterns Lab de l’EPFL.
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
<section class="rf-section about-section" id="about">
  <div class="rf-shell about-grid">
    <figure class="about-portrait">
      <img src="{{ '/assets/media/about/luc-hiking.webp' | relative_url }}" alt="Luc Zorrilla debout sur une colline herbeuse surplombant un lac et des montagnes, les bras levés et les pouces en l’air" width="719" height="1040" loading="lazy" decoding="async">
    </figure>
    <div class="about-copy">
      <h1>Bonjour, moi c’est Luc.</h1>
      <p>Je suis actuellement scientifique des données au <a href="https://www.epfl.ch/labs/lpl/" target="_blank" rel="noopener">Living Patterns Lab de l’EPFL</a>, où j’étudie comment les dynamiques collectives émergent dans les systèmes vivants. Mon travail combine physique computationnelle, science des données et logiciel scientifique : j’utilise Python et la modélisation statistique pour transformer des données complexes et bruitées en modèles et en outils faciles à explorer, tester et partager.</p>
      <p>Avant de m’installer à Lausanne, j’ai effectué mon doctorat en physique à l’<a href="https://imedea.uib-csic.es/en/" target="_blank" rel="noopener">IMEDEA</a> sur les propriétés viscoélastiques des flagelles eucaryotes sous la direction de <a href="https://mpolin.com/" target="_blank" rel="noopener">Marco Polin</a>, et je travaille depuis sur la simulation, les problèmes inverses, l’inférence bayésienne et la modélisation guidée par les données. Je suis ouvert aux postes en recherche et dans l’industrie où ces compétences peuvent aider à comprendre des systèmes complexes ou à transformer des données hétérogènes en modèles et outils fiables.</p>
      <p>En dehors du laboratoire, vous avez de bonnes chances de me croiser sur un sentier de randonnée avec une belle vue, et peut-être sans réseau téléphonique. Sinon, je suis peut-être en train de jouer à des jeux de société au chaud.</p>
      <p class="about-personal">N’hésitez pas à me contacter pour des collaborations, des échanges scientifiques ou des opportunités — et si vous êtes doctorant·e ou étudiant·e en master, pour des conseils personnalisés.</p>
      <p class="about-cv-link"><a class="rf-link" href="{{ '/assets/cv/luc-zorrilla-cv.pdf' | relative_url }}" download>{{ t.cv.download_pdf }} →</a></p>
    </div>
  </div>
</section>
