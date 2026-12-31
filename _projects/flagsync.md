---
layout: walkthrough
title: FlagSync
order: 2
eyebrow: "ANALYSIS · SIGNAL PROCESSING"
question: "Is flagella synchronisation driven internally or by hydrodynamics?"
description: "PIV data analysis and signal-processing pipeline for phase and gait characterisation."
summary: >
  Fine-tuned experiments with high-speed recording and particle-image velocimetry, along with physical analysis of complex time-series, show that intracellular coupling is necessary and sufficient for flagellar coupling in single eukaryotic cells. Published in PRL with editor's highlight.
tags:
  - { label: "High-speed recording", tone: accent }
  - { label: "Microscopy", tone: purple }
  - { label: "PIV", tone: orange }
  - { label: "Time series", tone: accent }
  - { label: "Signal Processing", tone: purple }
  - { label: "Synchronisation", tone: orange }
  - { label: "Python", tone: accent }
paper: "https://doi.org/10.1103/zjr8-3tyj"
hero_image: "/assets/media/projects/flagsync/prl-key-image.webp"
hero_image_alt: "Chlamydomonas cell with its two flagella traced in blue, cyan, and purple beside a thin cantilever blocking flow between them"
hero_image_caption: "PRL key image: two <em>Chlamydomonas reinhardtii</em> flagella separated by a tip-less cantilever."
repo: "https://github.com/luc-zorrilla/FlagSync"
---

## Overview

Flagella are the tiny beating appendages that let organisms such as *Chlamydomonas* swim and move fluid across cell surfaces. It was previously thought that neighbouring flagella stay in sync mainly because each one pushes on the fluid around the other, i.e., inter-flagellar hydrodynamic coupling was the main driver of synchronisation. But experiments on single cells showed that internal mechanical connections between the flagella are essential, leaving it unclear whether fluid-based coupling matters at all.

To test this directly, we placed a very thin, tip-less cantilever — roughly 0.2 microns thick — between the two flagella of individual *Chlamydomonas* cells, blocking the flow from each flagellum from reaching the other. Wild-type cells kept beating in phase, showing that internal coupling is enough. In *ptx1* mutants, which have weaker internal coupling, the flagella exhibit a different form of synchrony — anti-phase — compared with the in-phase synchrony of wild-type cells. With the cantilever in place, and therefore without hydrodynamic coupling, they do not synchronise in anti-phase. At the single-cell level, flagellar coordination therefore depends on a balance between internal and external forces.

<p class="flagsync-links">For more information, see the <a href="https://arxiv.org/abs/2504.02680" target="_blank" rel="noopener">arXiv preprint</a>, the <a href="https://doi.org/10.1103/zjr8-3tyj" target="_blank" rel="noopener">PRL paper</a>, and the <a href="https://github.com/luc-zorrilla/FlagSync" target="_blank" rel="noopener">GitHub repository</a>.</p>
