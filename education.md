---
layout: default
title: Education
description: Academic background of Luc Zorrilla — PhD in Physics, MSc at KTH, ENSTA Paris engineering degree, and classes préparatoires.
---

<section class="rf-section">
  <div class="rf-shell">
    <div class="section-head">
      <h2>Education</h2>
      <p>Five years of higher education recognised through the ENSTA engineering degree and KTH master's, preceded by two years of classes préparatoires.</p>
    </div>

    <div class="skill-legend" aria-label="Skill group color key">
      <span class="skill-legend-title">Skill groups</span>
      {% for group in site.data.cv.skill_groups %}
        <span class="skill-legend-item"><span class="skill-legend-swatch skill-legend-swatch--{{ group.tone }}" aria-hidden="true"></span>{{ group.label }}</span>
      {% endfor %}
    </div>

    <ol class="cv-timeline">
      {% for edu in site.data.education.entries %}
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
            <p class="education-paragraph">{{ edu.paragraph }}</p>

            {% if edu.examples %}
              <div class="education-examples">
                <h4 class="education-subhead">Examples &amp; projects</h4>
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
              <div class="cv-entry-skills">
                {% for skill in edu.skills %}
                  {% assign tone = site.data.cv.skill_tones[skill] %}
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
