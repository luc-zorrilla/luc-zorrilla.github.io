---
layout: default
lang: fr
alternate: /en/education/
title: Formation
description: Parcours académique de Luc Zorrilla — doctorat en physique, master à KTH, diplôme d’ingénieur ENSTA Paris et classes préparatoires.
---

{% assign lang = page.lang %}
{% assign t = site.data.i18n[lang] %}
{% assign education_data = site.data.fr.education %}
{% assign cv_data = site.data.fr.cv %}
<section class="rf-section">
  <div class="rf-shell">
    <div class="section-head">
      <h2>{{ t.education.title }}</h2>
      <p>{{ t.education.intro }}</p>
    </div>

    <div class="skill-legend" aria-label="{{ t.education.legend_aria }}">
      <span class="skill-legend-title">{{ t.education.skill_groups }}</span>
      {% for group in cv_data.skill_groups %}
        {% assign group_present = false %}
        {% for edu in education_data.entries %}
          {% for skill in edu.skills %}
            {% assign tone = cv_data.skill_tones[skill] %}
            {% if tone == group.tone %}
              {% assign group_present = true %}
            {% endif %}
          {% endfor %}
        {% endfor %}
        {% if group_present %}
          <span class="skill-legend-item"><span class="skill-legend-swatch skill-legend-swatch--{{ group.tone }}" aria-hidden="true"></span>{{ group.label }}</span>
        {% endif %}
      {% endfor %}
    </div>

    <ol class="cv-timeline">
      {% for edu in education_data.entries %}
        <li class="cv-entry">
          <span class="cv-entry-dot" aria-hidden="true"></span>
          <article class="cv-entry-card education-card rf-card">
            <div class="cv-entry-meta">
              <span class="cv-dates">{{ edu.dates }}</span>
              <span class="cv-place">{{ edu.place }}</span>
            </div>
            <h3 class="cv-role">{{ edu.role }}</h3>
            <p class="cv-institution">
              {% if edu.institution_url %}
                <a href="{{ edu.institution_url }}" target="_blank" rel="noopener">{{ edu.institution }}</a>
              {% else %}
                {{ edu.institution }}
              {% endif %}
              {% if edu.institution_full %}<span class="cv-institution-full">{{ edu.institution_full }}</span>{% endif %}
            </p>
            {% if edu.funding %}
              <p class="cv-entry-funding education-funding">
                <span class="cv-funding-tag">{{ t.education.funding }}</span>
                <span>{{ edu.funding }}</span>
              </p>
            {% endif %}
            <p class="education-paragraph">{{ edu.paragraph }}</p>

            {% if edu.examples %}
              <div class="education-examples">
                <h4 class="education-subhead">{{ t.education.examples_heading }}</h4>
                <ul class="education-example-list">
                  {% for example in edu.examples %}
                    <li>
                      <span>
                        {% if example.url %}
                          <a href="{{ example.url | relative_url }}">{{ example.title }}</a>
                        {% else %}
                          <strong>{{ example.title }}</strong>
                        {% endif %}
                      </span>
                      {% if example.description %}<span>{{ example.description }}</span>{% endif %}
                    </li>
                  {% endfor %}
                </ul>
              </div>
            {% endif %}

            {% if edu.skills %}
              <div class="cv-entry-skills" data-pill-pack>
                {% for skill in edu.skills %}
                  {% assign tone = cv_data.skill_tones[skill] %}
                  <span class="rf-chip cv-skill-chip{% if tone %} rf-chip--{{ tone }}{% endif %}">{{ skill }}</span>
                {% endfor %}
              </div>
            {% endif %}
          </article>
        </li>
      {% endfor %}
    </ol>
  </div>
</section>
