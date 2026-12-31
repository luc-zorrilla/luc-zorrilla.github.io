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
repo: "https://github.com/luc-zorrilla/FlagSync"
---

## Overview

FlagSync turns particle image velocimetry measurements into phase and gait information. The pipeline follows the full analysis path from image data to time-series and correlation observables.

## Pipeline

1. **TIFF to PIV** — prepare and convert experimental image stacks.
2. **Signals and spectrograms** — extract oscillatory signals and their frequency content.
3. **Phase analysis** — compute, filter, and compare phases across channels.
4. **Gait identification** — classify behaviour from correlation structure.
5. **Head-circle analysis** — summarise trajectories and produce final plots.

## Status

The Python analysis code is available in the repository. Experimental data are not included; a browser viewer for example traces and figures is planned.
