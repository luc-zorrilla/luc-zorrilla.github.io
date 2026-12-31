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
repo: "https://github.com/luc-zorrilla/FlagSync"
---

## Overview

<div class="flagsync-overview">
  <div class="flagsync-overview-copy">
    <p>Flagella are the tiny beating appendages that let organisms such as <em>Chlamydomonas</em> swim and move fluid across cell surfaces. For a long time, physicists thought neighbouring flagella stay in sync mainly because each one pushes on the fluid around the other. But experiments on single cells showed that internal mechanical connections between the flagella are essential, leaving it unclear whether fluid-based coupling matters at all.</p>
    <p>To test this directly, we placed a very thin, tip-less cantilever between the two flagella of individual <em>Chlamydomonas</em> cells, blocking the flow from each flagellum from reaching the other. Wild-type cells kept beating in sync, showing that internal coupling is enough. In <em>ptx1</em> mutants, which have weaker internal coupling, blocking the flow shortened the periods when the flagella beat out of phase, showing that fluid-mediated coupling still helps stabilise that state. At the single-cell level, flagellar coordination therefore depends on a balance between internal and external forces.</p>
    <p class="flagsync-links">For more information, see the <a href="https://arxiv.org/abs/2504.02680" target="_blank" rel="noopener">arXiv preprint</a>, the <a href="https://doi.org/10.1103/zjr8-3tyj" target="_blank" rel="noopener">PRL paper</a>, and the <a href="https://github.com/luc-zorrilla/FlagSync" target="_blank" rel="noopener">GitHub repository</a>.</p>
  </div>
  <figure class="flagsync-figure">
    <img src="{{ '/assets/media/projects/flagsync/prl-key-image.webp' | relative_url }}" alt="Chlamydomonas cell with its two flagella traced in blue, cyan, and purple beside a thin cantilever blocking flow between them" width="400" height="400" loading="lazy" decoding="async">
    <figcaption>PRL key image: two flagella separated by a tip-less cantilever.</figcaption>
  </figure>
</div>
