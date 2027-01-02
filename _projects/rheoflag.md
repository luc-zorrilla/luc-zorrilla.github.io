---
lang: en
alternate: /fr/projects/rheoflag/
layout: walkthrough
title: RheoFlag
hero_title: "Rheology of Viscoelastic filaments"
order: 1
eyebrow: "SIMULATION & INFERENCE"
question: "How can one infer optimal model parameters from experimental data?"
description: "RheoFlag: viscoelastic filament simulation and parameter inference, with a short guide to the paper storyline."
summary: >
  How does a viscoelastic filament bend, relax and respond to flow — and how can we recover its material properties from what we observe? Here we implement a model of a viscoelastic filament under an external flow field, which we use as ground truth data to solve an inverse problem that retrieves model parameters. Run showcase online, or full app on Desktop (Python). Soon under scientific review.
tags:
  - { label: "Inverse Problems", tone: orange }
  - { label: "Cilia dynamics", tone: accent }
  - { label: "Cell biology", tone: teal }
  - { label: "Bayesian Inference", tone: blue }
  - { label: "Adjoint-based Optimization", tone: blue }
  - { label: "Python", tone: purple }
  - { label: "Julia", tone: purple }
  - { label: "Teamwork & collaboration", tone: rose }
  - { label: "Project delivery & deadlines", tone: rose }
  - { label: "Communication", tone: rose }
  - { label: "Problem-solving", tone: rose }
  - { label: "Attention to detail & data quality", tone: rose }
  - { label: "Autonomy & initiative", tone: rose }
project_url: "https://luc-zorrilla.github.io/RheoFlag/forward/"
loop_diagram: true
hide_hero_showcase_links: true
project_label: "Forward showcase"
gui: "https://luc-zorrilla.github.io/RheoFlag/inverse/"
gui_label: "Inverse showcase"
repo: "https://github.com/luc-zorrilla/RheoFlag"
featured: true
accent: true
math: true
extra_css: "/assets/css/rheoflag-walkthrough.css"
---

## A filament in flow

A slender viscoelastic filament is clamped at one end and pushed sideways by an imposed flow. The flow bends it, elastic stresses resist the bend, and a combination of internal and external viscous stresses set how quickly its shape can change. We observe this balance in three different configurations: a steady bent shape, a relaxation after a perturbation, and an oscillating tip in time-varying flow.

The **forward problem** predicts the shape from known viscoelastic parameters and external flow. The **inverse problem** starts from observations and asks which parameters could have produced them. You can explore both directions in the [forward showcase](https://luc-zorrilla.github.io/RheoFlag/forward/) and the [inverse showcase](https://luc-zorrilla.github.io/RheoFlag/inverse/). This page follows the story that connects them, from the forward model to a practical inversion recipe.

## Counterbend: when shear resists bending

The filament is modelled as a chain of segments which can bend between each other. Static shapes are found by finding the equilibrium solutions of a torque balance equation, while dynamic trajectories come from integrating the equations of motion over time. As the number of segments grows, small-deflection shapes converge to the analytical solutions (not shown here).

A more distinctive check is the **counterbend**. Bend a shear-resistant filament at its middle and an extra inflection develops away from the driven point. The effect becomes more pronounced as shear elasticity grows relative to bending elasticity, measured by the stiffness ratio $\beta$.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/counterbend.webp' | relative_url }}" width="1534" height="911" alt="Stationary filament shapes under a middle torque for increasing shear-to-bending stiffness ratio beta." loading="lazy" decoding="async">
  <figcaption><strong>Counterbend</strong> Stationary shapes of a filament held by a torque at its middle, scaled by the shear-to-bending stiffness ratio $\beta$. Increasing $\beta$ concentrates the response near the driven point and makes the middle inflection more visible.</figcaption>
</figure>

## Relaxation reveals the dominant timescale

Release an initially bent filament and its tip moves back towards the straight shape. On a semi-logarithmic plot the decay is a straight line, meaning that the tip relaxes exponentially with a single dominant timescale. Changing the internal bending timescale $\tau_b$ separates two regimes. When internal dissipation is weak, relaxation is limited by hydrodynamic drag through the elasto-hydrodynamic timescale $\tau_{\mathrm{EH}}$. Once internal bending dissipation becomes the slowest process, the fitted timescale follows $\tau_b$ closely, so the tip motion becomes a direct probe of internal viscosity.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/tip-relaxation.webp' | relative_url }}" width="1759" height="799" alt="Left: normalized tip position decaying exponentially over time for increasing internal bending timescales. Right: fitted relaxation timescale against the true internal bending timescale." loading="lazy" decoding="async">
  <figcaption><strong>Exponential relaxation and the dominant timescale</strong> Left: normalized tip position versus time for increasing internal bending timescales $\tau_b$ (colour). Right: fitted relaxation timescale against the true internal bending timescale. The fit follows $\tau_{\mathrm{EH}}+\tau_b$, so the internal timescale is recoverable once it dominates over hydrodynamic drag.</figcaption>
</figure>

## A spring–dashpot view of the oscillating tip

The full filament has many degrees of freedom, but its tip response can be summarised by a much smaller model: a two-dimensional spring–dashpot. In oscillatory flow the tip amplitude as a function of frequency is well described by this harmonic model, which is simple enough to fit directly. The knee frequency where the response starts to fall moves to lower frequency as $\tau_b$ increases. Comparing the fitted knee with the elastic-only ($\tau_b = 0$) elasto-hydrodynamic knee therefore gives a first estimate of how much internal dissipation matters.

To understand this response, reduce the tip to a particle of displacement $u(t)$ attached to a spring of stiffness $k$ and a dashpot of coefficient $\gamma$ in parallel, driven by a sinusoidal force of amplitude $B$ and angular frequency $\omega_0$:

$$\gamma\dot{u}+ku=B\sin(\omega_0 t).$$

Seeking the periodic solution $u(t)=C\sin(\omega_0 t-\phi)$ gives

$$C=\frac{B}{\sqrt{k^2+(\omega_0\gamma)^2}},\qquad \phi=\arctan\!\left(\frac{\omega_0\gamma}{k}\right).$$

The motion is therefore controlled by the single timescale $\tau=\gamma/k$. At low frequency ($\omega_0\tau\ll1$) the spring dominates: $u$ follows the force in phase with amplitude $B/k$. At high frequency ($\omega_0\tau\gg1$) the dashpot dominates: the response lags by $\pi/2$ and its amplitude decays as $B/(\omega_0\gamma)$. Dividing by the static amplitude and defining the dimensionless frequency $x=\omega_0\tau$ (identified with $\omega_0\tau_b$ for the tip) gives

$$\frac{C}{B/k}=\frac{1}{\sqrt{1+x^2}}.$$

This is the harmonic response fitted in the figure. Its knee is at $x=1$ ($\omega_0=1/\tau_b$), where the amplitude is $1/\sqrt{2}$; at high frequency it falls as $1/x$, a straight line of slope $-1$ on log–log axes that moves to lower frequency as $\tau_b$ increases.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/harmonic-response.webp' | relative_url }}" width="1502" height="927" alt="Tip amplitude response versus flow frequency for increasing internal bending timescales, with full-model points and spring-dashpot fits." loading="lazy" decoding="async">
  <figcaption><strong>Spring–dashpot fit to the tip response</strong> Normalized tip amplitude versus flow frequency $\omega_0$ for increasing $\tau_b$ (colour). Dots are full-model simulations and lines are fits of the simple harmonic response; the knee moves to lower frequencies as internal dissipation grows.</figcaption>
</figure>

## Inverting the model in two passes

When the full waveform is available, inversion searches for the parameter values that make the model prediction $M(\mathbf{p})$ best match the observations $D$, by minimising the mismatch between them. Searching the full parameter space at once is unnecessary when elastic and viscous parameters are independent. First estimate elastic parameters from a static or slow experiment. Then, with those elasticities fixed, estimate viscous parameters from a time-varying experiment such as a sinusoidal flow.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/two-pass-inversion.webp' | relative_url }}" width="1772" height="676" alt="Two-pass inference diagram: static or slow flow first infers elastic parameters Sp4 and beta, then time-varying flow infers the internal bending timescale tau_b and internal shear timescale tau_s with elastic parameters fixed." loading="lazy" decoding="async">
  <figcaption><strong>Two-pass inference</strong> Pass 1 uses static or slow flow to fix the elastic parameters $S_p^4$ and $\beta$. Pass 2 keeps them fixed and uses time-varying flow to infer the internal bending timescale $\tau_b$ and internal shear timescale $\tau_s$.</figcaption>
</figure>

## Choosing informative experiments

The two passes are qualitatively different processes. For elastic parameters, uncertainty stays small at low flow amplitude and grows once the filament leaves the linear regime: the external forcing is increasingly compensated by filament inextensibility, so states with different elasticities become harder to tell apart. For viscous parameters, uncertainty falls steeply as the forcing frequency increases and becomes acceptable only when the forcing frequency reaches or exceeds the characteristic frequency of the system. Inferring bending or shear timescales therefore requires a frequency sweep.

<figure class="rf-walk-figure">
  <img src="{{ '/assets/media/projects/rheoflag/walkthrough/inference-windows.webp' | relative_url }}" width="1759" height="799" alt="Left: normalized uncertainty in inferred elastic parameters versus flow amplitude for bending elasticity, shear elasticity, or both. Right: normalized uncertainty in inferred viscous timescales versus flow frequency for bending, shear, or both timescales." loading="lazy" decoding="async">
  <figcaption><strong>Inference windows</strong> Left: normalized uncertainty of inferred elastic parameters versus flow amplitude $A$ for bending elasticity $S_p^4$, shear elasticity $\beta$, or both. Right: normalized uncertainty of inferred viscous timescales versus flow frequency $\omega_0$ for bending $\tau_b$, shear $\tau_s$, or both. Low amplitude keeps elastic inference linear; high frequency is needed to resolve viscous timescales.</figcaption>
</figure>

## A practical recipe

- **Start with a quick tip-only check.** Fit the frequency response to estimate the order of magnitude of the characteristic dissipation timescale and locate the knee frequency.
- **Sweep flow amplitude from low to high, staying as linear as possible.** Use static or slow data to infer elastic parameters with low uncertainty. Very low amplitudes may be noisier in real measurements.
- **Fix the elastic parameters and sweep frequency around the knee, from high to low.** This probes the low-uncertainty regime needed for reliable viscous inference, including when several viscous timescales are unknown.
- **Balance information against experimental constraints.** For example, high-frequency forcing may increase the risk of deflagellation, so the most informative sweep may not be the most practical one.

Open the [forward showcase](https://luc-zorrilla.github.io/RheoFlag/forward/) to vary the model and flow, or the [inverse showcase](https://luc-zorrilla.github.io/RheoFlag/inverse/) to recover parameters from observations.

## Read more

<p class="flagsync-links">
  <strong>Thesis:</strong> L. Zorrilla, “<a href="https://hdl.handle.net/11201/172287" target="_blank" rel="noopener">Viscoelastic properties of <em>C. reinhardtii</em> flagella</a>,” PhD thesis, Universitat de les Illes Balears (2025).<br>
  <strong>Code:</strong> <a href="https://github.com/luc-zorrilla/RheoFlag" target="_blank" rel="noopener">github.com/luc-zorrilla/RheoFlag</a>.
</p>
