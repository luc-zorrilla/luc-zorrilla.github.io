---
lang: fr
alternate: /en/projects/experimentaldesign/
permalink: /fr/projects/experimentaldesign/
layout: walkthrough
title: ExperimentalDesign
order: 3
eyebrow: "RECHERCHE · OPTIMISATION BAYÉSIENNE"
question: "Comment choisir les expériences les plus informatives possibles ?"
description: "Conception optimale d’expériences avec inférence bayésienne accélérée par la méthode adjointe."
summary: >
  Conception optimale d’expériences avec inférence bayésienne de modèles accélérée par la méthode adjointe. Implémentations Python de problèmes de conception d’expériences pour Poisson 1D et Poisson sphérique. Travaux en cours.
tags:
  - { label: "Plan d’expériences", tone: orange }
  - { label: "Inférence bayésienne", tone: orange }
  - { label: "Optimisation adjointe", tone: orange }
  - { label: "Python", tone: purple }
  - { label: "Théorie de l’information", tone: orange }
repo: "https://github.com/luc-zorrilla/ExperimentalDesign"
---

## Vue d’ensemble

Ce projet explore la conception optimale d’expériences avec inférence bayésienne accélérée par la méthode adjointe. Il implémente plusieurs problèmes inverses et de conception, ainsi que des références analytiques servant à valider les résultats numériques.

## Contenu du projet

- **Problème de Poisson 1D** — référence de base pour la conception d’expériences.
- **Enveloppe sphérique de Poisson** — inférence avec une charge inconnue ou un champ de densité inconnu.
- **Modèle d’axonème** — optimisation bayésienne pour un modèle biophysique structuré.

## Implémentation

Le code est écrit en Python, avec une interface de bureau PySide6/pyqtgraph pour l’exploration interactive (`live_gui/`). Une suite de tests couvre les modèles, les références et le comportement de l’interface graphique sans affichage.

Un laboratoire navigateur et les figures complètes des résultats seront ajoutés à cette page ultérieurement.
