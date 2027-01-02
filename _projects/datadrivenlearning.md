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
  How do we turn measurements of a physical system into a small set of equations that captures its behaviour? This project explores systematic ways to learn compact, interpretable models — governing equations and effective force fields — directly from data, rather than fitting a black box. This project is ongoing work and is not done yet.
tags:
  - { label: "Data-driven modelling", tone: blue }
  - { label: "Stochastic dynamics", tone: accent }
  - { label: "Dynamical Systems", tone: accent }
repo: "https://github.com/luc-zorrilla/DataDrivenLearning"
card_image: "/assets/media/projects/datadrivenlearning/graphical-abstract.webp"
card_image_alt: "Graphical abstract: stacked wavy data lines pass through a box with two meshing gears to produce a damped oscillation curve and the formula ẍ = −ω²x − γẋ"
math: true
---

## Overview

Many physical systems look complicated — a migrating cell, a growing tissue — yet their behaviour is often governed by a few variables and simple rules. This project explores how to find those rules directly from data: given measurements of how a system moves or changes, we search for a *simple* mathematical model that explains it and that a person can read and understand.

The goal is not only to predict what happens next, but to recover an equation or an effective force that can be interpreted physically, compared with theory, and reused in new situations.

Suppose a system is described by one or a few state variables $\mathbf{x}(t)$ — positions, concentrations, shape parameters. We would like to discover how they evolve:

$$\frac{d\mathbf{x}}{dt} = \mathbf{f}(\mathbf{x}) + \xi(t),$$

where the unknown function $\mathbf{f}$ is built from only a handful of simple terms: linear and nonlinear combinations of the variables, such as $x$, $x^2$, $\sin x$, or products. If the data really come from a low-dimensional process, a short expression can reproduce the observed dynamics.

For noisy or fluctuating systems, the same idea applies to the effective force or drift that pushes the system on average. The model must also account for and capture the fluctuations $\xi$.

## Approach

1. **Collect trajectories or snapshots.** Measure the system as it evolves — through experiments, simulations, or tracked positions.
2. **Propose a small dictionary of candidate terms.** Simple building blocks that the model is allowed to use.
3. **Select the few terms that matter.** Sparse regression, as in SINDy (Brunton et al., 2016), balances agreement with the data against the number of terms, discarding what is not needed. For stochastic motion, force-field inference (Frishman & Ronceray, 2020) extracts the force from many noisy trajectories.
4. **Check and interpret.** Does the model predict data it has not seen? Are the coefficients stable? Do they correspond to known physical quantities such as stiffness, mobility, or interaction strength?
5. **Validate with experiments.** Design new measurements to test the discovered model or to discriminate between candidate models (Brückner & Broedersz, 2024).

## Status

The aim is to apply this to a low-dimensional encoding of metachronal wave data (see [InformationBottleneck]({{ '/en/projects/informationbottleneck/' | relative_url }})) and see whether a compact mathematical representation can explain the observed real-world behaviour, while keeping interpretative power.

## References

- S. L. Brunton, J. L. Proctor, and J. N. Kutz, “[Discovering governing equations from data by sparse identification of nonlinear dynamical systems](https://doi.org/10.1073/pnas.1517384113),” *Proceedings of the National Academy of Sciences* **113**, 3932–3937 (2016).
- A. Frishman and P. Ronceray, “[Learning Force Fields from Stochastic Trajectories](https://doi.org/10.1103/PhysRevX.10.021009),” *Physical Review X* **10**, 021009 (2020).
- D. B. Brückner and C. P. Broedersz, “[Learning dynamical models of single and collective cell migration: a review](https://doi.org/10.1088/1361-6633/ad36d2),” *Reports on Progress in Physics* **87**, 056601 (2024).
