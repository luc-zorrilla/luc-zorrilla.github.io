---
layout: default
lang: en
alternate: /fr/about/
title: About
description: About Luc Zorrilla — Data Scientist at EPFL's Living Patterns Lab.
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
<section class="rf-section about-section" id="about">
  <div class="rf-shell about-grid">
    <figure class="about-portrait">
      <img src="{{ '/assets/media/about/luc-hiking.webp' | relative_url }}" alt="Luc Zorrilla standing on a grassy hillside overlooking a lake and mountains, arms raised in thumbs-up" width="719" height="1040" loading="lazy" decoding="async">
    </figure>
    <div class="about-copy">
      <h2>Hi, I'm Luc.</h2>
      <p>I'm currently a Data Scientist at <a href="https://www.epfl.ch/labs/lpl/" target="_blank" rel="noopener">EPFL's Living Patterns Lab</a>, where I study how collective dynamics emerge in living systems. My work combines computational physics, data science, and scientific software: I use Python and statistical modelling to turn complex, noisy data into models and tools that are easy to explore, test, and share.</p>
      <p>Before moving to Lausanne, I completed my PhD in Physics at <a href="https://imedea.uib-csic.es/en/" target="_blank" rel="noopener">IMEDEA</a> on the viscoelastic properties of eukaryotic flagella under the supervision of <a href="https://mpolin.com/" target="_blank" rel="noopener">Marco Polin</a>, and I've continued working across simulation, inverse problems, Bayesian inference, and data-driven modelling ever since. I'm open to research and industry roles where these skills can help make sense of complex systems or turn messy data into reliable models and tools.</p>
      <p>Outside the lab, you have chances to find me on a hiking trail with a good view and perhaps no phone reception. If not, I might be playing board games in a warm place.</p>
      <p class="about-personal">Feel free to reach out for collaborations, scientific chat, or opportunities — and if you're a PhD or master student, for personal advice.</p>
      <p class="about-cv-link"><a class="rf-link" href="{{ '/assets/cv/luc-zorrilla-cv.pdf' | relative_url }}" download>{{ t.cv.download_pdf }} →</a></p>
    </div>
  </div>
</section>
