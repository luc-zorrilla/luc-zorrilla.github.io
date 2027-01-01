---
lang: fr
alternate: /en/projects/flagsync/
permalink: /fr/projects/flagsync/
layout: walkthrough
title: FlagSync
order: 2
eyebrow: "ANALYSE · TRAITEMENT DU SIGNAL"
question: "La synchronisation des flagelles est-elle gouvernée par des mécanismes internes ou par l’hydrodynamique ?"
description: "Analyse des données de vélocimétrie par image de particules et chaîne de traitement du signal pour caractériser la phase et le motif de battement."
summary: >
  Des expériences finement réglées avec enregistrement haute vitesse et vélocimétrie par image de particules, complétées par une analyse physique de séries temporelles complexes, montrent que le couplage intracellulaire est nécessaire et suffisant pour le couplage des flagelles dans les cellules eucaryotes isolées. Publié dans PRL et mis en avant par la rédaction.
tags:
  - { label: "Microscopie haute vitesse", tone: teal }
  - { label: "Vélocimétrie par image de particules", tone: teal }
  - { label: "Analyse d’images", tone: teal }
  - { label: "Biologie cellulaire", tone: teal }
  - { label: "Validation sur données expérimentales", tone: teal }
  - { label: "Séries temporelles", tone: blue }
  - { label: "Traitement du signal", tone: blue }
  - { label: "Synchronisation", tone: accent }
  - { label: "Dynamiques collectives", tone: accent }
  - { label: "Dynamique ciliaire", tone: accent }
  - { label: "Dynamique stochastique", tone: accent }
  - { label: "Python", tone: purple }
  - { label: "Travail d’équipe et collaboration", tone: rose }
  - { label: "Respect des délais et livrables", tone: rose }
  - { label: "Communication", tone: rose }
  - { label: "Résolution de problèmes", tone: rose }
  - { label: "Souci du détail et qualité des données", tone: rose }
  - { label: "Autonomie et initiative", tone: rose }
paper: "https://doi.org/10.1103/zjr8-3tyj"
hero_image: "/assets/media/projects/flagsync/prl-key-image.webp"
hero_image_alt: "Cellule de Chlamydomonas avec ses deux flagelles tracés en bleu, cyan et violet à côté d’un fin microlevier bloquant l’écoulement entre eux"
hero_image_caption: "Deux flagelles de <em>Chlamydomonas reinhardtii</em> séparés par un microlevier sans pointe."
card_image: "/assets/media/projects/flagsync/card-cantilever.webp"
card_image_alt: "Cellule de Chlamydomonas avec ses deux flagelles et un fin microlevier bloquant l’écoulement entre eux"
repo: "https://github.com/luc-zorrilla/FlagSync"
math: true
---

## Vue d’ensemble

Les flagelles sont les minuscules appendices battants qui permettent aux organismes comme *Chlamydomonas* de nager et de déplacer le fluide à la surface des cellules. On pensait auparavant que des flagelles voisins restaient synchronisés principalement parce que chacun poussait sur le fluide entourant l’autre, c’est-à-dire que le couplage hydrodynamique entre les flagelles était le moteur principal de la synchronisation. Mais des expériences sur des cellules isolées ont montré que des connexions mécaniques internes entre les flagelles sont essentielles, sans que l’on sache si le couplage par le fluide joue réellement un rôle.

{% include media-figure.html src="/assets/media/projects/flagsync/fig-overview-coupling.webp" alt="Cellule de type Chlamydomonas orientée vers la droite avec deux flagelles. À l’extérieur de la cellule, deux flèches verticales montrent l’écoulement réciproque et le couplage hydrodynamique entre les flagelles. À l’intérieur de la cellule, des corps basaux violets prolongent chaque flagelle et sont reliés à leurs extrémités proximales par une courte fibre striée orange étiquetée comme couplage mécanique." class="media-figure--diagram" %}

Pour tester cela directement, nous avons placé un microlevier très fin et sans pointe — épais d’environ 0,65 µm — entre les deux flagelles de cellules individuelles de *Chlamydomonas*, bloquant l’écoulement de chaque flagelle vers l’autre. Les cellules de type sauvage continuaient à battre en phase, montrant que le couplage interne suffit. Chez les mutants *ptx1*, dont le couplage interne est plus faible, les flagelles présentent une autre forme de synchronie — l’antiphase — par rapport à la synchronie en phase des cellules de type sauvage. Avec le microlevier en place, et donc sans couplage hydrodynamique, ils ne se synchronisent pas en antiphase. À l’échelle d’une cellule isolée, la coordination des flagelles dépend donc d’un équilibre entre forces internes et externes.

{% include media-figure.html src="/assets/media/projects/flagsync/fig-overview-cantilever.webp" alt="La même cellule avec un microlevier horizontal inséré entre les flagelles. Les flèches pointillées d’écoulement s’arrêtent au microlevier, montrant que le couplage hydrodynamique est bloqué, tandis que les corps basaux restent reliés par la fibre striée à l’intérieur de la cellule." class="media-figure--diagram" %}

## La question

Le battement coordonné des cils et des flagelles est omniprésent en biologie, et le couplage hydrodynamique — un flagelle poussant sur le fluide ressenti par un autre — en a longtemps été l’explication naturelle. Mais les flagelles sont aussi reliés *à l’intérieur* de la cellule, par des fibres reliant leurs corps basaux. Retirer ces fibres abolit la coordination ; le couplage interne est donc nécessaire. Le couplage par le fluide compte-t-il aussi ?

Pour le savoir, nous devons garder les connexions internes intactes tout en bloquant uniquement l’écoulement entre les deux flagelles.

## Bloquer l’écoulement

{% capture fig1_caption %}Champ d’écoulement autour d’une cellule uniflagellée sans (à gauche) et avec (à droite) le microlevier. Le microlevier limite l’écoulement à un côté, bloquant la communication entre les deux flagelles.{% endcapture %}

Nous avons maintenu des cellules isolées sur une micropipette et enregistré leurs flagelles battants à haute vitesse au microscope. Des billes traceuses dans le fluide environnant et la vélocimétrie par image de particules ont fourni le champ d’écoulement instantané. Un microlevier sans pointe en nitrure de silicium, épais de seulement 0,65 µm, a ensuite été placé latéralement entre les deux flagelles pour agir comme une paroi locale. Dans un mutant uniflagellé, où un seul flagelle bat, le microlevier limite clairement l’écoulement à un côté sans perturber le battement lui-même (fig. 1).

{% include media-figure.html src="/assets/media/projects/flagsync/fig1-blocking-dark.webp" alt="Champ d’écoulement autour d’une cellule uniflagellée sans et avec le microlevier, montrant que le microlevier limite l’écoulement à un côté" title="Figure 1 · Bloquer l’écoulement entre les flagelles" caption=fig1_caption class="media-figure--paper" %}

## Lire le battement

L’écoulement oscillant local donne une horloge précise pour chaque flagelle. Chaque pic ou creux du signal d’écoulement marque un battement complet, dont l’instant définit une phase $\phi(t)$ qui avance d’un cycle par battement. À partir des deux phases, nous formons la différence de phase entre les flagelles

$$\Delta\phi = \frac{\phi_1 - \phi_2}{2\pi},$$

mesurée en cycles. Les valeurs entières signifient que les flagelles sont **en phase** (EP) ; les valeurs demi-entières signifient qu’ils sont **en antiphase** (AP).

## Un modèle minimal

La différence de phase se comporte comme une particule se déplaçant dans un potentiel effectif unidimensionnel $U(\Delta\phi)$ et soumise à du bruit. L’équation stochastique d’Adler la plus simple est

$$\dot{\Delta\phi} = \bigl[\epsilon_h - \epsilon(t)\bigr]\sin(2\pi\Delta\phi) + \xi(t),$$

où $\epsilon(t)$ est le couplage interne, $\epsilon_h$ le couplage hydrodynamique ($\epsilon_h = 0$ avec le microlevier), et $\xi(t)$ un bruit gaussien de moyenne nulle et de variance $T_{\mathrm{int}}$. Le couplage interne favorise le minimum en phase à $\Delta\phi = 0$, tandis que le couplage hydrodynamique peut stabiliser le minimum en antiphase à $\Delta\phi = 1/2$. Les fluctuations lentes du couplage interne peuvent être modélisées par un processus d’Ornstein–Uhlenbeck.

Plutôt que d’ajuster directement cette équation, nous reconstruisons le potentiel à partir des trajectoires mesurées. En découpant la différence de phase en intervalles $\Delta\phi_i$, la dérive déterministe dans chaque intervalle est la vitesse moyenne conditionnée par la présence dans cet intervalle :

$$f(\Delta\phi_i) = \left\langle \dot{\Delta\phi} \right\rangle_i
= \frac{\mathbb{E}\!\left[\Delta\phi(t+\delta t) - \Delta\phi(t)\,\middle|\,\Delta\phi(t) \in [\Delta\phi_i, \Delta\phi_{i+1}]\right]}{\delta t}.$$

L’intégration de cette force donne le potentiel effectif, à une constante additive près :

$$U(\Delta\phi_j) = -\int^{\Delta\phi_j} f(\Delta\phi)\,d\Delta\phi
\approx -\sum_{i=0}^{j-1} f(\Delta\phi_i)\,\Delta\phi.$$

Près d’un plateau stable, $U \simeq \frac{1}{2}\epsilon(\Delta\phi - \Delta\phi_0)^2$, si bien qu’un ajustement quadratique donne la force de couplage $\epsilon$. En comparant la distribution de probabilité $P(\Delta\phi)$ au potentiel,

$$P(\Delta\phi) \propto \exp\!\left[-\frac{U(\Delta\phi)}{T_{\mathrm{eff}}}\right],$$

on obtient la température effective $T_{\mathrm{eff}}$ à partir de la pente de $P(\Delta\phi)/P(0)$ en fonction de $U(\Delta\phi)$.

## Type sauvage : le couplage interne suffit

{% capture fig2_caption %}Différence de phase entre flagelles Δφ(t) chez les cellules de type sauvage avec (orange) et sans (violet) le microlevier. Les deux configurations restent proches de la valeur en phase Δφ = 0.{% endcapture %}

Chez les cellules de type sauvage, les flagelles continuent à battre en phase que le microlevier soit présent ou non. La forme d’onde, le champ d’écoulement et la différence de phase sont essentiellement les mêmes dans les deux configurations, et $\Delta\phi$ reste près du même plateau en phase (fig. 2).

{% include media-figure.html src="/assets/media/projects/flagsync/fig2-wt-phase-dark.webp" alt="Différence de phase du type sauvage au cours du temps avec et sans le microlevier, restant toutes deux près du plateau en phase" title="Figure 2 · La synchronie du type sauvage résiste au microlevier" caption=fig2_caption class="media-figure--paper" %}

Nous pouvons aller plus loin en mesurant le potentiel effectif $U(\Delta\phi)$ qui confine la différence de phase autour de son plateau. Chez les cellules de type sauvage, la force de couplage ajustée n’est pratiquement pas modifiée par le microlevier : $\epsilon_{\mathrm{bulk}} = 0.434 \pm 0.04$ contre $\epsilon_{\mathrm{ctl}} = 0.402 \pm 0.06$ (fig. 3). Le couplage interne suffit à lui seul à la synchronie en phase. Le microlevier augmente toutefois les fluctuations de phase et élève légèrement la fréquence de battement par rapport à la situation sans microlevier, un petit indice que les flagelles perçoivent leur environnement mécanique.

{% capture fig3_caption %}Potentiel effectif U(Δφ) pour les cellules de type sauvage, obtenu en intégrant la dérive mesurée. L’ajustement quadratique donne la force de couplage ; avec et sans le microlevier, les courbes coïncident presque.{% endcapture %}

{% include media-figure.html src="/assets/media/projects/flagsync/fig3-wt-potential-dark.webp" alt="Potentiel effectif de la différence de phase du type sauvage avec et sans le microlevier, montrant des courbes quadratiques presque identiques" title="Figure 3 · Le puits de couplage reste inchangé" caption=fig3_caption class="media-figure--paper media-figure--narrow" %}

## ptx1 : l’antiphase a besoin de l’hydrodynamique

{% capture fig4_caption %}Traces représentatives de la différence de phase pour les cellules ptx1. Sans le microlevier (violet), la cellule passe à la fois par les plateaux en phase et en antiphase ; avec le microlevier (orange), les longues périodes en antiphase disparaissent.{% endcapture %}

Le mutant *ptx1* présente un couplage interne plus faible. Sans le microlevier, ses flagelles alternent entre synchronie en phase et en antiphase. Avec le microlevier en place, les longs intervalles en antiphase disparaissent : la cellule reste en phase, hormis de brèves excursions de type antiphase durant moins de 200 ms (fig. 4). Sa synchronie en phase demeure, avec une force de couplage similaire à celle observée sans le microlevier. La synchronie en antiphase, en revanche, exige le couplage hydrodynamique que le microlevier supprime — son potentiel effectif est moins profond et de signe opposé dans la description d’Adler.

{% include media-figure.html src="/assets/media/projects/flagsync/fig4-ptx1-traces-dark.webp" alt="Traces de différence de phase ptx1 sans le microlevier et avec le microlevier, montrant que les longs plateaux en antiphase disparaissent avec le microlevier" title="Figure 4 · L’antiphase disparaît sans couplage hydrodynamique" caption=fig4_caption class="media-figure--paper" %}

## À retenir

La synchronie en phase est gouvernée par des mécanismes internes ; bloquer l’écoulement entre les flagelles la laisse intacte. L’hydrodynamique compte tout de même : elle stabilise l’état en antiphase du mutant *ptx1* faiblement couplé. La coordination au sein d’une cellule isolée résulte d’un équilibre entre forces internes et externes.

## Pour aller plus loin

<p class="flagsync-links">
  <strong>Article :</strong> L. Zorrilla, A. Allard, K. Desai, and M. Polin, “Role of Hydrodynamics in the Synchronization of <em>Chlamydomonas</em> Flagella,” <em>Phys. Rev. Lett.</em> <strong>135</strong>, 218402 (2025), <a href="https://doi.org/10.1103/zjr8-3tyj" target="_blank" rel="noopener">https://doi.org/10.1103/zjr8-3tyj</a> (Editors’ Suggestion). Figures adaptées de l’article publié.<br>
  <strong>Prépublication :</strong> <a href="https://arxiv.org/abs/2504.02680" target="_blank" rel="noopener">arXiv:2504.02680</a> · <strong>Code :</strong> <a href="https://github.com/luc-zorrilla/FlagSync" target="_blank" rel="noopener">github.com/luc-zorrilla/FlagSync</a>.
</p>
