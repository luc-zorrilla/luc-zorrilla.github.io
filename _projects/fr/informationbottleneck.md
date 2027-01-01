---
lang: fr
alternate: /en/projects/informationbottleneck/
permalink: /fr/projects/informationbottleneck/
layout: walkthrough
title: InformationBottleneck
order: 4
eyebrow: "THÉORIE DE L’INFORMATION · BIOPHYSIQUE"
question: "Quelques variables suffisent-elles à capturer la dynamique essentielle d’une onde métachronale ?"
description: "Application de méthodes existantes de goulot d’étranglement informationnel exactes et variationnelles à des enregistrements haute vitesse d’ondes métachronales de Didinium."
summary: >
  Les rangées de cils se coordonnent en ondes métachronales voyageant sur la cellule, alors que les enregistrements haute vitesse contiennent bien plus de détail que l’onde elle-même. En appliquant des méthodes existantes de goulot d’étranglement informationnel exactes et variationnelles, ce projet cherche une représentation de basse dimension de la dynamique des cils de Didinium qui préserve l’information nécessaire pour prédire le mouvement futur tout en écartant le bruit et la redondance. Travaux en cours.
tags:
  - { label: "Dynamiques collectives", tone: accent }
  - { label: "Dynamique ciliaire", tone: accent }
  - { label: "Systèmes dynamiques", tone: accent }
  - { label: "Apprentissage profond", tone: blue }
  - { label: "Analyse d’images", tone: teal }
  - { label: "Biologie cellulaire", tone: teal }
  - { label: "Validation sur données expérimentales", tone: teal }
  - { label: "Réduction de dimension", tone: blue }
  - { label: "Théorie de l’information", tone: orange }
  - { label: "Python", tone: purple }
  - { label: "Travail d’équipe et collaboration", tone: rose }
  - { label: "Respect des délais et livrables", tone: rose }
  - { label: "Communication", tone: rose }
  - { label: "Résolution de problèmes", tone: rose }
  - { label: "Souci du détail et qualité des données", tone: rose }
  - { label: "Autonomie et initiative", tone: rose }
repo: "https://github.com/luc-zorrilla/InformationBottleneck"
card_image: "/assets/media/projects/informationbottleneck/graphical-abstract.webp"
card_image_alt: "Résumé graphique sans texte : un diagramme espace–temps de données réelles d’onde métachronale passe par un goulot d’étranglement plus étroit vers un nuage circulaire bruité de points de taille égale dont la couleur évolue dans le sens horaire avec le temps."
math: true
---

## Vue d’ensemble

Les cils sont les appendices microscopiques battants qui déplacent le fluide à la surface des cellules. Sur la surface du cilié *Didinium*, des milliers de cils battent selon un motif voyageant coordonné appelé **onde métachronale**. Les enregistrements haute vitesse capturent cette onde dans l’espace et le temps, mais aussi bien plus : fluctuations locales, variations de forme des cils, changements d’éclairage et bruit. Les enregistrements sont donc de grande dimension, alors que l’onde coordonnée pourrait être gouvernée par seulement quelques variables collectives.

Ce projet pose une question simple : **quelle part de l’enregistrement pouvons-nous écarter tout en conservant l’information nécessaire pour prédire l’évolution de l’onde ?** Pour y répondre, j’applique le **goulot d’étranglement informationnel** (information bottleneck, IB), une méthode rigoureuse pour compresser des données tout en préservant ce qui est *pertinent* pour une tâche de prédiction donnée. Le cadre IB et ses implémentations exactes et variationnelles proviennent des travaux cités (Schmitt et al., 2023) ; ce projet se concentre sur l’application de ces méthodes existantes aux enregistrements d’ondes métachronales de *Didinium*, plutôt que sur le développement des méthodes IB elles-mêmes.

## L’idée du goulot d’étranglement informationnel

Supposons que $X$ désigne les données observées — par exemple un profil spatial des cils à l’instant $t$ — et $Y$ ce que l’on cherche à prédire, comme le profil à un instant ultérieur $t+\Delta t$. Nous cherchons une représentation compressée $T$ déterminée par $X$ mais dotée de bien moins de degrés de liberté. Le goulot impose deux exigences concurrentes :

- **Compression :** $T$ doit retenir le moins d’information possible sur $X$, en écartant le bruit et les détails redondants. On la mesure par l’information mutuelle $I(X;T)$.
- **Pertinence :** $T$ doit tout de même conserver l’information sur $X$ qui aide à prédire $Y$. On la mesure par $I(T;Y)$.

Le goulot d’étranglement informationnel équilibre ces deux exigences dans un seul objectif :

$$
\mathcal{L}_{\mathrm{IB}} = I(X;T) - \beta\,I(T;Y),
$$

ce qui équivaut à minimiser le coût de compression sous une contrainte de pertinence minimale,

$$
\min_{p(t\mid x)} I(X;T)
\quad\text{sous contrainte}\quad
I(T;Y)\ge I_0 .
$$

Le paramètre $\beta$ (ou la cible $I_0$) sélectionne un point de la courbe de compromis : une compression plus forte peut écarter de l’information utile, tandis que conserver plus de détail conserve aussi plus de bruit. Pour un système dynamique, on pose $X=X_t$ et $Y=X_{t+\Delta t}$. La représentation obtenue n’est pas choisie à la main : c’est la variable compressée qui prédit le mieux l’avenir du système. Lorsqu’une séparation nette d’échelles de temps existe, cette approche retrouve naturellement les variables lentes de la réduction de modèle classique, mais elle s’applique aussi lorsque cette séparation n’est pas apparente (Schmitt et al., 2023).

Pour les enregistrements de grande dimension, l’optimisation exacte devient intraitable. L’**IB variationnel** remplace $T$ par un encodeur neuronal $q(t\mid x)$ et optimise une borne calculable. Le terme de compression est majoré par une divergence de Kullback–Leibler,

$$
I(X;T) \le \mathbb{E}_{p(x)}\!\left[D_{\mathrm{KL}}\!\left(q(t\mid x)\,\|\,p(t)\right)\right],
$$

tandis que le terme de pertinence est minoré par un décodeur appris ou un estimateur contrastif tel qu’InfoNCE. Entraîner l’encodeur sur ces bornes offre un moyen pratique d’apprendre des coordonnées de basse dimension directement à partir d’images ou de séries temporelles.

## Application aux ondes métachronales de *Didinium*

La motivation pour étudier les cils de manière basse dimension vient d’expériences sur des cils isolés : malgré de grandes variations de fréquence et d’amplitude du battement selon les conditions, l’espace des formes d’onde ciliaires est effectivement de basse dimension (Geyer et al., 2022). La question suivante est de savoir si un réseau couplé de cils, battant ensemble en onde métachronale, peut lui aussi être décrit par un petit ensemble de variables collectives.

Dans ce projet, nous traitons l’enregistrement haute vitesse du réseau de cils de *Didinium* comme un système dynamique. Le motif spatial actuel des cils est l’entrée $X_t$, et un motif ultérieur est la cible $X_{t+\Delta t}$. L’objectif est d’apprendre une représentation latente compacte $T$ qui :

- préserve l’information prédictive sur l’onde future,
- ignore le bruit image par image et les détails locaux redondants,
- révèle la dimension effective et les coordonnées collectives de l’onde, comme sa phase et sa propagation.

{% include media-figure.html src="/assets/media/projects/informationbottleneck/mw-data-example.webp" alt="Figure en deux panneaux sur fond bleu nuit. À gauche : diagramme espace–temps de l’onde métachronale expérimentale sur 503 sites spatiaux et 300 images, avec des bandes brillantes inclinées montrant une onde voyageuse. À droite : trois profils décalés verticalement du signal de courbure sur les sites 0–220 aux images 24, 48 et 72, montrant le décalage du profil de l’onde le long du réseau." title="Données réelles d’onde métachronale" caption="Diagramme espace–temps (à gauche ; 300 premières des 1 526 images) et profils spatiaux (à droite ; sites 0–220 aux images 24, 48 et 72) de l’enregistrement expérimental unidimensionnel MW <code>variational_ib/MW_1D/data/MW_1D.npy</code> (503 sites). Les bandes inclinées et le décalage des profils révèlent l’onde métachronale voyageant le long du réseau de cils." class="media-figure--diagram" %}

Pour appliquer le goulot aux enregistrements, j’utilise deux implémentations IB existantes et complémentaires issues des travaux cités :

- **IB exact** (`exactIB/`, `src/exact_IB_utils/`) résout le goulot discret par itérations de Blahut–Arimoto sur des états discrétisés et des opérateurs de transfert. Il fournit des courbes exactes compression–pertinence et des cas de référence sur des systèmes simulés comme le double puits, le quadruple puits et l’oscillateur de Stuart–Landau.
- **IB variationnel** (`variational_ib/`, `src/variational_IB_utils/`) entraîne des encodeurs profonds avec les bornes KL et InfoNCE ci-dessus. Il s’applique aux images et aux vidéos et inclut un enregistrement expérimental d’onde périodique unidimensionnelle dans `variational_ib/MW_1D`.

Ces implémentations sont héritées du cadre IB des auteurs cités ; la contribution de ce projet réside dans leur application à des enregistrements haute vitesse de *Didinium* et dans l’interprétation des variables de basse dimension obtenues pour la dynamique des ondes métachronales.

En balayant la dimension latente et le compromis compression–pertinence, nous pouvons demander combien de variables suffisent à décrire l’onde métachronale, comparer la dynamique apprise à l’enregistrement complet de grande dimension, et construire un cheminement guidé par les données, de l’imagerie haute vitesse brute à une description dynamique minimale du réseau de cils. Travaux en cours.

## Références

- V. F. Geyer, J. Howard et P. Sartori, « Ciliary beating patterns map onto a low-dimensional behavioural space », *Nature Physics* **18**(3), 332–337 (2022). <a href="https://doi.org/10.1038/s41567-021-01446-2" target="_blank" rel="noopener">https://doi.org/10.1038/s41567-021-01446-2</a>. Correction de l’éditeur : *Nature Physics* **18**(3), 363 (2022), <a href="https://doi.org/10.1038/s41567-022-01552-9" target="_blank" rel="noopener">https://doi.org/10.1038/s41567-022-01552-9</a>.
- M. S. Schmitt, M. Koch-Janusz, M. Fruchart, D. S. Seara, M. Rust et V. Vitelli, « Information theory for dimensionality reduction in dynamical systems », arXiv:2312.06608 [cond-mat.stat-mech] (2023 ; révisé en 2026). <a href="https://doi.org/10.48550/arXiv.2312.06608" target="_blank" rel="noopener">https://doi.org/10.48550/arXiv.2312.06608</a>.
- **Code :** <a href="https://github.com/luc-zorrilla/InformationBottleneck" target="_blank" rel="noopener">github.com/luc-zorrilla/InformationBottleneck</a>.
