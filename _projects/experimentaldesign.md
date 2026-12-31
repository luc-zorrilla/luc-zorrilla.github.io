---
layout: walkthrough
title: ExperimentalDesign
order: 3
eyebrow: "RESEARCH · BAYESIAN OPTIMIZATION"
question: "How can we choose experiments that are as informative as possible?"
description: "Optimal experiment design with adjoint-accelerated Bayesian inference."
summary: >
  Optimal experiment design with adjoint-accelerated Bayesian inference. Python implementations of 1D Poisson and spherical Poisson experiment design problems, benchmark analyses, and desktop GUI applications. I started this project to make Bayesian experiment design easier to explore interactively, and it has become a testing ground for adjoint methods and numerical benchmarks.
tags:
  - { label: "Design of Experiments", tone: accent }
  - { label: "Bayesian Inference", tone: purple }
  - { label: "Adjoint-based Optimization", tone: orange }
  - { label: "Python", tone: accent }
repo: "https://github.com/luc-zorrilla/ExperimentalDesign"
---

## Overview

This project explores optimal experiment design with adjoint-accelerated Bayesian inference. It implements several inverse and design problems together with analytical benchmarks used to validate the numerical results.

## What is in the project

- **1D Poisson problem** — baseline experiment design benchmark.
- **Spherical Poisson shell** — inference with an unknown charge or unknown density field.
- **Axoneme model** — Bayesian optimisation for a structured biophysical model.

## Implementation

The code is written in Python, with a PySide6/pyqtgraph desktop interface for interactive exploration (`live_gui/`). A test suite covers the models, benchmarks, and headless GUI behaviour.

A browser lab and full result figures will be added to this page later.
