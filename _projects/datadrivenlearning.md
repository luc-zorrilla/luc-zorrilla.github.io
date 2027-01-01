---
lang: en
alternate: /fr/projects/datadrivenlearning/
layout: walkthrough
title: DataDrivenLearning
order: 5
eyebrow: "METHODS · DATA-DRIVEN MODELLING"
question: "Can we discover simple, interpretable mathematical models directly from data?"
description: "Systematic data-driven discovery of simple, interpretable models for physical systems."
summary: >
  How do we turn measurements of a physical system into a small set of equations that captures its behaviour? This project explores systematic ways to learn compact, interpretable models — governing equations and effective force fields — directly from data, rather than fitting a black box.
tags:
  - { label: "Data-driven modelling", tone: blue }
  - { label: "Model discovery", tone: teal }
  - { label: "Low-dimensional models", tone: orange }
  - { label: "Sparse regression", tone: orange }
  - { label: "Stochastic dynamics", tone: teal }
repo: "https://github.com/luc-zorrilla/DataDrivenLearning"
card_image: "/assets/media/projects/datadrivenlearning/graphical-abstract.webp"
card_image_alt: "Graphical abstract: noisy data, sparse model discovery, and a simple physical law that predicts unseen data"
math: true
---

## Overview

{% capture graphical_abstract_caption %}Noisy experimental trajectories are searched over a candidate library of terms using sparse regression, which keeps only the few terms needed to explain the observed dynamics. The resulting parsimonious equation is interpretable and predicts unseen data (illustrated with a damped harmonic oscillator as a running example).{% endcapture %}

{% include media-figure.html src="/assets/media/projects/datadrivenlearning/graphical-abstract.webp" alt="Three-panel graphical abstract on a dark navy background titled From noisy data to simple physical laws. Left panel, Noisy data: noisy blue and green time-series points for two states x and v. Center panel, Sparse model discovery: a candidate library matrix Θ multiplied by a mostly empty sparse coefficient vector ξ equals a target derivative vector ẋ, with green cells highlighting the few selected terms. Right panel, Simple law and prediction: the discovered equation ẍ = −ω²x − γẋ above a validation plot where a smooth green model curve tracks noisy blue data and extrapolates into a shaded forecast region." title="From noisy data to simple physical laws." caption=graphical_abstract_caption class="media-figure--diagram" %}

Many physical systems look complicated — a migrating cell, a bead in a fluid, a growing tissue — yet their behaviour is often governed by a few variables and simple rules. This project explores how to find those rules directly from data: given measurements of how a system moves or changes, we search for a *simple* mathematical model that explains it and that a person can read and understand.

The goal is not only to predict what happens next, but to recover an equation or an effective force that can be interpreted physically, compared with theory, and reused in new situations.

## The idea

Suppose a system is described by one or a few state variables $\mathbf{x}(t)$ — positions, concentrations, shape parameters. We would like to discover how they evolve:

$$\frac{d\mathbf{x}}{dt} = \mathbf{f}(\mathbf{x}),$$

where the unknown function $\mathbf{f}$ is built from only a handful of simple terms: linear and nonlinear combinations of the variables, such as $x$, $x^2$, $\sin x$, or products. If the data really come from a low-dimensional process, a short expression can reproduce the observed dynamics.

For noisy or fluctuating systems, such as a particle buffeted by its surroundings, the same idea applies to the effective force or drift that pushes the system on average. The model must then also account for the fluctuations, but the fitted force field still gives a compact picture of the landscape the system explores.

## Approach

1. **Collect trajectories or snapshots.** Measure the system as it evolves — through experiments, simulations, or tracked positions.
2. **Propose a small dictionary of candidate terms.** Simple building blocks that the model is allowed to use.
3. **Select the few terms that matter.** Sparse regression, as in SINDy (Brunton et al., 2016), balances agreement with the data against the number of terms, discarding what is not needed. For stochastic motion, force-field inference (Frishman & Ronceray, 2020) extracts the force from many noisy trajectories.
4. **Check and interpret.** Does the model predict data it has not seen? Are the coefficients stable? Do they correspond to known physical quantities such as stiffness, mobility, or interaction strength?
5. **Validate with experiments.** Design new measurements to test the discovered model or to discriminate between candidate models (Brückner & Broedersz, 2024).

## What makes a good model

A useful data-driven model is:

- **simple** enough to be written down, read, and analysed;
- **predictive** beyond the data used to fit it;
- **interpretable**, with parameters connected to physics rather than abstract weights;
- **honest** about uncertainty and about the regime where it applies.

## Status

This is an ongoing project. The aim is to bring these ingredients together into small, reproducible examples where a compact mathematical model is discovered from data and compared against known ground truth and experiments. Code and worked examples will be added to the repository.

## References

- S. L. Brunton, J. L. Proctor, and J. N. Kutz, “Discovering governing equations from data by sparse identification of nonlinear dynamical systems,” *Proceedings of the National Academy of Sciences* **113**, 3932–3937 (2016). <https://doi.org/10.1073/pnas.1517384113>
- A. Frishman and P. Ronceray, “Learning Force Fields from Stochastic Trajectories,” *Physical Review X* **10**, 021009 (2020). <https://doi.org/10.1103/PhysRevX.10.021009>
- D. B. Brückner and C. P. Broedersz, “Learning dynamical models of single and collective cell migration: a review,” *Reports on Progress in Physics* **87**, 056601 (2024). <https://doi.org/10.1088/1361-6633/ad36d2>
