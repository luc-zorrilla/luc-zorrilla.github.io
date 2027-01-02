---
lang: fr
alternate: /en/projects/rheoflag/
permalink: /fr/projects/rheoflag/
layout: walkthrough
title: RheoFlag
hero_title: "Rhéologie de filaments viscoélastiques"
order: 1
eyebrow: "SIMULATION ET INFÉRENCE"
question: "Comment inférer les paramètres optimaux d’un modèle à partir de données expérimentales ?"
description: "RheoFlag : simulation de filaments viscoélastiques et inférence de paramètres, avec un guide de l’article."
summary: >
  Comment un filament viscoélastique se plie-t-il, se relaxe-t-il et répond-il à un écoulement — et comment retrouver ses propriétés matérielles à partir de nos observations ? Nous implémentons ici un modèle de filament viscoélastique soumis à un champ d’écoulement externe, que nous utilisons comme données de référence pour résoudre un problème inverse qui retrouve les paramètres du modèle. Démonstrateur exécutable en ligne, ou application complète sur ordinateur (Python). Bientôt soumis à une évaluation scientifique.
tags:
  - { label: "Problèmes inverses", tone: orange }
  - { label: "Dynamique ciliaire", tone: accent }
  - { label: "Biologie cellulaire", tone: teal }
  - { label: "Inférence bayésienne", tone: blue }
  - { label: "Optimisation adjointe", tone: blue }
  - { label: "Python", tone: purple }
  - { label: "Julia", tone: purple }
  - { label: "Travail d’équipe et collaboration", tone: rose }
  - { label: "Respect des délais et livrables", tone: rose }
  - { label: "Communication", tone: rose }
  - { label: "Résolution de problèmes", tone: rose }
  - { label: "Souci du détail et qualité des données", tone: rose }
  - { label: "Autonomie et initiative", tone: rose }
project_url: "https://luc-zorrilla.github.io/RheoFlag/forward/"
loop_diagram: true
hide_hero_showcase_links: true
project_label: "Démonstrateur direct"
gui: "https://luc-zorrilla.github.io/RheoFlag/inverse/"
gui_label: "Démonstrateur inverse"
repo: "https://github.com/luc-zorrilla/RheoFlag"
featured: true
accent: true
math: true
extra_css: "/assets/css/rheoflag-walkthrough.css"
---

## Un filament dans un écoulement

Un filament viscoélastique élancé est encastré à une extrémité et poussé latéralement par un écoulement imposé. L’écoulement le plie, les contraintes élastiques résistent à la flexion et une combinaison de contraintes visqueuses internes et externes détermine la vitesse à laquelle sa forme peut changer. Nous observons cet équilibre dans trois configurations différentes : une forme pliée stationnaire, une relaxation après une perturbation et une extrémité oscillante dans un écoulement variable dans le temps.

Le **problème direct** prédit la forme à partir de paramètres viscoélastiques et d’un écoulement externe connus. Le **problème inverse** part d’observations et cherche quels paramètres ont pu les produire. Vous pouvez explorer les deux directions dans le [démonstrateur direct](https://luc-zorrilla.github.io/RheoFlag/forward/) et le [démonstrateur inverse](https://luc-zorrilla.github.io/RheoFlag/inverse/). Cette page suit le fil qui les relie, du modèle direct à une recette pratique d’inversion.

## Contre-flexion : quand le cisaillement résiste à la flexion

Le filament est modélisé comme une chaîne de segments qui peuvent fléchir les uns par rapport aux autres. Les formes statiques sont obtenues en recherchant les solutions d’équilibre d’une équation de bilan des couples, tandis que les trajectoires dynamiques proviennent de l’intégration des équations du mouvement au cours du temps. À mesure que le nombre de segments augmente, les formes à faible déflexion convergent vers les solutions analytiques (non présentées ici).

Un test plus caractéristique est la **contre-flexion**. Si l’on plie un filament résistant au cisaillement en son milieu, une inflexion supplémentaire apparaît loin du point d’application. L’effet s’accentue lorsque le rapport de rigidité $\beta$, qui mesure l’élasticité de cisaillement par rapport à l’élasticité de flexion, augmente.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/counterbend.webp' | relative_url }}" width="1534" height="911" alt="Formes stationnaires d’un filament sous un couple central pour un rapport de rigidité cisaillement-flexion bêta croissant." loading="lazy" decoding="async">
  <figcaption><strong>Contre-flexion</strong> Formes stationnaires d’un filament soumis à un couple en son milieu, mises à l’échelle par le rapport de rigidité cisaillement-flexion $\beta$. L’augmentation de $\beta$ concentre la réponse près du point d’application et rend l’inflexion centrale plus visible.</figcaption>
</figure>

## La relaxation révèle l’échelle de temps dominante

Libérez un filament initialement plié et son extrémité revient vers la forme droite. Sur un graphique semi-logarithmique, la décroissance est une droite, ce qui signifie que l’extrémité se relaxe exponentiellement avec une seule échelle de temps dominante. En faisant varier l’échelle de temps de flexion interne $\tau_b$, on distingue deux régimes. Lorsque la dissipation interne est faible, la relaxation est limitée par la traînée hydrodynamique via l’échelle de temps élasto-hydrodynamique $\tau_{\mathrm{EH}}$. Dès que la dissipation de flexion interne devient le processus le plus lent, l’échelle de temps ajustée suit étroitement $\tau_b$, si bien que le mouvement de l’extrémité devient une sonde directe de la viscosité interne.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/tip-relaxation.webp' | relative_url }}" width="1759" height="799" alt="Gauche : position normalisée de l’extrémité décroissant exponentiellement au cours du temps pour des échelles de temps de flexion interne croissantes. Droite : échelle de temps de relaxation ajustée en fonction de l’échelle de temps réelle de flexion interne." loading="lazy" decoding="async">
  <figcaption><strong>Relaxation exponentielle et échelle de temps dominante</strong> Gauche : position normalisée de l’extrémité en fonction du temps pour des échelles de temps de flexion interne $\tau_b$ croissantes (couleur). Droite : échelle de temps de relaxation ajustée en fonction de l’échelle de temps réelle de flexion interne. L’ajustement suit $\tau_{\mathrm{EH}}+\tau_b$, de sorte que l’échelle de temps interne peut être retrouvée dès qu’elle domine la traînée hydrodynamique.</figcaption>
</figure>

## Une vue ressort-amortisseur de l’extrémité oscillante

Le filament complet possède de nombreux degrés de liberté, mais sa réponse de l’extrémité peut être résumée par un modèle bien plus petit : un ressort-amortisseur bidimensionnel. Dans un écoulement oscillant, l’amplitude de l’extrémité en fonction de la fréquence est bien décrite par ce modèle harmonique, assez simple pour être ajusté directement. La fréquence du coude où la réponse commence à chuter se déplace vers les basses fréquences lorsque $\tau_b$ augmente. Comparer le coude ajusté au coude élasto-hydrodynamique purement élastique ($\tau_b = 0$) donne donc une première estimation de l’importance de la dissipation interne.

Pour comprendre l’origine de cette réponse, réduisons l’extrémité à une particule de déplacement $u(t)$ reliée à un ressort de raideur $k$ et à un amortisseur de coefficient $\gamma$ montés en parallèle, et soumise à une force sinusoïdale d’amplitude $B$ et de pulsation $\omega_0$ :

$$\gamma\dot{u}+ku=B\sin(\omega_0 t).$$

En cherchant la solution périodique $u(t)=C\sin(\omega_0 t-\phi)$, on obtient

$$C=\frac{B}{\sqrt{k^2+(\omega_0\gamma)^2}},\qquad \phi=\arctan\!\left(\frac{\omega_0\gamma}{k}\right).$$

La réponse est donc contrôlée par l’unique échelle de temps $\tau=\gamma/k$. À basse fréquence ($\omega_0\tau\ll1$), le ressort domine : $u$ suit la force en phase avec une amplitude $B/k$. À haute fréquence ($\omega_0\tau\gg1$), l’amortisseur domine : la réponse est en retard de $\pi/2$ et son amplitude décroît comme $B/(\omega_0\gamma)$. En normalisant par la réponse statique et en définissant la fréquence sans dimension $x=\omega_0\tau$ (identifiée à $\omega_0\tau_b$ pour l’extrémité), on obtient

$$\frac{C}{B/k}=\frac{1}{\sqrt{1+x^2}}.$$

C’est la réponse harmonique ajustée sur la figure. Le coude se situe à $x=1$ ($\omega_0=1/\tau_b$), où l’amplitude vaut $1/\sqrt{2}$ ; à haute fréquence, elle décroît comme $1/x$, soit une droite de pente $-1$ en échelle log-log qui se déplace vers les basses fréquences lorsque $\tau_b$ augmente.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/harmonic-response.webp' | relative_url }}" width="1502" height="927" alt="Réponse d’amplitude de l’extrémité en fonction de la fréquence d’écoulement pour des échelles de temps de flexion interne croissantes, avec les points du modèle complet et les ajustements ressort-amortisseur." loading="lazy" decoding="async">
  <figcaption><strong>Ajustement ressort-amortisseur de la réponse de l’extrémité</strong> Amplitude normalisée de l’extrémité en fonction de la fréquence d’écoulement $\omega_0$ pour $\tau_b$ croissant (couleur). Les points sont des simulations du modèle complet et les lignes des ajustements de la réponse harmonique simple ; le coude se déplace vers les basses fréquences à mesure que la dissipation interne augmente.</figcaption>
</figure>

## Inverser le modèle en deux passes

Lorsque la forme d’onde complète est disponible, l’inversion cherche les valeurs de paramètres qui rapprochent le mieux la prédiction du modèle $M(\mathbf{p})$ des observations $D$, en minimisant l’écart entre la prédiction et les observations. Il est inutile d’explorer tout l’espace des paramètres en même temps lorsque les paramètres élastiques et visqueux sont indépendants. On estime d’abord les paramètres élastiques à partir d’une expérience statique ou lente. Ensuite, ces élasticités fixées, on estime les paramètres visqueux à partir d’une expérience variable dans le temps, comme un écoulement sinusoïdal.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/two-pass-inversion.webp' | relative_url }}" width="1772" height="676" alt="Schéma d’inférence en deux passes : l’écoulement statique ou lent infère d’abord les paramètres élastiques S_p^4 et bêta, puis l’écoulement variable dans le temps infère l’échelle de temps de flexion interne tau_b et l’échelle de temps de cisaillement interne tau_s avec les paramètres élastiques fixés." loading="lazy" decoding="async">
  <figcaption><strong>Inférence en deux passes</strong> La passe 1 utilise un écoulement statique ou lent pour fixer les paramètres élastiques $S_p^4$ et $\beta$. La passe 2 les maintient fixés et utilise un écoulement variable dans le temps pour inférer l’échelle de temps de flexion interne $\tau_b$ et l’échelle de temps de cisaillement interne $\tau_s$.</figcaption>
</figure>

## Choisir des expériences informatives

Les deux passes sont des processus qualitativement différents. Pour les paramètres élastiques, l’incertitude reste faible à faible amplitude d’écoulement et augmente dès que le filament sort du régime linéaire : le forçage externe est de plus en plus compensé par l’inextensibilité du filament, si bien que des états aux élasticités différentes deviennent plus difficiles à distinguer. Pour les paramètres visqueux, l’incertitude chute fortement lorsque la fréquence de forçage augmente et devient acceptable seulement lorsque la fréquence de forçage atteint ou dépasse la fréquence caractéristique du système. Inférer les échelles de temps de flexion ou de cisaillement exige donc un balayage en fréquence.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/inference-windows.webp' | relative_url }}" width="1759" height="799" alt="Gauche : incertitude normalisée des paramètres élastiques inférés en fonction de l’amplitude d’écoulement pour l’élasticité de flexion, l’élasticité de cisaillement ou les deux. Droite : incertitude normalisée des échelles de temps visqueuses inférées en fonction de la fréquence d’écoulement pour la flexion, le cisaillement ou les deux échelles de temps." loading="lazy" decoding="async">
  <figcaption><strong>Fenêtres d’inférence</strong> Gauche : incertitude normalisée des paramètres élastiques inférés en fonction de l’amplitude d’écoulement $A$ pour l’élasticité de flexion $S_p^4$, l’élasticité de cisaillement $\beta$, ou les deux. Droite : incertitude normalisée des échelles de temps visqueuses inférées en fonction de la fréquence d’écoulement $\omega_0$ pour la flexion $\tau_b$, le cisaillement $\tau_s$, ou les deux. Une faible amplitude maintient l’inférence élastique dans le régime linéaire ; une haute fréquence est nécessaire pour résoudre les échelles de temps visqueuses.</figcaption>
</figure>

## Recette pratique

- **Commencez par une vérification rapide sur la seule extrémité.** Ajustez la réponse en fréquence pour estimer l’ordre de grandeur de l’échelle de temps caractéristique de la dissipation et localiser la fréquence du coude.
- **Balayez l’amplitude d’écoulement du faible au fort, en restant le plus linéaire possible.** Utilisez des données statiques ou lentes pour inférer les paramètres élastiques avec une faible incertitude. Des amplitudes très faibles peuvent être plus bruitées dans les mesures réelles.
- **Fixez les paramètres élastiques et balayez la fréquence autour du coude, des hautes vers les basses fréquences.** Cela explore le régime de faible incertitude nécessaire à une inférence visqueuse fiable, y compris lorsque plusieurs échelles de temps visqueuses sont inconnues.
- **Équilibrez l’information et les contraintes expérimentales.** Par exemple, un forçage à haute fréquence peut augmenter le risque de déflagellation ; le balayage le plus informatif n’est donc pas forcément le plus pratique.

Ouvrez le [démonstrateur direct](https://luc-zorrilla.github.io/RheoFlag/forward/) pour faire varier le modèle et l’écoulement, ou le [démonstrateur inverse](https://luc-zorrilla.github.io/RheoFlag/inverse/) pour retrouver les paramètres à partir d’observations.

## Pour aller plus loin

<p class="flagsync-links">
  <strong>Thèse :</strong> L. Zorrilla, « <a href="https://hdl.handle.net/11201/172287" target="_blank" rel="noopener">Viscoelastic properties of <em>C. reinhardtii</em> flagella</a> », thèse de doctorat, Universitat de les Illes Balears (2025).<br>
  <strong>Code :</strong> <a href="https://github.com/luc-zorrilla/RheoFlag" target="_blank" rel="noopener">github.com/luc-zorrilla/RheoFlag</a>.
</p>
