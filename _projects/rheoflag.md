---
layout: walkthrough
title: RheoFlag Lab
order: 1
eyebrow: "FLAGSHIP · INTERACTIVE SIMULATION"
description: "Walkthrough of RheoFlag: the viscoelastic filament model, its forward problem, and parameter inference, with a browser lab you can run in the page."
summary: >
  Browser-only simulation of a viscoelastic filament: Python physics core compiled to WebAssembly via Pyodide, TypeScript UI, real-time plotting and shareable runs. No backend.
lede: >
  A guided tour of the viscoelastic filament model — from the forward mechanics to the inverse problem — with a live simulation you can run in the page.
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
  - { value: "200", label: "frames / run" }
  - { value: "0", label: "server compute" }
  - { value: "100%", label: "client-side" }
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

Static equilibria are found from the equilibrium equations together with a stability check. Dynamic trajectories are obtained by integrating the equations of motion with a BDF solver; the Web lab runs the same solver in the browser.

{% include gui-embed.html url=page.gui title="Try the forward model" note="Pick a preset — relaxation, steady bend, oscillatory flow, or a viscous filament — to run it locally in your browser. The Python runtime downloads once on first run." %}

## Inverse problem

Given an observed trajectory $\mathbf{O}_{\text{obs}}$, inference looks for the unknown parameters that best reproduce the observation:

$$
\mathbf{P}^{*} = \arg\min_{\mathbf{P}} C(\mathbf{P}),
\qquad
C(\mathbf{P}) = \left\| \mathcal{F}(\mathbf{P}) - \mathbf{O}_{\text{obs}} \right\|^{2}.
$$

The workflow pre-computes model libraries across parameter grids, then runs multi-pass optimisation with checkpointing and parallel execution. A reduced tip model is used to test focused hypotheses before full-system inference. The current inverse interface is a desktop PySide6 application; a browser inverse lab is planned.

## Under the hood

The web version runs the Python physics core with NumPy/SciPy inside a Pyodide Web Worker. All computation and plotting happen client-side — no server simulation — and the URL encodes the parameters so runs can be shared.
