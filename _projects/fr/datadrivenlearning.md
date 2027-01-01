---
lang: fr
alternate: /en/projects/datadrivenlearning/
permalink: /fr/projects/datadrivenlearning/
layout: walkthrough
title: DataDrivenLearning
order: 5
eyebrow: "MÉTHODES · MODÉLISATION GUIDÉE PAR LES DONNÉES"
question: "Peut-on découvrir directement à partir des données des modèles mathématiques simples et interprétables ?"
description: "Découverte systématique, guidée par les données, de modèles simples et interprétables pour les systèmes physiques."
summary: >
  Comment transformer des mesures d’un système physique en quelques équations qui capturent son comportement ? Ce projet explore des méthodes systématiques pour apprendre des modèles compacts et interprétables — équations d’évolution et champs de forces effectifs — directement à partir des données, plutôt que d’ajuster une boîte noire.
tags:
  - { label: "Modélisation guidée par les données", tone: blue }
  - { label: "Découverte de modèles", tone: teal }
  - { label: "Modèles de basse dimension", tone: orange }
  - { label: "Régression parcimonieuse", tone: orange }
  - { label: "Dynamique stochastique", tone: teal }
repo: "https://github.com/luc-zorrilla/DataDrivenLearning"
card_image: "/assets/media/projects/datadrivenlearning/graphical-abstract.webp"
card_image_alt: "Résumé graphique : données bruitées, découverte parcimonieuse d’un modèle et loi physique simple qui prédit des données non vues"
math: true
---

## Vue d’ensemble

{% capture graphical_abstract_caption %}Des trajectoires expérimentales bruitées sont confrontées à une bibliothèque de termes candidats par régression parcimonieuse, qui ne conserve que les quelques termes nécessaires pour expliquer la dynamique observée. L’équation parcimonieuse obtenue est interprétable et prédit des données non vues (illustré avec un oscillateur harmonique amorti comme exemple).{% endcapture %}

{% include media-figure.html src="/assets/media/projects/datadrivenlearning/graphical-abstract.webp" alt="Résumé graphique en trois panneaux sur fond bleu nuit intitulé Des données bruitées aux lois physiques simples. Panneau de gauche, Données bruitées : points bleus et verts de séries temporelles bruitées pour deux états x et v. Panneau central, Découverte parcimonieuse du modèle : une matrice de bibliothèque de candidats Θ multipliée par un vecteur de coefficients ξ presque vide égale un vecteur cible de dérivées ẋ, avec des cases vertes mettant en évidence les quelques termes sélectionnés. Panneau de droite, Loi simple et prédiction : l’équation découverte ẍ = −ω²x − γẋ au-dessus d’un graphique de validation où une courbe modèle verte lisse suit des données bleues bruitées et extrapole dans une région de prévision ombrée." title="Des données bruitées aux lois physiques simples." caption=graphical_abstract_caption class="media-figure--diagram" %}

Beaucoup de systèmes physiques paraissent compliqués — une cellule qui migre, une bille dans un fluide, un tissu en croissance — mais leur comportement est souvent gouverné par quelques variables et des règles simples. Ce projet explore comment retrouver ces règles directement à partir des données : à partir de mesures de l’évolution d’un système, nous cherchons un modèle mathématique *simple* qui l’explique et qu’une personne peut lire et comprendre.

L’objectif n’est pas seulement de prédire la suite, mais de retrouver une équation ou une force effective que l’on peut interpréter physiquement, comparer à la théorie et réutiliser dans de nouvelles situations.

## L’idée

Supposons qu’un système soit décrit par une ou quelques variables d’état $\mathbf{x}(t)$ — positions, concentrations, paramètres de forme. Nous voulons découvrir comment elles évoluent :

$$\frac{d\mathbf{x}}{dt} = \mathbf{f}(\mathbf{x}),$$

où la fonction inconnue $\mathbf{f}$ est construite à partir d’une poignée de termes simples : des combinaisons linéaires et non linéaires des variables, comme $x$, $x^2$, $\sin x$ ou des produits. Si les données proviennent réellement d’un processus de basse dimension, une expression courte peut reproduire la dynamique observée.

Pour les systèmes bruités ou fluctuants, comme une particule agitée par son environnement, la même idée s’applique à la force ou à la dérive effectives qui poussent le système en moyenne. Le modèle doit alors aussi rendre compte des fluctuations, mais le champ de forces ajusté donne toujours une image compacte du paysage que le système explore.

## Démarche

1. **Collecter des trajectoires ou des instantanés.** Mesurer le système au cours de son évolution — par l’expérience, la simulation ou le suivi de positions.
2. **Proposer un petit dictionnaire de termes candidats.** Des briques simples que le modèle est autorisé à utiliser.
3. **Sélectionner les quelques termes qui comptent.** La régression parcimonieuse, comme dans SINDy (Brunton et al., 2016), équilibre l’accord avec les données et le nombre de termes, en écartant ce qui n’est pas nécessaire. Pour un mouvement stochastique, l’inférence de champ de forces (Frishman & Ronceray, 2020) extrait la force de nombreuses trajectoires bruitées.
4. **Vérifier et interpréter.** Le modèle prédit-il des données qu’il n’a pas vues ? Les coefficients sont-ils stables ? Correspondent-ils à des grandeurs physiques connues comme la raideur, la mobilité ou la force d’interaction ?
5. **Valider par l’expérience.** Concevoir de nouvelles mesures pour tester le modèle découvert ou départager des modèles candidats (Brückner & Broedersz, 2024).

## Ce qui fait un bon modèle

Un bon modèle guidé par les données est :

- **simple**, au point de pouvoir être écrit, lu et analysé ;
- **prédictif** au-delà des données qui ont servi à l’ajuster ;
- **interprétable**, avec des paramètres reliés à la physique plutôt qu’à des poids abstraits ;
- **honnête** sur l’incertitude et sur le domaine où il s’applique.

## État du projet

Projet en cours. L’objectif est de réunir ces ingrédients dans de petits exemples reproductibles où un modèle mathématique compact est découvert à partir de données, puis comparé à une référence connue et à l’expérience. Le code et les exemples seront ajoutés au dépôt.

## Références

- S. L. Brunton, J. L. Proctor et J. N. Kutz, « Discovering governing equations from data by sparse identification of nonlinear dynamical systems », *Proceedings of the National Academy of Sciences* **113**, 3932–3937 (2016). <https://doi.org/10.1073/pnas.1517384113>
- A. Frishman et P. Ronceray, « Learning Force Fields from Stochastic Trajectories », *Physical Review X* **10**, 021009 (2020). <https://doi.org/10.1103/PhysRevX.10.021009>
- D. B. Brückner et C. P. Broedersz, « Learning dynamical models of single and collective cell migration: a review », *Reports on Progress in Physics* **87**, 056601 (2024). <https://doi.org/10.1088/1361-6633/ad36d2>
