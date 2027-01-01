---
lang: en
alternate: /fr/projects/informationbottleneck/
layout: walkthrough
title: InformationBottleneck
order: 4
eyebrow: "INFORMATION THEORY · BIOPHYSICS"
question: "Can a few variables capture the essential dynamics of a metachronal wave?"
description: "Applying existing exact and variational information bottleneck methods to high-speed Didinium recordings of metachronal waves."
summary: >
  Cilia arrays coordinate into travelling metachronal waves, yet high-speed recordings contain far more detail than the wave itself. Applying existing exact and variational information bottleneck methods, this project seeks a low-dimensional representation of Didinium cilia dynamics that keeps what is needed to predict future motion while discarding noise and redundant detail. Ongoing work.
tags:
  - { label: "Collective Dynamics", tone: accent }
  - { label: "Cilia dynamics", tone: accent }
  - { label: "Dynamical Systems", tone: accent }
  - { label: "Deep Learning", tone: blue }
  - { label: "Image analysis", tone: teal }
  - { label: "Cell biology", tone: teal }
  - { label: "Validation on experimental data", tone: teal }
  - { label: "Dimensionality Reduction", tone: blue }
  - { label: "Information theory", tone: orange }
  - { label: "Python", tone: purple }
  - { label: "Teamwork & collaboration", tone: rose }
  - { label: "Project delivery & deadlines", tone: rose }
  - { label: "Communication", tone: rose }
  - { label: "Problem-solving", tone: rose }
  - { label: "Attention to detail & data quality", tone: rose }
  - { label: "Autonomy & initiative", tone: rose }
repo: "https://github.com/luc-zorrilla/InformationBottleneck"
card_image: "/assets/media/projects/informationbottleneck/graphical-abstract.webp"
card_image_alt: "Text-free graphical abstract: a real-data metachronal-wave kymograph passes through a smaller bottleneck funnel into a noisy circular scatter of equal-size dots whose colors progress clockwise with time."
math: true
---

## Overview

Cilia are the microscopic beating appendages that move fluid across cell surfaces. On the surface of the ciliate *Didinium*, thousands of cilia beat in a coordinated travelling pattern called a **metachronal wave**. High-speed recordings capture this wave in space and time, but they also capture much more: local fluctuations, variations in ciliary shape, illumination changes and noise. The recordings are therefore high-dimensional, even though the coordinated wave may be governed by only a few collective variables.

This project asks a simple question: **how much of the recording can we throw away while still retaining the information needed to predict how the wave will evolve?** To answer it, I apply the **information bottleneck (IB)**, a principled way to compress data while preserving what is *relevant* for a chosen prediction task. The IB framework and its exact and variational implementations come from the cited works (Schmitt et al., 2023); this project focuses on applying those existing methods to *Didinium* metachronal-wave recordings, rather than developing the IB methods themselves.

## The information bottleneck idea

Suppose $X$ is the data we observe — for example, a spatial profile of cilia at time $t$ — and $Y$ is what we care about predicting, such as the profile at a later time $t+\Delta t$. We look for a compressed representation $T$ that is determined by $X$ but has far fewer degrees of freedom. The bottleneck has two competing demands:

- **Compression:** $T$ should retain as little information about $X$ as possible, discarding noise and redundant detail. This is measured by the mutual information $I(X;T)$.
- **Relevance:** $T$ should still retain the information about $X$ that helps predict $Y$. This is measured by $I(T;Y)$.

The information bottleneck balances these two demands in one objective:

$$
\mathcal{L}_{\mathrm{IB}} = I(X;T) - \beta\,I(T;Y),
$$

which is equivalent to minimising the compression cost subject to a minimum relevance,

$$
\min_{p(t\mid x)} I(X;T)
\quad\text{subject to}\quad
I(T;Y)\ge I_0 .
$$

The parameter $\beta$ (or the target $I_0$) selects a point on the tradeoff curve: stronger compression may discard useful information, while keeping more detail also keeps more noise. For a dynamical system we set $X=X_t$ and $Y=X_{t+\Delta t}$. The resulting representation is not chosen by hand; it is the compressed variable that best predicts the system's future. When a clear separation of timescales exists, this naturally recovers the slow variables of standard model reduction, but it can also be applied when no such separation is apparent (Schmitt et al., 2023).

For high-dimensional recordings, the exact optimisation becomes intractable. **Variational IB** replaces $T$ with a neural-network encoder $q(t\mid x)$ and optimises a tractable bound. The compression term is upper-bounded by a Kullback–Leibler divergence,

$$
I(X;T) \le \mathbb{E}_{p(x)}\!\left[D_{\mathrm{KL}}\!\left(q(t\mid x)\,\|\,p(t)\right)\right],
$$

while the relevance term is lower-bounded by a learned decoder or a contrastive estimator such as InfoNCE. Training the encoder against these bounds gives a practical way to learn low-dimensional coordinates directly from images or time series.

## Applying it to *Didinium* metachronal waves

Motivation for looking at cilia in a low-dimensional way comes from single-cilium experiments: despite large changes in beat frequency and amplitude across conditions, the space of ciliary waveform shapes is effectively low-dimensional (Geyer et al., 2022). The next question is whether a coupled array of cilia, beating together in a metachronal wave, can likewise be described by a small set of collective variables.

In this project, we treat the high-speed recording of the *Didinium* cilia array as a dynamical system. The current spatial pattern of the cilia is the input $X_t$, and a later pattern is the target $X_{t+\Delta t}$. The aim is to learn a compact latent representation $T$ that:

- preserves the predictive information about the future wave,
- ignores frame-to-frame noise and redundant local detail,
- reveals the effective dimensionality and collective coordinates of the wave, such as its phase and propagation.

{% include media-figure.html src="/assets/media/projects/informationbottleneck/mw-data-example.webp" alt="Two-panel figure on a dark navy background. Left: space–time kymograph of the experimental metachronal wave across 503 spatial sites and 300 time frames, with tilted bright bands showing a travelling wave. Right: three vertically offset snapshots of the curvature signal across sites 0–220 at frames 24, 48 and 72, showing the wave profile shifted along the array." title="Real metachronal-wave data" caption="Space–time kymograph (left; first 300 of 1,526 frames) and spatial snapshots (right; sites 0–220 at frames 24, 48 and 72) from the experimental one-dimensional MW recording <code>variational_ib/MW_1D/data/MW_1D.npy</code> (503 sites). The tilted bands and shifted profiles show the metachronal wave travelling along the cilia array." class="media-figure--diagram" %}

To apply the bottleneck to the recordings, I use two existing, complementary IB implementations from the cited work:

- **Exact IB** (`exactIB/`, `src/exact_IB_utils/`) solves the discrete bottleneck with Blahut–Arimoto iterations on binned states and transfer operators. It provides exact compression–relevance curves and benchmarks on simulated systems such as the double well, four well and Stuart–Landau oscillator.
- **Variational IB** (`variational_ib/`, `src/variational_IB_utils/`) trains deep encoders with the KL and InfoNCE bounds above. It scales to image and video data and includes an experimental one-dimensional periodic wave recording in `variational_ib/MW_1D`.

These implementations are inherited from the cited authors' IB framework; the contribution of this project is their application to high-speed *Didinium* recordings and the interpretation of the resulting low-dimensional variables for metachronal-wave dynamics.

By sweeping the latent dimension and the compression–relevance tradeoff, we can ask how many variables are needed to describe the metachronal wave, compare the learned dynamics with the full high-dimensional recording, and build a data-driven route from raw high-speed imaging to a minimal dynamical description of the cilia array. This is ongoing work.

## References

- V. F. Geyer, J. Howard, and P. Sartori, “Ciliary beating patterns map onto a low-dimensional behavioural space,” *Nature Physics* **18**(3), 332–337 (2022). <a href="https://doi.org/10.1038/s41567-021-01446-2" target="_blank" rel="noopener">https://doi.org/10.1038/s41567-021-01446-2</a>. Publisher Correction: *Nature Physics* **18**(3), 363 (2022), <a href="https://doi.org/10.1038/s41567-022-01552-9" target="_blank" rel="noopener">https://doi.org/10.1038/s41567-022-01552-9</a>.
- M. S. Schmitt, M. Koch-Janusz, M. Fruchart, D. S. Seara, M. Rust, and V. Vitelli, “Information theory for dimensionality reduction in dynamical systems,” arXiv:2312.06608 [cond-mat.stat-mech] (2023; revised 2026). <a href="https://doi.org/10.48550/arXiv.2312.06608" target="_blank" rel="noopener">https://doi.org/10.48550/arXiv.2312.06608</a>.
- **Code:** <a href="https://github.com/luc-zorrilla/InformationBottleneck" target="_blank" rel="noopener">github.com/luc-zorrilla/InformationBottleneck</a>.
