---
lang: en
alternate: /fr/projects/flagsync/
layout: walkthrough
title: FlagSync
order: 2
eyebrow: "ANALYSIS · SIGNAL PROCESSING"
question: "Is flagella synchronisation driven internally or by hydrodynamics?"
description: "PIV data analysis and signal-processing pipeline for phase and gait characterisation."
summary: >
  Fine-tuned experiments with high-speed recording and particle-image velocimetry, along with physical analysis of complex time-series, show that intracellular coupling is necessary and sufficient for flagellar coupling in single eukaryotic cells. Published in PRL with editor's highlight.
tags:
  - { label: "High-speed Microscopy", tone: teal }
  - { label: "PIV", tone: teal }
  - { label: "Image analysis", tone: teal }
  - { label: "Cell biology", tone: teal }
  - { label: "Validation on experimental data", tone: teal }
  - { label: "Time series", tone: blue }
  - { label: "Signal Processing", tone: blue }
  - { label: "Synchronisation", tone: accent }
  - { label: "Collective Dynamics", tone: accent }
  - { label: "Cilia dynamics", tone: accent }
  - { label: "Stochastic dynamics", tone: accent }
  - { label: "Python", tone: purple }
  - { label: "Teamwork & collaboration", tone: rose }
  - { label: "Project delivery & deadlines", tone: rose }
  - { label: "Communication", tone: rose }
  - { label: "Problem-solving", tone: rose }
  - { label: "Attention to detail & data quality", tone: rose }
  - { label: "Autonomy & initiative", tone: rose }
paper: "https://doi.org/10.1103/zjr8-3tyj"
hero_image: "/assets/media/projects/flagsync/prl-key-image.webp"
hero_image_alt: "Chlamydomonas cell with its two flagella traced in blue, cyan, and purple beside a thin cantilever blocking flow between them"
hero_image_caption: "Two <em>Chlamydomonas reinhardtii</em> flagella separated by a tip-less cantilever."
card_image: "/assets/media/projects/flagsync/card-cantilever.webp"
card_image_alt: "Chlamydomonas cell with two flagella and a thin cantilever blocking flow between them"
repo: "https://github.com/luc-zorrilla/FlagSync"
math: true
---

## Overview

Flagella are the tiny beating appendages that let organisms such as *Chlamydomonas* swim and move fluid across cell surfaces. It was previously thought that neighbouring flagella stay in sync mainly because each one pushes on the fluid around the other, i.e., inter-flagellar hydrodynamic coupling was the main driver of synchronisation. But experiments on single cells showed that internal mechanical connections between the flagella are essential, leaving it unclear whether fluid-based coupling matters at all.

{% include media-figure.html src="/assets/media/projects/flagsync/fig-overview-coupling.webp" alt="Right-facing Chlamydomonas-like cell with two flagella. Outside the cell, two vertical arrows show reciprocal flow and hydrodynamic coupling between the flagella. Inside the cell, purple basal bodies continue each flagellum and are joined at their proximal ends by a short orange striated fibre labelled as mechanical coupling." class="media-figure--diagram" %}

To test this directly, we placed a very thin, tip-less cantilever — roughly 0.65 microns thick — between the two flagella of individual *Chlamydomonas* cells, blocking the flow from each flagellum from reaching the other. Wild-type cells kept beating in phase, showing that internal coupling is enough. In *ptx1* mutants, which have weaker internal coupling, the flagella exhibit a different form of synchrony — anti-phase — compared with the in-phase synchrony of wild-type cells. With the cantilever in place, and therefore without hydrodynamic coupling, they do not synchronise in anti-phase. At the single-cell level, flagellar coordination therefore depends on a balance between internal and external forces.

{% include media-figure.html src="/assets/media/projects/flagsync/fig-overview-cantilever.webp" alt="The same cell with a horizontal cantilever inserted between the flagella. Dashed flow arrows stop at the cantilever, showing that hydrodynamic coupling is blocked, while the basal bodies remain linked by the striated fibre inside the cell." class="media-figure--diagram" %}

## The question

Coordinated beating of cilia and flagella is everywhere in biology, and hydrodynamic coupling — one flagellum pushing on the fluid felt by another — has long been the natural explanation. But flagella are also connected *inside* the cell, through fibres linking their basal bodies. Removing those fibres abolishes coordination, so internal coupling is necessary. Does the fluid coupling matter too?

To find out, we need to keep the internal connections intact while blocking only the flow between the two flagella.

## Blocking the flow

{% capture fig1_caption %}Flow field around a uniflagellated cell without (left) and with (right) the cantilever. The cantilever confines the flow to one side, blocking communication between the two flagella.{% endcapture %}

We held single cells on a micropipette and recorded their beating flagella at high speed through a microscope. Tracer beads in the surrounding fluid and particle-image velocimetry (PIV) gave the instantaneous flow field. A tip-less silicon-nitride cantilever, only 0.65 µm thick, was then placed sideways between the two flagella to act as a local wall. In a uniflagellated mutant, where only one flagellum beats, the cantilever clearly confined the flow to one side without disturbing the beating itself (Fig. 1).

{% include media-figure.html src="/assets/media/projects/flagsync/fig1-blocking-dark.webp" alt="Flow field around a uniflagellated cell without and with the cantilever, showing that the cantilever confines the flow to one side" title="Figure 1 · Blocking the flow between flagella" caption=fig1_caption class="media-figure--paper" %}

## Reading the beat

The local oscillatory flow gives a precise clock for each flagellum. Every peak or valley in the flow signal marks one complete beat, so its timing defines a phase $\phi(t)$ that advances by one cycle per beat. From the two phases we form the inter-flagellar phase difference

$$\Delta\phi = \frac{\phi_1 - \phi_2}{2\pi},$$

measured in cycles. Integer values mean the flagella are **in phase** (IP); half-integer values mean they are **anti-phase** (AP).

## A minimal model

The phase difference behaves like a particle moving in a one-dimensional effective potential $U(\Delta\phi)$ and subject to noise. The simplest stochastic Adler-type equation is

$$\dot{\Delta\phi} = \bigl[\epsilon_h - \epsilon(t)\bigr]\sin(2\pi\Delta\phi) + \xi(t),$$

where $\epsilon(t)$ is the internal coupling, $\epsilon_h$ the hydrodynamic coupling ($\epsilon_h = 0$ with the cantilever), and $\xi(t)$ is zero-mean Gaussian noise with variance $T_{\mathrm{int}}$. Internal coupling favours the in-phase minimum at $\Delta\phi = 0$, while hydrodynamic coupling can stabilise the anti-phase minimum at $\Delta\phi = 1/2$. Slow fluctuations of the internal coupling can be modelled as an Ornstein–Uhlenbeck process.

Rather than fitting this equation directly, we reconstruct the potential from the measured trajectories. Binning the phase difference into intervals $\Delta\phi_i$, the deterministic drift in each bin is the average velocity conditioned on being there:

$$f(\Delta\phi_i) = \left\langle \dot{\Delta\phi} \right\rangle_i
= \frac{\mathbb{E}\!\left[\Delta\phi(t+\delta t) - \Delta\phi(t)\,\middle|\,\Delta\phi(t) \in [\Delta\phi_i, \Delta\phi_{i+1}]\right]}{\delta t}.$$

Integrating this force gives the effective potential, up to an additive constant:

$$U(\Delta\phi_j) = -\int^{\Delta\phi_j} f(\Delta\phi)\,d\Delta\phi
\approx -\sum_{i=0}^{j-1} f(\Delta\phi_i)\,\Delta\phi.$$

Near a stable plateau, $U \simeq \frac{1}{2}\epsilon(\Delta\phi - \Delta\phi_0)^2$, so a quadratic fit gives the coupling strength $\epsilon$. Comparing the probability distribution $P(\Delta\phi)$ with the potential,

$$P(\Delta\phi) \propto \exp\!\left[-\frac{U(\Delta\phi)}{T_{\mathrm{eff}}}\right],$$

yields the effective temperature $T_{\mathrm{eff}}$ from the slope of $P(\Delta\phi)/P(0)$ against $U(\Delta\phi)$.

## Wild type: internal coupling is enough

{% capture fig2_caption %}Inter-flagellar phase difference Δφ(t) in wild-type cells with (orange) and without (purple) the cantilever. Both configurations stay close to the in-phase value Δφ = 0.{% endcapture %}

In wild-type cells, the flagella keep beating in phase whether the cantilever is present or not. The waveform, flow field, and phase difference look essentially the same in both configurations, and $\Delta\phi$ stays near the same in-phase plateau (Fig. 2).

{% include media-figure.html src="/assets/media/projects/flagsync/fig2-wt-phase-dark.webp" alt="Wild-type phase difference over time with and without the cantilever, both staying near the in-phase plateau" title="Figure 2 · Wild-type synchrony survives the cantilever" caption=fig2_caption class="media-figure--paper" %}

We can go further by measuring the effective potential $U(\Delta\phi)$ that confines the phase difference around its plateau. In wild type, the fitted coupling strength is essentially unchanged by the cantilever: $\epsilon_{\mathrm{bulk}} = 0.434 \pm 0.04$ versus $\epsilon_{\mathrm{ctl}} = 0.402 \pm 0.06$ (Fig. 3). Internal coupling alone is enough for in-phase synchrony. The cantilever does make the phase fluctuations larger and slightly raises the beating frequency in bulk, a small hint that the flagella sense their mechanical surroundings.

{% capture fig3_caption %}Effective potential U(Δφ) for wild-type cells, obtained by integrating the measured drift. The quadratic fit gives the coupling strength; with and without the cantilever the curves nearly coincide.{% endcapture %}

{% include media-figure.html src="/assets/media/projects/flagsync/fig3-wt-potential-dark.webp" alt="Effective potential of the wild-type phase difference with and without the cantilever, showing nearly identical quadratic curves" title="Figure 3 · The coupling well is unchanged" caption=fig3_caption class="media-figure--paper media-figure--narrow" %}

## ptx1: anti-phase needs hydrodynamics

{% capture fig4_caption %}Representative phase-difference traces for ptx1 cells. In bulk (purple) the cell visits both in-phase and anti-phase plateaus; with the cantilever (orange) the long anti-phase periods disappear.{% endcapture %}

The *ptx1* mutant has weaker internal coupling. In bulk, its flagella alternate between in-phase and anti-phase synchrony. With the cantilever in place, the long anti-phase intervals vanish: the cell stays in phase except for brief anti-phase-like excursions lasting less than 200 ms (Fig. 4). Its in-phase synchrony remains, with a similar coupling strength to bulk. Anti-phase synchrony, by contrast, requires the hydrodynamic coupling that the cantilever removes — its effective potential is shallower and has the opposite sign in the Adler description.

{% include media-figure.html src="/assets/media/projects/flagsync/fig4-ptx1-traces-dark.webp" alt="ptx1 phase-difference traces in bulk and with the cantilever, showing long anti-phase plateaus disappearing with the cantilever" title="Figure 4 · Anti-phase disappears without hydrodynamic coupling" caption=fig4_caption class="media-figure--paper" %}

## Takeaway

In-phase synchrony is driven internally; blocking the fluid pathway leaves it intact. Hydrodynamics still matters: it stabilises the anti-phase state of the weakly coupled *ptx1* mutant. Coordination on a single cell comes from a balance between internal and external forces.

## Read more

<p class="flagsync-links">
  <strong>Paper:</strong> L. Zorrilla, A. Allard, K. Desai, and M. Polin, “Role of Hydrodynamics in the Synchronization of <em>Chlamydomonas</em> Flagella,” <em>Phys. Rev. Lett.</em> <strong>135</strong>, 218402 (2025), <a href="https://doi.org/10.1103/zjr8-3tyj" target="_blank" rel="noopener">https://doi.org/10.1103/zjr8-3tyj</a> (Editors’ Suggestion). Figures adapted from the published article.<br>
  <strong>Preprint:</strong> <a href="https://arxiv.org/abs/2504.02680" target="_blank" rel="noopener">arXiv:2504.02680</a> · <strong>Code:</strong> <a href="https://github.com/luc-zorrilla/FlagSync" target="_blank" rel="noopener">github.com/luc-zorrilla/FlagSync</a>.
</p>
