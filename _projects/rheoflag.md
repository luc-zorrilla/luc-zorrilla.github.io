---
layout: walkthrough
title: RheoFlag Lab
order: 1
eyebrow: "FLAGSHIP · SIMULATION & INFERENCE"
description: "Walkthrough of RheoFlag: the viscoelastic filament model, forward simulation presets, and parameter inference, illustrated with fresh solver output."
summary: >
  Viscoelastic filament simulation and parameter inference in Python/NumPy/SciPy, with a client-side Pyodide lab, desktop inverse application, and reproducible simulation media.
lede: >
  A guided tour of the viscoelastic filament model — from four forward presets to reduced parameter inference — illustrated with clips and figures generated directly from the solver.
tags:
  - { label: "Python / NumPy / SciPy", tone: accent }
  - { label: "Pyodide · WebAssembly", tone: purple }
  - { label: "TypeScript · Vite", tone: orange }
gui: "https://luc-zorrilla.github.io/RheoFlag/"
repo: "https://github.com/luc-zorrilla/RheoFlag"
math: true
featured: true
accent: true
stats:
  - { value: "4", label: "forward presets" }
  - { value: "3", label: "simulation clips" }
  - { value: "1", label: "inverse recovery" }
---

## The physical system

A slender viscoelastic filament is clamped at one end and placed in an imposed flow. The flow bends it, while elastic and viscous bending and shear stresses resist the motion. The balance between forcing and internal relaxation produces steady bent shapes, relaxation transients, and oscillatory flag-like motion.

## Forward model

The filament is discretised into $N$ segments. Its state is fixed by internal material parameters

$$
\mathbf{P}_{\text{int}} = \left(S_p^4,\ k_0,\ \beta,\ \tau_b,\ \tau_s,\ \gamma,\ N\right)
$$

and external flow conditions

$$
\mathbf{P}_{\text{ext}} = \left(A,\ \omega_0,\ \psi\right).
$$

The forward problem maps these parameters to an observable filament trajectory:

$$
\mathbf{O} = \mathcal{F}\!\left(\mathbf{P}_{\text{int}}, \mathbf{P}_{\text{ext}}\right).
$$

Static equilibria are found from the equilibrium equations together with a stability check. Dynamic trajectories are obtained by integrating the equations of motion with a BDF solver; all media below are generated directly from the Python solver used by the Web lab.

<div class="media-grid">
{% include media-figure.html card=true video=true src="/assets/media/projects/rheoflag/relaxation.mp4" poster="/assets/media/projects/rheoflag/relaxation.webp" title="Relaxation" caption="No imposed flow. Shared parameters: Sp<sup>4</sup> = 1, τ<sub>b</sub> = τ<sub>s</sub> = 0, N = 10." alt="Animation of the relaxing filament and its tip coordinates." %}
{% include media-figure.html card=true src="/assets/media/projects/rheoflag/steady-bend.webp" title="Steady bend" caption="Static equilibrium under steady transverse flow (A = 0.1, ω<sub>0</sub> = 0, ψ = π/2), found by root solve with a stability check; tip at (1.97, 8.79)." alt="Steady bent equilibrium shape under transverse flow." %}
{% include media-figure.html card=true video=true src="/assets/media/projects/rheoflag/oscillatory-flow.mp4" poster="/assets/media/projects/rheoflag/oscillatory-flow.webp" title="Oscillatory flow" caption="Time-periodic transverse flow (A = 0.1, ω<sub>0</sub> = 1, ψ = π/2). Arrows show the instantaneous flow; tip coordinates oscillate in response." alt="Animation of the oscillatory-flow preset with tip coordinates." %}
{% include media-figure.html card=true video=true src="/assets/media/projects/rheoflag/viscous-filament.mp4" poster="/assets/media/projects/rheoflag/viscous-filament.webp" title="Viscous filament" caption="Same forcing as oscillatory flow, with bending and shear viscosity τ<sub>b</sub> = τ<sub>s</sub> = 1; the viscous terms shift the tip phase and slightly reshape the oscillation." alt="Animation of the viscous-filament preset with tip coordinates." %}
</div>

<p class="media-note">Tip x is green and tip y is orange in the right-hand chart of each clip. <a href="{{ page.gui }}" target="_blank" rel="noopener">Open the full interactive lab ↗</a> to change all parameters.</p>

## Inverse problem

Given an observed trajectory $\mathbf{O}_{\text{obs}}$, inference looks for the unknown parameters that best reproduce the observation:

$$
\mathbf{P}^{*} = \arg\min_{\mathbf{P}} C(\mathbf{P}),
\qquad
C(\mathbf{P}) = \left\| \mathcal{F}(\mathbf{P}) - \mathbf{O}_{\text{obs}} \right\|^{2}.
$$

{% include media-figure.html src="/assets/media/projects/rheoflag/inverse-recovery.webp" title="Reduced inference on the steady-bend equilibrium" caption="Observed data at Sp<sup>4</sup> = 1 (white) versus the initial guess Sp<sup>4</sup> = 0.25 (purple) and the inferred fit Sp<sup>4</sup> = 0.99985 (green), with the cost landscape over a log-spaced grid. L-BFGS-B recovers the true value in 8 iterations and 18 model evaluations (relative error 0.015%)." alt="Two-panel figure showing equilibrium shapes and a cost landscape for observed, initial and inferred Sp4 values." %}

The workflow pre-computes model libraries across parameter grids, then runs multi-pass optimisation with checkpointing and parallel execution. A reduced tip model is used to test focused hypotheses before full-system inference. The figure above is a fresh one-parameter reduced run; the current inverse interface is a desktop PySide6 application, and a browser inverse lab is planned.

## Under the hood

The web version runs the Python physics core with NumPy/SciPy inside a Pyodide Web Worker. All computation and plotting happen client-side — no server simulation — and the URL encodes the parameters so runs can be shared.
