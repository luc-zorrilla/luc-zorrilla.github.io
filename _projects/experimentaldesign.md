---
lang: en
alternate: /fr/projects/experimentaldesign/
layout: walkthrough
title: ExperimentalDesign
order: 3
eyebrow: "RESEARCH · BAYESIAN EXPERIMENT DESIGN"
question: "Which experiment should we run to learn the most about a physical model?"
description: "Choosing informative experiments with Bayesian inference and adjoint-accelerated sensitivities."
summary: >
  Experiments are expensive, so we want to choose the ones that tell us the most. This project combines Bayesian inference, information theory and adjoint sensitivities to select informative experiments and sensor locations, demonstrated on simple Poisson models and an axoneme model. Ongoing work.
tags:
  - { label: "Design of Experiments", tone: teal }
  - { label: "Bayesian Inference", tone: orange }
  - { label: "Adjoint-based Optimization", tone: orange }
  - { label: "Python", tone: purple }
  - { label: "Information theory", tone: orange }
repo: "https://github.com/luc-zorrilla/ExperimentalDesign"
card_image: "/assets/media/projects/experimentaldesign/graphical-abstract.webp"
card_image_alt: "Graphical abstract: uncertain parameters, candidate measurement positions, expected information gain maximised with adjoint gradients, and a tighter posterior after measuring."
math: true
---

## The idea

An experiment is worth running only if its outcome can teach us something about the model we care about. Experimental design turns that intuition into a calculation: given a physical model, a prior on its unknown parameters and a candidate measurement, predict how much our uncertainty would shrink if we performed it.

{% include media-figure.html src="/assets/media/projects/experimentaldesign/graphical-abstract.webp" alt="Four-step graphical abstract: a broad prior over uncertain parameters; candidate sensor positions on a spatial field; an expected information gain chart maximised with adjoint gradients; and a narrower posterior after the measurement. The footer reads: posterior uncertainty, sensor/experiment design, expected information gain, adjoint-accelerated optimization, tighter posterior with fewer experiments." title="From uncertain parameters to a tighter posterior" caption="Measurements are chosen to maximise expected information gain, evaluated cheaply with adjoint gradients." %}

We describe the model by its predictions $s(x,\theta)$ at an experimental setting $x$ — a sensor position, a forcing frequency, an operating point — for parameters $\theta$. Bayesian inference then updates a prior $p(\theta)$ with the data $D$:

$$p(\theta\mid D,x)=\frac{p(D\mid\theta,x)\,p(\theta)}{p(D\mid x)}.$$

## Choosing an informative experiment

The most informative experiment is the one that, on average, reduces uncertainty the most. In information terms, it maximises the expected gain in Shannon entropy of the posterior:

$$U(x)=H\!\left[p(\theta)\right]-\mathbb{E}_{D\mid x}\!\left[H\!\left[p(\theta\mid D,x)\right]\right].$$

Evaluating this over all possible future data would be expensive. Here we approximate the posterior by a Gaussian around its most probable parameters (Laplace's method). With current covariance $C_0$ (initially the prior), observation noise covariance $C_e$ and parameter sensitivities $J=\partial s/\partial\theta$ evaluated at the current estimate, the posterior covariance is

$$C^{-1}\approx C_0^{-1}+J^{\top}C_e^{-1}J,$$

and the expected information gain of a candidate design becomes

$$U(x)\approx\frac{1}{2}\log_2
\frac{\det\!\left(C_0^{-1}+J(x)^{\top}C_e^{-1}J(x)\right)}{\det C_0^{-1}}.$$

The design $x$ that makes this largest is the next experiment to perform. After assimilating its data, the posterior covariance is updated and the process is repeated greedily. The same criterion places sensors: their locations are simply included in $x$. For model comparison, the design can instead be chosen to maximise the KL divergence between the predictions of competing models, making them easier to tell apart.

## Adjoints make it cheap

Both the inference and the design metric need parameter sensitivities $J=\partial s/\partial\theta$. Computing them by perturbing each parameter separately costs one model solve per parameter. The adjoint method gets them all with a single extra linear solve.

For a discretised model $A(\theta)u=f(\theta)$ and an objective $L(u,\theta)$, solve for the adjoint field $\lambda$

$$A^{\top}\lambda=\left(\frac{\partial L}{\partial u}\right)^{\top},
\qquad
\frac{dL}{d\theta}=\frac{\partial L}{\partial\theta}
+\lambda^{\top}\!\left(\frac{\partial f}{\partial\theta}-\frac{\partial A}{\partial\theta}u\right).$$

The cost is independent of the number of parameters. The same adjoint gradient drives the MAP optimisation, the Laplace covariance and the experiment-design objective.

## On the project models

- **1D Poisson** — solve $-u''(x)=\alpha\sin(\pi x)$ with $u(0)=u(1)=0$, and infer the source amplitude $\alpha$ from noisy observations. This linear benchmark has an exact Gaussian posterior and marginal likelihood, used to validate optimisation, Laplace approximation and MCMC.
- **Spherical Poisson shell** — solve $\frac{1}{r^2}\frac{d}{dr}\left(r^2\frac{d\phi}{dr}\right)=-\rho(r)$ on a spherical shell with zero flux at the inner radius and $\phi=0$ at the outer radius. Two variants are studied: an unknown total charge with uniform density, and an unknown Gaussian density $\rho(r)=A_0\exp\!\left(-(r-r_0)^2/(2\sigma^2)\right)$ with amplitude, centre and width inferred jointly.
- **Axoneme model** — an earlier prototype extending the same primal/adjoint-gradient approach to a coarse-grained model of flagellar bending, with quasi-Newton (BFGS) parameter estimation.

The code is Python, with second-order finite-difference forward and adjoint solvers, a test suite covering analytical benchmarks, exact posteriors and model comparison, and a PySide6/pyqtgraph desktop interface (`live_gui/`) for interactive exploration. A browser lab and full result figures will be added to this page later.

## Reference

M. Yoko and M. P. Juniper, “Optimal experiment design with adjoint-accelerated Bayesian inference,” *Data-Centric Engineering* **5**, e17 (2024), [https://doi.org/10.1017/dce.2024.16](https://doi.org/10.1017/dce.2024.16) (open access).

D. V. Lindley, “On a measure of the information provided by an experiment,” *Annals of Mathematical Statistics* **27**, 986–1005 (1956).
