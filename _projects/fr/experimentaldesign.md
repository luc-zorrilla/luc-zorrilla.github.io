---
lang: fr
alternate: /en/projects/experimentaldesign/
permalink: /fr/projects/experimentaldesign/
layout: walkthrough
title: ExperimentalDesign
order: 3
eyebrow: "RECHERCHE · CONCEPTION BAYÉSIENNE D’EXPÉRIENCES"
question: "Quelle expérience choisir pour en apprendre le plus sur un modèle physique ?"
description: "Choisir les expériences les plus informatives grâce à l’inférence bayésienne et aux sensibilités adjointes."
summary: >
  Les expériences coûtent cher : autant choisir celles qui nous apprennent le plus. Ce projet combine inférence bayésienne, théorie de l’information et méthode adjointe pour sélectionner les expériences et les positions de capteurs les plus informatives, sur des modèles de Poisson simples et un modèle d’axonème. Travaux en cours.
tags:
  - { label: "Plan d’expériences", tone: teal }
  - { label: "Inférence bayésienne", tone: orange }
  - { label: "Optimisation adjointe", tone: orange }
  - { label: "Python", tone: purple }
  - { label: "Théorie de l’information", tone: orange }
repo: "https://github.com/luc-zorrilla/ExperimentalDesign"
card_image: "/assets/media/projects/experimentaldesign/graphical-abstract.webp"
card_image_alt: "Résumé graphique : paramètres incertains, positions de mesure candidates, gain d’information attendu maximisé par gradients adjoints, et loi a posteriori plus étroite après la mesure."
math: true
---

## L’idée

Une expérience ne vaut la peine d’être menée que si son résultat peut nous apprendre quelque chose sur le modèle qui nous intéresse. La conception d’expériences transforme cette intuition en calcul : à partir d’un modèle physique, d’une loi a priori sur ses paramètres inconnus et d’une mesure envisagée, on prédit de combien notre incertitude diminuerait si on la réalisait.

{% include media-figure.html src="/assets/media/projects/experimentaldesign/graphical-abstract.webp" alt="Résumé graphique en quatre étapes : une loi a priori large sur des paramètres incertains ; des positions de capteurs candidates sur un champ spatial ; un histogramme de gain d’information attendu maximisé par gradients adjoints ; et une loi a posteriori plus étroite après la mesure. Le pied de figure indique : incertitude a posteriori, conception de capteurs ou d’expériences, gain d’information attendu, optimisation accélérée par adjoint, a posteriori plus étroite avec moins d’expériences." title="De paramètres incertains à une loi a posteriori plus étroite" caption="Les mesures sont choisies pour maximiser le gain d’information attendu, évalué à moindre coût grâce aux gradients adjoints." %}

Le modèle prédit une grandeur $s(x,\theta)$ pour un réglage expérimental $x$ — position d’un capteur, fréquence d’excitation, point de fonctionnement — et des paramètres $\theta$. L’inférence bayésienne met ensuite à jour la loi a priori $p(\theta)$ avec les données $D$ :

$$p(\theta\mid D,x)=\frac{p(D\mid\theta,x)\,p(\theta)}{p(D\mid x)}.$$

## Choisir une expérience informative

L’expérience la plus informative est celle qui réduit en moyenne le plus l’incertitude. En théorie de l’information, elle maximise le gain attendu d’entropie de Shannon de la loi a posteriori :

$$U(x)=H\!\left[p(\theta)\right]-\mathbb{E}_{D\mid x}\!\left[H\!\left[p(\theta\mid D,x)\right]\right].$$

Évaluer cette quantité sur toutes les données futures possibles serait coûteux. On approxime ici la loi a posteriori par une gaussienne autour des paramètres les plus probables (méthode de Laplace). Avec la covariance courante $C_0$ (initialement la loi a priori), la covariance du bruit d’observation $C_e$ et les sensibilités $J=\partial s/\partial\theta$ évaluées à l’estimation courante, la covariance a posteriori vaut

$$C^{-1}\approx C_0^{-1}+J^{\top}C_e^{-1}J,$$

et le gain d’information attendu d’un réglage candidat devient

$$U(x)\approx\frac{1}{2}\log_2
\frac{\det\!\left(C_0^{-1}+J(x)^{\top}C_e^{-1}J(x)\right)}{\det C_0^{-1}}.$$

Le réglage $x$ qui maximise cette quantité est la prochaine expérience à réaliser. Après avoir assimilé ses données, la covariance a posteriori est mise à jour et l’on répète le choix de façon gloutonne. Le même critère permet de placer des capteurs : leur position fait simplement partie de $x$. Pour comparer des modèles, on peut plutôt choisir le réglage qui maximise la divergence KL entre les prédictions des modèles concurrents, afin de mieux les distinguer.

## La méthode adjointe

L’inférence comme le critère de conception nécessitent les sensibilités $J=\partial s/\partial\theta$. Les calculer en perturbant séparément chaque paramètre coûte une résolution du modèle par paramètre. La méthode adjointe les obtient toutes avec une seule résolution linéaire supplémentaire.

Pour un modèle discrétisé $A(\theta)u=f(\theta)$ et un objectif $L(u,\theta)$, on résout le champ adjoint $\lambda$

$$A^{\top}\lambda=\left(\frac{\partial L}{\partial u}\right)^{\top},
\qquad
\frac{dL}{d\theta}=\frac{\partial L}{\partial\theta}
+\lambda^{\top}\!\left(\frac{\partial f}{\partial\theta}-\frac{\partial A}{\partial\theta}u\right).$$

Le coût est indépendant du nombre de paramètres. Le même gradient adjoint sert à l’optimisation des paramètres les plus probables, à la covariance de Laplace et à l’objectif de conception d’expériences.

## Les modèles du projet

- **Poisson 1D** — résoudre $-u''(x)=\alpha\sin(\pi x)$ avec $u(0)=u(1)=0$, et inférer l’amplitude de la source $\alpha$ à partir d’observations bruitées. Ce cas linéaire possède une loi a posteriori et une vraisemblance marginale gaussiennes exactes, utilisées pour valider l’optimisation, l’approximation de Laplace et le MCMC.
- **Enveloppe sphérique de Poisson** — résoudre $\frac{1}{r^2}\frac{d}{dr}\left(r^2\frac{d\phi}{dr}\right)=-\rho(r)$ sur une enveloppe sphérique avec flux nul à la frontière intérieure et $\phi=0$ à la frontière extérieure. Deux variantes sont étudiées : une charge totale inconnue de densité uniforme, et une densité gaussienne inconnue $\rho(r)=A_0\exp\!\left(-(r-r_0)^2/(2\sigma^2)\right)$ dont l’amplitude, le centre et la largeur sont inférés conjointement.
- **Modèle d’axonème** — un prototype antérieur qui étend la même approche par gradient adjoint à un modèle grossier de courbure flagellaire, avec estimation des paramètres par quasi-Newton (BFGS).

Le code est en Python, avec des solveurs direct et adjoint aux différences finies d’ordre deux, une suite de tests couvrant les références analytiques, les lois a posteriori exactes et la comparaison de modèles, ainsi qu’une interface de bureau PySide6/pyqtgraph (`live_gui/`) pour l’exploration interactive. Un laboratoire navigateur et les figures complètes des résultats seront ajoutés à cette page ultérieurement.

## Référence

M. Yoko et M. P. Juniper, « Optimal experiment design with adjoint-accelerated Bayesian inference », *Data-Centric Engineering* **5**, e17 (2024), [https://doi.org/10.1017/dce.2024.16](https://doi.org/10.1017/dce.2024.16) (accès libre).

D. V. Lindley, « On a measure of the information provided by an experiment », *Annals of Mathematical Statistics* **27**, 986–1005 (1956).
