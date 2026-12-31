---
layout: walkthrough
title: RheoFlag
hero_title: "Rheology of Viscoelastic filaments"
order: 1
eyebrow: "SIMULATION & INFERENCE"
question: "How can one infer optimal model parameters from experimental data?"
description: "RheoFlag: viscoelastic filament simulation and parameter inference, with a short guide to the paper storyline."
summary: >
  Simulation (forward) and parameter inference (inverse) of a viscoelastic filament under an external flow field. Run showcase online, or full app on Desktop (Python). Soon under scientific review.
lede: >
  How does a viscoelastic filament bend, relax and respond to flow — and how can we recover its material parameters from what we observe? A short tour of the model, its main results and a practical recipe for inferring elastic and viscous parameters.
tags:
  - { label: "Simulation", tone: accent }
  - { label: "Inverse Problem", tone: purple }
  - { label: "Parameter Inference", tone: orange }
  - { label: "Software", tone: accent }
  - { label: "Python", tone: purple }
  - { label: "Vite", tone: orange }
project_url: "https://luc-zorrilla.github.io/RheoFlag/forward/"
loop_diagram: true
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

A slender viscoelastic filament is clamped at one end and pushed sideways by an imposed flow. The flow bends it, while elastic stresses resist the bend and internal viscous stresses slow down how fast the shape changes. The same balance produces steady bent shapes, relaxation after a perturbation, and oscillating tips in time-varying flow.

The forward problem predicts the shape from known parameters and flow. The inverse problem starts from observed shapes or trajectories and asks which parameters could have produced them. You can explore both directions in the [forward showcase](https://luc-zorrilla.github.io/RheoFlag/forward/) and the [inverse showcase](https://luc-zorrilla.github.io/RheoFlag/inverse/).

## Forward model: benchmarking the response

The filament is split into a chain of segments, and the model tracks how bending and shear deformations respond to elastic and viscous stresses. Static shapes are found by solving for equilibrium, while dynamic trajectories are obtained by integrating the equations of motion over time. As the number of segments grows, the numerical response converges to the analytical solutions for small deflections.

The model also reproduces the **counterbend**: when a shear-resistant filament is twisted at its middle, an extra inflection develops away from the driven point. The effect becomes more pronounced as shear elasticity becomes large compared with bending elasticity, $\beta$.

<figure class="rf-paper-figure rf-paper-figure--single">
  <img src="{{ '/assets/media/projects/rheoflag/paper/1a.webp' | relative_url }}" width="1200" height="867" alt="Stationary filament shapes under a middle torque for increasing shear-to-bending elasticity ratio beta." loading="lazy" decoding="async">
  <figcaption><strong>Counterbend</strong> Stationary shapes of a filament held by a torque at its middle. Increasing the shear-to-bending stiffness ratio $\beta$ makes the middle inflection more visible.</figcaption>
</figure>

## Internal dissipation sets the tip relaxation

When an initially bent filament is released, its tip moves back towards the straight shape. On a logarithmic plot this relaxation appears as a straight line, meaning the tip decays exponentially with a single dominant timescale.

Changing the internal bending viscosity $\tau_b$ changes how fast that decay happens. Once internal bending dissipation becomes the slowest process, the fitted relaxation timescale follows the internal bending timescale closely. When internal dissipation is weak, the relaxation is instead limited by hydrodynamic drag (the elasto-hydrodynamic timescale $\tau_{\mathrm{EH}}$). This makes the tip motion a direct probe of internal viscosity when that is the dominant timescale.

<div class="rf-paper-grid">
  <figure class="rf-paper-figure">
    <img src="{{ '/assets/media/projects/rheoflag/paper/2a.webp' | relative_url }}" width="1200" height="867" alt="Normalized tip position decaying exponentially over time for increasing internal bending timescales." loading="lazy" decoding="async">
    <figcaption><strong>Exponential tip relaxation</strong> Normalized tip position versus time for increasing internal bending timescales $\tau_b$ (colour). Slower internal relaxation gives the flatter decay curves.</figcaption>
  </figure>
  <figure class="rf-paper-figure">
    <img src="{{ '/assets/media/projects/rheoflag/paper/2b.webp' | relative_url }}" width="1200" height="867" alt="Fitted relaxation timescale against the simulated internal bending timescale." loading="lazy" decoding="async">
    <figcaption><strong>Recovering the dominant timescale</strong> Fitted relaxation timescale versus the true internal bending timescale. Once $\tau_b$ dominates, the fit follows the internal timescale and can be recovered accurately.</figcaption>
  </figure>
</div>

## A spring–dashpot shortcut for the tip

The full filament has many degrees of freedom, but its tip response can be summarised with a much smaller model: a two-dimensional spring–dashpot. The amplitude of the tip oscillation as a function of flow frequency is well described by this harmonic model, which is simple enough to invert directly.

Fitting the frequency response gives an estimate of the dominant timescale. Once elastic parameters are known separately, the inferred knee frequency can be compared with the elasto-hydrodynamic knee frequency, the case with $\tau_b = 0$. That comparison measures how important internal dissipation is relative to hydrodynamic dissipation. In this way, the frequency-dependent tip response gives a first estimate of the internal viscous timescale.

<figure class="rf-paper-figure rf-paper-figure--single">
  <img src="{{ '/assets/media/projects/rheoflag/paper/3a.webp' | relative_url }}" width="1200" height="867" alt="Tip amplitude response versus flow frequency for increasing internal bending timescales, with full-model points and spring-dashpot fits." loading="lazy" decoding="async">
  <figcaption><strong>Spring–dashpot fit to the tip response</strong> Tip amplitude versus flow frequency $\omega_0$ for increasing $\tau_b$ (colour). Points are full-model simulations and lines are the simple harmonic fit; the knee moves to lower frequencies as internal dissipation grows.</figcaption>
</figure>

## Algorithmic inversion: recovering the parameters

When the full waveform is available, inversion searches for the parameter values that make the model best match the observations. For observed data $D$ and model prediction $M(\mathbf{p})$, we minimise the mismatch between them.

If elastic and viscous parameters are independent, the problem separates into two easier passes. First, elastic parameters are estimated from a static or slow experiment. Then, with those elasticities fixed, viscous parameters are estimated from a time-varying experiment such as a sinusoidal flow. This avoids searching the full parameter space at once.

<figure class="rf-paper-figure rf-paper-figure--wide">
  <img src="{{ '/assets/media/projects/rheoflag/paper/4.webp' | relative_url }}" width="1200" height="590" alt="Two-pass inference diagram: elastic inference from static flow gives Sp4 and beta, then viscous inference from dynamic flow gives tau_b and tau_s." loading="lazy" decoding="async">
  <figcaption><strong>Two-pass inference</strong> Static flow first fixes the elastic parameters $S_p^4$ and $\beta$. Dynamic flow then fixes the viscous timescales $\tau_b$ and $\tau_s$ while keeping the elastic parameters fixed.</figcaption>
</figure>

### Elastic parameters

Elastic parameters are recovered with high accuracy across a wide range of forcing amplitudes. Their uncertainty does grow with forcing amplitude, whether bending elasticity, shear elasticity, or both are inferred together. The cause is saturation: beyond the linear regime, the tip response is increasingly carried by filament extensibility, so states with different elasticities become harder to tell apart.

<div class="rf-paper-grid">
  <figure class="rf-paper-figure">
    <img src="{{ '/assets/media/projects/rheoflag/paper/5a.webp' | relative_url }}" width="1200" height="867" alt="Normalized uncertainty in inferred elastic parameters versus flow amplitude for unknown bending elasticity, shear elasticity, or both." loading="lazy" decoding="async">
    <figcaption><strong>Elastic uncertainty versus amplitude</strong> Normalized uncertainty of inferred elasticities as a function of flow amplitude $A$. The uncertainty stays low at small amplitudes and rises once the filament leaves the linear regime.</figcaption>
  </figure>
  <figure class="rf-paper-figure">
    <img src="{{ '/assets/media/projects/rheoflag/paper/5b.webp' | relative_url }}" width="1200" height="867" alt="Relative error of inferred elastic parameters versus flow amplitude for unknown bending elasticity, shear elasticity, or both." loading="lazy" decoding="async">
    <figcaption><strong>Elastic inference error versus amplitude</strong> Relative error of the inferred elasticities across the same amplitude sweep. Errors stay small at low amplitude; the combined $S_p^4,\beta$ inference shows larger swings as saturation sets in.</figcaption>
  </figure>
</div>

In practice, multiple elastic parameters can be inferred from a single forcing amplitude, but it is best to stay in the linear regime at sufficiently low amplitude. Real experiments also face a trade-off with measurement noise at very low amplitude; that trade-off is not assessed in this study.

### Viscous parameters

With elastic parameters fixed, viscous inference uses dynamic responses. The loss landscape is sensitive to time resolution: small parameter changes can produce differences below the sampling resolution, making the landscape look step-like. A global optimizer is used to improve the chance of avoiding local minima.

Inference works for both single and multiple internal timescales, but parameter uncertainty falls sharply as forcing frequency increases. It becomes acceptable only when the forcing frequency reaches or exceeds the internal timescale. Reliable estimation of multiple viscous parameters therefore requires a range of frequencies, so that the low-uncertainty fast regime is actually probed.

<div class="rf-paper-grid">
  <figure class="rf-paper-figure">
    <img src="{{ '/assets/media/projects/rheoflag/paper/6a.webp' | relative_url }}" width="1200" height="867" alt="Normalized uncertainty in inferred viscous timescales versus flow frequency for bending, shear, or both timescales unknown." loading="lazy" decoding="async">
    <figcaption><strong>Viscous uncertainty versus frequency</strong> Normalized uncertainty of inferred viscous timescales against flow frequency $\omega_0$. Uncertainty drops steeply as the forcing becomes faster than the internal rates.</figcaption>
  </figure>
  <figure class="rf-paper-figure">
    <img src="{{ '/assets/media/projects/rheoflag/paper/6b.webp' | relative_url }}" width="1200" height="867" alt="Relative error of inferred viscous timescales versus flow frequency for bending, shear, or both timescales unknown." loading="lazy" decoding="async">
    <figcaption><strong>Viscous inference error versus frequency</strong> Relative error of the inferred viscous timescales over the same sweep. Single-timescale inference becomes accurate at high frequency; inferring both timescales together needs a fast frequency window.</figcaption>
  </figure>
</div>

## A practical recipe

- **Start with a quick tip-only check.** Fit the frequency response to estimate the order of magnitude of internal dissipation and locate the knee frequency, either by fitting or by spotting a clear change in response amplitude.
- **Sweep flow amplitude from low to high — while staying as linear as possible.** Use static or slow data to infer elastic parameters with low uncertainty. Very low amplitudes may be noisier in real measurements.
- **Fix the elastic parameters and sweep frequency around the knee, from high to low.** This probes the low-uncertainty regime needed for reliable viscous inference, including when several viscous timescales are unknown.
- **Balance information against experimental constraints.** For example, high-frequency forcing may increase the risk of deflagellation, so the most informative sweep may not be the most practical one. The trade-off between nonlinearity and measurement noise is not addressed in the present work.

Ready to try it? Open the [forward showcase](https://luc-zorrilla.github.io/RheoFlag/forward/) to vary the model and flow, or the [inverse showcase](https://luc-zorrilla.github.io/RheoFlag/inverse/) to recover parameters from observations.
